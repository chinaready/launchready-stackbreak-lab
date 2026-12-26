#!/usr/bin/env node
// Copyright (c) 2026 Chinaready. SPDX-License-Identifier: Apache-2.0
// Bumps the theme.css cache-busting version on every page that links it.
import { readFileSync, writeFileSync } from 'node:fs';
import { globSync } from 'node:fs';

const args = process.argv.slice(2);
const to = args.length >= 2 ? args[1] : (args[0] || 'v=20261001b');
const from = args.length >= 2 ? args[0] : null;
let n = 0;
for (const f of ['index.html', ...globSync('stack/*.html'), ...globSync('product/*.html'),
                 ...globSync('trends/*.html'), ...globSync('demos/*.html'), ...globSync('public/results/*.html')]) {
  const src = readFileSync(f, 'utf8');
  const updated = from
    ? src.replaceAll(`theme.css?${from}`, `theme.css?${to}`)
    : src.replace(/theme\.css\?v=[0-9a-z]+/g, `theme.css?${to}`);
  if (updated !== src) {
    writeFileSync(f, updated);
    n++;
  }
}
console.log(`bumped theme.css -> ${to} on ${n} pages`);
