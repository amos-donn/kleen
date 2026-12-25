// By-region data explorer. Loaded on demand by the Regions route.
// Numbers come from the same engine estimate as Results, aggregated per region
// with the low-to-high range kept. Geometry is a lazy local Natural Earth asset.
// The selected region is stored in the app location setting (country code and
// optional area row); Regions actions store only the chosen region, not
// coordinates. No static imports: the shell passes helpers in.

const LS_KEY = 'kleen.regions.v1';
const VOL_MAX = 1000000000000;
const PIN_FAR_KM = 1500;
const TOTAL_REGIONS = 40;
const PIN_NOTE = 'Pins snap to the nearest covered region. A pin more than 1,500 km from the nearest engine site is marked far.';
const PRIV_NOTE = 'Your location stays in this browser. Only the chosen region is saved.';
const DEFAULT_LINE = 'No region selected. Kleen uses the default provider routing split.';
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
let estRegion = '';
let focusCode = null;
let barPick = null;
let pin = null;
let pinMode = false;
let pinMsg = '';
let pinBusy = false;
let geoBusy = false;
let geoMsg = '';
let geoAttempt = 0;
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

function resultRegionCode(res) {
  const rm = res && res.region;
  return rm && rm.mode === 'selected' ? (rm.code || '') : '';
}
function regionMeta() {
  return (model && model.result && model.result.region) || null;
}
function regionLineText() {
  const rm = regionMeta();
  if (rm && rm.mode === 'selected') return rm.line || `Region: ${rm.name || rm.code}.`;
  return DEFAULT_LINE;
}
function regionName(code, fallback) { return regName(code, fallback); }
function routingMeta() { return (model && model.result && model.result.routing) || null; }
function routingLineText() { const rt = routingMeta(); return rt && rt.line ? rt.line : ''; }
function routingPairText() { const rt = routingMeta(); return rt && rt.pair ? rt.pair : ''; }
function routingRangeText() { const rt = routingMeta(); return rt && rt.rangeLabel ? rt.rangeLabel : ''; }
function routingFootText() {
  const rt = routingMeta() || (base && base.result && base.result.routing) || null;
  const s = rt && rt.summary;
  if (!s) return '';
  return `Hosting is public for ${s.public} of ${s.total} models. ${s.unpublished} of ${s.total} models use the vendor average because hosting is not published.`;
}
function unavailableHtml(res) {
  const rt = (res && res.routing) || {};
  const near = (res && res.nearest) || rt.nearest || null;
  const pair = (res && res.pair) || rt.pair || '';
  const line = (res && res.line) || 'This model is not served in the selected region.';
  return `<div class="rg-blocked" data-rg-unavailable data-model-region-pair="${esc(pair)}" data-model-routing="${esc(rt.line || '')}">
    <p class="rg-blocked-title">No estimate for this model and region pair</p>
    <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${esc(line)}</p>
    <p class="hint" data-route-pair data-model-region-pair>${esc(pair)}</p>
    ${near ? `<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-rg-action="use-nearest-region" data-code="${esc(near.code)}" data-name="${esc(near.name)}">Switch region to ${esc(near.name)}</button></div>` : ''}
    <p class="hint mt12">No estimate is shown for this model and region pair.</p>
  </div>`;
}

async function estimateRows(rows, range, regionCode) {
  const loc = ctx.state.location || {};
  const rc = regionCode != null ? String(regionCode || '').toUpperCase() : String(loc.country || '').toUpperCase();
  const ar = loc.area ? areaFor(loc.area) : null;
  const arOk = ar && (!rc || ar.countryCode === rc) ? ar : null;
  const hasC = typeof loc.lat === 'number' && typeof loc.lon === 'number';
  return ctx.engine.estimate({
    rows,
    period: { from: range.from, to: range.to },
    context: {
      region: rc || null,
      accountCountry: loc.country || null,
      area: arOk ? arOk.id : null,
      areaLabel: arOk ? arOk.site : (loc.country ? `${loc.country} (no area set)` : null),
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
    return { result: savedRec.result, range: savedRec.range, saved: savedRec, rows: null, regionCode: resultRegionCode(savedRec.result) };
  }
  const pr = ctx.periodRange();
  const range = clampHistoryRange(account, pr.from, pr.to);
  const rows = ctx.buildRows(range);
  if (!rows.length) return { empty: true, range };
  const wanted = String((ctx.state.location && ctx.state.location.country) || '').toUpperCase();
  const result = await estimateRows(rows, range, wanted);
  return { result, range, saved: null, rows, regionCode: resultRegionCode(result) || wanted };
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

async function computeResult(eff, regionCode) {
  const bt = baseTokens();
  const rc = String(regionCode == null ? (base.regionCode || '') : (regionCode || '')).toUpperCase();
  const sameVol = eff.in === bt.in && eff.out === bt.out;
  if (!base.saved && base.rows && base.rows.length) {
    const both = bt.in > 0 && bt.out > 0;
    const mix = bt.in + bt.out > 0 ? (eff.in + eff.out) / (bt.in + bt.out) : 1;
    const fin = both ? eff.in / bt.in : mix;
    const fout = both ? eff.out / bt.out : mix;
    const rows = base.rows
      .map((r) => ({ ...r, inputTokens: (r.inputTokens || 0) * fin, outputTokens: (r.outputTokens || 0) * fout }))
      .filter((r) => (r.inputTokens || 0) + (r.outputTokens || 0) > 0);
    if (rows.length) return estimateRows(rows, base.range, rc);
  }
  if (base.saved) {
    if (rc !== String(base.regionCode || '').toUpperCase()) return base.result;
    if (sameVol) return base.result;
    const total = bt.in + bt.out;
    const f = total > 0 ? (eff.in + eff.out) / total : 1;
    return scaleResult(base.result, f);
  }
  return base.result;
}

function buildModel(result) {
  const byCode = new Map();
  if (!result || result.unavailable || !result.totals) return { byCode, result };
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
  if (!res || res.unavailable || !res.totals) {
    return { metric, unit: '', list: [], maxHigh: 0, totalRegions: TOTAL_REGIONS, hasGeo: !!geo, unavailable: true };
  }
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
  return { metric, unit: u.unit, list, maxHigh, totalRegions: Math.max(codes.length, list.length, TOTAL_REGIONS), hasGeo: !!geo };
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

function pinSvg() {
  if (!pin || !geo) return '';
  const view = geo.view || [-180, 78, 180, -58];
  const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
  const lx = Math.round((((pin.lon - view[0]) / (view[2] - view[0])) * W) * 10) / 10;
  const ly = Math.round((((view[1] - pin.lat) / (view[1] - view[3])) * H) * 10) / 10;
  return `<g class="rg-pin" aria-hidden="true" data-rg-pin="1">
        <line class="rg-pin-stem" x1="${lx}" y1="${ly}" x2="${lx}" y2="${Math.max(8, ly - 18)}" vector-effect="non-scaling-stroke"/>
        <circle class="rg-pin-ring" cx="${lx}" cy="${ly}" r="8.5" vector-effect="non-scaling-stroke"/>
        <circle class="rg-pin-dot" cx="${lx}" cy="${ly}" r="3"/>
      </g>`;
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
  const roving = order.includes(focusCode) ? focusCode : (order.includes(estRegion) ? estRegion : order[0]);
  const paths = order.map((code) => {
    const entry = geo.regions[code];
    if (!entry) return '';
    const r = dataBy.get(code);
    const name = r ? r.name : entry.n;
    let cls, label;
    if (r) {
      const pair = fmtPair(r.low, r.high);
      cls = `rg-region rg-s${stepOf(r.high, data.maxHigh)}${estRegion === code ? ' is-est' : ''}`;
      label = `${name}, ${pair[0]} to ${pair[1]} ${data.unit}${estRegion === code ? ', selected estimate region' : ''}`;
    } else {
      cls = `rg-region is-nodata${estRegion === code ? ' is-est' : ''}`;
      label = `${name}, no data`;
    }
    const dot = entry.d ? `<circle class="rg-micro" cx="${projX(entry.d[0])}" cy="${projY(entry.d[1])}" r="6" vector-effect="non-scaling-stroke"/><circle class="rg-hit" cx="${projX(entry.d[0])}" cy="${projY(entry.d[1])}" r="13"/>` : '';
    return `<g class="${cls}" data-rg-region="${esc(code)}" data-rg-name="${esc(name)}" role="option" aria-selected="${estRegion === code}" aria-label="${esc(label)}" tabindex="${code === roving ? '0' : '-1'}"><path d="${pathFor(entry)}" vector-effect="non-scaling-stroke"/>${dot}</g>`;
  }).join('');
  let ring = '';
  if (estRegion && geo.regions[estRegion]) {
    const e = geo.regions[estRegion];
    const dotRing = e.d ? `<circle class="rg-est-ring-dot" cx="${projX(e.d[0])}" cy="${projY(e.d[1])}" r="10.5" vector-effect="non-scaling-stroke"/>` : '';
    ring = `<g class="rg-ring-layer" aria-hidden="true"><path class="rg-est-ring" d="${pathFor(e)}" vector-effect="non-scaling-stroke"/>${dotRing}</g>`;
  }
  return `<div class="rg-map-wrap">
    <div class="rg-map${pinMode ? ' is-pinmode' : ''}">
      <svg class="rg-map-svg" viewBox="0 0 ${W} ${H}" role="listbox" aria-label="Covered countries, 40 engine regions" aria-describedby="rg-map-help" preserveAspectRatio="xMidYMid meet">
        <defs><pattern id="rg-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" class="rg-hatch-bg"/><line x1="0" y1="0" x2="0" y2="7" class="rg-hatch-line"/>
        </pattern></defs>
        <g class="rg-regions">${paths}</g>
        ${ring}
        ${pinSvg()}
      </svg>
    </div>
    <p class="sr-only" id="rg-map-help">Map of 40 covered countries. Use arrow keys to move through the list. Press Enter or Space to select the estimate region.</p>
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
    const on = estRegion === r.code || barPick === r.code;
    return `<button type="button" class="rg-bar-row${on ? ' is-on' : ''}" data-rg-bar="${esc(r.code)}" aria-label="${esc(label)}">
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
  const foot = routingFootText();
  return `<div class="rg-foot">
    <p class="hint" data-rg-source>Source: engine routing map. Regions are likely, not reported by the provider. Grouped by the area-profile country for each routed region; totals come from the Kleen engine estimate.</p>
    ${foot ? `<p class="hint" data-routing-footnote>${esc(foot)}</p>` : ''}
    <p class="hint range-math" data-range-arithmetic>${esc(ctx.rangeMathText)}</p>
    <p class="hint" data-confidence-note>Confidence rises with a measured provider figure instead of a factor-based estimate.</p>
    <p class="hint">Country outlines: Natural Earth 1:50m Admin 0 countries (public domain), simplified and stored on this site. No map tile or external service is called.</p>
  </div>`;
}

function contextHtml() {
  if (!base || !model) return '';
  const n = model.byCode.size;
  const total = Math.max(n, geo ? Object.keys(geo.regions || {}).length : TOTAL_REGIONS, TOTAL_REGIONS);
  const bt = baseTokens();
  const eff = effVolume();
  const changed = eff.in !== bt.in || eff.out !== bt.out;
  const parts = [];
  parts.push(base.saved ? `Saved result${base.saved.day ? ` from ${esc(base.saved.day)}` : ''}` : 'Current estimate');
  if (base.range) parts.push(`${esc(base.range.from)} to ${esc(base.range.to)}`);
  if (model.result && model.result.unavailable) parts.push('No estimate for this model and region pair');
  else parts.push(`${n} of ${total} regions with data`);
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

function pinLineText() {
  if (pinMode) return `Click the map to drop a pin. ${PIN_NOTE}`;
  return pinMsg;
}

function regionBarHtml() {
  return `<div class="rg-regionbar" aria-label="Estimate region controls">
    <div class="rg-region-actions" role="group" aria-label="Estimate region">
      <button type="button" class="rg-opt rg-opt-line${pinMode ? ' is-on' : ''}" data-rg-action="pin-mode" aria-pressed="${pinMode}">Drop a pin</button>
      <span class="rg-geo-wrap">
        <button type="button" class="rg-opt rg-opt-line" data-rg-action="geo"${geoBusy ? ' aria-busy="true"' : ''}>${geoBusy ? 'Finding location…' : 'Use my location'}</button>
        <span class="hint rg-priv">${esc(PRIV_NOTE)}</span>
      </span>
      <button type="button" class="rg-opt rg-opt-line" data-rg-action="default-region"${estRegion ? '' : ' hidden'}>Use default region</button>
    </div>
    <p class="hint rg-region-line" id="rg-region-line" data-estimate-region>${esc(regionLineText())}</p>
    <p class="hint rg-routing-line" id="rg-routing-line" data-rg-routing data-model-routing-line>${esc(routingLineText())}</p>
    <p class="hint rg-routing-pair" id="rg-routing-pair" data-model-region-pair>${esc(routingPairText())}</p>
    <p class="hint rg-range-label" id="rg-routing-range" data-routing-range-label${routingRangeText() ? '' : ' hidden'}>${esc(routingRangeText())}</p>
    <p class="hint rg-pin-line" id="rg-pin-line" role="status">${esc(pinLineText())}</p>
    <p class="hint rg-geo-line" id="rg-geo-msg" role="status">${esc(geoMsg)}</p>
    <p class="hint rg-snap-note">${esc(PIN_NOTE)}</p>
  </div>`;
}

function pageHtml() {
  const unavailable = !!(model && model.result && model.result.unavailable);
  const data = unavailable ? null : viewData(st.metric);
  const legend = unavailable ? '' : (st.view === 'map' ? mapLegendHtml(data) : st.view === 'bar' ? barNoteHtml() : '');
  const chart = unavailable ? unavailableHtml(model.result) : (st.view === 'map' ? mapHtml(data) : st.view === 'bar' ? barHtml(data) : rankedHtml(data));
  return `<div class="stack rg-page">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Regions</h1>
      <p class="lead">See the current estimate by region: CO2, water and energy on a map, in a bar chart and in ranked rows.</p>
    </div>
    <section class="panel rg-explorer" id="region-explorer" data-rg-metric="${st.metric}" data-rg-view="${st.view}" aria-labelledby="rg-heading">
      <div class="panel-head rg-head">
        <div><h2 class="section-title" id="rg-heading">Estimate by region</h2><p class="hint" id="rg-context">${contextHtml()}</p></div>
      </div>
      ${controlsHtml()}
      ${regionBarHtml()}
      <div class="sr-only" id="rg-live" role="status" aria-live="polite" aria-atomic="true"></div>
      <div class="rg-chart" id="rg-chart" data-rg-view="${st.view}" data-rg-metric="${st.metric}" data-rg-redraw="0">${chart}</div>
      <div id="rg-legend">${legend}</div>
      ${sourceFootHtml()}
    </section>
  </div>`;
}

function emptyHtml(range) {
  return `<div class="stack rg-page">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Regions</h1><p class="lead">See the current estimate by region on a map, in a bar chart and in ranked rows.</p></div>
    <section class="panel rg-explorer" aria-labelledby="rg-heading">
      <div class="panel-head"><h2 class="section-title" id="rg-heading">Estimate by region</h2></div>
      <p class="hint">There is no usage in ${esc(range.from)} to ${esc(range.to)} yet. Add a usage row or connect a provider, then the regions appear here with their ranges.</p>
      <div class="row-actions mt12"><a class="btn btn-primary" href="#/">Open Connect</a><a class="btn btn-secondary" href="#/results">Open Results</a></div>
    </section>
  </div>`;
}

function errorHtml(msg) {
  return `<div class="stack rg-page">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Regions</h1></div>
    <section class="panel rg-explorer"><p class="err" role="alert">${esc(msg)}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section>
  </div>`;
}

function syncRegionBar() {
  const root = document.getElementById('region-explorer');
  if (!root) return;
  const pinBtn = root.querySelector('[data-rg-action="pin-mode"]');
  if (pinBtn) {
    pinBtn.classList.toggle('is-on', pinMode);
    pinBtn.setAttribute('aria-pressed', String(pinMode));
  }
  const geoBtn = root.querySelector('[data-rg-action="geo"]');
  if (geoBtn) {
    geoBtn.textContent = geoBusy ? 'Finding location…' : 'Use my location';
    if (geoBusy) geoBtn.setAttribute('aria-busy', 'true'); else geoBtn.removeAttribute('aria-busy');
  }
  const defBtn = root.querySelector('[data-rg-action="default-region"]');
  if (defBtn) defBtn.hidden = !estRegion;
  const line = document.getElementById('rg-region-line');
  if (line) line.textContent = regionLineText();
  const rl = document.getElementById('rg-routing-line');
  if (rl) rl.textContent = routingLineText();
  const rp = document.getElementById('rg-routing-pair');
  if (rp) rp.textContent = routingPairText();
  const rr = document.getElementById('rg-routing-range');
  if (rr) { const t = routingRangeText(); rr.textContent = t; rr.hidden = !t; }
  const pl = document.getElementById('rg-pin-line');
  if (pl) pl.textContent = pinLineText();
  const gl = document.getElementById('rg-geo-msg');
  if (gl) gl.textContent = geoMsg;
  const mapEl = document.querySelector('#rg-chart .rg-map');
  if (mapEl) mapEl.classList.toggle('is-pinmode', pinMode);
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
  syncRegionBar();
}

function announceChange() {
  const live = document.getElementById('rg-live');
  if (live) live.textContent = `${LABEL.metric[st.metric]}, ${LABEL.view[st.view]} view.`;
}
function announceRegion() {
  const live = document.getElementById('rg-live');
  if (!live) return;
  const rm = regionMeta();
  const rt = routingMeta();
  const base = rm && rm.mode === 'selected'
    ? `Region selected: ${(rm.line || `Region: ${rm.name}.`).replace(/^Region:\s*/, '')}`
    : 'Default region selected: provider routing split.';
  live.textContent = rt && rt.line ? `${base} Model routing: ${rt.line}` : base;
}

function mapOptions() {
  return [...document.querySelectorAll('#rg-chart [data-rg-region]')];
}
function setRoving(code) {
  mapOptions().forEach((g) => g.setAttribute('tabindex', g.dataset.rgRegion === code ? '0' : '-1'));
}
function focusMapOption(code) {
  const g = mapOptions().find((el) => el.dataset.rgRegion === code);
  if (!g) return;
  focusCode = code;
  setRoving(code);
  try { g.focus({ preventScroll: true }); } catch (e) { try { g.focus(); } catch (e2) { /* ignore */ } }
}

function renderChart() {
  if (!model) return;
  const ch = document.getElementById('rg-chart');
  if (!ch) return;
  if (model.result && model.result.unavailable) {
    ch.dataset.rgView = st.view;
    ch.dataset.rgMetric = st.metric;
    ch.innerHTML = unavailableHtml(model.result);
    const lg = document.getElementById('rg-legend');
    if (lg) lg.innerHTML = '';
    lastHover = null;
    redrawCount++;
    ch.dataset.rgRedraw = String(redrawCount);
    syncRegionBar();
    return;
  }
  const active = document.activeElement;
  const activeOpt = active && active.closest ? active.closest('#rg-chart [data-rg-region]') : null;
  const keepCode = activeOpt ? activeOpt.dataset.rgRegion : null;
  const data = viewData(st.metric);
  ch.dataset.rgView = st.view;
  ch.dataset.rgMetric = st.metric;
  ch.innerHTML = st.view === 'map' ? mapHtml(data) : st.view === 'bar' ? barHtml(data) : rankedHtml(data);
  const legend = document.getElementById('rg-legend');
  if (legend) legend.innerHTML = st.view === 'map' ? mapLegendHtml(data) : st.view === 'bar' ? barNoteHtml() : '';
  lastHover = null;
  redrawCount++;
  ch.dataset.rgRedraw = String(redrawCount);
  if (st.view === 'map') {
    if (keepCode) focusMapOption(keepCode);
    else if (estRegion && geo && geo.regions[estRegion]) showDetail(estRegion, true);
    else hideDetail();
  }
  syncRegionBar();
}

function detailHtml(code) {
  if (!model) return '';
  const data = viewData(st.metric);
  const r = data.list.find((x) => x.code === code);
  if (r) {
    const pair = fmtPair(r.low, r.high);
    const sub = estRegion === code ? 'Estimate region · Low-to-high range' : 'Low-to-high range';
    return `<span class="rg-d-name">${esc(r.name)}</span><span class="rg-d-range num">${pair[0]} – ${pair[1]} ${esc(data.unit)}</span><span class="rg-d-sub">${sub}</span>`;
  }
  const entry = geo && geo.regions[code];
  if (!entry) return '';
  return `<span class="rg-d-name">${esc(entry.n)}</span><span class="rg-d-range">No data</span><span class="rg-d-sub">${estRegion ? 'Not selected in this estimate' : 'No routed footprint in this estimate'}</span>`;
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
function showHomeDetail() {
  if (estRegion && geo && geo.regions[estRegion]) showDetail(estRegion, true);
  else hideDetail();
}

async function reloadCurrentForRegion(code, hadFocus) {
  try {
    const loaded = await loadBase();
    if (loaded.empty) {
      base = null; model = null; estRegion = '';
      const ch = document.getElementById('rg-chart');
      if (ch) ch.innerHTML = '<p class="hint rg-empty">No usage in this period yet.</p>';
      const lg = document.getElementById('rg-legend');
      if (lg) lg.innerHTML = '';
      syncControls();
      announceRegion();
      return;
    }
    base = loaded;
    const res = await computeResult(effVolume(), code);
    model = buildModel(res);
    estRegion = resultRegionCode(res) || code;
    focusCode = estRegion || null;
    syncControls();
    renderChart();
    if (hadFocus && st.view === 'map' && estRegion) focusMapOption(estRegion);
  } catch (e) { /* keep the last good view */ }
  announceRegion();
}

async function chooseRegion(code, opts = {}) {
  if (!code) return;
  const keepPin = !!opts.keepPin;
  const active = document.activeElement;
  const hadFocus = !!opts.focusAfter || !!(active && active.closest && active.closest('#rg-chart [data-rg-region]'));
  const savedMode = !!(base && base.saved);
  geoAttempt++;
  geoBusy = false;
  if (ctx.setRegion) ctx.setRegion(code, '');
  if (!keepPin) { pin = null; pinMsg = ''; pinMode = false; }
  geoMsg = '';
  pinBusy = false;
  if (savedMode) {
    ctx.state.openResultId = null;
    estRegion = code;
    focusCode = code;
    await reloadCurrentForRegion(code, hadFocus || !!opts.focusAfter);
    return;
  }
  estRegion = code;
  focusCode = code;
  barPick = null;
  const seq = ++activeSeq;
  try {
    const res = await computeResult(effVolume(), code);
    if (seq !== activeSeq || !document.getElementById('rg-chart')) return;
    model = buildModel(res);
    estRegion = resultRegionCode(res) || code;
    focusCode = estRegion;
    syncControls();
    renderChart();
    if (hadFocus && st.view === 'map' && estRegion) focusMapOption(estRegion);
    announceRegion();
  } catch (e) {
    syncRegionBar();
  }
}

async function useDefaultRegion() {
  geoAttempt++;
  geoBusy = false;
  if (ctx.setRegion) ctx.setRegion('', '');
  estRegion = '';
  focusCode = null;
  barPick = null;
  pin = null;
  pinMsg = '';
  pinMode = false;
  geoMsg = '';
  pinBusy = false;
  const hadDefFocus = !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('[data-rg-action="default-region"]'));
  if (base && base.saved) {
    ctx.state.openResultId = null;
    await reloadCurrentForRegion('', false);
    if (hadDefFocus) { const btn = document.querySelector('#region-explorer [data-rg-action="pin-mode"]'); if (btn) btn.focus(); }
    return;
  }
  const seq = ++activeSeq;
  try {
    const res = await computeResult(effVolume(), '');
    if (seq !== activeSeq || !document.getElementById('rg-chart')) return;
    model = buildModel(res);
    estRegion = resultRegionCode(res);
    focusCode = null;
    syncControls();
    renderChart();
    if (hadDefFocus) { const btn = document.querySelector('#region-explorer [data-rg-action="pin-mode"]'); if (btn) btn.focus(); }
    announceRegion();
  } catch (e) {
    syncRegionBar();
  }
}

function selectMetric(v) {
  if (!METRICS.some((m) => m[0] === v) || st.metric === v) return;
  st.metric = v;
  barPick = null;
  saveState();
  syncControls();
  renderChart();
  announceChange();
}

async function selectView(v) {
  if (!VIEWS.some((x) => x[0] === v) || st.view === v) return;
  st.view = v;
  barPick = null;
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
  document.querySelectorAll('#rg-chart [data-rg-bar]').forEach((b) => {
    b.classList.toggle('is-on', b.dataset.rgBar === barPick || b.dataset.rgBar === estRegion);
  });
}

function mapPointToLatLon(svg, e) {
  if (!svg || !geo) return null;
  const view = geo.view || [-180, 78, 180, -58];
  const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
  try {
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(ctm.inverse());
    const lon = view[0] + (p.x / W) * (view[2] - view[0]);
    const lat = view[1] - (p.y / H) * (view[1] - view[3]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    if (lon < view[0] || lon > view[2] || lat > view[1] || lat < view[3]) return null;
    return { lat: Math.round(lat * 1000) / 1000, lon: Math.round(lon * 1000) / 1000 };
  } catch (err) {
    return null;
  }
}

async function placePinAt(lat, lon, source) {
  if (pinBusy || !Number.isFinite(lat) || !Number.isFinite(lon)) return;
  pinBusy = true;
  const la = Math.round(lat * 1000) / 1000;
  const lo = Math.round(lon * 1000) / 1000;
  let res;
  try {
    res = await ctx.engine.resolveLocation({ lat: la, lon: lo, limit: 1 });
  } catch (err) {
    res = null;
  }
  const n = res && res.nearest && res.nearest[0];
  if (!n || !n.countryCode) {
    pinBusy = false;
    geoBusy = false;
    geoMsg = source === 'gps'
      ? 'Location could not be snapped to a covered region. Nothing changed.'
      : 'Could not find the nearest covered region. Nothing changed.';
    syncRegionBar();
    return;
  }
  const code = String(n.countryCode).toUpperCase();
  const name = regionName(code, n.country);
  const distanceKm = Number(n.distanceKm) || 0;
  const far = distanceKm > PIN_FAR_KM;
  pin = { lat: la, lon: lo, code, name, distanceKm, far, source };
  pinMsg = far
    ? `Nearest covered region: ${name} (${Math.round(distanceKm).toLocaleString('en-US')} km away). More than 1,500 km from the nearest engine site.`
    : `Nearest covered region: ${name}`;
  pinMode = false;
  pinBusy = false;
  geoBusy = false;
  geoMsg = '';
  await chooseRegion(code, { keepPin: true, focusAfter: false });
  if (st.view === 'map') {
    const g = document.querySelector('#rg-chart .rg-pin');
    if (g) g.setAttribute('data-rg-pin', '1');
  }
}

function useMyLocation() {
  if (geoBusy) return;
  geoMsg = '';
  if (!navigator.geolocation) {
    geoMsg = 'This browser has no location support. Nothing changed.';
    syncRegionBar();
    return;
  }
  geoBusy = true;
  const attempt = ++geoAttempt;
  syncRegionBar();
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      if (attempt !== geoAttempt || !geoBusy) return;
      await placePinAt(pos.coords.latitude, pos.coords.longitude, 'gps');
    },
    (err) => {
      if (attempt !== geoAttempt) return;
      geoBusy = false;
      geoMsg = err && err.code === 1
        ? 'Location permission was denied. Nothing changed.'
        : 'Location could not be found. Nothing changed.';
      syncRegionBar();
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
  );
}

async function togglePinMode() {
  if (pinBusy || geoBusy) return;
  geoMsg = '';
  if (pinMode) {
    pinMode = false;
    syncRegionBar();
    return;
  }
  if (st.view !== 'map') {
    st.view = 'map';
    barPick = null;
    saveState();
    if (!geo) {
      try { await ensureGeo(); } catch (e) { /* mapHtml shows retry */ }
    }
    pinMode = true;
    syncControls();
    renderChart();
    announceChange();
    return;
  }
  pinMode = true;
  syncRegionBar();
}

function applyVolumeInput() {
  if (!base || base.empty || !model) return;
  const eff = effVolume();
  if (!(eff.in + eff.out > 0)) return;
  const seq = ++activeSeq;
  computeResult(eff, estRegion).then((res) => {
    if (seq !== activeSeq || !document.getElementById('rg-chart')) return;
    model = buildModel(res);
    estRegion = resultRegionCode(res) || estRegion;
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
    if (a === 'pin-mode') { togglePinMode(); return; }
    if (a === 'geo') { useMyLocation(); return; }
    if (a === 'default-region') { useDefaultRegion(); return; }
    if (a === 'use-nearest-region') {
      const code = act.dataset.code || '';
      if (code) chooseRegion(code, { focusAfter: true });
      return;
    }
    if (a === 'retry-map') {
      ensureGeo().then(() => { if (model && st.view === 'map') { renderChart(); syncControls(); } }).catch(() => {});
      return;
    }
  }
  if (pinMode && st.view === 'map' && t.closest('.rg-map')) {
    const svg = t.closest('svg.rg-map-svg') || (t.closest('.rg-map') && t.closest('.rg-map').querySelector('svg.rg-map-svg'));
    const ll = mapPointToLatLon(svg, e);
    if (ll) { e.preventDefault(); placePinAt(ll.lat, ll.lon, 'pin'); }
    return;
  }
  const g = t.closest('[data-rg-region]');
  if (g && g.closest('#rg-chart')) { e.preventDefault(); chooseRegion(g.dataset.rgRegion, { focusAfter: false }); return; }
  const bar = t.closest('[data-rg-bar]');
  if (bar && bar.closest('#rg-chart')) {
    const code = bar.dataset.rgBar;
    barPick = barPick === code ? null : code;
    syncBarSelection();
    return;
  }
  if (st.view === 'map' && t.closest && t.closest('.rg-map')) {
    if (!t.closest('[data-rg-region]')) showHomeDetail();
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
  if (e.key === 'Escape') {
    if (pinMode) { pinMode = false; syncRegionBar(); return; }
    const bar = e.target && e.target.closest && e.target.closest('[data-rg-bar]');
    const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
    if (bar || (g && g.closest('#rg-chart'))) {
      barPick = null;
      syncBarSelection();
      showHomeDetail();
      return;
    }
  }
  const g = e.target && e.target.closest && e.target.closest('#rg-chart [data-rg-region]');
  if (!g) return;
  const code = g.dataset.rgRegion;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    chooseRegion(code, { focusAfter: true });
    return;
  }
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
    const opts = mapOptions();
    if (!opts.length) return;
    const idx = opts.findIndex((el) => el.dataset.rgRegion === code);
    if (idx < 0) return;
    e.preventDefault();
    let next = idx;
    if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = opts.length - 1;
    else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % opts.length;
    else next = (idx - 1 + opts.length) % opts.length;
    focusMapOption(opts[next].dataset.rgRegion);
  }
}
function onPointerOver(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (!g || !g.closest('#rg-chart')) return;
  const code = g.dataset.rgRegion;
  if (lastHover === code) return;
  lastHover = code;
  showDetail(code, code === estRegion);
}
function onPointerOut(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (!g || !g.closest('#rg-chart')) return;
  const to = e.target && e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-rg-region]') : null;
  if (to === g) return;
  lastHover = null;
  showHomeDetail();
}
function onFocusIn(e) {
  const g = e.target && e.target.closest && e.target.closest('#rg-chart [data-rg-region]');
  if (!g) return;
  focusCode = g.dataset.rgRegion;
  lastHover = focusCode;
  setRoving(focusCode);
  showDetail(focusCode, focusCode === estRegion);
}
function onFocusOut(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (!g || !g.closest('#rg-chart')) return;
  const to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-rg-region]') : null;
  if (to === g) return;
  lastHover = null;
  if (!to) showHomeDetail();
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

async function viewRegions() {
  await ensureCss();
  st = loadState();
  estRegion = '';
  focusCode = null;
  barPick = null;
  pin = null;
  pinMode = false;
  pinMsg = '';
  pinBusy = false;
  geoBusy = false;
  geoMsg = '';
  geoAttempt++;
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
  estRegion = base.regionCode || resultRegionCode(base.result);
  focusCode = estRegion || null;
  const eff = effVolume();
  let result;
  try {
    result = await computeResult(eff, estRegion);
  } catch (e) {
    return errorHtml('Kleen could not build the region explorer from these rows. Check the data and try again.');
  }
  model = buildModel(result);
  estRegion = resultRegionCode(result) || estRegion;
  focusCode = estRegion || null;
  redrawCount = 0;
  attach();
  return pageHtml();
}

export function createExplorer(c) {
  ctx = c;
  ({ visibleResults, loadSaved, clampHistoryRange } = c);
  return { viewRegions };
}
