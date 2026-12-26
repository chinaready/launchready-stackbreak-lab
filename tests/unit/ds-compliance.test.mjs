// Copyright (c) 2026 Chinaready. SPDX-License-Identifier: Apache-2.0
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const crCss = readFileSync(join(ROOT, 'public', 'assets', 'chinaready.css'), 'utf8');
const themeCss = readFileSync(join(ROOT, 'public', 'assets', 'theme.css'), 'utf8');

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

test('vendored chinaready.css is DS v1.3.0 with required tokens', () => {
  assert.match(crCss, /Version:\s*1\.3\.0/);
  const requiredTokens = [
    '--cr-brand-blue-active',
    '--cr-border-control',
    '--cr-info-text',
    '--cr-bg-pressed',
    '--cr-border-focus-on-dark',
    '--cr-target-min',
    '--cr-fw-extrabold',
    '--cr-scroll-margin',
    'color-scheme: light',
    'color-scheme: dark',
    'accent-color:',
    'font-size-adjust: from-font',
    'forced-colors: active',
  ];
  for (const token of requiredTokens) {
    assert.ok(crCss.includes(token), `chinaready.css missing ${token}`);
  }
});

test('theme.css has balanced braces and zero CSS gradients', () => {
  const clean = stripComments(themeCss);
  let depth = 0;
  for (const ch of clean) {
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    assert.ok(depth >= 0, 'theme.css has unexpected closing brace');
  }
  assert.equal(depth, 0, 'theme.css has unbalanced braces');
  assert.doesNotMatch(clean, /\b(?:linear|radial|conic)-gradient\s*\(/i, 'theme.css must not contain gradients');
});

test('theme.css contains zero bare hex colors outside var(--cr-*, ...)', () => {
  const clean = stripComments(themeCss);
  // Strip var(--cr-..., <fallback>) calls so only bare hexes remain.
  const withoutCrVars = clean.replace(/var\(\s*--cr-[a-z0-9-]+\s*,\s*#[0-9a-fA-F]{3,8}\s*\)/g, '');
  const bareHexes = withoutCrVars.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  assert.deepEqual(bareHexes, [], `theme.css contains bare hex colors: ${bareHexes.join(', ')}`);
});

test('theme.css enforces <= 8px radius cap (50% allowed only on dot/spinner selectors)', () => {
  const clean = stripComments(themeCss);
  const blockRe = /([^{}]+)\{([^{}]+)\}/g;
  const dotSelectorRe = /(?:dot|spinner|is-loading::after|status::before|verdict::before)/i;
  let match;
  while ((match = blockRe.exec(clean)) !== null) {
    const selector = match[1].trim();
    const body = match[2];
    const radRe = /border(?:-[a-z-]+)?-radius\s*:\s*([^;]+);/gi;
    let r;
    while ((r = radRe.exec(body)) !== null) {
      const value = r[1].trim();
      if (value.includes('50%')) {
        assert.ok(
          dotSelectorRe.test(selector),
          `50% border-radius only allowed on dots/spinners, found on "${selector}"`
        );
        continue;
      }
      const pxMatches = [...value.matchAll(/(\d+(?:\.\d+)?)px/g)];
      for (const m of pxMatches) {
        const px = Number(m[1]);
        assert.ok(px <= 8, `radius ${px}px exceeds 8px DS cap on "${selector}"`);
      }
    }
  }
});

test('theme.css enforces box-sizing: border-box on all card selectors', () => {
  const clean = stripComments(themeCss);
  const blockRe = /([^{}]+)\{([^{}]+)\}/g;
  const required = ['.dep-card', '.board-tile', '.board-cats__item', '.bv-card'];
  for (const sel of required) {
    let found = false;
    blockRe.lastIndex = 0;
    let match;
    while ((match = blockRe.exec(clean)) !== null) {
      const selectors = match[1].split(',').map((s) => s.trim().replace(/\.[a-z-]+$/, (m) => m));
      const exact = match[1].split(',').map((s) => s.trim());
      if (exact.includes(sel) && /box-sizing\s*:\s*border-box/i.test(match[2])) {
        found = true;
        break;
      }
      void selectors;
    }
    assert.ok(found, `theme.css must declare box-sizing: border-box on ${sel}`);
  }
});
