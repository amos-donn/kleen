// By-region data explorer. Loaded on demand by the Regions route.
// Numbers come from the same engine estimate as Results, aggregated per region
// with the low-to-high range kept. Geometry is a lazy local Natural Earth asset.
// No static imports: the shell passes formatting and storage helpers in, so the
// initial app chunks keep the same shape and bytes as before this route existed.

const LS_KEY = 'kleen.regions.v1';
const VOL_MAX = 1000000000000;
const METRICS = [['co2', 'CO2'], ['water', 'Water'], ['energy', 'Energy']];
const VIEWS = [['map', 'Map'], ['bar', 'Bar'], ['ranked', 'Ranked']];
const NAME_FIX = { HK: 'Hong Kong' };
const LABEL = { metric: Object.fromEntries(METRICS), view: Object.fromEntries(VIEWS) };

let ctx = null;
let visibleResults, loadSaved, clampHistoryRange;

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function sig(v, n = 3) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return '—';
  if (v === 0) return '0';
  const p = Math.floor(Math.log10(Math.abs(v)));
  const decimals = Math.max(0, Math.min(12, n - 1 - p));
  return Number(v.toFixed(decimals)).toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: 0 });
}
function unitFor(kind, mid) {
  if (kind === 'energy') return mid < 1 ? { unit: 'Wh', factor: 1000 } : { unit: 'kWh', factor: 1 };
  if (kind === 'water') return mid < 1 ? { unit: 'mL', factor: 1000 } : { unit: 'L', factor: 1 };
  if (kind === 'co2') return mid < 1000 ? { unit: 'g', factor: 1 } : { unit: 'kg', factor: 0.001 };
  return { unit: '', factor: 1 };
}
function fetchJsonTimeout(url, opts = {}, ms = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { ...opts, signal: ctrl.signal }).then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  }).finally(() => clearTimeout(timer));
}
let st = loadState();
let geo = null;
let geoPromise = null;
let cssPromise = null;
let base = null;
let model = null;
let selected = null;
let redrawCount = 0;
let volTimer = 0;
let resizeTimer = 0;
let activeSeq = 0;
let listenersAttached = false;
let lastHover = null;

function loadState() {
  const d = { metric: 'co2', view: 'map', inTok: null, outTok: null };
  try {
    const raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      if (METRICS.some((m) => m[0] === raw.metric)) d.metric = raw.metric;
      if (VIEWS.some((v) => v[0] === raw.view)) d.view = raw.view;
      for (const k of ['inTok', 'outTok']) {
        if (typeof raw[k] === 'number' && Number.isFinite(raw[k]) && raw[k] >= 0 && raw[k] <= VOL_MAX) d[k] = raw[k];
      }
    }
  } catch (e) { /* storage blocked or corrupt */ }
  return d;
}
function saveState() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(st)); } catch (e) { /* storage blocked */ }
}

function ensureCss() {
  if (cssPromise) return cssPromise;
  cssPromise = new Promise((resolve) => {
    if (document.querySelector('link[data-rg-css]')) { resolve(); return; }
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = new URL('../assets/explorer.css', import.meta.url).href;
    l.dataset.rgCss = '1';
    l.onload = l.onerror = () => resolve();
    document.head.appendChild(l);
  });
  return cssPromise;
}

function ensureGeo() {
  if (geo) return Promise.resolve(geo);
  if (!geoPromise) {
    geoPromise = fetchJsonTimeout(new URL('../assets/regions-geo.json', import.meta.url), { cache: 'force-cache' }, 8000)
      .then((g) => { geo = g; return g; })
      .catch((err) => { geoPromise = null; throw err; });
  }
  return geoPromise;
}

const zero = () => ({ low: 0, mid: 0, high: 0 });
const add = (a, b) => ({ low: a.low + b.low, mid: a.mid + b.mid, high: a.high + b.high });
const scaleR = (r, k) => ({ low: r.low * k, mid: r.mid * k, high: r.high * k });

function areaFor(id) {
  return (ctx.state.areas || []).find((a) => a.id === id) || null;
}
function regName(code, fallback) {
  return (geo && geo.regions && geo.regions[code] && geo.regions[code].n) || NAME_FIX[code] || fallback || code;
}
function fmtPair(lo, hi) {
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return ['—', '—'];
  let a = sig(lo, 4), b = sig(hi, 4), n = 4;
  while (a === b && lo !== hi && n < 10) { n++; a = sig(lo, n); b = sig(hi, n); }
  return [a, b];
}

async function estimateRows(rows, range) {
  const loc = ctx.state.location || {};
  const ar = loc.area ? areaFor(loc.area) : null;
  const hasC = typeof loc.lat === 'number' && typeof loc.lon === 'number';
  return ctx.engine.estimate({
    rows,
    period: { from: range.from, to: range.to },
    context: {
      accountCountry: loc.country || null,
      area: ar ? ar.id : null,
      areaLabel: ar ? ar.site : (loc.country ? `${loc.country} (no area set)` : null),
      lat: hasC ? loc.lat : null,
      lon: hasC ? loc.lon : null,
      locationSource: loc.source || null,
    },
  });
}

async function loadBase() {
  const account = ctx.getAccount();
  let savedRec = null;
  if (ctx.state.openResultId) {
    const rec = visibleResults(account, loadSaved()).find((r) => r.id === ctx.state.openResultId);
    if (rec) savedRec = rec; else ctx.state.openResultId = null;
  }
  if (savedRec) {
    return { result: savedRec.result, range: savedRec.range, saved: savedRec, rows: null };
  }
  const pr = ctx.periodRange();
  const range = clampHistoryRange(account, pr.from, pr.to);
  const rows = ctx.buildRows(range);
  if (!rows.length) return { empty: true, range };
  const result = await estimateRows(rows, range);
  return { result, range, saved: null, rows };
}

function baseTokens() {
  const t = (base && base.result && base.result.totals && base.result.totals.tokens) || { in: 0, out: 0 };
  return { in: Number(t.in) || 0, out: Number(t.out) || 0 };
}
function effVolume() {
  const bt = baseTokens();
  return { in: st.inTok == null ? bt.in : st.inTok, out: st.outTok == null ? bt.out : st.outTok };
}

function scaleResult(res, f) {
  const t = res.totals;
  const w = t.water || {};
  return {
    ...res,
    totals: {
      ...t,
      tokens: { ...t.tokens, in: (t.tokens.in || 0) * f, out: (t.tokens.out || 0) * f },
      energy: scaleR(t.energy, f),
      co2: scaleR(t.co2, f),
      water: {
        ...w,
        total: scaleR(w.total, f),
        direct: w.direct ? scaleR(w.direct, f) : w.direct,
        indirect: w.indirect ? scaleR(w.indirect, f) : w.indirect,
      },
    },
    centers: (res.centers || []).map((c) => ({
      ...c, energy: scaleR(c.energy, f), water: scaleR(c.water, f), co2: scaleR(c.co2, f),
    })),
  };
}

async function computeResult(eff) {
  const bt = baseTokens();
  if (eff.in === bt.in && eff.out === bt.out) return base.result;
  if (!base.saved && base.rows && base.rows.length) {
    const both = bt.in > 0 && bt.out > 0;
    const mix = bt.in + bt.out > 0 ? (eff.in + eff.out) / (bt.in + bt.out) : 1;
    const fin = both ? eff.in / bt.in : mix;
    const fout = both ? eff.out / bt.out : mix;
    const rows = base.rows
      .map((r) => ({ ...r, inputTokens: (r.inputTokens || 0) * fin, outputTokens: (r.outputTokens || 0) * fout }))
      .filter((r) => (r.inputTokens || 0) + (r.outputTokens || 0) > 0);
    if (rows.length) return estimateRows(rows, base.range);
  }
  const total = bt.in + bt.out;
  const f = total > 0 ? (eff.in + eff.out) / total : 1;
  return scaleResult(base.result, f);
}

function buildModel(result) {
  const byCode = new Map();
  for (const c of result.centers || []) {
    const ar = areaFor(c.id);
    const code = ar && ar.countryCode;
    if (!code) continue;
    let r = byCode.get(code);
    if (!r) {
      r = { code, fallbackName: (ar && ar.country) || code, centers: 0, energy: zero(), water: zero(), co2: zero() };
      byCode.set(code, r);
    }
    r.centers++;
    r.energy = add(r.energy, c.energy);
    r.water = add(r.water, c.water);
    r.co2 = add(r.co2, c.co2);
  }
  return { byCode, result };
}

function viewData(metric) {
  const res = model.result;
  const range = metric === 'water' ? res.totals.water.total : res.totals[metric];
  const u = unitFor(metric, range.mid);
  const list = [...model.byCode.values()].map((r) => {
    const v = metric === 'water' ? r.water : metric === 'energy' ? r.energy : r.co2;
    return {
      code: r.code, name: regName(r.code, r.fallbackName),
      low: v.low * u.factor, mid: v.mid * u.factor, high: v.high * u.factor,
    };
  }).sort((a, b) => b.high - a.high || b.mid - a.mid || a.name.localeCompare(b.name));
  let maxHigh = 0;
  for (const r of list) if (r.high > maxHigh) maxHigh = r.high;
  const codes = geo ? Object.keys(geo.regions || {}) : [];
  return { metric, unit: u.unit, list, maxHigh, totalRegions: Math.max(codes.length, list.length), hasGeo: !!geo };
}

function stepOf(high, maxHigh) {
  if (!(maxHigh > 0)) return 0;
  const i = Math.floor((high / maxHigh) * 5);
  return Math.max(0, Math.min(4, i));
}

function pathFor(entry) {
  const view = geo.view || [-180, 78, 180, -58];
  const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
  const proj = (lon, lat) => {
    const x = ((lon - view[0]) / (view[2] - view[0])) * W;
    const y = ((view[1] - lat) / (view[1] - view[3])) * H;
    return `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`;
  };
  let d = '';
  for (const flat of entry.p || []) {
    if (flat.length < 8) continue;
    for (let i = 0; i < flat.length; i += 2) {
      d += (i === 0 ? 'M' : 'L') + proj(flat[i], flat[i + 1]);
    }
    d += 'Z';
  }
  return d;
}

function mapHtml(data) {
  if (!geo) return `<p class="hint rg-empty">The map outlines could not load. <button type="button" class="btn btn-secondary btn-sm" data-rg-action="retry-map">Retry</button></p>`;
  const view = geo.view || [-180, 78, 180, -58];
  const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
  const projX = (lon) => Math.round((((lon - view[0]) / (view[2] - view[0])) * W) * 10) / 10;
  const projY = (lat) => Math.round((((view[1] - lat) / (view[1] - view[3])) * H) * 10) / 10;
  const dataBy = new Map(data.list.map((r) => [r.code, r]));
  const noData = Object.keys(geo.regions)
    .filter((c) => !dataBy.has(c))
    .sort((a, b) => geo.regions[a].n.localeCompare(geo.regions[b].n));
  const order = [...data.list.map((r) => r.code), ...noData];
  const paths = order.map((code) => {
    const entry = geo.regions[code];
    if (!entry) return '';
    const r = dataBy.get(code);
    const name = r ? r.name : entry.n;
    let cls, label;
    if (r) {
      const pair = fmtPair(r.low, r.high);
      cls = `rg-region rg-s${stepOf(r.high, data.maxHigh)}${selected === code ? ' is-sel' : ''}`;
      label = `${name}, ${pair[0]} to ${pair[1]} ${data.unit}`;
    } else {
      cls = `rg-region is-nodata${selected === code ? ' is-sel' : ''}`;
      label = `${name}, no data`;
    }
    const dot = entry.d ? `<circle class="rg-micro" cx="${projX(entry.d[0])}" cy="${projY(entry.d[1])}" r="4.2" vector-effect="non-scaling-stroke"/>` : '';
    return `<g class="${cls}" data-rg-region="${esc(code)}" role="button" tabindex="0" aria-label="${esc(label)}"><path d="${pathFor(entry)}" vector-effect="non-scaling-stroke"/>${dot}</g>`;
  }).join('');
  return `<div class="rg-map-wrap">
    <div class="rg-map">
      <svg class="rg-map-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Map of ${data.totalRegions} engine regions, ${data.list.length} with data" preserveAspectRatio="xMidYMid meet">
        <defs><pattern id="rg-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" class="rg-hatch-bg"/><line x1="0" y1="0" x2="0" y2="7" class="rg-hatch-line"/>
        </pattern></defs>
        <g class="rg-regions">${paths}</g>
      </svg>
    </div>
    <div class="rg-detail" id="rg-detail" hidden></div>
  </div>`;
}

function legendSwatch(step) {
  return `<span class="rg-sw rg-s${step}" aria-hidden="true"></span>`;
}

function mapLegendHtml(data) {
  const max = data.maxHigh;
  const bins = [];
  for (let i = 0; i < 5; i++) {
    const lo = max > 0 ? (max * i) / 5 : 0;
    const hi = max > 0 ? (max * (i + 1)) / 5 : 0;
    const pair = fmtPair(lo, hi);
    bins.push(`<span class="rg-leg-item">${legendSwatch(i)}<span class="num">${pair[0]} – ${pair[1]}</span></span>`);
  }
  return `<div class="rg-legend-row rg-legend-bins"><span class="rg-leg-lab">${esc(LABEL.metric[data.metric])} (${esc(data.unit)})</span>${bins.join('')}</div>
    <div class="rg-legend-row rg-legend-foot">
      <span class="rg-leg-item"><svg class="rg-hatch-sw" viewBox="0 0 14 14" width="12" height="12" aria-hidden="true"><rect width="14" height="14" class="rg-hatch-bg"/><path d="M-2 6L6 -2M0 14L14 0M8 16L16 8" class="rg-hatch-line"/></svg><span>No data</span></span>
      <span class="hint">Colour step uses the high end of each region's range. ${data.list.length} of ${data.totalRegions} engine regions have data in this estimate.</span>
    </div>`;
}

function barNoteHtml() {
  return `<div class="rg-note"><p class="hint">Every figure is a low-to-high range. Bars sort by the high end; the tick marks the midpoint and the true value is somewhere in the band.</p></div>`;
}

function barHtml(data) {
  if (!data.list.length) return `<p class="hint rg-empty">No region data for this estimate.</p>`;
  const max = data.maxHigh > 0 ? data.maxHigh : 1;
  const rows = data.list.map((r) => {
    const pair = fmtPair(r.low, r.high);
    const lo = Math.max(0, Math.min(100, (r.low / max) * 100));
    const hi = Math.max(0, Math.min(100, (r.high / max) * 100));
    const mid = Math.max(0, Math.min(100, (r.mid / max) * 100));
    const w = Math.max(0, hi - lo);
    const label = `${r.name}, ${pair[0]} to ${pair[1]} ${data.unit}`;
    return `<button type="button" class="rg-bar-row${selected === r.code ? ' is-on' : ''}" data-rg-bar="${esc(r.code)}" aria-label="${esc(label)}">
      <span class="rg-bar-name">${esc(r.name)}</span>
      <span class="rg-track" aria-hidden="true"><span class="rg-bar" style="width:${hi.toFixed(2)}%"></span><span class="rg-band" style="left:${lo.toFixed(2)}%;width:${w.toFixed(2)}%"></span><span class="rg-tick" style="left:${mid.toFixed(2)}%"></span></span>
      <span class="rg-bar-val num" aria-hidden="true">${pair[0]} – ${pair[1]} ${esc(data.unit)}</span>
    </button>`;
  }).join('');
  return `<div class="rg-bars" role="group" aria-label="${esc(LABEL.metric[data.metric])} by region, sorted high to low">${rows}</div>`;
}

function rankedHtml(data) {
  if (!data.list.length) return `<p class="hint rg-empty">No region data for this estimate.</p>`;
  const rows = data.list.map((r) => {
    const pair = fmtPair(r.low, r.high);
    return `<tr><th scope="row">${esc(r.name)}</th><td class="num r">${pair[0]}</td><td class="num r">${pair[1]}</td><td class="num r">${esc(data.unit)}</td></tr>`;
  }).join('');
  return `<div class="rg-table-wrap"><table class="rg-rank">
    <caption class="sr-only">Regions sorted by high value, with low and high kept</caption>
    <thead><tr><th scope="col">Region</th><th scope="col" class="r">Low</th><th scope="col" class="r">High</th><th scope="col" class="r">Unit</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

function sourceFootHtml() {
  return `<div class="rg-foot">
    <p class="hint" data-rg-source>Source: engine routing map. Regions are likely, not reported by the provider. Grouped by the area-profile country for each routed region; totals come from the Kleen engine estimate.</p>
    <p class="hint range-math" data-range-arithmetic>${esc(ctx.rangeMathText)}</p>
    <p class="hint" data-confidence-note>Confidence rises with a measured provider figure instead of a factor-based estimate.</p>
    <p class="hint">Country outlines: Natural Earth 1:50m Admin 0 countries (public domain), simplified and stored on this site. No map tile or external service is called.</p>
  </div>`;
}

function contextHtml() {
  if (!base || !model) return '';
  const n = model.byCode.size;
  const total = Math.max(n, geo ? Object.keys(geo.regions || {}).length : n);
  const bt = baseTokens();
  const eff = effVolume();
  const changed = eff.in !== bt.in || eff.out !== bt.out;
  const parts = [];
  parts.push(base.saved ? `Saved result${base.saved.day ? ` from ${esc(base.saved.day)}` : ''}` : 'Current estimate');
  if (base.range) parts.push(`${esc(base.range.from)} to ${esc(base.range.to)}`);
  parts.push(`${n} of ${total} regions with data`);
  if (changed) parts.push('volume adjusted');
  parts.push(base.saved ? '<a href="#/results">Back to result</a>' : '<a href="#/results">Open Results</a>');
  return parts.join(' · ');
}

function controlsHtml() {
  const mBtns = METRICS.map(([v, l]) => `<button type="button" class="rg-opt${st.metric === v ? ' is-on' : ''}" data-rg-action="metric" data-rg-value="${v}" aria-pressed="${st.metric === v}">${l}</button>`).join('');
  const vBtns = VIEWS.map(([v, l]) => `<button type="button" class="rg-opt${st.view === v ? ' is-on' : ''}" data-rg-action="view" data-rg-value="${v}" aria-pressed="${st.view === v}">${l}</button>`).join('');
  const eff = effVolume();
  return `<div class="rg-bar-controls" role="group" aria-label="Region explorer controls">
    <div class="rg-set" role="group" aria-label="Metric">${mBtns}</div>
    <div class="rg-set" role="group" aria-label="View">${vBtns}</div>
    <div class="rg-vol" role="group" aria-label="Volume">
      <span class="rg-vol-lab" aria-hidden="true">Volume</span>
      <label class="rg-vol-field" for="rg-in"><span>Input</span><input class="rg-input num" id="rg-in" data-rg-volume="in" type="number" inputmode="decimal" min="0" max="${VOL_MAX}" step="any" value="${esc(String(Math.round(eff.in)))}" autocomplete="off"></label>
      <label class="rg-vol-field" for="rg-out"><span>Output</span><input class="rg-input num" id="rg-out" data-rg-volume="out" type="number" inputmode="decimal" min="0" max="${VOL_MAX}" step="any" value="${esc(String(Math.round(eff.out)))}" autocomplete="off"></label>
    </div>
  </div>`;
}

function pageHtml() {
  const data = viewData(st.metric);
  const legend = st.view === 'map' ? mapLegendHtml(data) : st.view === 'bar' ? barNoteHtml() : '';
  const chart = st.view === 'map' ? mapHtml(data) : st.view === 'bar' ? barHtml(data) : rankedHtml(data);
  return `<div class="stack rg-page">
    <div class="page-head">
      <h1>Regions</h1>
      <p class="lead">See the current estimate by region: CO2, water and energy on a map, in a bar chart and in ranked rows.</p>
    </div>
    <section class="panel rg-explorer" id="region-explorer" data-rg-metric="${st.metric}" data-rg-view="${st.view}" aria-labelledby="rg-heading">
      <div class="panel-head rg-head">
        <div><h2 class="section-title" id="rg-heading">Estimate by region</h2><p class="hint" id="rg-context">${contextHtml()}</p></div>
      </div>
      ${controlsHtml()}
      <div class="sr-only" id="rg-live" role="status" aria-live="polite" aria-atomic="true"></div>
      <div class="rg-chart" id="rg-chart" data-rg-view="${st.view}" data-rg-metric="${st.metric}" data-rg-redraw="0">${chart}</div>
      <div id="rg-legend">${legend}</div>
      ${sourceFootHtml()}
    </section>
  </div>`;
}

function emptyHtml(range) {
  return `<div class="stack rg-page">
    <div class="page-head"><h1>Regions</h1><p class="lead">See the current estimate by region on a map, in a bar chart and in ranked rows.</p></div>
    <section class="panel rg-explorer" aria-labelledby="rg-heading">
      <div class="panel-head"><h2 class="section-title" id="rg-heading">Estimate by region</h2></div>
      <p class="hint">There is no usage in ${esc(range.from)} to ${esc(range.to)} yet. Add a usage row or connect a provider, then the regions appear here with their ranges.</p>
      <div class="row-actions mt12"><a class="btn btn-primary" href="#/">Open Connect</a><a class="btn btn-secondary" href="#/results">Open Results</a></div>
    </section>
  </div>`;
}

function errorHtml(msg) {
  return `<div class="stack rg-page">
    <div class="page-head"><h1>Regions</h1></div>
    <section class="panel rg-explorer"><p class="err" role="alert">${esc(msg)}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section>
  </div>`;
}

function syncControls() {
  const panel = document.getElementById('region-explorer');
  if (panel) { panel.dataset.rgMetric = st.metric; panel.dataset.rgView = st.view; }
  document.querySelectorAll('#region-explorer [data-rg-action="metric"]').forEach((b) => {
    const on = b.dataset.rgValue === st.metric;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  document.querySelectorAll('#region-explorer [data-rg-action="view"]').forEach((b) => {
    const on = b.dataset.rgValue === st.view;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const ctxEl = document.getElementById('rg-context');
  if (ctxEl) ctxEl.innerHTML = contextHtml();
}

function announceChange() {
  const live = document.getElementById('rg-live');
  if (live) live.textContent = `${LABEL.metric[st.metric]}, ${LABEL.view[st.view]} view.`;
}

function renderChart() {
  if (!model) return;
  const ch = document.getElementById('rg-chart');
  if (!ch) return;
  const data = viewData(st.metric);
  ch.dataset.rgView = st.view;
  ch.dataset.rgMetric = st.metric;
  ch.innerHTML = st.view === 'map' ? mapHtml(data) : st.view === 'bar' ? barHtml(data) : rankedHtml(data);
  const legend = document.getElementById('rg-legend');
  if (legend) legend.innerHTML = st.view === 'map' ? mapLegendHtml(data) : st.view === 'bar' ? barNoteHtml() : '';
  lastHover = null;
  redrawCount++;
  ch.dataset.rgRedraw = String(redrawCount);
  if (st.view === 'map' && selected) {
    const inMap = data.list.some((r) => r.code === selected) || (geo && geo.regions[selected]);
    if (inMap) showDetail(selected, true); else { selected = null; hideDetail(); }
  }
}

function detailHtml(code) {
  if (!model) return '';
  const data = viewData(st.metric);
  const r = data.list.find((x) => x.code === code);
  if (r) {
    const pair = fmtPair(r.low, r.high);
    return `<span class="rg-d-name">${esc(r.name)}</span><span class="rg-d-range num">${pair[0]} – ${pair[1]} ${esc(data.unit)}</span><span class="rg-d-sub">Low-to-high range</span>`;
  }
  const entry = geo && geo.regions[code];
  if (!entry) return '';
  return `<span class="rg-d-name">${esc(entry.n)}</span><span class="rg-d-range">No data</span><span class="rg-d-sub">No routed footprint in this estimate</span>`;
}

function showDetail(code, pinned) {
  const el = document.getElementById('rg-detail');
  if (!el) return;
  const html = detailHtml(code);
  if (!html) { hideDetail(); return; }
  el.innerHTML = html;
  el.hidden = false;
  el.dataset.rgDetail = code;
  el.dataset.rgPinned = pinned ? 'true' : 'false';
}
function hideDetail() {
  const el = document.getElementById('rg-detail');
  if (!el) return;
  el.hidden = true;
  el.innerHTML = '';
  delete el.dataset.rgDetail;
  delete el.dataset.rgPinned;
}

function selectRegion(code) {
  selected = code;
  document.querySelectorAll('#rg-chart [data-rg-region]').forEach((g) => g.classList.toggle('is-sel', g.dataset.rgRegion === code));
  showDetail(code, true);
  const g = document.querySelector(`#rg-chart [data-rg-region="${code}"]`);
  if (g && g.focus) { try { g.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
}

function clearSelection() {
  selected = null;
  document.querySelectorAll('#rg-chart .is-sel').forEach((el) => el.classList.remove('is-sel'));
  hideDetail();
}

function selectMetric(v) {
  if (!METRICS.some((m) => m[0] === v) || st.metric === v) return;
  st.metric = v;
  saveState();
  selected = null;
  syncControls();
  syncBarSelection();
  renderChart();
  if (st.view === 'map') hideDetail();
  announceChange();
}

async function selectView(v) {
  if (!VIEWS.some((x) => x[0] === v) || st.view === v) return;
  st.view = v;
  selected = null;
  saveState();
  syncControls();
  announceChange();
  if (v === 'map' && !geo) {
    const ch = document.getElementById('rg-chart');
    if (ch) ch.innerHTML = '<p class="hint rg-empty">Loading map…</p>';
    try { await ensureGeo(); } catch (e) { /* mapHtml shows retry */ }
    if (st.view !== v) return;
  }
  renderChart();
  syncControls();
}

function syncBarSelection() {
  document.querySelectorAll('#rg-chart [data-rg-bar]').forEach((b) => b.classList.toggle('is-on', b.dataset.rgBar === selected));
}

function applyVolumeInput() {
  if (!base || base.empty || !model) return;
  const eff = effVolume();
  if (!(eff.in + eff.out > 0)) return;
  const seq = ++activeSeq;
  computeResult(eff).then((res) => {
    if (seq !== activeSeq || !document.getElementById('rg-chart')) return;
    model = buildModel(res);
    syncControls();
    renderChart();
  }).catch(() => { /* keep the last good chart */ });
}
function scheduleVolume() {
  clearTimeout(volTimer);
  volTimer = setTimeout(applyVolumeInput, 180);
}

function volValue(inp) {
  const raw = String(inp.value == null ? '' : inp.value).trim();
  if (!raw) return null;
  const val = Number(raw);
  return Number.isFinite(val) && val >= 0 && val <= VOL_MAX ? val : null;
}

function onVolumeInput(inp) {
  const which = inp.dataset.rgVolume;
  const val = volValue(inp);
  if (val === null) {
    if (String(inp.value || '').trim()) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid');
    return;
  }
  inp.removeAttribute('aria-invalid');
  if (which === 'in') st.inTok = val; else st.outTok = val;
  const eff = effVolume();
  if (!(eff.in + eff.out > 0)) return;
  saveState();
  scheduleVolume();
}

function onVolumeCommit(inp) {
  const which = inp.dataset.rgVolume;
  const val = volValue(inp);
  if (val === null) {
    inp.value = String(Math.round(effVolume()[which]));
    inp.removeAttribute('aria-invalid');
    return;
  }
  clearTimeout(volTimer);
  applyVolumeInput();
}

function onClick(e) {
  const t = e.target;
  if (!t || !t.closest) return;
  const act = t.closest('[data-rg-action]');
  if (act && act.closest('#region-explorer')) {
    const a = act.dataset.rgAction;
    if (a === 'metric') { selectMetric(act.dataset.rgValue); return; }
    if (a === 'view') { selectView(act.dataset.rgValue); return; }
    if (a === 'retry-map') {
      ensureGeo().then(() => { if (model && st.view === 'map') { renderChart(); syncControls(); } }).catch(() => {});
      return;
    }
  }
  const g = t.closest('[data-rg-region]');
  if (g && g.closest('#rg-chart')) { e.preventDefault(); selectRegion(g.dataset.rgRegion); return; }
  const bar = t.closest('[data-rg-bar]');
  if (bar && bar.closest('#rg-chart')) {
    const code = bar.dataset.rgBar;
    selected = selected === code ? null : code;
    syncBarSelection();
    return;
  }
  if (st.view === 'map' && t.closest && t.closest('.rg-map')) {
    if (!t.closest('[data-rg-region]')) clearSelection();
  }
}

function onInput(e) {
  const inp = e.target && e.target.closest && e.target.closest('[data-rg-volume]');
  if (inp && inp.closest('#region-explorer')) onVolumeInput(inp);
}
function onChange(e) {
  const inp = e.target && e.target.closest && e.target.closest('[data-rg-volume]');
  if (inp && inp.closest('#region-explorer')) onVolumeCommit(inp);
}
function onKeydown(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (g && g.closest('#rg-chart') && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    selectRegion(g.dataset.rgRegion);
    return;
  }
  if (e.key === 'Escape') {
    const bar = e.target && e.target.closest && e.target.closest('[data-rg-bar]');
    if (bar || (g && g.closest('#rg-chart'))) { clearSelection(); syncBarSelection(); }
  }
}
function onPointerOver(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (!g || !g.closest('#rg-chart')) return;
  const code = g.dataset.rgRegion;
  if (lastHover === code) return;
  lastHover = code;
  showDetail(code, selected === code);
}
function onPointerOut(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (!g || !g.closest('#rg-chart')) return;
  const to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-rg-region]') : null;
  if (to === g) return;
  lastHover = null;
  if (selected) showDetail(selected, true); else hideDetail();
}
function onFocusIn(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (!g || !g.closest('#rg-chart')) return;
  lastHover = g.dataset.rgRegion;
  showDetail(g.dataset.rgRegion, selected === g.dataset.rgRegion);
}
function onFocusOut(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (!g || !g.closest('#rg-chart')) return;
  const to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-rg-region]') : null;
  if (to === g) return;
  lastHover = null;
  if (selected) showDetail(selected, true); else hideDetail();
}
function onResize() {
  if (!document.getElementById('rg-chart') || !model) return;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { if (document.getElementById('rg-chart') && model) renderChart(); }, 90);
}

function attach() {
  if (listenersAttached) return;
  listenersAttached = true;
  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('mouseover', onPointerOver);
  document.addEventListener('mouseout', onPointerOut);
  document.addEventListener('focusin', onFocusIn);
  document.addEventListener('focusout', onFocusOut);
  window.addEventListener('resize', onResize);
}

async function viewRegions(seq) {
  await ensureCss();
  st = loadState();
  selected = null;
  activeSeq = 0;
  if (st.view === 'map') { try { await ensureGeo(); } catch (e) { /* handled in chart */ } }
  let loaded;
  try {
    loaded = await loadBase();
  } catch (e) {
    return errorHtml('Kleen could not build the region explorer from these rows. Check the data and try again.');
  }
  if (loaded.empty) { base = null; model = null; return emptyHtml(loaded.range); }
  base = loaded;
  const eff = effVolume();
  let result;
  try {
    result = await computeResult(eff);
  } catch (e) {
    return errorHtml('Kleen could not build the region explorer from these rows. Check the data and try again.');
  }
  model = buildModel(result);
  selected = null;
  redrawCount = 0;
  attach();
  return pageHtml();
}

export function createExplorer(c) {
  ctx = c;
  ({ visibleResults, loadSaved, clampHistoryRange } = c);
  return { viewRegions };
}
