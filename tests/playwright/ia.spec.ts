// Copyright (c) 2026 Chinaready. SPDX-License-Identifier: Apache-2.0.
// v2.1 information architecture: Home dashboard / Stack (/stack/) / Product (/product/),
// main nav everywhere, old hub URLs redirect.
import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');
const curated = JSON.parse(readFileSync(join(ROOT, 'probe', 'targets.json'), 'utf8'));
const community = JSON.parse(readFileSync(join(ROOT, 'probe', 'targets-community.json'), 'utf8'));
const EXPECTED_TOTAL = curated.services.length + community.services.length;
const EXPECTED_CATS = Object.keys(curated.meta.categories).length;

async function readCount(page: import('@playwright/test').Page, key: string) {
  const loc = page.locator(`[data-count="${key}"]`).first();
  if (!(await loc.isVisible())) return 0;
  const txt = (await loc.textContent())?.trim() || '0';
  return Number(txt) || 0;
}

test('home (/) shows the dashboard: nav, traffic lights, reports list', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.main-nav__link[aria-current="page"]')).toHaveText('Home');
  await expect.poll(async () => (await page.locator('[data-count="catalog-total"]').textContent())?.trim()).toBe(String(EXPECTED_TOTAL));
  await expect(page.locator('#board-cats .board-cats__item')).toHaveCount(EXPECTED_CATS);
  await expect.poll(async () => {
    const sum = await Promise.all(['reachable', 'degraded', 'blocked', 'pending'].map((k) => readCount(page, k)));
    return sum.reduce((a, b) => a + b, 0);
  }).toBe(EXPECTED_TOTAL);
  const rows = page.locator('#reports-table tbody tr');
  // Data assets reset on 2026-10-02: wait for async history.json rows to render.
  await expect(rows.first()).toBeVisible();
  expect(await rows.count()).toBeGreaterThanOrEqual(1);
  await expect(rows.first().locator('td a[href$="/probe.md"]')).toHaveAttribute('href', /\/results\/\d{4}-\d{2}-\d{2}\/probe\.md$/);
  await expect(page.locator('#board-cats .board-cats__item').first()).toBeVisible();
  // Runs that have a report show the PDF download in the reports table.
  await expect(page.locator('#reports-table a[href$="/report.pdf"]').first()).toBeVisible();
});

test('stack (/stack/) keeps the category catalog and community picks, no tabs', async ({ page }) => {
  await page.goto('/stack/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.main-nav__link[aria-current="page"]')).toHaveText('Stack');
  await expect(page.locator('#catalog .cat-block').first()).toBeVisible();
  await expect(page.locator('[data-catalog-tab]')).toHaveCount(0);
  await expect.poll(async () => (await page.locator('[data-count="catalog-total"]').textContent())?.trim()).toBe(String(EXPECTED_TOTAL));
  await expect.poll(async () => {
    const sum = await Promise.all(['reachable', 'degraded', 'blocked', 'pending'].map((k) => readCount(page, k)));
    return sum.reduce((a, b) => a + b, 0);
  }).toBe(EXPECTED_TOTAL);
  for (const s of community.services) {
    await expect(page.locator(`#community-picks .dep-card[data-sid="${s.id}"]`)).toBeVisible();
  }
  const overflows = await page.evaluate(() => {
    const bad: string[] = [];
    for (const card of document.querySelectorAll('.dep-card')) {
      if (card.scrollWidth > card.clientWidth + 1) {
        bad.push(`${card.getAttribute('data-sid') || card.className}: ${card.scrollWidth}>${card.clientWidth}`);
      }
    }
    return bad;
  });
  expect(overflows).toEqual([]);
});

test('product (/product/) hero mirrors the stack hero structure with its own copy', async ({ page }) => {
  await page.goto('/product/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.main-nav__link[aria-current="page"]')).toHaveText('Product');
  await expect(page.locator('.hero__title')).toContainText('Firebase, Netlify & Vercel');
  await expect(page.locator('.hero__cta .btn')).toHaveCount(3);
  await expect(page.locator('.hero__stats .stat')).toHaveCount(3);
  // Kit aggregate counters fill when kit evidence exists (data reset on
  // 2026-10-02 emptied them until the next full kit run).
  await expect(page.locator('.hero__stats .stat').first()).toBeAttached();
  await expect(page.locator('.platform-logo')).toHaveCount(3);
  for (const id of ['#firebase', '#netlify', '#vercel']) {
    await expect(page.locator(id)).toBeVisible();
  }
  await expect(page.locator('#firebase')).not.toContainText('— of —');
  await expect(page.locator('#firebase .dep-card .verdict')).toHaveCount(3);
});

test('old hub URLs serve redirect stubs to the new slugs', async ({ request }) => {
  const demos = await request.get('/demos/');
  expect(demos.status()).toBe(200);
  const demosBody = await demos.text();
  expect(demosBody).toContain('rel="canonical" href="https://stackbreak.launchready.cn/stack/"');
  expect(demosBody).toContain('href="/stack/"');
  const product = await request.get('/product.html');
  expect(await product.text()).toContain('href="/product/"');
  const results = await request.get('/results/');
  const resultsBody = await results.text();
  expect(
    resultsBody.includes('href="/public/results/"') ||
    resultsBody.includes('rel="canonical" href="https://stackbreak.launchready.cn/public/results/"')
  ).toBe(true);
});

test('removed v2 designs stay gone', async ({ page }) => {
  const resp = await page.goto('/demos/matrix.html');
  expect(resp?.status()).toBe(404);
  await page.goto('/stack/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('a[href="/demos/matrix.html"]')).toHaveCount(0);
});
