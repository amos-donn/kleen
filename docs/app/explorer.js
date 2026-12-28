// By-region data explorer. Loaded on demand by the Regions route.
// Numbers come from the same engine estimate as Results, aggregated per region
// with the low-to-high range kept. Geometry is a lazy local Natural Earth asset.
// The selected region is stored in the app location setting (country code and
// optional area row); Regions actions store only the chosen region, not
// coordinates. The shell passes app helpers in; map hit geometry comes from the
// local region-hits.js module (Pass 29 split).

import { isTabletWidth, buildRegionGeometry, hitLayerHtml, layoutHitLayer, hitRegionAt } from './region-hits.js';
import { withBase } from '../src/base.js';

const LS_KEY = 'kleen.regions.v1';
const VOL_MAX = 1000000000000;
const PIN_FAR_KM = 1500;
function sourcedRegions() {
  const regs = ctx && ctx.state && ctx.state.sourced && ctx.state.sourced.regions;
  return Array.isArray(regs) ? regs : [];
}
function totalRegions() {
  return sourcedRegions().length;
}
function regionsWithData() {
  return new Set(sourcedRegions().filter((r) => r && r.gridCarbon != null && Number.isFinite(Number(r.gridCarbon)) && r.gridYear && r.gridSource).map((r) => String(r.code).toUpperCase()));
}
const PRIV_NOTE = 'Location stays in this browser.';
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
let pin = null;
let pinNoData = null;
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
let lastTouchTapAt = 0;
let pendingMapTouchClick = false;
let lastPickCode = null;
let pickFilter = 'all';
let embedded = false;
let hitGeo = null;
let hitGeoRef = null;
let hitGeoKey = '';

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
      .then((g) => { geo = g; landView = null; return g; })
      .catch((err) => { geoPromise = null; throw err; });
  }
  return geoPromise;
}

// Pass 24: embedded map crops the viewBox to the land bounds (small pad keeps
// strokes off the edge). The app Regions page keeps the full geo.view.
let landView = null;
function tightLandView() {
  if (landView) return landView;
  const fallback = (geo && geo.view) || [-180, 78, 180, -58];
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  const add = (lon, lat) => {
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) return;
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  };
  for (const code of Object.keys((geo && geo.regions) || {})) {
    const entry = geo.regions[code] || {};
    for (const flat of entry.p || []) {
      for (let i = 0; i + 1 < flat.length; i += 2) add(Number(flat[i]), Number(flat[i + 1]));
    }
    if (Array.isArray(entry.d) && entry.d.length >= 2) add(Number(entry.d[0]), Number(entry.d[1]));
  }
  if (!Number.isFinite(minLon) || !Number.isFinite(maxLon) || maxLon <= minLon || maxLat <= minLat) return fallback;
  const padLon = 1.5, padLat = 1.5;
  landView = [minLon - padLon, maxLat + padLat, maxLon + padLon, minLat - padLat];
  return landView;
}
function mapView() {
  return embedded ? tightLandView() : ((geo && geo.view) || [-180, 78, 180, -58]);
}
function getHitGeometry() {
  if (!geo) return null;
  const view = mapView();
  const key = view.join(',');
  if (!hitGeo || hitGeoRef !== geo || hitGeoKey !== key) {
    hitGeo = buildRegionGeometry(geo, view);
    hitGeoRef = geo;
    hitGeoKey = key;
  }
  return hitGeo;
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

/* Region profile readout: reuse the same area row the engine picks for a region. */
const GRID_CARBON_UNIT = 'g CO2e/kWh';
const CONF_RANK = { low: 0, medium: 1, high: 2 };
const ownFig = (f) => !!(f && typeof f === 'object' && !f.proxy);
function pickRegionArea(code, preferredId) {
  const rows = ((ctx && ctx.state && Array.isArray(ctx.state.areas)) ? ctx.state.areas : [])
    .filter((a) => a && a.kind !== 'anchor' && String(a.countryCode || '').toUpperCase() === code);
  if (!rows.length) return null;
  if (preferredId) { const pref = rows.find((r) => r.id === preferredId); if (pref) return pref; }
  const score = (r) => [
    ownFig(r.pue) && ownFig(r.wue) ? 1 : 0,
    ownFig(r.pue) || ownFig(r.wue) ? 1 : 0,
    [r.pue, r.wue, r.gridCarbonIntensity, r.gridWaterIntensity].filter(Boolean).length,
    (ownFig(r.gridCarbonIntensity) ? 1 : 0) + (ownFig(r.gridWaterIntensity) ? 1 : 0),
    CONF_RANK[r.confidence] || 0,
    ownFig(r.pue) ? 1 : 0,
    ownFig(r.wue) ? 1 : 0,
  ];
  return rows.slice().sort((a, b) => {
    const sa = score(a), sb = score(b);
    for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return sb[i] - sa[i];
    return String(a.id).localeCompare(String(b.id));
  })[0];
}
function gridCarbonNumber(row) {
  if (!row) return null;
  const g = row.gridCarbonIntensity;
  const v = g && typeof g === 'object' ? g.value : g;
  const n = Number(v);
  return v !== null && v !== undefined && v !== '' && Number.isFinite(n) ? n : null;
}
function regionProfile(code) {
  const up = String(code || '').toUpperCase();
  const loc = (ctx && ctx.state && ctx.state.location) || {};
  const preferred = String(loc.country || '').toUpperCase() === up ? loc.area : null;
  const row = pickRegionArea(up, preferred);
  const g = row && row.gridCarbonIntensity && typeof row.gridCarbonIntensity === 'object' ? row.gridCarbonIntensity : {};
  const src = sourcedRegions().find((r) => String(r.code || '').toUpperCase() === up) || null;
  return {
    row,
    gridCarbon: gridCarbonNumber(row),
    gridCarbonYear: g.year || (src && src.gridYear) || null,
    gridCarbonSourceUrl: g.sourceUrl || g.url || (src && src.gridSource) || null,
    waterStress: row && row.waterStress ? String(row.waterStress) : '',
  };
}
function fmtGridCarbon(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 'No data';
  return `${n.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${GRID_CARBON_UNIT}`;
}
function coveredRegionCodes() {
  const set = new Set();
  const src = sourcedRegions();
  if (src.length) for (const r of src) if (r && r.code) set.add(String(r.code).toUpperCase());
  for (const a of ((ctx && ctx.state && Array.isArray(ctx.state.areas)) ? ctx.state.areas : [])) {
    if (a && a.kind !== 'anchor' && a.countryCode) set.add(String(a.countryCode).toUpperCase());
  }
  if (geo && geo.regions) for (const c of Object.keys(geo.regions)) set.add(String(c).toUpperCase());
  return set;
}
function regionCodeFromValue(raw) {
  const v = String(raw == null ? '' : raw).trim();
  if (!v) return '';
  const up = v.toUpperCase();
  if (coveredRegionCodes().has(up)) return up;
  const low = v.toLowerCase();
  const rows = ((ctx && ctx.state && Array.isArray(ctx.state.areas)) ? ctx.state.areas : []).filter((a) => a && a.kind !== 'anchor');
  const row = rows.find((a) => String(a.country || '').toLowerCase() === low || String(a.countryCode || '').toLowerCase() === low || (String(a.countryCode || '').toUpperCase() === 'HK' && low === 'hong kong'));
  if (row) return String(row.countryCode).toUpperCase();
  if (geo && geo.regions) {
    const hit = Object.keys(geo.regions).find((c) => String(geo.regions[c].n || '').toLowerCase() === low);
    if (hit) return String(hit).toUpperCase();
  }
  return '';
}
function urlRegionParam() {
  try {
    const u = new URL(location.href);
    if (u.searchParams.has('region')) return u.searchParams.get('region');
    if (u.hash && u.hash.includes('?')) {
      const hp = new URLSearchParams(u.hash.slice(u.hash.indexOf('?') + 1));
      if (hp.has('region')) return hp.get('region');
    }
  } catch (e) { /* ignore */ }
  return null;
}
function syncRegionUrl(code) {
  try {
    const u = new URL(location.href);
    const val = String(code || '').trim().toUpperCase();
    if (val) u.searchParams.set('region', val); else u.searchParams.delete('region');
    if (u.hash && u.hash.includes('?')) {
      const [baseHash, hq] = u.hash.split('?');
      const hp = new URLSearchParams(hq || '');
      if (hp.has('region')) {
        hp.delete('region');
        const q = hp.toString();
        u.hash = q ? `${baseHash}?${q}` : baseHash;
      }
    }
    const next = u.pathname + u.search + u.hash;
    if (next !== location.pathname + location.search + location.hash) history.replaceState(history.state, '', next);
  } catch (e) { /* ignore */ }
}

function resultRegionCode(res) {
  const rm = res && res.region;
  return rm && rm.mode === 'selected' ? (rm.code || '') : '';
}
function regionMeta() {
  return (model && model.result && model.result.region) || null;
}
function regionLineText() {
  if (pinNoData) return '';
  const rm = regionMeta();
  if (rm && rm.mode === 'selected') return rm.line || `Region: ${rm.name || rm.code}.`;
  return DEFAULT_LINE;
}
function regionName(code, fallback) { return regName(code, fallback); }
function routingMeta() { return (model && model.result && model.result.routing) || null; }
function routingLineText() { if (pinNoData) return ''; const rt = routingMeta(); return rt && rt.line ? rt.line : ''; }
function routingPairText() { if (pinNoData) return ''; const rt = routingMeta(); return rt && rt.pair ? rt.pair : ''; }
function routingRangeText() { if (pinNoData) return ''; const rt = routingMeta(); return rt && rt.rangeLabel ? rt.rangeLabel : ''; }
function unavailableHtml(res) {
  const rt = (res && res.routing) || {};
  const near = (res && res.nearest) || rt.nearest || null;
  const pair = (res && res.pair) || rt.pair || '';
  const noData = !!(res && (res.reason === 'region-no-data' || res.noEstimate));
  const line = (res && res.line) || (noData ? 'No estimate for this location.' : 'This model is not served in the selected region.');
  const title = noData ? 'No estimate' : 'No estimate for this model and region pair';
  const btn = near ? (noData ? `Switch to nearest region with data: ${near.name}` : `Switch region to ${near.name}`) : '';
  return `<div class="rg-blocked" data-rg-unavailable data-model-region-pair="${esc(pair)}" data-model-routing="${esc(rt.line || line)}">
    <p class="rg-blocked-title">${esc(title)}</p>
    <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${esc(line)}</p>
    ${pair ? `<p class="hint" data-route-pair data-model-region-pair>${esc(pair)}</p>` : ''}
    ${near ? `<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-rg-action="use-nearest-region" data-code="${esc(near.code)}" data-name="${esc(near.name)}">${esc(btn)}</button></div>` : ''}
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
    return { metric, unit: '', list: [], maxHigh: 0, totalRegions: totalRegions(), hasGeo: !!geo, unavailable: true };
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
  return { metric, unit: u.unit, list, maxHigh, totalRegions: totalRegions(), hasGeo: !!geo };
}

function pathFor(entry) {
  const view = mapView();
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
  const view = mapView();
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
  const view = mapView();
  const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
  const projX = (lon) => Math.round((((lon - view[0]) / (view[2] - view[0])) * W) * 10) / 10;
  const projY = (lat) => Math.round((((view[1] - lat) / (view[1] - view[3])) * H) * 10) / 10;
  const dataBy = new Map(data.list.map((r) => [r.code, r]));
  const noData = Object.keys(geo.regions)
    .filter((c) => !dataBy.has(c))
    .sort((a, b) => geo.regions[a].n.localeCompare(geo.regions[b].n));
  const order = [...data.list.map((r) => r.code), ...noData];
  const hitGeom = getHitGeometry();
  const roving = order.includes(focusCode) ? focusCode : (order.includes(estRegion) ? estRegion : order[0]);
  const paths = order.map((code) => {
    const entry = geo.regions[code];
    if (!entry) return '';
    const r = dataBy.get(code);
    const name = r ? r.name : entry.n;
    const prof = regionProfile(code);
    const carbonTxt = prof.gridCarbon == null ? 'no data' : fmtGridCarbon(prof.gridCarbon);
    const waterTxt = prof.waterStress || 'no data';
    let label;
    if (r) {
      const pair = fmtPair(r.low, r.high);
      label = `${name}, ${pair[0]} to ${pair[1]} ${data.unit}${estRegion === code ? ', selected estimate region' : ''}`;
    } else {
      label = `${name}, no estimate data in this view`;
    }
    label += `, grid carbon ${carbonTxt}, water stress ${waterTxt}`;
    const cls = `rg-region${r ? '' : ' is-nodata'}${estRegion === code ? ' is-est' : ''}`;
    // Pass 29: marker dots are visual only; the single hit layer below owns
    // every target, including the three marker regions.
    const dot = entry.d ? `<circle class="rg-micro" cx="${projX(entry.d[0])}" cy="${projY(entry.d[1])}" r="6" vector-effect="non-scaling-stroke"/>` : '';
    return `<g class="${cls}" data-rg-region="${esc(code)}" data-rg-name="${esc(name)}" role="option" aria-selected="${estRegion === code}" aria-label="${esc(label)}" tabindex="${code === roving ? '0' : '-1'}"><path d="${pathFor(entry)}" vector-effect="non-scaling-stroke"/>${dot}</g>`;
  }).join('');
  const hasSelection = !!(estRegion && geo.regions[estRegion]);
  // Pass 29: one aria-hidden target layer replaces the old marker circles and
  // the Pass 28 44 px rectangles. Tablet embedded maps emit all 40 targets so
  // any tap inside a target resolves through shape geometry; other widths emit
  // only marker targets, which keeps marker picking on phone and desktop.
  const targets = hitGeom ? hitLayerHtml(hitGeom, order, embedded && isTabletWidth()) : '';
  const detail = hasSelection ? detailHtml(estRegion) : '';
  return `<div class="rg-map-wrap">
    <div class="rg-map${pinMode ? ' is-pinmode' : ''}${hasSelection ? ' has-selection' : ''}">
      <svg class="rg-map-svg" viewBox="0 0 ${W} ${H}" role="listbox" aria-label="Covered countries, ${totalRegions()} regions" aria-describedby="rg-map-help" preserveAspectRatio="xMidYMid meet">
        <g class="rg-regions">${paths}</g>
        ${targets ? `<g class="rg-hits" aria-hidden="true">${targets}</g>` : ''}
        ${pinSvg()}
      </svg>
    </div>
    <p class="sr-only" id="rg-map-help">Map of ${totalRegions()} covered countries. Use arrow keys to move through the list. Press Enter or Space to select the estimate region.</p>
    <div class="rg-detail pos-bl" id="rg-detail" data-rg-detail="${hasSelection ? esc(estRegion) : ''}" data-rg-pinned="${hasSelection ? 'true' : 'false'}"${hasSelection ? '' : ' hidden'}>${detail}</div>
  </div>`;
}

function layoutMapHits() {
  const svg = document.querySelector('#rg-chart .rg-map-svg');
  if (svg) layoutHitLayer(svg);
}

function finishMapPaint() {
  if (st.view !== 'map' || !model) return;
  layoutMapHits();
  const el = document.getElementById('rg-detail');
  if (!el) return;
  if (estRegion && geo && geo.regions[estRegion]) {
    if (el.hidden || el.dataset.rgDetail !== estRegion) showDetail(estRegion, true);
    else { el.dataset.rgPinned = 'true'; placeDetail(estRegion); }
  } else if (!el.hidden) hideDetail();
}

function mapLegendHtml(data) {
  const hint = embedded ? '' : `<span class="hint rg-legend-hint">${data.list.length} of ${data.totalRegions} regions in this estimate.</span>`;
  return `<div class="rg-legend-row rg-legend-keys">
    <span class="rg-leg-item"><span class="rg-sw rg-sw-land" aria-hidden="true"></span>Land</span>
    <span class="rg-leg-item"><span class="rg-sw rg-sw-selected" aria-hidden="true"></span>Selected region</span>
    ${hint}
  </div>`;
}

function barNoteHtml() {
  return '';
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
    const on = estRegion === r.code;
    return `<button type="button" class="rg-bar-row${on ? ' is-on' : ''}" data-rg-bar="${esc(r.code)}" aria-pressed="${on}" aria-label="${esc(label)}">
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
    const on = estRegion === r.code;
    return `<tr class="${on ? 'is-on' : ''}" data-rg-rank-row="${esc(r.code)}"><th scope="row"><button type="button" class="rg-rank-btn" data-rg-rank="${esc(r.code)}" aria-pressed="${on}">${esc(r.name)}</button></th><td class="num r">${pair[0]}</td><td class="num r">${pair[1]}</td><td class="num r">${esc(data.unit)}</td></tr>`;
  }).join('');
  return `<div class="rg-table-wrap"><table class="rg-rank">
    <caption class="sr-only">Regions sorted by high value, with low and high kept</caption>
    <thead><tr><th scope="col">Region</th><th scope="col" class="r">Low</th><th scope="col" class="r">High</th><th scope="col" class="r">Unit</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

function pickerRegions() {
  const src = sourcedRegions();
  const regions = geo && geo.regions ? geo.regions : null;
  let list;
  if (src.length) {
    list = src.map((r) => { const code = String(r.code || '').toUpperCase(); return { code, name: r.name || regName(code, code) }; });
  } else if (regions) {
    list = Object.keys(regions).map((code) => ({ code, name: regName(code, regions[code].n) }));
  } else {
    return null;
  }
  list.sort((a, b) => a.name.localeCompare(b.name));
  return { list, codes: regionsWithData(), total: totalRegions() };
}
function pickerHtml() {
  if (!embedded) return '';
  const p = pickerRegions();
  if (!p) return '';
  const selected = estRegion || '';
  const tab = p.list.some((r) => r.code === selected) ? selected : (p.list[0] && p.list[0].code);
  const allOn = pickFilter !== 'data';
  const rows = p.list.map((r) => {
    const data = p.codes.has(r.code);
    const on = r.code === selected;
    const hidden = pickFilter === 'data' && !data;
    return `<li class="rg-pick-opt${data ? ' is-data' : ''}${on ? ' is-on' : ''}" id="rg-pick-${esc(r.code)}" role="option" data-rg-pick="${esc(r.code)}" aria-selected="${on}" tabindex="${r.code === tab ? '0' : '-1'}"${hidden ? ' hidden' : ''}><span class="rg-pick-name">${esc(r.name)}</span>${data ? '<span class="rg-pick-tag">data</span>' : ''}${on ? '<span class="rg-pick-sel" aria-hidden="true">Selected</span>' : ''}</li>`;
  }).join('');
  return `<div class="rg-pick-head">
    <span class="rg-pick-title" id="rg-pick-label">Pick a region</span>
    <div class="rg-pick-bar"><span class="rg-pick-count" id="rg-pick-count">${p.codes.size} of ${p.total} with data</span><div class="rg-pick-filter" role="group" aria-label="Filter regions"><button type="button" class="rg-pick-f${allOn ? ' is-on' : ''}" data-rg-pick-filter="all" aria-pressed="${allOn}">All ${p.total}</button><button type="button" class="rg-pick-f${allOn ? '' : ' is-on'}" data-rg-pick-filter="data" aria-pressed="${!allOn}">With data ${p.codes.size}</button></div></div>
  </div>
  <ul class="rg-pick-list" id="rg-pick-list" role="listbox" aria-label="Pick a region" aria-describedby="rg-pick-count">${rows}</ul>`;
}
function pickOptions() {
  return [...document.querySelectorAll('#rg-pick [data-rg-pick]')].filter((el) => !el.hidden);
}

// One Tab from a listbox option leaves the listbox in one move. SVG options
// otherwise blur to <body> first because the browser treats the focused <g>
// as having no next tab stop. Find the next/previous tabbable control in DOM
// order outside the listbox so focus lands on the real next control.
function tabbableOutsideListbox(listbox, backwards) {
  const sel = 'a[href], button, input, select, textarea, [tabindex]';
  const all = [...document.querySelectorAll(sel)];
  const usable = all.filter((el) => {
    if (listbox.contains(el)) return false;
    if (el.disabled || el.getAttribute('tabindex') === '-1') return false;
    if (el.hidden || el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    if (el.tagName === 'INPUT' && el.type === 'hidden') return false;
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    return el.getClientRects().length > 0;
  });
  if (!usable.length) return null;
  if (backwards) {
    return usable.filter((el) => listbox.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING).pop() || null;
  }
  return usable.find((el) => listbox.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) || null;
}
function scrollPick(el, center) {
  const list = el.closest('.rg-pick-list');
  if (!list || !list.clientHeight) return;
  if (center) {
    // Pass 30: at tablet the list shows six whole 34 px rows. Align the
    // selected row to a whole row so no neighbour is half clipped.
    const rowH = el.offsetHeight || 0;
    const rows = rowH > 0 ? Math.round(list.clientHeight / rowH) : 0;
    const wholeRows = rows >= 2 && Math.abs(rows * rowH - list.clientHeight) < 1 && window.matchMedia && window.matchMedia('(min-width: 521px) and (max-width: 899px)').matches;
    if (wholeRows) {
      const opts = pickOptions();
      const idx = opts.indexOf(el);
      if (idx >= 0) {
        const maxTop = Math.max(0, opts.length - rows);
        const topIdx = Math.max(0, Math.min(idx - Math.floor(rows / 2), maxTop));
        list.scrollTop = topIdx * rowH;
        return;
      }
    }
    list.scrollTop = Math.max(0, el.offsetTop - (list.clientHeight - el.offsetHeight) / 2);
    return;
  }
  const lr = list.getBoundingClientRect(), r = el.getBoundingClientRect();
  if (r.top < lr.top) list.scrollTop -= lr.top - r.top;
  else if (r.bottom > lr.bottom) list.scrollTop += r.bottom - lr.bottom;
}
function focusPick(code) {
  const opts = pickOptions();
  const el = opts.find((x) => x.dataset.rgPick === code);
  if (!el) return;
  opts.forEach((x) => x.setAttribute('tabindex', x === el ? '0' : '-1'));
  try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { /* ignore */ } }
  scrollPick(el, false);
}
function syncPicker() {
  const host = document.getElementById('rg-pick');
  if (!host) return;
  if (st.view === 'map' && !host.firstChild && geo) host.innerHTML = pickerHtml();
  const p = pickerRegions();
  if (!p) return;
  const count = document.getElementById('rg-pick-count');
  if (count) count.textContent = `${p.codes.size} of ${p.total} with data`;
  const allBtn = host.querySelector('[data-rg-pick-filter="all"]');
  const dataBtn = host.querySelector('[data-rg-pick-filter="data"]');
  if (allBtn) allBtn.textContent = `All ${p.total}`;
  if (dataBtn) dataBtn.textContent = `With data ${p.codes.size}`;
  host.querySelectorAll('[data-rg-pick-filter]').forEach((b) => {
    const on = b.dataset.rgPickFilter === pickFilter;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const allOpts = [...host.querySelectorAll('[data-rg-pick]')];
  if (!allOpts.length) return;
  const selected = estRegion || '';
  allOpts.forEach((el) => {
    const code = el.dataset.rgPick;
    const on = code === selected;
    el.classList.toggle('is-on', on);
    el.setAttribute('aria-selected', String(on));
    el.hidden = pickFilter === 'data' && !p.codes.has(code);
    const mark = el.querySelector('.rg-pick-sel');
    if (on && !mark) {
      const s = document.createElement('span');
      s.className = 'rg-pick-sel';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = 'Selected';
      el.appendChild(s);
    } else if (!on && mark) mark.remove();
  });
  const opts = allOpts.filter((el) => !el.hidden);
  if (!opts.length) return;
  const active = document.activeElement;
  const activeOpt = active && active.closest ? active.closest('#rg-pick [data-rg-pick]') : null;
  const activeVis = activeOpt && !activeOpt.hidden ? activeOpt : null;
  const selOpt = opts.find((el) => el.dataset.rgPick === selected);
  const tabOpt = activeVis || selOpt || opts[0];
  allOpts.forEach((el) => el.setAttribute('tabindex', el === tabOpt ? '0' : '-1'));
  const list = document.getElementById('rg-pick-list');
  if (list && selOpt && !activeVis && (lastPickCode !== selected || selOpt.offsetTop < list.scrollTop || selOpt.offsetTop + selOpt.offsetHeight > list.scrollTop + list.clientHeight)) scrollPick(selOpt, true);
  else if (list && !activeVis && !selOpt && lastPickCode !== selected) list.scrollTop = 0;
  lastPickCode = selected;
}
function setPickFilter(v) {
  const next = v === 'data' ? 'data' : 'all';
  if (next === pickFilter) return;
  pickFilter = next;
  const list = document.getElementById('rg-pick-list');
  if (list) list.scrollTop = 0;
  lastPickCode = null;
  syncPicker();
}

function sourceFootHtml() {
  return `<div class="rg-foot"><p class="hint"><a class="inline-link" href="${withBase('/mockup/method/')}">Method</a></p></div>`;
}

function contextHtml() {
  if (!base || !model) return '';
  const total = Math.max(totalRegions(), geo ? Object.keys(geo.regions || {}).length : 0);
  const withData = regionsWithData();
  const dataCount = withData.size;
  const blocked = pinNoData || (model.result && model.result.unavailable ? model.result : null);
  if (embedded) {
    const parts = [];
    const sep = '<span class="rg-ctx-sep"> · </span>';
    const countPart = (text) => `<span class="rg-ctx-count">${text}</span>`;
    const label = ctx.requestLabel ? ctx.requestLabel() : '';
    if (label) {
      const bits = label.split(' · ');
      parts.push(`<span class="rg-ctx-model">${esc(bits[0])}</span>`);
      if (bits.length > 1) parts.push(`<span class="rg-ctx-req">${esc(bits.slice(1).join(' · '))}</span>`);
    }
    const rm = regionMeta();
    const selected = estRegion || (rm && rm.mode === 'selected' ? rm.code : '');
    if (blocked) {
      parts.push(countPart(blocked.line || 'No estimate'));
    } else if (selected) {
      const name = (rm && rm.name) || regName(selected, selected);
      if (withData.has(String(selected).toUpperCase())) {
        parts.push(countPart(`${esc(name)} is 1 of the ${dataCount} regions with data (${total} regions total)`));
      } else {
        parts.push(countPart(`${esc(name)} is not among the ${dataCount} regions with data (${total} regions total)`));
      }
    } else {
      parts.push(countPart(`${dataCount} of ${total} regions with data`));
    }
    return parts.join(sep);
  }
  const bt = baseTokens();
  const eff = effVolume();
  const changed = eff.in !== bt.in || eff.out !== bt.out;
  const parts = [];
  parts.push(base.saved ? `Saved result${base.saved.day ? ` from ${esc(base.saved.day)}` : ''}` : 'Current estimate');
  if (base.range) parts.push(`${esc(base.range.from)} to ${esc(base.range.to)}`);
  if (blocked) parts.push(blocked.line || 'No estimate');
  else parts.push(`${dataCount} of ${total} regions with data`);
  if (changed) parts.push('volume adjusted');
  parts.push(base.saved ? '<a href="#/results">Back to result</a>' : '<a href="#/results">Open Results</a>');
  return parts.join(' · ');
}

function controlsHtml() {
  const mBtns = METRICS.map(([v, l]) => `<button type="button" class="rg-opt${st.metric === v ? ' is-on' : ''}" data-rg-action="metric" data-rg-value="${v}" aria-pressed="${st.metric === v}">${l}</button>`).join('');
  const vBtns = VIEWS.map(([v, l]) => `<button type="button" class="rg-opt${st.view === v ? ' is-on' : ''}" data-rg-action="view" data-rg-value="${v}" aria-pressed="${st.view === v}">${l}</button>`).join('');
  if (embedded) {
    return `<div class="rg-bar-controls" role="group" aria-label="Region explorer controls">
    <div class="rg-set" role="group" aria-label="Metric">${mBtns}</div>
    <div class="rg-set" role="group" aria-label="View">${vBtns}</div>
  </div>`;
  }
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
  if (pinMode) return 'Click the map to drop a pin.';
  if (pinNoData) return '';
  return pinMsg;
}

function regionBarHtml() {
  const selCls = regionMeta() && regionMeta().mode === 'selected' ? ' is-selected' : '';
  if (embedded) {
    return `<div class="rg-regionbar rg-embed-bar" aria-label="Estimate region controls">
    <p class="hint rg-region-line${selCls}" id="rg-region-line" data-estimate-region>${esc(regionLineText())}</p>
    <button type="button" class="rg-opt rg-opt-line" data-rg-action="default-region"${estRegion ? '' : ' hidden'}>Use default region</button>
    <p class="hint rg-geo-line" id="rg-geo-msg" role="status">${esc(geoMsg)}</p>
  </div>`;
  }
  return `<div class="rg-regionbar" aria-label="Estimate region controls">
    <div class="rg-region-actions" role="group" aria-label="Estimate region">
      <button type="button" class="rg-opt rg-opt-line${pinMode ? ' is-on' : ''}" data-rg-action="pin-mode" aria-pressed="${pinMode}">Drop a pin</button>
      <span class="rg-geo-wrap">
        <button type="button" class="rg-opt rg-opt-line" data-rg-action="geo"${geoBusy ? ' aria-busy="true"' : ''}>${geoBusy ? 'Finding location…' : 'Use my location'}</button>
        <span class="hint rg-priv">${esc(PRIV_NOTE)}</span>
      </span>
      <button type="button" class="rg-opt rg-opt-line" data-rg-action="default-region"${estRegion ? '' : ' hidden'}>Use default region</button>
    </div>
    <p class="hint rg-region-line${selCls}" id="rg-region-line" data-estimate-region>${esc(regionLineText())}</p>
    <p class="hint rg-routing-line" id="rg-routing-line" data-rg-routing data-model-routing-line>${esc(routingLineText())}</p>
    <p class="hint rg-routing-pair" id="rg-routing-pair" data-model-region-pair>${esc(routingPairText())}</p>
    <p class="hint rg-range-label" id="rg-routing-range" data-routing-range-label${routingRangeText() ? '' : ' hidden'}>${esc(routingRangeText())}</p>
    <p class="hint rg-pin-line" id="rg-pin-line" role="status">${esc(pinLineText())}</p>
    <p class="hint rg-geo-line" id="rg-geo-msg" role="status">${esc(geoMsg)}</p>
  </div>`;
}

function pageHtml() {
  const blocked = pinNoData || (model && model.result && model.result.unavailable ? model.result : null);
  const unavailable = !!blocked;
  const data = unavailable ? null : viewData(st.metric);
  const legend = unavailable ? '' : (st.view === 'map' ? mapLegendHtml(data) : st.view === 'bar' ? barNoteHtml() : '');
  const chart = unavailable ? unavailableHtml(blocked) : (st.view === 'map' ? mapHtml(data) : st.view === 'bar' ? barHtml(data) : rankedHtml(data));
  return `<div class="stack rg-page">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Regions</h1>
      <p class="lead">CO2, water and energy by region.</p>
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

function panelHtml() {
  const blocked = pinNoData || (model && model.result && model.result.unavailable ? model.result : null);
  const unavailable = !!blocked;
  const data = unavailable ? null : viewData(st.metric);
  const legend = unavailable ? '' : (st.view === 'map' ? mapLegendHtml(data) : st.view === 'bar' ? barNoteHtml() : '');
  const chart = unavailable ? unavailableHtml(blocked) : (st.view === 'map' ? mapHtml(data) : st.view === 'bar' ? barHtml(data) : rankedHtml(data));
  return `<div class="rg-explorer rg-embed" id="region-explorer" data-rg-metric="${st.metric}" data-rg-view="${st.view}" aria-labelledby="rg-heading">
    <p class="hint rg-embed-context" id="rg-context">${contextHtml()}</p>
    ${controlsHtml()}
    ${regionBarHtml()}
    <div class="sr-only" id="rg-live" role="status" aria-live="polite" aria-atomic="true"></div>
    <div class="rg-chart" id="rg-chart" data-rg-view="${st.view}" data-rg-metric="${st.metric}" data-rg-redraw="0">${chart}</div>
    <div class="rg-pick" id="rg-pick">${pickerHtml()}</div>
    <div id="rg-legend">${legend}</div>
    ${sourceFootHtml()}
  </div>`;
}

function embedMessageHtml(msg) {
  return `<div class="rg-explorer rg-embed" id="region-explorer" data-rg-metric="${st.metric}" data-rg-view="${st.view}" aria-labelledby="rg-heading"><p class="hint rg-empty">${esc(msg)}</p></div>`;
}

async function emptyHtml(range) {
  const { exampleEstimateHtml } = await import('./example.js');
  return `<div class="stack rg-page">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Regions</h1><p class="lead">CO2, water and energy by region.</p></div>
    <section class="panel empty-state" aria-label="No usage in this period">
      <h2 class="panel-title">No results in this period.</h2>
      <p class="hint mt8">No usage from ${esc(range.from)} to ${esc(range.to)}.</p>
      <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
    </section>
    ${await exampleEstimateHtml(ctx.engine, { title: 'Example saved result' })}
  </div>`;
}

function errorHtml(msg) {
  return `<div class="stack rg-page">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Regions</h1></div>
    <section class="panel rg-explorer"><p class="err" role="alert">${esc(msg)}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Analyze home</a></p></section>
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
  if (line) {
    line.textContent = regionLineText();
    const rm = regionMeta();
    line.classList.toggle('is-selected', !!(rm && rm.mode === 'selected'));
  }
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
  syncPicker();
}

function announceChange() {
  const live = document.getElementById('rg-live');
  if (live) live.textContent = `${LABEL.metric[st.metric]}, ${LABEL.view[st.view]} view.`;
}
function announceRegion() {
  const live = document.getElementById('rg-live');
  if (!live) return;
  if (pinNoData) { live.textContent = pinNoData.line; return; }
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
function focusBarCode(code) {
  const el = [...document.querySelectorAll('#rg-chart [data-rg-bar]')].find((b) => b.dataset.rgBar === code);
  if (!el) return;
  try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { /* ignore */ } }
}
function focusRankCode(code) {
  const el = [...document.querySelectorAll('#rg-chart [data-rg-rank]')].find((b) => b.dataset.rgRank === code);
  if (!el) return;
  try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { /* ignore */ } }
}
function focusSelectedControl(code) {
  if (!code) return;
  if (st.view === 'map') focusMapOption(code);
  else if (st.view === 'bar') focusBarCode(code);
  else if (st.view === 'ranked') focusRankCode(code);
}
function detailOverlapsRegion(g) {
  const el = document.getElementById('rg-detail');
  if (!el || el.hidden || !g) return false;
  const d = el.getBoundingClientRect();
  // Pass 24: test each polygon of a multi-part region separately. A single
  // path can hold mainland France plus overseas polygons, and its union bbox
  // would block every corner even when the corner is over open ocean.
  const svg = document.querySelector('#rg-chart .rg-map-svg');
  const entry = geo && geo.regions && geo.regions[g.dataset.rgRegion];
  const ctm = svg && svg.getScreenCTM ? svg.getScreenCTM() : null;
  if (entry && entry.p && ctm && ctm.inverse) {
    const inv = ctm.inverse();
    const a = new DOMPoint(d.left, d.top).matrixTransform(inv);
    const c = new DOMPoint(d.right, d.bottom).matrixTransform(inv);
    const view = mapView();
    const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
    const px = (lon) => (((lon - view[0]) / (view[2] - view[0])) * W);
    const py = (lat) => (((view[1] - lat) / (view[1] - view[3])) * H);
    const x1 = Math.min(a.x, c.x), x2 = Math.max(a.x, c.x), y1 = Math.min(a.y, c.y), y2 = Math.max(a.y, c.y);
    const pad = 2;
    for (const flat of entry.p) {
      let bx1 = Infinity, bx2 = -Infinity, by1 = Infinity, by2 = -Infinity;
      for (let i = 0; i + 1 < flat.length; i += 2) {
        const x = px(Number(flat[i])), y = py(Number(flat[i + 1]));
        if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
        if (x < bx1) bx1 = x; if (x > bx2) bx2 = x;
        if (y < by1) by1 = y; if (y > by2) by2 = y;
      }
      if (bx2 < bx1 || by2 < by1) continue;
      if (x2 + pad > bx1 && x1 - pad < bx2 && y2 + pad > by1 && y1 - pad < by2) return true;
    }
    if (Array.isArray(entry.d) && entry.d.length >= 2) {
      const mx = px(Number(entry.d[0])), my = py(Number(entry.d[1]));
      if (x2 + pad > mx - 6 && x1 - pad < mx + 6 && y2 + pad > my - 6 && y1 - pad < my + 6) return true;
    }
    return false;
  }
  const r = g.getBoundingClientRect();
  return !(d.right <= r.left || d.left >= r.right || d.bottom <= r.top || d.top >= r.bottom);
}
function placeDetail(code) {
  const el = document.getElementById('rg-detail');
  if (!el || el.hidden) return;
  el.classList.remove('pos-br', 'pos-tl', 'pos-tr', 'pos-below');
  el.classList.add('pos-bl');
  const g = mapOptions().find((x) => x.dataset.rgRegion === code);
  if (!g) return;
  if (window.matchMedia && window.matchMedia('(max-width: 520px)').matches) return;
  if (!detailOverlapsRegion(g)) return;
  for (const c of ['pos-br', 'pos-tl', 'pos-tr']) {
    el.classList.remove('pos-bl', 'pos-br', 'pos-tl', 'pos-tr', 'pos-below');
    el.classList.add(c);
    if (!detailOverlapsRegion(g)) return;
  }
  el.classList.remove('pos-bl', 'pos-br', 'pos-tl', 'pos-tr');
  el.classList.add('pos-below');
}

function renderChart() {
  if (!model) return;
  const ch = document.getElementById('rg-chart');
  if (!ch) return;
  const blocked = pinNoData || (model.result && model.result.unavailable ? model.result : null);
  if (blocked) {
    ch.dataset.rgView = st.view;
    ch.dataset.rgMetric = st.metric;
    ch.innerHTML = unavailableHtml(blocked);
    const lg = document.getElementById('rg-legend');
    if (lg) lg.innerHTML = '';
    lastHover = null;
    redrawCount++;
    ch.dataset.rgRedraw = String(redrawCount);
    syncRegionBar();
    syncPicker();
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
    layoutMapHits();
  }
  syncRegionBar();
  syncPicker();
}

function detailHtml(code) {
  if (!model) return '';
  const data = viewData(st.metric);
  const r = data.list.find((x) => x.code === code);
  const entry = geo && geo.regions && geo.regions[code];
  const prof = regionProfile(code);
  const name = r ? r.name : (entry ? entry.n : regName(code, code));
  const carbon = prof.gridCarbon == null ? 'No data' : fmtGridCarbon(prof.gridCarbon);
  const carbonHtml = prof.gridCarbon != null && prof.gridCarbonSourceUrl
    ? `<a class="rg-d-src" href="${esc(prof.gridCarbonSourceUrl)}" target="_blank" rel="noopener noreferrer" title="Grid carbon source${prof.gridCarbonYear ? `, ${esc(String(prof.gridCarbonYear))}` : ''}">${esc(carbon)}</a>`
    : esc(carbon);
  const water = prof.waterStress ? prof.waterStress : 'No data';
  const note = r ? '' : '<span class="rg-d-sub">No estimate data for this region in this view.</span>';
  return `<span class="rg-d-name">${esc(name)}</span>
    <span class="rg-d-row"><span class="rg-d-k">Grid carbon</span><span class="rg-d-v num">${carbonHtml}</span></span>
    <span class="rg-d-row"><span class="rg-d-k">Water stress</span><span class="rg-d-v">${esc(water)}</span></span>${note}`;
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
  placeDetail(code);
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
    syncRegionUrl(estRegion);
    syncControls();
    renderChart();
    if (hadFocus) focusSelectedControl(estRegion);
  } catch (e) { /* keep the last good view */ }
  announceRegion();
}

async function chooseRegion(code, opts = {}) {
  if (!code) return;
  const keepPin = !!opts.keepPin;
  const active = document.activeElement;
  const inChart = !!(active && active.closest && active.closest('#rg-chart [data-rg-region], #rg-chart [data-rg-bar], #rg-chart [data-rg-rank]'));
  const hadFocus = !!opts.focusAfter || inChart;
  const savedMode = !!(base && base.saved);
  geoAttempt++;
  geoBusy = false;
  if (ctx.setRegion) ctx.setRegion(code, '');
  syncRegionUrl(code);
  pinNoData = null;
  if (!keepPin) { pin = null; pinMsg = ''; pinMode = false; }
  geoMsg = '';
  pinBusy = false;
  if (savedMode) {
    ctx.state.openResultId = null;
    estRegion = code;
    focusCode = code;
    await reloadCurrentForRegion(code, hadFocus);
    return;
  }
  estRegion = code;
  focusCode = code;
  if (st.view === 'map') {
    document.querySelectorAll('#rg-chart [data-rg-region]').forEach((g) => g.classList.toggle('is-est', g.dataset.rgRegion === code));
    const mapEl = document.querySelector('#rg-chart .rg-map');
    if (mapEl) mapEl.classList.add('has-selection');
  }
  const seq = ++activeSeq;
  try {
    const res = await computeResult(effVolume(), code);
    if (seq !== activeSeq || !document.getElementById('rg-chart')) return;
    model = buildModel(res);
    estRegion = resultRegionCode(res) || code;
    focusCode = estRegion;
    syncRegionUrl(estRegion);
    syncControls();
    renderChart();
    if (hadFocus) focusSelectedControl(estRegion);
    announceRegion();
  } catch (e) {
    syncRegionBar();
  }
}

async function useDefaultRegion() {
  geoAttempt++;
  geoBusy = false;
  pinNoData = null;
  if (ctx.setRegion) ctx.setRegion('', '');
  syncRegionUrl('');
  estRegion = '';
  focusCode = null;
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
    syncRegionUrl(estRegion);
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
  saveState();
  syncControls();
  renderChart();
  announceChange();
}

async function selectView(v) {
  if (!VIEWS.some((x) => x[0] === v) || st.view === v) return;
  st.view = v;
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

function mapPointToLatLon(svg, e) {
  if (!svg || !geo) return null;
  const view = mapView();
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
  const covered = res && res.covered != null ? !!res.covered : true;
  if (!covered) {
    // Outside the covered regions: never fall back silently. No estimate,
    // one explicit control to switch to the nearest region with data.
    const line = `No estimate for this location. Nearest region with data: ${name}.`;
    pin = { lat: la, lon: lo, code, name, distanceKm, far, source, outside: true };
    pinNoData = { reason: 'region-no-data', noEstimate: true, line, pair: '', nearest: { code, name }, routing: { line } };
    pinMsg = line;
    pinMode = false;
    pinBusy = false;
    geoBusy = false;
    geoMsg = '';
    syncControls();
    renderChart();
    announceRegion();
    return;
  }
  pinNoData = null;
  pin = { lat: la, lon: lo, code, name, distanceKm, far, source };
  pinMsg = far
    ? `Nearest covered region: ${name} (${Math.round(distanceKm).toLocaleString('en-US')} km). Far.`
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

function overlayMapActive() {
  return !!(embedded && isTabletWidth() && document.querySelector('#rg-chart .rg-map-svg'));
}
function isTouchDerived(e) {
  const sc = e && e.sourceCapabilities;
  if (sc && typeof sc.firesTouchEvents === 'boolean') return sc.firesTouchEvents;
  return Date.now() - lastTouchTapAt < 700;
}
function regionForTarget(t, x, y) {
  if (!t || !t.closest) return null;
  if (overlayMapActive()) {
    if (!t.closest('#rg-chart .rg-map')) return null;
    const svg = document.querySelector('#rg-chart .rg-map-svg');
    const code = hitRegionAt(getHitGeometry(), svg, Number(x), Number(y));
    return code ? (mapOptions().find((g) => g.dataset.rgRegion === code) || null) : null;
  }
  const hit = t.closest('#rg-chart .rg-hit-target');
  if (hit) return mapOptions().find((g) => g.dataset.rgRegion === hit.dataset.rgHit) || null;
  return t.closest('#rg-chart [data-rg-region]') || null;
}
function clearHitHover() {
  document.querySelectorAll('#rg-chart .rg-region.is-hover').forEach((g) => g.classList.remove('is-hover'));
}

function onPointerUp(e) {
  if (!e || e.pointerType !== 'touch' || pinMode || !overlayMapActive()) return;
  const t = e.target;
  if (!t || !t.closest || !t.closest('#rg-chart .rg-map')) return;
  lastTouchTapAt = Date.now();
  // The tap commits on pointerup. Swallow the trailing synthetic click in
  // onClick so a blocked result that shrinks the chart cannot land that click
  // on a picker row that moved up under the finger.
  pendingMapTouchClick = true;
  const g = regionForTarget(t, e.clientX, e.clientY);
  if (!g || !g.closest('#rg-chart')) { showHomeDetail(); return; }
  e.preventDefault();
  chooseRegion(g.dataset.rgRegion, { focusAfter: true });
}

function onPointerDown() {
  // A new touch or mouse press starts a new gesture; do not let a stale map
  // guard consume its click if the browser did not send a trailing click.
  if (pendingMapTouchClick) pendingMapTouchClick = false;
}

function onClick(e) {
  const t = e.target;
  if (!t || !t.closest) return;
  if (pendingMapTouchClick) {
    pendingMapTouchClick = false;
    if (isTouchDerived(e)) { e.preventDefault(); return; }
  }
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
  const pf = t.closest('[data-rg-pick-filter]');
  if (pf && pf.closest('#rg-pick')) {
    e.preventDefault();
    setPickFilter(pf.dataset.rgPickFilter);
    return;
  }
  const pick = t.closest('[data-rg-pick]');
  if (pick && pick.closest('#rg-pick')) {
    e.preventDefault();
    if (pick.dataset.rgPick !== estRegion) chooseRegion(pick.dataset.rgPick, { focusAfter: false });
    return;
  }
  if (overlayMapActive() && isTouchDerived(e) && t.closest('#rg-chart .rg-map')) { e.preventDefault(); return; }
  const g = regionForTarget(t, e.clientX, e.clientY);
  if (g && g.closest('#rg-chart')) { e.preventDefault(); chooseRegion(g.dataset.rgRegion, { focusAfter: true }); return; }
  const bar = t.closest('[data-rg-bar]');
  if (bar && bar.closest('#rg-chart')) {
    e.preventDefault();
    chooseRegion(bar.dataset.rgBar, { focusAfter: true });
    return;
  }
  const rankRow = t.closest('[data-rg-rank-row]');
  if (rankRow && rankRow.closest('#rg-chart')) {
    e.preventDefault();
    chooseRegion(rankRow.dataset.rgRankRow, { focusAfter: true });
    return;
  }
  if (st.view === 'map' && t.closest && t.closest('.rg-map')) {
    if (!regionForTarget(t, e.clientX, e.clientY)) showHomeDetail();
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
  const pick = e.target && e.target.closest && e.target.closest('#rg-pick [data-rg-pick]');
  if (pick) {
    const code = pick.dataset.rgPick;
    if (e.key === 'Tab') {
      const box = pick.closest('.rg-pick-list');
      const target = box ? tabbableOutsideListbox(box, e.shiftKey) : null;
      if (target) { e.preventDefault(); target.focus(); return; }
    }
    if (e.key === 'Escape') {
      if (estRegion) { e.preventDefault(); useDefaultRegion(); }
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (code !== estRegion) chooseRegion(code, { focusAfter: false });
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
      const opts = pickOptions();
      if (!opts.length) return;
      const idx = opts.findIndex((el) => el.dataset.rgPick === code);
      if (idx < 0) return;
      e.preventDefault();
      let next = idx;
      if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = opts.length - 1;
      else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % opts.length;
      else next = (idx - 1 + opts.length) % opts.length;
      focusPick(opts[next].dataset.rgPick);
    }
    return;
  }
  if (e.key === 'Escape') {
    if (pinMode) { pinMode = false; syncRegionBar(); return; }
    const root = document.getElementById('region-explorer');
    if (!root) return;
    const t = e.target;
    const tag = t && t.tagName ? String(t.tagName).toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    const inRegion = !!(t && ((t.closest && t.closest('#region-explorer')) || t === document.body));
    const bar = t && t.closest && t.closest('#rg-chart [data-rg-bar]');
    const g = t && t.closest && t.closest('#rg-chart [data-rg-region]');
    const rank = t && t.closest && t.closest('#rg-chart [data-rg-rank], #rg-chart [data-rg-rank-row]');
    if (inRegion && (bar || g || rank || estRegion)) {
      e.preventDefault();
      const code = g ? g.dataset.rgRegion : bar ? bar.dataset.rgBar : (rank ? (rank.dataset.rgRank || rank.dataset.rgRankRow) : '');
      const view = st.view;
      const focusChart = !!(bar || g || rank);
      Promise.resolve(useDefaultRegion()).then(() => {
        if (!focusChart || !code) return;
        if (view === 'map') focusMapOption(code);
        else if (view === 'bar') focusBarCode(code);
        else if (view === 'ranked') focusRankCode(code);
      });
      return;
    }
  }
  const g = e.target && e.target.closest && e.target.closest('#rg-chart [data-rg-region]');
  if (!g) return;
  const code = g.dataset.rgRegion;
  if (e.key === 'Tab') {
    const box = g.closest('.rg-map-svg') || g.closest('.rg-map');
    const target = box ? tabbableOutsideListbox(box, e.shiftKey) : null;
    if (target) { e.preventDefault(); target.focus(); return; }
  }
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
  if (overlayMapActive() && isTouchDerived(e)) return;
  const hit = e.target && e.target.closest && e.target.closest('#rg-chart .rg-hit-target');
  const overlay = overlayMapActive() && e.target && e.target.closest && !!e.target.closest('#rg-chart .rg-map');
  const g = regionForTarget(e.target, e.clientX, e.clientY);
  if (!g || !g.closest('#rg-chart')) return;
  clearHitHover();
  if (hit || overlay) g.classList.add('is-hover');
  const code = g.dataset.rgRegion;
  if (lastHover === code) return;
  lastHover = code;
  showDetail(code, code === estRegion);
}
function onPointerOut(e) {
  if (overlayMapActive() && isTouchDerived(e)) return;
  const hit = e.target && e.target.closest && e.target.closest('#rg-chart .rg-hit-target');
  const overlay = overlayMapActive() && e.target && e.target.closest && !!e.target.closest('#rg-chart .rg-map');
  const g = regionForTarget(e.target, e.clientX, e.clientY);
  if (!g || !g.closest('#rg-chart')) return;
  const to = regionForTarget(e.relatedTarget, e.clientX, e.clientY);
  if (to === g) return;
  if (hit || overlay) g.classList.remove('is-hover');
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
  // The focused region shows a detail panel with a source link after the map.
  // Keep that panel in place while focus is inside it so Tab does not remove
  // the link and drop focus to the page body.
  const inDetail = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('#rg-detail');
  if (inDetail) return;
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
  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('mouseover', onPointerOver);
  document.addEventListener('mouseout', onPointerOut);
  document.addEventListener('pointerup', onPointerUp);
  document.addEventListener('focusin', onFocusIn);
  document.addEventListener('focusout', onFocusOut);
  window.addEventListener('resize', onResize);
}

async function view(opts = {}) {
  embedded = !!opts.panel;
  await ensureCss();
  st = loadState();
  estRegion = '';
  focusCode = null;
  pin = null;
  pinNoData = null;
  pinMode = false;
  pinMsg = '';
  pinBusy = false;
  geoBusy = false;
  geoMsg = '';
  geoAttempt++;
  activeSeq = 0;
  lastPickCode = null;
  const rawParam = urlRegionParam();
  const urlCode = rawParam != null ? regionCodeFromValue(rawParam) : '';
  if (urlCode) {
    estRegion = urlCode;
    focusCode = urlCode;
    if (ctx.setRegion) ctx.setRegion(urlCode, '');
  } else if (rawParam != null && rawParam !== '') {
    syncRegionUrl('');
  }
  if (st.view === 'map') { try { await ensureGeo(); } catch (e) { /* handled in chart */ } }
  let loaded;
  try {
    loaded = await loadBase();
  } catch (e) {
    if (embedded) { base = null; model = null; return embedMessageHtml('Kleen could not build the region map for this request.'); }
    return errorHtml('Kleen could not build the region explorer from these rows. Check the data and try again.');
  }
  if (loaded.empty) { base = null; model = null; return embedded ? embedMessageHtml('Enter tokens to see this request by region.') : await emptyHtml(loaded.range); }
  base = loaded;
  if (embedded && !base.saved && Array.isArray(base.rows) && base.rows.length) {
    try {
      const engineModel = buildModel(await estimateRows(base.rows, base.range, ''));
      base.engineRegionCount = engineModel.byCode.size;
      base.engineRegionCodes = new Set(engineModel.byCode.keys());
    } catch (e) {
      base.engineRegionCount = null;
      base.engineRegionCodes = null;
    }
  }
  estRegion = urlCode || base.regionCode || resultRegionCode(base.result);
  focusCode = estRegion || null;
  const eff = effVolume();
  let result;
  try {
    result = await computeResult(eff, estRegion);
  } catch (e) {
    if (embedded) { base = null; model = null; return embedMessageHtml('Kleen could not build the region map for this request.'); }
    return errorHtml('Kleen could not build the region explorer from these rows. Check the data and try again.');
  }
  model = buildModel(result);
  estRegion = resultRegionCode(result) || estRegion;
  focusCode = estRegion || null;
  if (urlCode) syncRegionUrl(estRegion);
  redrawCount = 0;
  attach();
  const html = embedded ? panelHtml() : pageHtml();
  const afterPaint = () => { if (document.getElementById('rg-pick')) syncPicker(); finishMapPaint(); };
  setTimeout(afterPaint, 0);
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => requestAnimationFrame(afterPaint));
  return html;
}

async function viewRegions() { return view({ panel: false }); }
async function viewPanel() { return view({ panel: true }); }

async function selectFromHost(code) {
  if (!document.getElementById('region-explorer') || !base || !model) return;
  const want = String(code || '').trim().toUpperCase();
  if (!want) { await useDefaultRegion(); return; }
  if (want === String(estRegion || '').toUpperCase()) return;
  await chooseRegion(want, { focusAfter: false });
}

export function createExplorer(c) {
  ctx = c;
  ({ visibleResults, loadSaved, clampHistoryRange } = c);
  return { viewRegions, viewPanel, selectFromHost };
}
