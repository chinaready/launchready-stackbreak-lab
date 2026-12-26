// Copyright (c) 2026 Chinaready. SPDX-License-Identifier: Apache-2.0
//
// Stack Break Lab — homepage dashboard. Renders the run meta + per-category
// traffic-light strip from /results/latest.json and the run-reports table from
// /results/history.json. Degrades silently if either fetch fails.
(function () {
  var FALLBACK_LABELS = { fonts: 'Fonts & icons', auth: 'Auth & identity',
    analytics: 'Analytics & tags', embeds: 'Maps, media, embeds', payments: 'Payments & checkout' };
  var CATS = window.StackCategories || { ORDER: Object.keys(FALLBACK_LABELS), LABELS: FALLBACK_LABELS };
  var CATEGORY_LABELS = CATS.LABELS;
  var CATEGORY_ORDER = CATS.ORDER || Object.keys(CATEGORY_LABELS);
  var NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

  function el(tag, text, className) {
    var n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (className) n.className = className;
    return n;
  }
  function fetchJson(url) {
    return fetch(url, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }
  function fmtDate(iso) {
    try { return new Date(iso).toISOString().slice(0, 10); } catch (e) { return iso; }
  }

  function renderBoard(latest, curated, community) {
    var meta = document.getElementById('board-meta');
    var cats = document.getElementById('board-cats');
    if (!latest || !latest.services) return;

    var latestById = {};
    latest.services.forEach(function (s) { latestById[s.id] = s; });

    var catalog = ((curated && curated.services) || []).concat((community && community.services) || []);
    var seen = {};
    var byCat = {};
    function ensureCat(cat) {
      return byCat[cat] = byCat[cat] || { catalogTotal: 0, probed: 0, blocked: 0, degraded: 0, reachable: 0, pending: 0 };
    }

    var totalPending = 0;
    catalog.forEach(function (s) {
      if (!s || !s.id || seen[s.id]) return;
      seen[s.id] = true;
      var c = ensureCat(s.category);
      c.catalogTotal += 1;
      var hit = latestById[s.id];
      if (hit) {
        c.probed += 1;
        if (hit.verdict === 'Blocked') c.blocked += 1;
        else if (hit.verdict === 'Degraded') c.degraded += 1;
        else c.reachable += 1;
      } else {
        c.pending += 1;
        totalPending += 1;
      }
    });

    latest.services.forEach(function (s) {
      if (seen[s.id]) return;
      seen[s.id] = true;
      var c = ensureCat(s.category);
      c.catalogTotal += 1;
      c.probed += 1;
      if (s.verdict === 'Blocked') c.blocked += 1;
      else if (s.verdict === 'Degraded') c.degraded += 1;
      else c.reachable += 1;
    });

    if (meta) {
      var env = latest.environment || {};
      meta.textContent = 'Snapshot ' + fmtDate(latest.generatedAt) + ' · ' +
        (env.cloudProvider || 'unknown') + ' ' + (env.cloudRegion || '') + ' · ' +
        (env.runnerHost || '') + ' · ' + latest.services.length + ' probed' +
        (totalPending > 0 ? ', ' + totalPending + ' newly added (awaiting Monday 06:00 Beijing run)' : ' — refreshed every Monday 06:00 Beijing time');
    }

    if (!cats) return;
    CATEGORY_ORDER.forEach(function (key) {
      var c = byCat[key];
      if (!c) return;
      var state, ratioText, detailText, detailClass = 'board-cats__blocked';
      if (c.probed === 0 && c.pending > 0) {
        state = 'is-pending';
        ratioText = '0 / ' + c.catalogTotal + ' probed';
        detailText = c.pending + ' awaiting Monday run';
        detailClass += ' is-muted';
      } else {
        state = (c.blocked === 0 && c.degraded === 0) ? 'is-green' : (c.blocked === c.probed ? 'is-red' : 'is-amber');
        ratioText = c.reachable + ' / ' + c.probed + ' reachable';
        var parts = [c.blocked + ' blocked'];
        if (c.degraded) parts.push(c.degraded + ' degraded');
        if (c.pending) parts.push(c.pending + ' awaiting run');
        detailText = parts.join(' · ');
        if (c.blocked === 0) detailClass += ' is-muted';
      }
      var li = el('li', null, 'board-cats__item ' + state);
      li.appendChild(el('span', null, 'board-cats__dot'));
      li.appendChild(el('span', CATEGORY_LABELS[key] || key, 'board-cats__name'));
      li.appendChild(el('span', ratioText, 'board-cats__ratio'));
      li.appendChild(el('span', detailText, detailClass));
      cats.appendChild(li);
    });
  }

  function renderReports(history) {
    var tbody = document.querySelector('#reports-table tbody');
    if (!tbody || !history || !history.runs) return;
    var latestMs = history.runs.length ? Date.parse(history.runs[0].date + 'T00:00:00Z') : NaN;
    var cutoff = (isNaN(latestMs) ? Date.now() : latestMs) - NINETY_DAYS_MS;
    history.runs.forEach(function (r) {
      var t = Date.parse(r.date + 'T00:00:00Z');
      if (!isNaN(t) && t < cutoff) return;
      var tr = document.createElement('tr');
      tr.appendChild(el('td', r.date));
      tr.appendChild(el('td', String(r.total)));
      tr.appendChild(el('td', String(r.blocked)));
      tr.appendChild(el('td', String(r.degraded)));
      tr.appendChild(el('td', String(r.reachable)));
      var open = el('td');
      if (r.pdf) {
        var pdf = el('a', 'PDF');
        pdf.href = '/results/' + r.date + '/report.pdf';
        pdf.setAttribute('download', 'stackbreak-weekly-' + r.date + '.pdf');
        pdf.className = 'is-primary';
        open.appendChild(pdf);
        open.appendChild(document.createTextNode(' · '));
      }
      var snap = el('a', 'snapshot');
      snap.href = '/results/' + r.date + '/probe.md';
      open.appendChild(snap);
      tr.appendChild(open);
      tbody.appendChild(tr);
    });
  }

  function boot() {
    Promise.all([
      fetchJson('/results/latest.json'),
      fetchJson('/probe/targets.json'),
      fetchJson('/probe/targets-community.json')
    ]).then(function (r) { renderBoard(r[0], r[1], r[2]); });
    fetchJson('/results/history.json').then(renderReports);
  }

  if (document.readyState !== 'loading') boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();
