// Copyright (c) 2026 Chinaready. SPDX-License-Identifier: Apache-2.0
//
// Single source of truth for client-side category ordering and labels.
// Mirrored in probe/targets.json (meta.categories), probe/targets.schema.json,
// and scripts/validate-targets.mjs — enforced by tests/unit/registries-pass-validation.test.mjs.
(function () {
  var ORDER = [
    'fonts',
    'auth',
    'analytics',
    'embeds',
    'payments',
    'cdn-assets',
    'support-crm',
    'ai-apis',
    'compliance-ab',
    'realtime-baas'
  ];
  var LABELS = {
    fonts: 'Fonts & icons',
    auth: 'Auth & identity',
    analytics: 'Analytics & tags',
    embeds: 'Maps, media, embeds',
    payments: 'Payments & checkout',
    'cdn-assets': 'Public JS & asset CDNs',
    'support-crm': 'Support, forms & scheduling',
    'ai-apis': 'AI, LLM & model gateways',
    'compliance-ab': 'Consent, privacy & experimentation',
    'realtime-baas': 'Realtime, push & client BaaS'
  };
  window.StackCategories = {
    ORDER: ORDER,
    LABELS: LABELS,
    label: function (id) { return LABELS[id] || id; }
  };
})();
