// Kleen global carbon ledger mockup. Self-contained, no libraries.
// All rows, entries and payments are demo data from window.KLEEN_LEDGER_DEMO (demo-data.js).
(function () {
  'use strict';

  var DATA = window.KLEEN_LEDGER_DEMO;
  var $ = function (id) { return document.getElementById(id); };
  if (!DATA) {
    var fallback = $('summary-body');
    if (fallback) fallback.textContent = 'Demo data did not load.';
    return;
  }
  var META = DATA.meta;
  var UNITS = META.units;

  /* ============================================================ icons (inline SVG only) */
  var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICON = {
    chevronRight: SVG_OPEN + '<path d="m9 6 6 6-6 6"/></svg>',
    chevronDown: SVG_OPEN + '<path d="m6 9 6 6 6-6"/></svg>',
    close: SVG_OPEN + '<path d="M6 6l12 12M18 6 6 18"/></svg>',
    external: SVG_OPEN + '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    download: SVG_OPEN + '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>',
    key: SVG_OPEN + '<circle cx="8" cy="15" r="3.5"/><path d="m10.6 12.4 8-8"/><path d="m15.5 7.5 2.5 2.5"/><path d="m12.9 10.1 2 2"/></svg>',
    app: SVG_OPEN + '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 9.5h16"/><path d="M7.5 7.2h.01"/></svg>',
    inbox: SVG_OPEN + '<path d="M4 13.5 6.2 5.5h11.6L20 13.5v4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-4Z"/><path d="M4 13.5h4.5l1 2h5l1-2H20"/></svg>',
    receipt: SVG_OPEN + '<path d="M6 3.5h12v17l-2.2-1.4-1.9 1.4-1.9-1.4-1.9 1.4-1.9-1.4L6 20.5v-17Z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/></svg>',
    check: SVG_OPEN + '<path d="m4.5 12.5 5 5L20 6.5"/></svg>',
    filter: SVG_OPEN + '<path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    info: SVG_OPEN + '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><path d="M12 7.8h.01"/></svg>'
  };

  /* ============================================================ formatting */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC_MAP[c]; }); }
  function fmtFixed(n, d) { return Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function fmtInt(n) { return Math.round(n).toLocaleString('en-US'); }
  function fmtDec(n, d) { return Number(n).toFixed(d); }
  function fmtTokensShort(n) {
    if (n >= 1e9) return fmtFixed(n / 1e9, 2) + 'B';
    if (n >= 1e6) return fmtFixed(n / 1e6, 1) + 'M';
    if (n >= 1e3) return fmtFixed(n / 1e3, 0) + 'K';
    return fmtInt(n);
  }
  function fmtEq(n) {
    if (!isFinite(n) || n <= 0) return '0';
    if (n >= 100) return fmtInt(n);
    if (n >= 10) return fmtFixed(n, 1);
    if (n >= 0.01) return fmtFixed(n, 2);
    return '<0.01';
  }
  function fmtKg(n) {
    var r = Math.round(n * 10) / 10;
    if (Math.abs(r - Math.round(r)) < 0.05) return fmtInt(r) + ' kg';
    return fmtFixed(r, 1) + ' kg';
  }
  function fmtCost(usd) {
    if (!usd) return '$0.00';
    if (usd >= 1) return '$' + fmtFixed(usd, 2);
    var s = Number(usd).toFixed(4).replace(/0+$/, '');
    var dec = s.indexOf('.') >= 0 ? s.split('.')[1] : '';
    if (dec.length < 2) s = Number(usd).toFixed(2);
    return '$' + s;
  }
  function fmtCostExact(usd) { return '$' + fmtFixed(usd, 2); }

  function pickEnergy(wh) {
    if (wh >= 1e6) { var m = wh / 1e6; return { unit: 'MWh', div: 1e6, digits: m >= 100 ? 0 : (m >= 10 ? 1 : 2) }; }
    if (wh >= 1000) { var k = wh / 1000; return { unit: 'kWh', div: 1000, digits: k >= 100 ? 0 : (k >= 10 ? 1 : 2) }; }
    return { unit: 'Wh', div: 1, digits: wh >= 100 ? 0 : (wh >= 10 ? 1 : 2) };
  }
  function pickWater(ml) {
    if (ml >= 1000) { var l = ml / 1000; return { unit: 'L', div: 1000, digits: l >= 100 ? 0 : (l >= 10 ? 1 : 2) }; }
    return { unit: 'mL', div: 1, digits: ml >= 100 ? 0 : (ml >= 10 ? 1 : 2) };
  }
  function pickCo2(g) {
    if (g >= 1000) { var k = g / 1000; return { unit: 'kg', div: 1000, digits: k >= 10 ? 1 : 2 }; }
    return { unit: 'g', div: 1, digits: g >= 100 ? 0 : (g >= 10 ? 1 : 2) };
  }
  // One range in one unit. Low, mid and high share the unit chosen from mid.
  function figText(range, picker) {
    var p = picker(range.mid);
    var midV = range.mid / p.div;
    var rd = midV >= 100 ? 0 : (midV >= 10 ? 1 : 2);
    var f = function (v) { return fmtFixed(v / p.div, p.digits); };
    var rf = function (v) { return fmtFixed(v / p.div, rd); };
    return {
      unit: p.unit,
      num: f(range.mid),
      main: f(range.mid) + ' ' + p.unit,
      low: f(range.low) + ' ' + p.unit,
      high: f(range.high) + ' ' + p.unit,
      range: rf(range.low) + ' – ' + rf(range.high) + ' ' + p.unit
    };
  }
  var fmtEnergy = function (r) { return figText(r, pickEnergy); };
  var fmtWater = function (r) { return figText(r, pickWater); };
  var fmtCo2 = function (r) { return figText(r, pickCo2); };

  function toDate(ts) { return new Date(ts); }
  function fmtDate(ts) { var d = toDate(ts); return String(d.getUTCDate()).padStart(2, '0') + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function fmtTime(ts) { var d = toDate(ts); return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0') + ' UTC'; }
  function fmtDateTime(ts) { return fmtDate(ts) + ', ' + fmtTime(ts); }
  function monthLong(ts) { var d = toDate(ts); return MONTHS_LONG[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }

  var MILES_PER_G = UNITS.co2PerGal / UNITS.carMpg; // 403.95 g CO2 per mile, 2026 Honda Pilot
  function miles(g) { return g / MILES_PER_G; }
  function bottles(ml) { return ml / UNITS.bottleMl; }
  function bulbHours(wh) { return wh / UNITS.bulbW; }
  var ODY_MID = META.odyssey.wordsMid * META.odyssey.tpwMid;
  var ODY_LOW = META.odyssey.wordsHigh * META.odyssey.tpwHigh;  // most tokens per copy, fewest copies
  var ODY_HIGH = META.odyssey.wordsLow * META.odyssey.tpwLow;   // fewest tokens per copy, most copies
  function odyssey(tokens) {
    return { mid: tokens / ODY_MID, low: tokens / ODY_LOW, high: tokens / ODY_HIGH };
  }

  /* ============================================================ periods, state, data */
  var PERIODS = [
    { value: 'all', label: 'All time', short: 'All time', group: '' },
    { value: '2026', label: '2026 (year)', short: '2026', group: 'Year' },
    { value: '2025', label: '2025 (year)', short: '2025', group: 'Year' },
    { value: '2026-12', label: 'December 2026 (month)', short: 'December 2026', group: 'Month' },
    { value: '2026-11', label: 'November 2026 (month)', short: 'November 2026', group: 'Month' },
    { value: '2026-10', label: 'October 2026 (month)', short: 'October 2026', group: 'Month' },
    { value: '2026-09', label: 'September 2026 (month)', short: 'September 2026', group: 'Month' },
    { value: '2026-08', label: 'August 2026 (month, no entries yet)', short: 'August 2026', group: 'Month' },
    { value: '2025-12', label: 'December 2025 (month)', short: 'December 2025', group: 'Month' },
    { value: '2025-11', label: 'November 2025 (month)', short: 'November 2025', group: 'Month' }
  ];
  function periodLabel(v) {
    for (var i = 0; i < PERIODS.length; i++) if (PERIODS[i].value === v) return PERIODS[i].short;
    return 'All time';
  }
  function periodOptionLabel(v) {
    if (v === 'all') return 'All time';
    var p = v.split('-');
    if (p.length === 1) return p[0] + ' (year)';
    return MONTHS_LONG[Number(p[1]) - 1] + ' ' + p[0] + ' (month)';
  }
  function inPeriod(ts, period) {
    if (period === 'all') return true;
    if (period.length === 4) return ts.slice(0, 4) === period;
    return ts.slice(0, 7) === period;
  }

  var STATUS_LABEL = { offset: 'Paid off', pending: 'Pending', unpaid: 'Unpaid' };
  var STATUS_CLASS = { offset: 'st-off', pending: 'st-pending', unpaid: 'st-unpaid' };
  var PAY_LABEL = { paid: 'Paid', processing: 'Processing', failed: 'Failed' };
  var PAY_CLASS = { paid: 'st-paid', processing: 'st-processing', failed: 'st-failed' };
  var ENDPOINT_LABEL = { single: 'POST /v1/estimate', batch: 'POST /v1/estimate (batch)' };
  function endpointShort(e) { return e.endpoint === 'batch' ? '/v1/estimate · batch' : '/v1/estimate'; }

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  var state = { scenario: 'partial', period: 'all', status: 'all', model: 'all', endpoint: 'all', sort: 'newest', visible: 12, added: 0 };
  var entries = DATA.entries.map(clone);
  var payments = DATA.payments.map(clone);
  var PAGE = 12;

  function baseEntries() { return state.scenario === 'empty' ? [] : entries; }
  function periodEntries() { var list = baseEntries(); return state.period === 'all' ? list.slice() : list.filter(function (e) { return inPeriod(e.ts, state.period); }); }
  function periodPayments() { var list = state.scenario === 'empty' ? [] : payments; return state.period === 'all' ? list.slice() : list.filter(function (p) { return inPeriod(p.ts, state.period); }); }
  function hasLogFilters() { return state.status !== 'all' || state.model !== 'all' || state.endpoint !== 'all'; }
  function filterLog(list) {
    return list.filter(function (e) {
      if (state.status !== 'all' && e.status !== state.status) return false;
      if (state.model !== 'all' && e.model !== state.model) return false;
      if (state.endpoint !== 'all' && e.endpoint !== state.endpoint) return false;
      return true;
    });
  }
  function sortLog(list) {
    var out = list.slice();
    out.sort(function (a, b) {
      if (state.sort === 'oldest') return a.ts < b.ts ? -1 : (a.ts > b.ts ? 1 : 0);
      if (state.sort === 'co2') return b.co2G.mid - a.co2G.mid || (a.ts < b.ts ? 1 : -1);
      if (state.sort === 'cost') return b.costUsd - a.costUsd || (a.ts < b.ts ? 1 : -1);
      if (state.sort === 'tokens') return b.tokens - a.tokens || (a.ts < b.ts ? 1 : -1);
      return a.ts > b.ts ? -1 : (a.ts < b.ts ? 1 : 0);
    });
    return out;
  }
  function findEntry(id) { for (var i = 0; i < entries.length; i++) if (entries[i].id === id) return entries[i]; return null; }
  function findPayment(id) { for (var i = 0; i < payments.length; i++) if (payments[i].id === id) return payments[i]; return null; }

  /* ============================================================ totals */
  function computeTotals(es, ps) {
    var energy = { low: 0, mid: 0, high: 0 }, water = { low: 0, mid: 0, high: 0 }, co2 = { low: 0, mid: 0, high: 0 };
    var tokens = 0, tokensIn = 0, tokensOut = 0, costUsd = 0, requests = 0;
    var sc = { offset: 0, pending: 0, unpaid: 0 };
    es.forEach(function (e) {
      energy.low += e.energyWh.low; energy.mid += e.energyWh.mid; energy.high += e.energyWh.high;
      water.low += e.totalWaterMl.low; water.mid += e.totalWaterMl.mid; water.high += e.totalWaterMl.high;
      co2.low += e.co2G.low; co2.mid += e.co2G.mid; co2.high += e.co2G.high;
      tokens += e.tokens; tokensIn += e.inputTokens; tokensOut += e.outputTokens; costUsd += e.costUsd; requests += e.rows;
      sc[e.status] += 1;
    });
    var pay = { paidCount: 0, paidUsd: 0, paidKg: 0, procCount: 0, procUsd: 0, procKg: 0, failCount: 0, failUsd: 0, failKg: 0 };
    ps.forEach(function (p) {
      if (p.status === 'paid') { pay.paidCount += 1; pay.paidUsd += p.amountUsd; pay.paidKg += p.kg; }
      else if (p.status === 'processing') { pay.procCount += 1; pay.procUsd += p.amountUsd; pay.procKg += p.kg; }
      else if (p.status === 'failed') { pay.failCount += 1; pay.failUsd += p.amountUsd; pay.failKg += p.kg; }
    });
    var co2Kg = co2.mid / 1000;
    var paidKg = pay.paidKg;
    var pendingKg = Math.max(0, Math.min(co2Kg - paidKg, pay.procKg));
    var unpaidKg = Math.max(0, co2Kg - paidKg - pendingKg);
    var outstandingKg = Math.max(0, co2Kg - paidKg);
    var pct = function (x) { return co2Kg > 0 ? Math.max(0, Math.min(100, (x / co2Kg) * 100)) : 0; };
    var paidPct = pct(paidKg);
    var pendingPct = pct(pendingKg);
    return {
      energy: energy, water: water, co2: co2, tokens: tokens, tokensIn: tokensIn, tokensOut: tokensOut, costUsd: costUsd, requests: requests, sc: sc, pay: pay,
      co2Kg: co2Kg, paidKg: paidKg, pendingKg: pendingKg, unpaidKg: unpaidKg, outstandingKg: outstandingKg,
      paidPct: paidPct, pendingPct: pendingPct, unpaidPct: co2Kg > 0 ? Math.max(0, 100 - paidPct - pendingPct) : 0, outstandingPct: co2Kg > 0 ? Math.max(0, 100 - paidPct) : 0
    };
  }

  /* ============================================================ render: summary */
  function renderSummary() {
    var es = periodEntries(), ps = periodPayments(), t = computeTotals(es, ps);
    var empty = es.length === 0;
    var pName = periodLabel(state.period);
    var pillText, pillClass;
    if (state.scenario === 'empty') { pillText = 'Empty ledger'; pillClass = 'st-unpaid'; }
    else if (empty) { pillText = 'No entries in this period'; pillClass = 'st-unpaid'; }
    else if (t.paidKg <= 0) { pillText = 'Not offset yet'; pillClass = 'st-unpaid'; }
    else if (t.outstandingKg <= 0.05) { pillText = 'Fully offset'; pillClass = 'st-off'; }
    else { pillText = 'Partly offset'; pillClass = 'st-pending'; }

    var mi = odyssey(t.tokens);
    var subLine, eqLine;
    if (empty) {
      subLine = 'Nothing has come in through the API in ' + esc(pName === 'All time' ? 'this ledger' : pName) + ' yet.';
      eqLine = '';
    } else {
      subLine = 'Range <span class="num">' + fmtInt(t.co2.low / 1000) + ' – ' + fmtInt(t.co2.high / 1000) + ' kg</span> from the engine (low to high). Mid estimate is the base.';
      eqLine = '<p class="k-eq">≈ <span class="num">' + fmtEq(miles(t.co2.mid)) + '</span> mi in a 2026 Honda Pilot <span class="k-eq-note">(mid estimate)</span></p>';
    }
    var pctSub;
    if (t.pay.paidCount > 0) {
      pctSub = '<span class="num">' + fmtCostExact(t.pay.paidUsd) + '</span> paid for <span class="num">' + fmtKg(t.paidKg) + '</span> of credits';
    } else if (empty) {
      pctSub = 'No payments yet. Paid off starts at zero.';
    } else {
      pctSub = 'No settled payments in this period yet.';
    }
    var wPaid = t.paidPct, wPending = Math.min(t.pendingPct, Math.max(0, 100 - wPaid));
    var html = '';
    html += '<div class="sum-grid">';
    html += '  <div class="sum-main">';
    html += '    <p class="k-label">CO2 entered via the API</p>';
    html += '    <p class="k-big"><span class="num">' + (empty ? '0' : fmtFixed(t.co2Kg, 1)) + '</span> <span class="k-unit">kg</span></p>';
    html += '    <p class="k-sub">' + subLine + '</p>';
    html += '    ' + eqLine;
    html += '  </div>';
    html += '  <div class="sum-side">';
    html += '    <span class="pill ' + pillClass + '"><span class="dot" aria-hidden="true"></span>' + pillText + '</span>';
    html += '    <p class="k-pct' + (empty ? ' is-empty' : '') + '"><span class="num">' + fmtDec(t.paidPct, 1) + '%</span> paid off</p>';
    html += '    <p class="k-pct-sub">' + pctSub + '</p>';
    html += '  </div>';
    html += '</div>';
    html += '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(t.paidPct) + '" aria-valuetext="' + fmtDec(t.paidPct, 1) + '% paid off, ' + fmtDec(t.outstandingPct, 1) + '% outstanding" aria-label="Paid off share of CO2 entered">';
    if (wPaid > 0) html += '<span class="bar-seg bar-paid" style="width:' + wPaid.toFixed(3) + '%"></span>';
    if (wPending > 0) html += '<span class="bar-seg bar-pending" style="width:' + wPending.toFixed(3) + '%"></span>';
    html += '</div>';
    html += '<ul class="split">';
    html += '  <li class="split-i"><span class="split-k"><span class="sw sw-paid" aria-hidden="true"></span>Paid off</span><span class="split-v">' + fmtKg(t.paidKg) + '</span><span class="split-p">' + fmtDec(t.paidPct, 1) + '% · settled payments</span></li>';
    html += '  <li class="split-i"><span class="split-k"><span class="sw sw-pending" aria-hidden="true"></span>Pending</span><span class="split-v">' + fmtKg(t.pendingKg) + '</span><span class="split-p">' + fmtDec(t.pendingPct, 1) + '% · processing payments</span></li>';
    html += '  <li class="split-i"><span class="split-k"><span class="sw sw-unpaid" aria-hidden="true"></span>Unpaid</span><span class="split-v">' + fmtKg(t.unpaidKg) + '</span><span class="split-p">' + fmtDec(t.unpaidPct, 1) + '% · no payment yet</span></li>';
    html += '  <li class="split-i split-total"><span class="split-k"><span class="sw sw-total" aria-hidden="true"></span>Outstanding</span><span class="split-v">' + fmtKg(t.outstandingKg) + '</span><span class="split-p">' + fmtDec(t.outstandingPct, 1) + '% · pending + unpaid</span></li>';
    html += '</ul>';
    html += '<p class="sum-fine">Paid off counts payments with status Paid. Outstanding is CO2 entered (mid estimate) minus paid off, and includes Pending and Unpaid entries. Failed payments do not count. <a class="inline-link" href="#how">How this is counted</a></p>';
    $('summary-body').innerHTML = html;
  }

  /* ============================================================ render: stats strip */
  function statTile(label, valueHtml, sub1, sub2) {
    return '<article class="stat"><p class="stat-k">' + label + '</p><p class="stat-v">' + valueHtml + '</p>' +
      '<p class="stat-r">' + sub1 + '</p>' + (sub2 ? '<p class="stat-r2">' + sub2 + '</p>' : '') + '</article>';
  }
  function renderStats() {
    var es = periodEntries(), ps = periodPayments(), t = computeTotals(es, ps);
    var empty = es.length === 0;
    var en = fmtEnergy(t.energy), wa = fmtWater(t.water), od = odyssey(t.tokens);
    var html = '';
    html += statTile('API calls', fmtInt(es.length),
      empty ? 'No requests yet.' : '<span class="num">' + fmtInt(t.requests) + '</span> ' + (t.requests === 1 ? 'request' : 'requests'),
      empty ? 'Each call to /v1/estimate is one entry.' : 'Batch rows count as one request each.');
    html += statTile('Tokens',
      empty ? '0' : fmtTokensShort(t.tokens),
      empty ? 'No tokens yet. 1 copy of The Odyssey is about ' + fmtInt(ODY_MID) + ' tokens.' : '≈ <span class="num">' + fmtEq(od.mid) + '</span> copies of The Odyssey (mid)',
      empty ? 'Samuel Butler translation, Project Gutenberg #1727.' : 'Range <span class="num">' + fmtEq(od.low) + ' – ' + fmtEq(od.high) + '</span> copies. 1.33 tokens per word.');
    html += statTile('Electricity', (empty ? '0' : en.num) + '<span class="stat-u">' + en.unit + '</span>',
      empty ? 'No electricity entered yet.' : 'Range <span class="num">' + en.range + '</span>',
      empty ? '8 W LED bulb for scale.' : '≈ <span class="num">' + fmtEq(bulbHours(t.energy.mid)) + '</span> h of an 8 W LED bulb (mid)');
    html += statTile('Water', (empty ? '0' : wa.num) + '<span class="stat-u">' + wa.unit + '</span>',
      empty ? 'No water entered yet.' : 'Range <span class="num">' + wa.range + '</span>',
      empty ? '500 mL bottle for scale.' : '≈ <span class="num">' + fmtEq(bottles(t.water.mid)) + '</span> bottles of 500 mL (mid)');
    html += statTile('API cost', fmtCostExact(t.costUsd),
      'Demo rate card: $0.25 per 1M input tokens, $1.00 per 1M output tokens.',
      'Sample rate, not a provider quote.' + (empty ? '' : ' Range: none.'));
    html += statTile('Payments', fmtCostExact(t.pay.paidUsd) + ' paid',
      t.pay.paidCount + ' paid · ' + t.pay.procCount + ' processing · ' + t.pay.failCount + ' failed',
      (ps.length ? 'Processing ' + fmtCostExact(t.pay.procUsd) + '. Failed ' + fmtCostExact(t.pay.failUsd) + ' was not charged.' : 'No payments in this period.'));
    $('stats').innerHTML = html;
  }

  /* ============================================================ render: API log */
  function acctIcon(kind) { return kind === 'key' ? ICON.key : ICON.app; }
  function acctName(a) { return (a.kind === 'key' ? 'Key ' : 'App ') + a.label; }
  function endpointShort(e) { return e.endpoint === 'batch' ? '/v1/estimate · batch' : '/v1/estimate'; }
  var SORT_LABEL = { newest: 'Newest first', oldest: 'Oldest first', co2: 'Largest CO2', cost: 'Largest cost', tokens: 'Largest tokens' };

  function tableRow(e) {
    var en = fmtEnergy(e.energyWh), wa = fmtWater(e.totalWaterMl), co = fmtCo2(e.co2G);
    return '<tr class="log-row" data-entry="' + esc(e.id) + '">' +
      '<td><span class="cell-v num">' + fmtDate(e.ts) + '</span><span class="cell-s">' + fmtTime(e.ts) + '</span></td>' +
      '<td><span class="acct">' + acctIcon(e.account.kind) + '<span class="cell-v">' + esc(acctName(e.account)) + '</span></span></td>' +
      '<td><span class="cell-v strong">' + esc(e.modelName) + '</span><span class="cell-s">' + esc(endpointShort(e)) + (e.rows > 1 ? ' · ' + fmtInt(e.rows) : '') + '</span></td>' +
      '<td class="r"><span class="cell-v">' + fmtTokensShort(e.tokens) + '</span><span class="cell-s">' + fmtTokensShort(e.inputTokens) + ' in · ' + fmtTokensShort(e.outputTokens) + ' out</span></td>' +
      '<td class="r"><span class="cell-v">' + en.main + '</span><span class="cell-s">' + en.range + '</span></td>' +
      '<td class="r"><span class="cell-v">' + wa.main + '</span><span class="cell-s">' + wa.range + '</span></td>' +
      '<td class="r"><span class="cell-v">' + co.main + '</span><span class="cell-s">' + co.range + '</span></td>' +
      '<td class="r"><span class="cell-v">' + fmtCost(e.costUsd) + '</span></td>' +
      '<td><span class="pill ' + STATUS_CLASS[e.status] + '">' + STATUS_LABEL[e.status] + '</span></td>' +
      '<td><button type="button" class="row-open" data-entry="' + esc(e.id) + '" aria-label="Open details for entry ' + esc(e.id) + '">' + ICON.chevronRight + '</button></td>' +
      '</tr>';
  }

  function cardCell(k, v, r) {
    return '<span class="lc-cell"><span class="lc-k">' + k + '</span><span class="lc-v num">' + v + '</span><span class="lc-r num">' + r + '</span></span>';
  }
  function cardRow(e) {
    var en = fmtEnergy(e.energyWh), wa = fmtWater(e.totalWaterMl), co = fmtCo2(e.co2G);
    return '<li class="log-card" data-entry="' + esc(e.id) + '">' +
      '<div class="lc-top"><span class="lc-date num">' + fmtDate(e.ts) + ' · ' + fmtTime(e.ts) + '</span><span class="pill ' + STATUS_CLASS[e.status] + '">' + STATUS_LABEL[e.status] + '</span></div>' +
      '<div class="lc-title"><span class="lc-model">' + esc(e.modelName) + '</span><span class="lc-vendor">' + esc(e.vendor) + '</span></div>' +
      '<p class="lc-sub"><span class="acct">' + acctIcon(e.account.kind) + esc(acctName(e.account)) + '</span><span aria-hidden="true">·</span><span class="num">' + esc(endpointShort(e)) + (e.rows > 1 ? ' · ' + fmtInt(e.rows) + ' rows' : '') + '</span><span aria-hidden="true">·</span><span class="num">' + fmtTokensShort(e.tokens) + ' tokens</span></p>' +
      '<div class="lc-grid">' +
        cardCell('Energy', en.main, en.range) + cardCell('Water', wa.main, wa.range) + cardCell('CO2', co.main, co.range) + cardCell('Cost', fmtCost(e.costUsd), 'Demo card') +
      '</div>' +
      '<div class="lc-foot"><span class="lc-tokens num">' + fmtTokensShort(e.inputTokens) + ' in · ' + fmtTokensShort(e.outputTokens) + ' out</span><button type="button" class="btn btn-quiet btn-sm card-open" data-entry="' + esc(e.id) + '" aria-label="Open details for entry ' + esc(e.id) + '">Details' + ICON.chevronRight + '</button></div>' +
      '</li>';
  }

  function emptyBlock(icon, title, body, actions, tip) {
    return '<div class="empty">' +
      '<span class="empty-ico" aria-hidden="true">' + icon + '</span>' +
      '<h3 class="empty-title">' + title + '</h3>' +
      '<p class="empty-body">' + body + '</p>' +
      (tip ? '<p class="empty-tip">' + tip + '</p>' : '') +
      '<div class="empty-actions">' + actions + '</div>' +
      '</div>';
  }

  function renderLog(focusAfter) {
    var pe = periodEntries();
    var filtered = filterLog(pe);
    var sorted = sortLog(filtered);
    var shown = sorted.slice(0, state.visible);
    var pName = periodLabel(state.period);
    var summary = $('log-summary'), body = $('log-body');
    var filtersOn = hasLogFilters();
    $('clear-filters').hidden = !filtersOn;
    $('export-csv').disabled = sorted.length === 0;

    if (state.scenario === 'empty') {
      summary.textContent = 'Empty ledger: no entries yet';
    } else if (pe.length === 0) {
      summary.textContent = 'No entries in ' + pName;
    } else if (filtered.length === 0) {
      summary.textContent = '0 of ' + fmtInt(pe.length) + ' entries match in ' + pName;
    } else {
      summary.innerHTML = 'Showing <span class="num">' + fmtInt(shown.length) + '</span> of <span class="num">' + fmtInt(sorted.length) + '</span> ' + (sorted.length === 1 ? 'entry' : 'entries') +
        (filtersOn ? ' (filtered from ' + fmtInt(pe.length) + ')' : '') + ' in ' + esc(pName) + ' · ' + esc(SORT_LABEL[state.sort]);
    }

    if (state.scenario === 'empty') {
      body.innerHTML = emptyBlock(ICON.inbox, 'No API entries yet',
        'This is what the public ledger shows before the first call. When a request comes in through the Kleen API, its model, tokens, energy, water, CO2 and cost will show here. No login is needed to view it.',
        '<button type="button" class="btn btn-primary btn-sm" data-action="sample-ledger">Show the sample ledger</button><a class="btn btn-quiet btn-sm" href="/kleen/mockup/method/">Read the method</a>',
        'A new ledger has 0 kg entered, 0 kg paid off and 0 kg outstanding.');
      return;
    }
    if (pe.length === 0) {
      body.innerHTML = emptyBlock(ICON.inbox, 'No API entries in ' + esc(pName) + ' yet',
        'No API calls came in during this period. Pick another period, or view all time to see the demo ledger.',
        '<button type="button" class="btn btn-primary btn-sm" data-action="all-time">View all time</button><a class="btn btn-quiet btn-sm" href="/kleen/mockup/method/">Read the method</a>', '');
      return;
    }
    if (filtered.length === 0) {
      body.innerHTML = emptyBlock(ICON.filter, 'No entries match these filters',
        'No entries in ' + esc(pName) + ' match the current status, model and endpoint filters. Reset the filters or widen the period.',
        '<button type="button" class="btn btn-primary btn-sm" data-action="reset-filters">Reset filters</button>', '');
      return;
    }

    var html = '<div class="table-wrap"><table class="log-table">' +
      '<caption class="sr-only">API entries across all accounts for ' + esc(pName) + ', demo data. Each row opens a detail panel with ranges and sources.</caption>' +
      '<thead><tr><th scope="col">Date</th><th scope="col">Key / app</th><th scope="col">Endpoint / model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Cost</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Details</span></th></tr></thead>' +
      '<tbody>' + shown.map(tableRow).join('') + '</tbody></table></div>';
    html += '<ul class="log-cards">' + shown.map(cardRow).join('') + '</ul>';
    var left = sorted.length - shown.length;
    if (left > 0) {
      var step = Math.min(PAGE, left);
      html += '<div class="more-row"><button type="button" class="btn btn-secondary btn-sm" data-action="more">Show ' + step + ' more</button><span class="more-note"><span class="num">' + fmtInt(left) + '</span> more ' + (left === 1 ? 'entry' : 'entries') + ' in this view</span></div>';
    } else if (sorted.length > PAGE) {
      html += '<div class="more-row"><span class="more-note">All <span class="num">' + fmtInt(sorted.length) + '</span> entries in this view are shown.</span></div>';
    }
    body.innerHTML = html;
    if (focusAfter === 'more') {
      var next = body.querySelector('[data-action="more"]');
      if (next) next.focus(); else $('log-title').focus();
    }
  }

  /* ============================================================ render: payments */
  function fmtKgAlloc(kg) {
    if (kg > 0 && kg * 1000 < 1) return '<1 g';
    return fmtKgCov(kg);
  }
  function sumBy(list, fn) { return list.reduce(function (s, x) { return s + fn(x); }, 0); }

  function renderPayments() {
    var ps = periodPayments().slice().sort(function (a, b) { return a.ts < b.ts ? 1 : (a.ts > b.ts ? -1 : 0); });
    var paid = ps.filter(function (p) { return p.status === 'paid'; });
    var proc = ps.filter(function (p) { return p.status === 'processing'; });
    var fail = ps.filter(function (p) { return p.status === 'failed'; });
    var pName = periodLabel(state.period);

    var strip = '';
    strip += '<div class="paytot"><span class="paytot-k">Paid</span><span class="paytot-v is-paid">' + fmtCostExact(sumBy(paid, function (p) { return p.amountUsd; })) + '</span><span class="paytot-s"><span class="num">' + paid.length + '</span> ' + (paid.length === 1 ? 'payment' : 'payments') + ' · <span class="num">' + fmtKg(sumBy(paid, function (p) { return p.kg; })) + '</span> bought</span></div>';
    strip += '<div class="paytot"><span class="paytot-k">Processing</span><span class="paytot-v is-proc">' + fmtCostExact(sumBy(proc, function (p) { return p.amountUsd; })) + '</span><span class="paytot-s"><span class="num">' + proc.length + '</span> ' + (proc.length === 1 ? 'payment' : 'payments') + ' · <span class="num">' + fmtKg(sumBy(proc, function (p) { return p.kg; })) + '</span> pending</span></div>';
    strip += '<div class="paytot"><span class="paytot-k">Failed</span><span class="paytot-v is-failed">' + fmtCostExact(sumBy(fail, function (p) { return p.amountUsd; })) + '</span><span class="paytot-s"><span class="num">' + fail.length + '</span> ' + (fail.length === 1 ? 'payment' : 'payments') + ' · not charged</span></div>';
    strip += '<div class="paytot"><span class="paytot-k">Price per tonne</span><span class="paytot-v">$12 – $20</span><span class="paytot-s">Value $12 · Impact Lite $16 · Impact $20. No platform fee.</span></div>';
    $('pay-summary').innerHTML = strip;

    var listEl = $('pay-list'), emptyEl = $('pay-empty');
    $('export-payments').disabled = ps.length === 0;
    if (ps.length === 0) {
      listEl.innerHTML = '';
      emptyEl.hidden = false;
      if (state.scenario === 'empty') {
        emptyEl.innerHTML = emptyBlock(ICON.receipt, 'No payments yet',
          'When credits are bought, each payment will list its portfolio, kilograms, price per tonne, amount, status, covered entries and a receipt. This mockup takes no live payments.',
          '<a class="btn btn-secondary btn-sm" href="/kleen/mockup/carbon/credits/">How credits will work</a>', '');
      } else {
        emptyEl.innerHTML = emptyBlock(ICON.receipt, 'No payments in ' + esc(pName),
          'No credits were bought in this period, so nothing is paid off here. Pick another period to see the demo payments.',
          '<button type="button" class="btn btn-primary btn-sm" data-action="all-time">View all time</button>', '');
      }
      return;
    }
    emptyEl.hidden = true;
    listEl.innerHTML = ps.map(payCard).join('');
  }

  function payCard(p) {
    var covers = p.covers || [];
    var covKg = sumBy(covers, function (c) { return c.kg; });
    var chips = covers.map(function (c) {
      return '<button type="button" class="entry-chip" data-entry="' + esc(c.id) + '" aria-label="Open entry ' + esc(c.id) + ', ' + esc(fmtKgAlloc(c.kg)) + ' covered by this payment"><span class="chip-id num">' + esc(c.id) + '</span><span class="chip-kg num">' + esc(fmtKgAlloc(c.kg)) + '</span></button>';
    }).join('');
    var covHtml;
    if (p.status === 'failed') {
      covHtml = '<p class="covers-none">No entries covered. This payment failed, nothing was charged, and no credits were counted.</p>';
    } else {
      var note = p.status === 'processing'
        ? 'Allocated to these entries while the payment processes. Not counted as paid off yet.'
        : 'Oldest entries first. Settled kg count as paid off.';
      covHtml = '<p class="covers-k">Covers <span class="num">' + covers.length + '</span> ' + (covers.length === 1 ? 'entry' : 'entries') + ' · <span class="num">' + fmtKg(covKg) + '</span> allocated. <span class="muted">' + note + '</span></p><div class="chips">' + chips + '</div>';
    }
    var foot;
    if (p.status === 'paid') {
      foot = '<button type="button" class="btn btn-secondary btn-sm" data-receipt="' + esc(p.id) + '">' + ICON.receipt + 'View demo receipt</button><span class="pay-foot-note">Receipt ' + esc(p.receiptId) + '. Demo record, no live payment.</span>';
    } else if (p.status === 'processing') {
      foot = '<button type="button" class="btn btn-secondary btn-sm" type="button" disabled>' + ICON.receipt + 'Receipt pending</button><span class="pay-foot-note">Payment is processing. Credits stay Pending until it settles.</span>';
    } else {
      foot = '<button type="button" class="btn btn-secondary btn-sm" type="button" disabled>' + ICON.receipt + 'No receipt</button><span class="pay-foot-note">Failed payment. Nothing was charged.</span>';
    }
    return '<article class="pay-card" aria-label="Payment ' + esc(p.id) + '">' +
      '<header class="pay-top"><div><p class="pay-id"><span class="num">' + esc(p.id) + '</span><span class="pill ' + PAY_CLASS[p.status] + '"><span class="dot" aria-hidden="true"></span>' + PAY_LABEL[p.status] + '</span></p><p class="pay-date num">' + fmtDateTime(p.ts) + '</p></div>' +
      '<div class="pay-amt"><span class="pay-amt-v">' + fmtCostExact(p.amountUsd) + '</span><span class="pay-amt-k">amount</span></div></header>' +
      '<dl class="pay-facts">' +
        '<div><dt>Portfolio</dt><dd>' + esc(p.portfolioName) + '</dd></div>' +
        '<div><dt>Bought</dt><dd class="num">' + fmtKg(p.kg) + ' <span class="muted">(' + fmtFixed(p.tonnes, 2) + ' t)</span></dd></div>' +
        '<div><dt>Price per tonne</dt><dd class="num">' + fmtCostExact(p.pricePerTonne) + '</dd></div>' +
        '<div><dt>Provider</dt><dd>' + esc(p.provider) + ' <span class="muted">' + esc(p.providerStatus) + '</span></dd></div>' +
      '</dl>' +
      '<div class="pay-covers">' + covHtml + '</div>' +
      '<footer class="pay-foot">' + foot + '</footer>' +
      '</article>';
  }

  /* ============================================================ drawer: shared */
  var drawer = $('drawer'), backdrop = $('drawer-backdrop'), lastFocus = null;
  function openDrawer(shellHtml, invoker) {
    if (drawer.hidden) lastFocus = invoker || document.activeElement;
    drawer.innerHTML = shellHtml;
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.classList.add('drawer-open');
    drawer.scrollTop = 0;
    var closeBtn = drawer.querySelector('[data-close-drawer]');
    if (closeBtn) closeBtn.focus();
  }
  function closeDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove('drawer-open');
    if (lastFocus && document.contains(lastFocus)) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }
  function drawerShell(kicker, title, bodyHtml) {
    return '<div class="drawer-in">' +
      '<header class="drawer-head"><div class="drawer-head-main"><p class="drawer-kicker">' + kicker + '</p><h2 class="drawer-title" id="drawer-title">' + title + '</h2></div>' +
      '<button type="button" class="btn btn-quiet btn-icon drawer-close" data-close-drawer aria-label="Close panel">' + ICON.close + '</button></header>' +
      '<div class="drawer-body">' + bodyHtml + '</div></div>';
  }
  function shortPublisher(publisher) {
    return String(publisher || '').replace(/\s*\([^)]*\)/g, '').split(',')[0].split(' / ')[0].trim();
  }
  function sourceChip(id) {
    var s = DATA.sources[id];
    if (!s) return '';
    var label = shortPublisher(s.publisher || s.title);
    var tip = s.title + ' · ' + (s.publisher || '') + (s.date ? ' · ' + s.date : '');
    return '<a class="src-chip" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" title="' + esc(tip) + '">' + esc(label) + ICON.external + '</a>';
  }
  function figBlock(name, f, eq, formula, srcIds, extraHead) {
    var seenIds = [], seenLabels = [], chips = '';
    (srcIds || []).forEach(function (id) {
      if (seenIds.indexOf(id) >= 0) return;
      seenIds.push(id);
      var s = DATA.sources[id];
      if (!s) return;
      var label = shortPublisher(s.publisher || s.title);
      if (seenLabels.indexOf(label) >= 0) return;
      seenLabels.push(label);
      chips += sourceChip(id);
    });
    return '<section class="fig">' +
      '<div class="fig-head"><h3 class="fig-name">' + name + '</h3>' + (extraHead || (eq ? '<span class="fig-eq">' + eq + '</span>' : '')) + '</div>' +
      '<div class="fig-range">' +
        '<div class="fr-cell"><span class="fr-k">Low</span><span class="fr-v">' + f.low + '</span></div>' +
        '<div class="fr-cell fr-mid"><span class="fr-k">Mid</span><span class="fr-v">' + f.main + '</span></div>' +
        '<div class="fr-cell"><span class="fr-k">High</span><span class="fr-v">' + f.high + '</span></div>' +
      '</div>' +
      '<p class="fig-formula">' + formula + '</p>' +
      (chips ? '<div class="fig-src"><span class="fig-src-k">Sources</span>' + chips + '</div>' : '') +
      '</section>';
  }
  function fmtKgCov(kg) {
    if (!kg) return '0 g';
    if (kg < 1) return fmtInt(kg * 1000) + ' g';
    if (Math.abs(kg - Math.round(kg)) < 0.005) return fmtInt(kg) + ' kg';
    return fmtFixed(kg, 2) + ' kg';
  }
  function factRow(k, vHtml) { return '<div class="d-fact"><dt>' + k + '</dt><dd>' + vHtml + '</dd></div>'; }

  /* ============================================================ drawer: entry details */
  function openEntry(id, invoker) {
    var e = findEntry(id);
    if (!e) return;
    var en = fmtEnergy(e.energyWh), wa = fmtWater(e.totalWaterMl), co = fmtCo2(e.co2G);
    var co2Kg = e.co2G.mid / 1000;
    var paid = Math.min(e.paidKg, co2Kg);
    var pend = Math.min(e.pendingKg, Math.max(0, co2Kg - paid));
    var un = Math.max(0, co2Kg - paid - pend);
    var covPct = function (x) { return co2Kg > 0 ? Math.max(0, Math.min(100, (x / co2Kg) * 100)) : 0; };

    var top = '<div class="d-top"><span class="pill ' + STATUS_CLASS[e.status] + '"><span class="dot" aria-hidden="true"></span>' + STATUS_LABEL[e.status] + '</span><span class="d-date">' + fmtDateTime(e.ts) + '</span>' + (e.added ? '<span class="pill pill-demo">Added in this demo</span>' : '') + '</div>';

    var facts = '<dl class="d-facts">' +
      factRow('Account', esc(acctName(e.account)) + ' <span class="muted">(anonymized)</span>') +
      factRow('Model', esc(e.modelName) + ' <span class="muted">· ' + esc(e.vendor) + '</span>') +
      factRow('Endpoint', esc(ENDPOINT_LABEL[e.endpoint]) + (e.rows > 1 ? ' <span class="muted">· ' + fmtInt(e.rows) + ' requests</span>' : ' <span class="muted">· 1 request</span>')) +
      factRow('Tokens', '<span class="num">' + fmtInt(e.tokens) + '</span> <span class="muted">(' + fmtInt(e.inputTokens) + ' in, ' + fmtInt(e.outputTokens) + ' out)</span>') +
      factRow('Confidence', '<span class="muted">' + esc(e.confidence.charAt(0).toUpperCase() + e.confidence.slice(1)) + ' · ' + esc(e.regionCount) + ' possible regions</span>') +
      '</dl>';

    var eqEn = '≈ <span class="num">' + fmtEq(bulbHours(e.energyWh.mid)) + '</span> h of an 8 W LED bulb (mid)';
    var eqWa = '≈ <span class="num">' + fmtEq(bottles(e.totalWaterMl.mid)) + '</span> bottles of 500 mL (mid)';
    var eqCo = '≈ <span class="num">' + fmtEq(miles(e.co2G.mid)) + '</span> mi in a 2026 Honda Pilot (mid)';
    var figEn = figBlock('Electricity', en, eqEn,
      'Total energy = IT energy × PUE. IT energy mid: <span class="num">' + fmtEnergy(e.itEnergyWh).main + '</span>. Per-token energy × tokens, then data centre overhead.', e.sources.energy);
    var figWa = figBlock('Water', wa, eqWa,
      'On-site cooling water + water used to make the electricity. Mid: <span class="num">' + fmtWater(e.directWaterMl).main + '</span> direct + <span class="num">' + fmtWater(e.indirectWaterMl).main + '</span> indirect.', e.sources.water);
    var figCo = figBlock('CO2', co, eqCo,
      'Total energy (Wh) × grid carbon (g/kWh) ÷ 1000. Range includes model energy, PUE and grid carbon multipliers.', e.sources.co2);
    var figCost = '<section class="fig"><div class="fig-head"><h3 class="fig-name">API cost</h3><span class="fig-cost num">' + fmtCost(e.costUsd) + '</span></div>' +
      '<p class="fig-formula">Cost = input tokens ÷ 1M × <span class="num">$' + fmtFixed(e.rateCard.inputPerM, 2) + '</span> + output tokens ÷ 1M × <span class="num">$' + fmtFixed(e.rateCard.outputPerM, 2) + '</span>. No range: the rate is fixed. Uses the demo rate card, a sample rate, not a provider quote.</p>' +
      '<div class="fig-src"><span class="fig-src-k">Source</span><span class="src-chip is-static">Demo rate card</span></div></section>';

    var covPays = [];
    payments.forEach(function (p) {
      if (p.status === 'failed') return;
      (p.covers || []).forEach(function (c) { if (c.id === e.id) covPays.push({ pay: p, kg: c.kg }); });
    });
    covPays.sort(function (a, b) { return a.pay.ts < b.pay.ts ? -1 : (a.pay.ts > b.pay.ts ? 1 : 0); });
    var payParts = covPays.map(function (x) {
      var p = x.pay;
      if (p.status === 'paid') {
        var whole = paid >= co2Kg - 0.0001;
        return (whole ? 'Covered by ' : 'Partly covered by ') + '<button type="button" class="linkbtn" data-receipt="' + esc(p.id) + '">' + esc(p.id) + '</button> (' + esc(p.portfolioName) + ', demo receipt, ' + fmtKgCov(x.kg) + ').';
      }
      return '<span class="num">' + fmtKgCov(x.kg) + '</span> is allocated to <span class="num">' + esc(p.id) + '</span> (' + esc(p.portfolioName) + ', processing).';
    });
    var restNote;
    if (un > 0.0001) {
      restNote = covPays.length ? 'The rest, <span class="num">' + fmtKgCov(un) + '</span>, stays in outstanding.' : 'No payment covers this entry yet. It stays in outstanding.';
    } else if (pend > 0.0001) {
      restNote = 'Not counted as paid off until the processing payment settles.';
    } else {
      restNote = 'Fully covered by settled credits.';
    }
    var coverage = '<section class="d-sec">' +
      '<h3 class="d-h">Coverage</h3>' +
      '<div class="cov-bar" role="img" aria-label="' + fmtDec(covPct(paid), 1) + '% paid, ' + fmtDec(covPct(pend), 1) + '% pending, ' + fmtDec(covPct(un), 1) + '% unpaid">' +
        (paid > 0 ? '<span class="cov-paid" style="width:' + covPct(paid).toFixed(3) + '%"></span>' : '') +
        (pend > 0 ? '<span class="cov-pending" style="width:' + covPct(pend).toFixed(3) + '%"></span>' : '') +
      '</div>' +
      '<p class="cov-line"><span>Paid <span class="num">' + fmtKgCov(paid) + '</span></span><span>Pending <span class="num">' + fmtKgCov(pend) + '</span></span><span>Unpaid <span class="num">' + fmtKgCov(un) + '</span></span><span>Total <span class="num">' + fmtKgCov(co2Kg) + '</span></span></p>' +
      '<p class="d-note">' + (payParts.length ? payParts.join(' ') + ' ' : '') + restNote + '</p>' +
      '</section>';

    var regs = (e.regions || []).map(function (r) {
      return '<li class="reg-i"><span class="reg-main"><span class="reg-name">' + esc(r.name) + ', ' + esc(r.country) + '</span><span class="reg-meta">' + esc(r.operator) + ' · confidence ' + esc(r.confidence) + '</span></span><span class="reg-share">' + fmtFixed(r.share, 1) + '%</span></li>';
    }).join('');
    var regions = '<section class="d-sec">' +
      '<h3 class="d-h">Likely regions</h3>' +
      (regs ? '<ul class="reg-list">' + regs + '</ul>' : '') +
      '<p class="d-note">Top ' + (e.regions || []).length + ' of ' + e.regionCount + ' possible regions in the route, largest share first. Routes and shares are likely and assumed, not reported by the provider.</p>' +
      '</section>';

    var allIds = (e.engineSources && e.engineSources.length) ? e.engineSources : Object.keys(DATA.sources).filter(function (id) {
      var s = e.sources || {};
      return (s.energy || []).indexOf(id) >= 0 || (s.water || []).indexOf(id) >= 0 || (s.co2 || []).indexOf(id) >= 0;
    });
    var srcItems = allIds.map(function (id) {
      var s = DATA.sources[id];
      if (!s) return '';
      return '<li class="src-li"><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + '</a><span class="src-meta">' + esc(s.publisher) + (s.date ? ' · ' + esc(s.date) : '') + '</span></li>';
    }).join('');
    var noteItems = (e.notes || []).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    var allSrc = '<details class="all-src"><summary><span>All sources and notes for this entry (<span class="num">' + allIds.length + '</span> sources)</span><svg class="sum-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>' +
      '<ul class="src-list">' + srcItems + '</ul>' +
      (noteItems ? '<ul class="note-list">' + noteItems + '</ul>' : '') +
      '</details>';

    var body = top + facts +
      '<section class="d-sec"><h3 class="d-h">Range and source for each figure</h3><p class="d-note">Each footprint value is low, mid and high from the Kleen engine. Mid is the base. Sources open in a new tab.</p>' + figEn + figWa + figCo + figCost + '</section>' +
      coverage + regions + allSrc +
      '<div class="drawer-foot"><button type="button" class="btn btn-secondary btn-sm" data-close-drawer>Close</button><span class="pay-foot-note">Entry ' + esc(e.id) + ' is demo data.</span></div>';
    openDrawer(drawerShell('API entry · Demo data', e.id, body), invoker);
  }

  /* ============================================================ drawer: demo receipt */
  function openReceipt(paymentId, invoker) {
    var p = findPayment(paymentId);
    if (!p || p.status !== 'paid') return;
    var covers = p.covers || [];
    var rows = covers.map(function (c) {
      var e = findEntry(c.id);
      return '<li><button type="button" class="rc-item" data-entry="' + esc(c.id) + '" aria-label="Open entry ' + esc(c.id) + '"><span class="rc-main"><span class="rc-id">' + esc(c.id) + '</span><span class="rc-model">' + esc(e ? e.modelName : '') + ' · ' + esc(e ? fmtDate(e.ts) : '') + '</span></span><span class="rc-kg">' + fmtKgAlloc(c.kg) + '</span></button></li>';
    }).join('');
    var cert = 'DEMO-CERT-' + String(p.id).slice(-4);
    var factRows = [
      ['Provider', esc(p.provider) + ' <span class="muted">(planned, backup Carbonmark)</span>'],
      ['Portfolio', esc(p.portfolioName) + ' <span class="muted">· ' + fmtCostExact(p.pricePerTonne) + ' per tonne</span>'],
      ['Credits bought', '<span class="num">' + fmtKg(p.kg) + '</span> <span class="muted">(' + fmtFixed(p.tonnes, 2) + ' t)</span>'],
      ['Price per tonne', '<span class="num">' + fmtCostExact(p.pricePerTonne) + '</span>'],
      ['Amount', '<span class="num">' + fmtCostExact(p.amountUsd) + '</span>'],
      ['Platform fee', '<span class="num">$0.00</span>'],
      ['Paid on', fmtDateTime(p.ts)],
      ['Payment method', 'Demo checkout <span class="muted">(no live payments)</span>'],
      ['Receipt ID', '<span class="num">' + esc(p.receiptId) + '</span>'],
      ['Certificate', '<span class="num">' + esc(cert) + '</span> <span class="muted">(sample)</span>']
    ].map(function (r) { return factRow(r[0], r[1]); }).join('');

    var body = '<div class="d-top"><span class="pill st-paid"><span class="dot" aria-hidden="true"></span>Paid</span><span class="d-date">' + fmtDateTime(p.ts) + '</span><span class="pill pill-demo">Demo receipt</span></div>' +
      '<p class="notice">Demo receipt. This is sample data. No live payment was taken and no credits were retired.</p>' +
      '<dl class="d-facts">' + factRows + '</dl>' +
      '<section class="d-sec"><h3 class="d-h">Entries covered</h3>' +
        '<ul class="rc-list">' + rows + '</ul>' +
        '<div class="rc-total"><span>Total allocated · oldest entries first</span><span class="num">' + fmtKg(sumBy(covers, function (c) { return c.kg; })) + '</span></div>' +
      '</section>' +
      '<p class="d-note">A real receipt and certificate would come from ' + esc(p.provider) + ' after the credits are retired, with the provider\'s retirement reference. ' + esc(p.provider) + ' is the planned provider and no credits are sold today. Select an entry above to open its detail panel.</p>' +
      '<div class="drawer-foot"><button type="button" class="btn btn-primary btn-sm" data-download-receipt="' + esc(p.id) + '">' + ICON.download + 'Download demo receipt (.txt)</button><button type="button" class="btn btn-secondary btn-sm" data-close-drawer>Close</button></div>';
    openDrawer(drawerShell('Payment · ' + p.provider + ' (planned)', p.id, body), invoker);
  }

  /* ============================================================ downloads + CSV */
  function triggerDownload(filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename; a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); URL.revokeObjectURL(url); }, 500);
  }
  function csvCell(v) {
    var s = v == null ? '' : String(v);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function csvRow(arr) { return arr.map(csvCell).join(','); }
  function csvNum(v, d) { return Number(v).toFixed(d).replace(/\.?0+$/, '') || '0'; }

  function exportEntries() {
    var rows = sortLog(filterLog(periodEntries()));
    if (!rows.length) { announce('No entries to export.'); return; }
    var head = ['entry_id', 'timestamp_utc', 'data_status', 'account_kind', 'account_label', 'endpoint', 'batch_rows', 'model_id', 'model', 'vendor', 'input_tokens', 'output_tokens', 'total_tokens', 'energy_wh_low', 'energy_wh_mid', 'energy_wh_high', 'water_ml_low', 'water_ml_mid', 'water_ml_high', 'co2_g_low', 'co2_g_mid', 'co2_g_high', 'cost_usd', 'cost_basis', 'status', 'paid_kg', 'pending_kg', 'unpaid_kg', 'confidence', 'possible_regions', 'source_ids'];
    var lines = [csvRow(head)];
    rows.forEach(function (e) {
      var co2Kg = e.co2G.mid / 1000;
      var un = Math.max(0, co2Kg - e.paidKg - e.pendingKg);
      lines.push(csvRow([
        e.id, e.ts, 'demo', e.account.kind, e.account.label, ENDPOINT_LABEL[e.endpoint], e.rows, e.model, e.modelName, e.vendor,
        e.inputTokens, e.outputTokens, e.tokens,
        csvNum(e.energyWh.low, 4), csvNum(e.energyWh.mid, 4), csvNum(e.energyWh.high, 4),
        csvNum(e.totalWaterMl.low, 4), csvNum(e.totalWaterMl.mid, 4), csvNum(e.totalWaterMl.high, 4),
        csvNum(e.co2G.low, 4), csvNum(e.co2G.mid, 4), csvNum(e.co2G.high, 4),
        csvNum(e.costUsd, 6), 'demo rate card: 0.25 USD per 1M input tokens, 1.00 USD per 1M output tokens',
        STATUS_LABEL[e.status], csvNum(e.paidKg, 4), csvNum(e.pendingKg, 4), csvNum(un, 4), e.confidence, e.regionCount, (e.engineSources || []).join(' ')
      ]));
    });
    var name = 'kleen-carbon-ledger-demo-' + state.period + '.csv';
    triggerDownload(name, '\uFEFF' + lines.join('\r\n') + '\r\n', 'text/csv;charset=utf-8');
    announce('Exported ' + rows.length + ' demo ' + (rows.length === 1 ? 'entry' : 'entries') + ' to ' + name + '.');
  }

  function exportPayments() {
    var ps = periodPayments().slice().sort(function (a, b) { return a.ts < b.ts ? 1 : (a.ts > b.ts ? -1 : 0); });
    if (!ps.length) { announce('No payments to export.'); return; }
    var head = ['payment_id', 'timestamp_utc', 'data_status', 'provider', 'provider_status', 'portfolio', 'price_per_tonne_usd', 'kg_bought', 'tonnes_bought', 'amount_usd', 'platform_fee_usd', 'status', 'receipt_id', 'certificate_id', 'covered_entries', 'covered_kg'];
    var lines = [csvRow(head)];
    ps.forEach(function (p) {
      var covers = p.covers || [];
      lines.push(csvRow([
        p.id, p.ts, 'demo', p.provider, p.providerStatus, p.portfolioName, p.pricePerTonne, p.kg, csvNum(p.tonnes, 4), p.amountUsd.toFixed(2), '0.00', PAY_LABEL[p.status],
        p.receiptId || '', p.receiptId ? 'DEMO-CERT-' + String(p.id).slice(-4) : '',
        covers.length ? covers.map(function (c) { return c.id + ':' + csvNum(c.kg, 4); }).join(' ') : 'none',
        csvNum(sumBy(covers, function (c) { return c.kg; }), 4)
      ]));
    });
    var name = 'kleen-carbon-ledger-payments-demo-' + state.period + '.csv';
    triggerDownload(name, '\uFEFF' + lines.join('\r\n') + '\r\n', 'text/csv;charset=utf-8');
    announce('Exported ' + ps.length + ' demo ' + (ps.length === 1 ? 'payment' : 'payments') + ' to ' + name + '.');
  }

  function downloadReceipt(paymentId) {
    var p = findPayment(paymentId);
    if (!p || p.status !== 'paid') return;
    var covers = p.covers || [];
    var lines = [];
    lines.push('KLEEN DEMO RECEIPT (SAMPLE DATA)');
    lines.push('No live payment was taken. No credits were retired.');
    lines.push('');
    lines.push('Receipt: ' + p.receiptId);
    lines.push('Certificate: DEMO-CERT-' + String(p.id).slice(-4) + ' (sample)');
    lines.push('Payment: ' + p.id);
    lines.push('Status: ' + PAY_LABEL[p.status]);
    lines.push('Date: ' + fmtDateTime(p.ts));
    lines.push('');
    lines.push('Provider: ' + p.provider + ' (planned, backup Carbonmark)');
    lines.push('Portfolio: ' + p.portfolioName);
    lines.push('Credits bought: ' + fmtKg(p.kg) + ' (' + fmtFixed(p.tonnes, 2) + ' t)');
    lines.push('Price per tonne: ' + fmtCostExact(p.pricePerTonne));
    lines.push('Amount: ' + fmtCostExact(p.amountUsd));
    lines.push('Platform fee: $0.00');
    lines.push('Payment method: Demo checkout (no live payments)');
    lines.push('');
    lines.push('Entries covered (oldest first):');
    covers.forEach(function (c) {
      var e = findEntry(c.id);
      lines.push('- ' + c.id + ' | ' + (e ? e.modelName : '') + ' | ' + (e ? fmtDate(e.ts) : '') + ' | ' + fmtKgAlloc(c.kg));
    });
    lines.push('Total allocated: ' + fmtKg(sumBy(covers, function (c) { return c.kg; })));
    lines.push('');
    lines.push('Kleen global carbon ledger mockup. Demo data only.');
    var name = 'kleen-demo-receipt-' + p.id + '.txt';
    triggerDownload(name, lines.join('\r\n') + '\r\n', 'text/plain;charset=utf-8');
    announce('Downloaded demo receipt for ' + p.id + '.');
  }

  /* ============================================================ controls, events, init */
  var liveTimer = 0;
  function announce(text) {
    var el = $('live-status');
    if (!el) return;
    el.textContent = '';
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () { el.textContent = text; }, 40);
  }

  function buildPeriodOptions() {
    var html = '';
    PERIODS.forEach(function (p) {
      if (!p.group) html += '<option value="' + p.value + '">' + esc(p.label) + '</option>';
    });
    ['Year', 'Month'].forEach(function (g) {
      html += '<optgroup label="' + g + 's">';
      PERIODS.forEach(function (p) {
        if (p.group === g) html += '<option value="' + p.value + '">' + esc(p.label) + '</option>';
      });
      html += '</optgroup>';
    });
    $('period-top').innerHTML = html;
    $('f-period').innerHTML = html;
  }

  function buildModelOptions() {
    var map = {};
    entries.forEach(function (e) { map[e.model] = e.modelName; });
    DATA.incoming.forEach(function (e) { map[e.model] = e.modelName; });
    var ids = Object.keys(map).sort(function (a, b) { return map[a].localeCompare(map[b]); });
    $('f-model').innerHTML = '<option value="all">All models</option>' + ids.map(function (id) {
      return '<option value="' + esc(id) + '">' + esc(map[id]) + '</option>';
    }).join('');
  }

  function syncControls() {
    $('period-top').value = state.period;
    $('f-period').value = state.period;
    $('f-status').value = state.status;
    $('f-model').value = state.model;
    $('f-endpoint').value = state.endpoint;
    $('f-sort').value = state.sort;
    Array.prototype.forEach.call(document.querySelectorAll('[data-scenario]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-scenario') === state.scenario ? 'true' : 'false');
    });
    var addBtn = $('add-call'), left = DATA.incoming.length - state.added;
    addBtn.hidden = state.scenario === 'empty';
    addBtn.disabled = left <= 0;
    var label = $('add-call-label');
    if (label) label.textContent = left <= 0 ? 'All ' + DATA.incoming.length + ' demo calls added' : 'Add demo API call';
    addBtn.setAttribute('title', left <= 0 ? 'All sample calls are already in the log.' : 'Appends one fixed demo API call as an Unpaid entry.');
  }

  function renderAll() {
    renderSummary();
    renderStats();
    renderLog();
    renderPayments();
  }

  function setPeriod(v) {
    if (state.period === v) return;
    state.period = v; state.visible = PAGE;
    syncControls(); renderAll();
    var n = periodEntries().length, np = periodPayments().length;
    announce('Period: ' + periodLabel(v) + '. ' + fmtInt(n) + ' ' + (n === 1 ? 'entry' : 'entries') + ', ' + fmtInt(np) + ' ' + (np === 1 ? 'payment' : 'payments') + '.');
  }

  function setScenario(v) {
    if (v !== 'partial' && v !== 'empty') return;
    if (state.scenario === v) return;
    state.scenario = v; state.visible = PAGE;
    syncControls(); renderAll();
    if (v === 'empty') announce('Empty ledger view selected. No entries and no payments yet.');
    else announce('Sample ledger with partial offset selected. ' + fmtInt(entries.length) + ' entries.');
  }

  function restoreSampleLedger() {
    state.scenario = 'partial';
    if (periodEntries().length === 0) state.period = 'all';
    state.visible = PAGE;
    syncControls(); renderAll();
    var n = periodEntries().length;
    announce('Sample ledger shown. ' + fmtInt(n) + ' entries, partially offset.');
  }

  function resetLogFilters(opts) {
    state.status = 'all'; state.model = 'all'; state.endpoint = 'all'; state.visible = PAGE;
    syncControls(); renderLog();
    var n = filterLog(periodEntries()).length;
    announce('Log filters reset. ' + fmtInt(n) + ' ' + (n === 1 ? 'entry' : 'entries') + ' shown.');
    if (!opts || opts.focus !== false) { var fs = $('f-status'); if (fs) fs.focus(); }
  }

  function afterLogFilterChange() {
    state.visible = PAGE;
    renderLog();
    var n = filterLog(periodEntries()).length;
    announce('Showing ' + fmtInt(n) + ' ' + (n === 1 ? 'entry' : 'entries') + ' in ' + periodLabel(state.period) + '.');
  }

  function addIncoming() {
    if (state.added >= DATA.incoming.length) return;
    if (state.scenario === 'empty') state.scenario = 'partial';
    var tpl = clone(DATA.incoming[state.added]);
    var ms = Date.UTC(2026, 11, 23, 16, 5, 0) + state.added * 11 * 60000;
    tpl.ts = new Date(ms).toISOString().slice(0, 19) + 'Z';
    tpl.id = 'LED-261223-09' + String(state.added + 1).padStart(2, '0');
    tpl.paidKg = 0; tpl.pendingKg = 0; tpl.status = 'unpaid'; tpl.paymentId = null; tpl.paymentStatus = null; tpl.added = true;
    entries.push(tpl);
    state.added += 1;
    var changed = false;
    if (!inPeriod(tpl.ts, state.period)) { state.period = '2026-12'; changed = true; }
    if (state.status !== 'all' && state.status !== tpl.status) { state.status = 'all'; changed = true; }
    if (state.model !== 'all' && state.model !== tpl.model) { state.model = 'all'; changed = true; }
    if (state.endpoint !== 'all' && state.endpoint !== tpl.endpoint) { state.endpoint = 'all'; changed = true; }
    state.visible = changed ? PAGE : state.visible + 1;
    syncControls(); renderAll();
    announce('Demo API call ' + tpl.id + ' added as Unpaid. ' + tpl.modelName + ', ' + fmtTokensShort(tpl.tokens) + ' tokens. Outstanding CO2 went up.');
    if ($('add-call').disabled) { var lt = $('log-title'); if (lt) lt.focus(); }
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!(t instanceof Element)) return;
    var scenarioBtn = t.closest('[data-scenario]');
    if (scenarioBtn) { setScenario(scenarioBtn.getAttribute('data-scenario')); return; }
    if (t.closest('[data-close-drawer]')) { closeDrawer(); return; }
    if (t === backdrop) { closeDrawer(); return; }
    var receiptBtn = t.closest('[data-receipt]');
    if (receiptBtn) { openReceipt(receiptBtn.getAttribute('data-receipt'), receiptBtn); return; }
    var dlBtn = t.closest('[data-download-receipt]');
    if (dlBtn) { downloadReceipt(dlBtn.getAttribute('data-download-receipt')); return; }
    var entryEl = t.closest('[data-entry]');
    if (entryEl) {
      var inv = entryEl.matches('button, a') ? entryEl : (entryEl.querySelector('.row-open') || entryEl);
      openEntry(entryEl.getAttribute('data-entry'), inv);
      return;
    }
    if (t.closest('#add-call')) { addIncoming(); return; }
    if (t.closest('#export-csv')) { exportEntries(); return; }
    if (t.closest('#export-payments')) { exportPayments(); return; }
    if (t.closest('#clear-filters')) { resetLogFilters(); return; }
    var actionEl = t.closest('[data-action]');
    if (actionEl) {
      var action = actionEl.getAttribute('data-action');
      if (action === 'more') { state.visible += PAGE; renderLog('more'); return; }
      if (action === 'reset-filters') { resetLogFilters(); return; }
      if (action === 'all-time') { setPeriod('all'); return; }
      if (action === 'sample-ledger') { restoreSampleLedger(); return; }
    }
  });

  document.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!(t instanceof Element)) return;
    if (t.id === 'period-top' || t.id === 'f-period') { setPeriod(t.value); return; }
    if (t.id === 'f-status') { state.status = t.value; afterLogFilterChange(); return; }
    if (t.id === 'f-model') { state.model = t.value; afterLogFilterChange(); return; }
    if (t.id === 'f-endpoint') { state.endpoint = t.value; afterLogFilterChange(); return; }
    if (t.id === 'f-sort') {
      state.sort = t.value; state.visible = PAGE; renderLog();
      announce('Sorted by ' + SORT_LABEL[state.sort] + '.');
      return;
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (drawer.hidden) return;
    if (ev.key === 'Escape') { ev.preventDefault(); closeDrawer(); return; }
    if (ev.key !== 'Tab') return;
    var nodes = drawer.querySelectorAll('a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])');
    var list = Array.prototype.filter.call(nodes, function (el) { return el.offsetParent !== null; });
    if (!list.length) { ev.preventDefault(); return; }
    var first = list[0], last = list[list.length - 1], active = document.activeElement;
    if (ev.shiftKey) {
      if (active === first || !drawer.contains(active)) { ev.preventDefault(); last.focus(); }
    } else if (active === last || !drawer.contains(active)) {
      ev.preventDefault(); first.focus();
    }
  });

  function init() {
    var lt = $('log-title');
    if (lt && !lt.hasAttribute('tabindex')) lt.setAttribute('tabindex', '-1');
    buildPeriodOptions();
    buildModelOptions();
    syncControls();
    renderAll();
  }
  init();
})();
