// Copyright (c) 2026 Chinaready. SPDX-License-Identifier: Apache-2.0
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { loadRegistries, validateRegistries, CATEGORIES } from '../../scripts/validate-targets.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

test('committed registries pass validation', () => {
  const { curated, community } = loadRegistries();
  assert.deepEqual(validateRegistries(curated, community), []);
});

test('registry v2 invariants hold', () => {
  const { curated, community } = loadRegistries();
  assert.ok(curated.services.length >= 11, 'curated services survive the v2 migration');
  for (const s of curated.services) {
    assert.equal(s.tier, 'curated');
    assert.ok(CATEGORIES.includes(s.category));
    assert.ok(curated.meta.vendors[s.vendor], `vendor ${s.vendor} declared`);
  }
  for (const s of community.services) assert.equal(s.tier, 'community');
  for (const p of curated.platforms) assert.match(p.resultsPath, /^\/results\//);
});

test('categories stay synchronized across schema, validator, registry, and client JS', () => {
  const { curated } = loadRegistries();
  const schema = JSON.parse(readFileSync(join(ROOT, 'probe', 'targets.schema.json'), 'utf8'));
  const schemaEnum = schema.properties.services.items.properties.category.enum;
  const schemaMultiEnum = schema.properties.services.items.properties.categories.items.enum;
  assert.deepEqual(schemaEnum, CATEGORIES);
  assert.deepEqual(schemaMultiEnum, CATEGORIES);
  assert.deepEqual(Object.keys(curated.meta.categories), CATEGORIES);

  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(join(ROOT, 'public', 'assets', 'categories.js'), 'utf8'), sandbox);
  const clientCats = sandbox.window.StackCategories;
  assert.deepEqual([...clientCats.ORDER], CATEGORIES);
  for (const key of CATEGORIES) {
    assert.equal(clientCats.LABELS[key], curated.meta.categories[key].label);
  }
});
