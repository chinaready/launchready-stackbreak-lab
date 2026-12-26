#!/usr/bin/env node
// Copyright (c) 2026 Chinaready. SPDX-License-Identifier: Apache-2.0
// Programmatic DS v1.3.0 theme-alignment & layout-overflow audit.
// Supports AUDIT_BASE_URL (default http://localhost:8080).
// Checks all 40 pages at 1280x900 plus key hub/data pages at 375x812 and 768x1024.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const BASE_URL = (process.env.AUDIT_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');

const HUB_DATA_PAGES = [
  '/',
  '/stack/',
  '/product/',
  '/trends/',
  '/stack/beijing-view.html',
  '/public/results/index.html',
  '/public/results/firebase.html',
  '/public/results/netlify.html',
  '/public/results/vercel.html',
];

const PAGES = [
  ...HUB_DATA_PAGES,
  ...JSON.parse(readFileSync('probe/targets.json', 'utf8')).services
    .filter((s) => s.demoPath)
    .map((s) => s.demoPath),
];

const MOBILE_TABLET_VIEWPORTS = [
  { width: 375, height: 812, label: '375x812' },
  { width: 768, height: 1024, label: '768x1024' },
];

async function auditPage(page, path, viewportLabel, checkTheme) {
  const url = BASE_URL + path;
  await page.goto(url, { waitUntil: 'networkidle' }).catch(() => null);
  await page.waitForTimeout(300);

  const r = await page.evaluate((shouldCheckTheme) => {
    const problems = [];
    const cs = (el, prop) => getComputedStyle(el)[prop];

    if (shouldCheckTheme) {
      const header = document.querySelector('.site-header');
      const body = document.body;
      const h1 = document.querySelector('main h1, .hero__title');
      const theme = !!document.querySelector('link[href*="theme.css"]');
      const darkLogo = !!document.querySelector('.site-header img[src*="logo-horizontal.svg"]');
      const eyebrow = document.querySelector('.eyebrow, .hero__badge, .block__eyebrow');

      if (!theme) problems.push('theme.css missing');
      if (!header || cs(header, 'backgroundColor') !== 'rgb(255, 255, 255)') {
        problems.push(`header ${header ? cs(header, 'backgroundColor') : 'missing'}`);
      }
      if (cs(body, 'backgroundColor') !== 'rgb(255, 255, 255)') {
        problems.push(`body ${cs(body, 'backgroundColor')}`);
      }
      if (h1 && cs(h1, 'color') !== 'rgb(12, 30, 62)') {
        problems.push(`h1 ${cs(h1, 'color')}`);
      }
      if (!darkLogo) problems.push('header logo not dark');
      if (eyebrow && cs(eyebrow, 'borderRadius') !== '4px') {
        problems.push(`eyebrow radius ${cs(eyebrow, 'borderRadius')}`);
      }

      // Check card border-radius <= 8px and no decorative left-border accent strips
      const cardEls = document.querySelectorAll('.dep-card, .board-tile, .board-cats__item, .bv-card, .step, .stat, .demo-stage, .demo-panel, .tr-row');
      for (const el of cardEls) {
        const s = getComputedStyle(el);
        const rad = parseFloat(s.borderTopLeftRadius) || 0;
        if (rad > 8.5) problems.push(`card radius ${rad}px on ${el.className}`);
        const blw = parseFloat(s.borderLeftWidth) || 0;
        if (blw > 1.5) problems.push(`card left-border ${blw}px on ${el.className}`);
      }
    }

    // Horizontal document overflow check
    const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
    if (docOverflow > 1) {
      problems.push(`doc overflow +${Math.round(docOverflow)}px (${document.documentElement.scrollWidth} > ${window.innerWidth})`);
    }

    // Card internal overflow & visible child overflow check
    const cards = [...document.querySelectorAll('.dep-card, .board-tile, .board-cats__item, .bv-card, .tr-row')].filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && getComputedStyle(el).display !== 'none';
    });

    for (const card of cards) {
      if (card.scrollWidth > card.clientWidth + 1) {
        const id = card.getAttribute('data-sid') || card.className;
        problems.push(`card scrollWidth ${card.scrollWidth}>${card.clientWidth} (${id})`);
      }
      const crect = card.getBoundingClientRect();
      for (const child of card.querySelectorAll('*')) {
        const s = getComputedStyle(child);
        if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') continue;
        const r = child.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.right > crect.right + 1.5 || r.left < crect.left - 1.5) {
          const id = card.getAttribute('data-sid') || card.className;
          problems.push(`child overflow ${child.className || child.tagName} in ${id} (${Math.round(r.right - crect.right)}px right)`);
          break;
        }
      }
    }

    // Sibling card overlap check within grids
    const grids = document.querySelectorAll('.dep-grid, .board-tiles, .board-cats, .bv-grid, .tr-rows');
    for (const grid of grids) {
      const kids = [...grid.children].filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && getComputedStyle(el).display !== 'none';
      });
      for (let i = 0; i < kids.length; i++) {
        const a = kids[i].getBoundingClientRect();
        for (let j = i + 1; j < kids.length; j++) {
          const b = kids[j].getBoundingClientRect();
          const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (ox > 1.5 && oy > 1.5) {
            problems.push(`sibling overlap in ${grid.className} (${Math.round(ox)}x${Math.round(oy)}px)`);
            break;
          }
        }
      }
    }

    return { problems, path: location.pathname };
  }, checkTheme);

  return r;
}

const browser = await chromium.launch();
let issues = 0;

const desktopPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
for (const path of PAGES) {
  const r = await auditPage(desktopPage, path, '1280x900', true);
  if (r.problems.length) {
    issues++;
    console.log(`✗ [1280x900] ${r.path}: ${r.problems.join(' | ')}`);
  } else {
    console.log(`✓ [1280x900] ${r.path}`);
  }
}
await desktopPage.close();

for (const vp of MOBILE_TABLET_VIEWPORTS) {
  const vpPage = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  for (const path of HUB_DATA_PAGES) {
    const r = await auditPage(vpPage, path, vp.label, false);
    if (r.problems.length) {
      issues++;
      console.log(`✗ [${vp.label}] ${r.path}: ${r.problems.join(' | ')}`);
    } else {
      console.log(`✓ [${vp.label}] ${r.path}`);
    }
  }
  await vpPage.close();
}

await browser.close();
console.log(issues === 0 ? 'ALL ALIGNED' : `${issues} page/viewport checks failed`);
process.exit(issues === 0 ? 0 : 1);
