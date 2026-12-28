// Pure data model for the Regions route (Pass 43). No DOM, storage or fetch:
// source resolution, center aggregation, the Results unit rule, map bins,
// legend labels and axis ticks all live here so they can be checked directly.

import { fmtTokens, unitFor } from './format.js';
import { buildRegionGeometry, MARKER_RADIUS_SVG, MARKER_TARGET_HALF_SVG } from './region-hits.js';

export const LS_KEY = 'kleen.regions.v1';
export const METRICS = [['co2', 'CO2'], ['water', 'Water'], ['energy', 'Energy']];
export const VIEWS = [['map', 'Map'], ['bar', 'Bar'], ['ranked', 'Ranked']];
export const LABEL = { metric: Object.fromEntries(METRICS), view: Object.fromEntries(VIEWS) };
export const EMPTY_MSG = 'No estimate data in this period.';
export const RANKED_SORT_LINE = 'Ranked by upper estimate';

const SUMMARY_TOTALS = {
  co2: (result) => result.totals.co2,
  water: (result) => result.totals.water && result.totals.water.total,
  energy: (result) => result.totals.energy,
};

// One shared reference per metric keeps the chart, readout, rows and tables in
// the same unit. The reference includes both the largest regional high and the
// period total so selecting Water cannot show litres in one place and mL in another.
export function unitRefFor(data, kind) {
  if (!data) return undefined;
  const key = kind || data.metric;
  if (data.unitRefs && data.unitRefs[key] != null) return data.unitRefs[key];
  if (data.single && data.data && data.data[0]) return data.data[0].mid;
  return data.maxHigh;
}

export function normalizeState(raw) {
  const st = { metric: 'co2', view: 'map' };
  if (raw && typeof raw === 'object') {
    if (METRICS.some(([v]) => v === raw.metric)) st.metric = raw.metric;
    if (VIEWS.some(([v]) => v === raw.view)) st.view = raw.view;
  }
  return st;
}

const zero = () => ({ low: 0, mid: 0, high: 0 });
const addRange = (a, b) => ({ low: a.low + (b.low || 0), mid: a.mid + (b.mid || 0), high: a.high + (b.high || 0) });
const up = (v) => String(v || '').toUpperCase();

export function geoName(geo, code) {
  const r = geo && geo.regions && geo.regions[code];
  return r && r.n ? r.n : '';
}
export function engineRegions(sourced, geo) {
  const out = [];
  const seen = new Set();
  for (const r of Array.isArray(sourced) ? sourced : []) {
    if (!r) continue;
    const code = up(r.code);
    if (!code || seen.has(code)) continue;
    seen.add(code);
    out.push({ code, name: r.name || geoName(geo, code) || code });
  }
  if (!out.length && geo && geo.regions) {
    for (const code of Object.keys(geo.regions)) {
      if (seen.has(code)) continue;
      seen.add(code);
      out.push({ code, name: geo.regions[code].n || code });
    }
  }
  return out;
}

export function centerCode(center, areas, regions) {
  if (!center) return '';
  const id = center.id || center.areaId || '';
  const row = (Array.isArray(areas) ? areas : []).find((a) => a && a.id === id);
  if (row && row.countryCode) return up(row.countryCode);
  const country = String(center.country || '').trim().toLowerCase();
  if (country) {
    const hit = (regions || []).find((r) => r.name.toLowerCase() === country);
    if (hit) return hit.code;
  }
  return '';
}
export function aggregateByRegion(result, areas, regions) {
  const by = new Map();
  if (!result || result.unavailable || !Array.isArray(result.centers)) return by;
  for (const c of result.centers) {
    const code = centerCode(c, areas, regions);
    if (!code) continue;
    let item = by.get(code);
    if (!item) { item = { energy: zero(), water: zero(), co2: zero() }; by.set(code, item); }
    if (c.energy) item.energy = addRange(item.energy, c.energy);
    if (c.water) item.water = addRange(item.water, c.water);
    if (c.co2) item.co2 = addRange(item.co2, c.co2);
  }
  return by;
}

export function savedRange(rec) {
  if (rec && rec.range && rec.range.from && rec.range.to) return { from: rec.range.from, to: rec.range.to };
  const day = (rec && (rec.day || String(rec.savedAt || '').slice(0, 10))) || '';
  return { from: day, to: day };
}
export function estimateContext(location, areas) {
  const loc = location || {};
  const areaRow = loc.area ? (Array.isArray(areas) ? areas : []).find((a) => a && a.id === loc.area) : null;
  const hasCoords = typeof loc.lat === 'number' && Number.isFinite(loc.lat) && typeof loc.lon === 'number' && Number.isFinite(loc.lon);
  return {
    region: loc.country || null,
    accountCountry: loc.country || null,
    area: areaRow ? areaRow.id : null,
    areaLabel: areaRow ? areaRow.site : (loc.country ? `${loc.country} (no area set)` : null),
    lat: hasCoords ? loc.lat : null,
    lon: hasCoords ? loc.lon : null,
    locationSource: loc.source || null,
  };
}

// Saved result from ?result= first, then the current period, then the newest
// saved result, then the plain no-usage state.
export async function resolveSource(d) {
  const visible = d.visibleResults(d.account, d.loadSaved());
  const saved = (kind, rec) => {
    const range = savedRange(rec);
    const s = { kind, rec, result: rec.result, range, day: rec.day || String(rec.savedAt || '').slice(0, 10) || range.to };
    if (kind === 'saved' && d.queryId) s.openId = rec.id;
    return s;
  };
  const wantId = String(d.queryId || d.openResultId || '');
  if (wantId) {
    const rec = visible.find((r) => r.id === wantId);
    if (rec) return saved('saved', rec);
  }
  const pr = d.periodRange();
  const clamped = d.clampHistoryRange(d.account, pr.from, pr.to);
  const range = { from: clamped.from, to: clamped.to };
  let rows = [];
  try { rows = d.buildRows(range) || []; } catch (e) { rows = []; }
  if (rows.length) {
    const result = await d.engine.estimate({
      rows, period: { from: range.from, to: range.to },
      context: estimateContext(d.location, d.areas),
    });
    return { kind: 'current', rec: null, result, range, day: '' };
  }
  if (visible.length) {
    const rec = [...visible].sort((a, b) => String(b.savedAt || '').localeCompare(String(a.savedAt || '')) || String(b.day || '').localeCompare(String(a.day || '')))[0];
    return saved('latest', rec);
  }
  return { kind: 'empty', rec: null, result: null, range, day: '' };
}

/* ---------- display formatting: same unitFor rule as Results ---------- */
// One precision rule for every Regions number in its displayed unit:
// 100 or more is a whole number, under 100 keeps one decimal. A positive
// number under 0.05 stays "<0.1" so small results do not round to zero.
export function regionNum(v) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return '—';
  if (v === 0) return '0';
  const a = Math.abs(v);
  if (a < 0.05) return '<0.1';
  const rounded = Math.round((v + (v >= 0 ? Number.EPSILON : -Number.EPSILON)) * 10) / 10;
  if (Math.abs(rounded) >= 100) return Math.round(v).toLocaleString('en-US');
  return rounded.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
export function regionParts(rec, kind, unitRef) {
  const u = unitFor(kind, unitRef == null ? rec.mid : unitRef);
  const f = u.factor;
  return {
    unit: u.unit,
    lowText: regionNum(rec.low * f), midText: regionNum(rec.mid * f), highText: regionNum(rec.high * f),
  };
}
// Bar rows show the range; Ranked rows show the region's own value. Multi-region
// views pass the shared scale maximum so axis, rows and readout use one unit.
export function rowValue(rec, kind, unitRef) {
  const p = regionParts(rec, kind, unitRef);
  return `${p.lowText} – ${p.highText} ${p.unit}`;
}
export function rowMidValue(rec, kind, unitRef) {
  const p = regionParts(rec, kind, unitRef);
  return `${p.midText} ${p.unit}`;
}
export function mapLabel(rec, kind, unitRef) {
  if (!rec || !rec.hasData) return `${rec ? rec.name : ''}. Region not covered.`;
  const p = regionParts(rec, kind, unitRef);
  return `${rec.name}. ${p.midText} ${p.unit}. Range ${p.lowText} to ${p.highText} ${p.unit}.`;
}
export function readoutFor(code, data) {
  if (!code) {
    const msg = (data && data.emptyMsg) || EMPTY_MSG;
    return { kind: 'empty', name: '', value: msg, plain: msg };
  }
  const rec = data && data.byCode ? data.byCode.get(code) : null;
  const name = rec ? rec.name : (data && data.nameByCode.get(code)) || code;
  if (!rec || !rec.hasData) {
    return { kind: 'gap', name, value: 'Region not covered', plain: `${name}. Region not covered.` };
  }
  const p = regionParts(rec, data.metric, unitRefFor(data, data.metric));
  return {
    kind: 'data', name,
    value: `${p.midText} ${p.unit} · Range ${p.lowText} – ${p.highText} ${p.unit}`,
    plain: `${rec.name}. ${p.midText} ${p.unit}. Range ${p.lowText} to ${p.highText} ${p.unit}.`,
  };
}

/* ---------- period summary: engine totals and the top region share ---------- */
function buildSummary(result, data, rawBy) {
  if (!result || !result.totals || !data.data.length) return null;
  const top = data.data[0];
  const rawTop = rawBy.get(top.code);
  const tok = result.totals.tokens || {};
  const tin = Number.isFinite(tok.in) ? tok.in : 0;
  const tout = Number.isFinite(tok.out) ? tok.out : 0;
  const tokenStat = (tin + tout) > 0
    ? { midText: fmtTokens(tin + tout), detailText: `in ${fmtTokens(tin)} · out ${fmtTokens(tout)}` }
    : null;
  const spec = [
    ['co2', 'CO2', result.totals.co2],
    ['water', 'Water', result.totals.water && result.totals.water.total],
    ['energy', 'Energy', result.totals.energy],
  ];
  const totals = [];
  for (const [key, label, rec] of spec) {
    if (!rec || !Number.isFinite(rec.mid)) continue;
    const ref = unitRefFor(data, key);
    const p = regionParts(rec, key, ref);
    const u = unitFor(key, ref == null ? rec.mid : ref);
    const raw = rawTop && rawTop[key];
    const partMid = raw && Number.isFinite(raw.mid) ? raw.mid : null;
    const pct = rec.mid > 0 && partMid != null ? (partMid / rec.mid) * 100 : null;
    const regionText = partMid != null ? `${regionNum(partMid * u.factor)} ${u.unit}` : '—';
    totals.push({ key, label, midText: p.midText, lowText: p.lowText, highText: p.highText, unit: p.unit, regionText, shareText: pct == null ? '—' : `${regionNum(pct)}%` });
  }
  if (!totals.length) return null;
  const gapN = data.gaps.length;
  const gapNote = gapN
    ? `${gapN} ${gapN === 1 ? 'region has' : 'regions have'} no data: no serving data center for these usage rows. Add a usage row for a provider or model that runs there to show it here.`
    : '';
  return { topName: top.name, tokenStat, totals, gapNote };
}

/* ---------- view model ---------- */
export function buildViewData({ metric, result, regions, areas, geo }) {
  const unavailable = !!(result && result.unavailable);
  const hasEstimate = !!(result && !unavailable && result.totals);
  const rawBy = hasEstimate ? aggregateByRegion(result, areas, regions) : new Map();
  const list = (regions || []).map((r) => {
    const raw = rawBy.get(r.code);
    const v = raw ? raw[metric] : null;
    const hasData = !!(v && (v.low || v.mid || v.high));
    return {
      code: r.code, name: r.name, hasData,
      low: hasData ? v.low : null, mid: hasData ? v.mid : null, high: hasData ? v.high : null,
    };
  });
  const data = list.filter((r) => r.hasData).sort((a, b) => b.high - a.high || b.mid - a.mid || a.name.localeCompare(b.name));
  const gaps = list.filter((r) => !r.hasData).sort((a, b) => a.name.localeCompare(b.name));
  const byCode = new Map(list.map((r) => [r.code, r]));
  const nameByCode = new Map(list.map((r) => [r.code, r.name]));
  if (geo && geo.regions) {
    for (const code of Object.keys(geo.regions)) {
      if (byCode.has(code)) continue;
      const rec = { code, name: geoName(geo, code) || code, hasData: false, low: null, mid: null, high: null };
      byCode.set(code, rec);
      nameByCode.set(code, rec.name);
      gaps.push(rec);
    }
    gaps.sort((a, b) => a.name.localeCompare(b.name));
  }
  let maxHigh = 0;
  for (const r of data) if (r.high > maxHigh) maxHigh = r.high;
  const unitRefs = {};
  for (const kind of ['co2', 'water', 'energy']) {
    let ref = 0;
    for (const item of rawBy.values()) {
      const v = item[kind] && item[kind].high;
      if (Number.isFinite(v) && v > ref) ref = v;
    }
    const totals = hasEstimate && SUMMARY_TOTALS[kind] ? SUMMARY_TOTALS[kind](result) : null;
    if (totals) {
      for (const v of [totals.low, totals.mid, totals.high]) if (Number.isFinite(v) && v > ref) ref = v;
    }
    unitRefs[kind] = ref > 0 ? ref : 0;
  }
  let emptyMsg = '';
  if (unavailable) emptyMsg = result.line || 'No estimate for this region.';
  else if (!hasEstimate || !data.length) emptyMsg = EMPTY_MSG;
  const total = Math.max(list.length, geo && geo.regions ? Object.keys(geo.regions).length : 0) || list.length || 40;
  const out = {
    metric, data, gaps, byCode, nameByCode, maxHigh, maxScale: maxHigh > 0 ? maxHigh : 1,
    unitRefs,
    total, hasEstimate, unavailable, emptyMsg, empty: false, single: data.length === 1,
    bins: [], legendHead: '', summary: null,
  };
  // Plain empty state (no usage rows) is separate from an unavailable region
  // estimate, which keeps the engine's own explanation.
  out.empty = !unavailable && !data.length;
  out.bins = mapBins(out);
  out.legendHead = mapLegendHead(out);
  out.summary = hasEstimate && out.data.length ? buildSummary(result, out, rawBy) : null;
  return out;
}

function legendUnit(kind, min, max) {
  if (kind === 'energy') return max < 1 ? { unit: 'Wh', factor: 1000 } : { unit: 'kWh', factor: 1 };
  if (kind === 'water') return max < 1 ? { unit: 'mL', factor: 1000 } : { unit: 'L', factor: 1 };
  if (kind === 'co2') return max >= 1000 ? { unit: 'kg', factor: 0.001 } : { unit: 'g', factor: 1 };
  return { unit: '', factor: 1 };
}
const midRange = (data) => {
  const mids = data.data.map((r) => r.mid).sort((a, b) => a - b);
  return { min: mids[0], max: mids[mids.length - 1], mids };
};

// Two bins only: lower and upper half, with the midpoint range once in the
// legend heading (unit in the heading too). Single-region maps show their
// full low-high range in the region's natural unit.
export function mapBins(data) {
  if (!data.data.length) return [];
  const kind = data.metric;
  if (data.single) {
    const rec = data.data[0];
    const p = regionParts(rec, kind, unitRefFor(data, kind));
    const range = `${p.lowText} – ${p.highText} ${p.unit}`;
    return [{ cls: 'rgx-fill-k2', max: Infinity, label: `${rec.name ? `${rec.name}, ` : ''}${range}` }];
  }
  const { min, max, mids } = midRange(data);
  if (!(max > min)) return [{ cls: 'rgx-fill-k1', max: Infinity, label: 'All regions' }];
  let cut = mids[Math.floor(mids.length / 2)];
  if (!(cut > min && cut < max)) cut = min + (max - min) / 2;
  return [
    { cls: 'rgx-fill-k1', max: cut, label: 'Lower half' },
    { cls: 'rgx-fill-k2', max: Infinity, label: 'Upper half' },
  ];
}
export function mapLegendHead(data) {
  if (!data || data.data.length < 2) return '';
  const { min, max } = midRange(data);
  const ref = unitRefFor(data, data.metric);
  const u = ref != null ? unitFor(data.metric, ref) : legendUnit(data.metric, min, max);
  const lo = regionNum(min * u.factor), hi = regionNum(max * u.factor);
  return max > min ? `Midpoint · ${lo} – ${hi} ${u.unit}` : `Midpoint · ${lo} ${u.unit}`;
}
export function fillClass(rec, data) {
  if (!rec || !rec.hasData || !data.bins.length) return 'rgx-fill-nodata';
  if (data.bins.length === 1) return data.bins[0].cls;
  return rec.mid <= data.bins[0].max ? data.bins[0].cls : data.bins[1].cls;
}

export function mapOrder(data, geo) {
  const order = [];
  const seen = new Set();
  const add = (code) => {
    if (!code || seen.has(code) || !geo || !geo.regions || !geo.regions[code]) return;
    seen.add(code);
    order.push(code);
  };
  data.data.forEach((r) => add(r.code));
  data.gaps.forEach((r) => add(r.code));
  return order;
}

export function rowGeometry(rec, data) {
  const pct = (v) => Math.max(0, Math.min(100, (v / data.maxScale) * 100));
  const lo = pct(rec.low), hi = pct(rec.high), mid = pct(rec.mid);
  return { lo, hi, mid, w: Math.max(0, hi - lo) };
}

export function axisTicks(data) {
  // Chart and tables share one unit reference for the selected metric.
  const u = unitFor(data.metric, unitRefFor(data, data.metric));
  const fmt = (v) => `${regionNum(v * u.factor)} ${u.unit}`.trim();
  const max = data.maxScale;
  if (data.single && data.data[0]) {
    const rec = data.data[0];
    const midPct = max > 0 ? Math.max(0, Math.min(100, (rec.mid / max) * 100)) : 0;
    // A single-region middle tick would mark the estimate, not an arithmetic
    // midpoint, so it can be misread as a second scale point. Drop it.
    return { zero: fmt(0), mid: fmt(rec.mid), max: fmt(rec.high || max), midPct, highPct: 100, showMid: false };
  }
  const mid = fmt(max / 2);
  return { zero: fmt(0), mid, max: fmt(max), midPct: 50, highPct: 100, showMid: mid !== fmt(0) && mid !== fmt(max) };
}

export function contextText(source, data) {
  if (!source || !data) return '';
  const rng = source.range ? `${source.range.from} to ${source.range.to}` : '';
  if (source.kind === 'empty') return `No usage · ${rng}`;
  if (data.unavailable) return `No estimate · ${rng}`;
  const n = data.data.length === data.total ? `${data.data.length} countries with data` : `${data.data.length} of ${data.total} countries with data`;
  if (source.kind === 'saved' || source.kind === 'latest') return `Saved result from ${source.day || source.range.from} · ${rng} · ${n}`;
  return `Current estimate · ${rng} · ${n}`;
}

/* ---------- SVG geometry: reuse the shared hit projector ---------- */
export function mapGeometry(geo) {
  return buildRegionGeometry(geo, (geo && geo.view) || [-180, 78, 180, -58]);
}
function shapePath(shape) {
  let d = '';
  for (const poly of (shape && shape.polys) || []) {
    const pts = poly.pts || [];
    if (pts.length < 2) continue;
    for (let i = 0; i < pts.length; i++) d += (i === 0 ? 'M' : 'L') + pts[i][0] + ' ' + pts[i][1];
    d += 'Z';
  }
  return d;
}
// The repo projector keeps a marker centre for micro-regions (SG, HK, BH)
// whose polygons are sub-pixel at phone size. Draw a small visible dot plus a
// hit circle; the controller sizes the visible dot in CSS px and the hit
// circle to a 44 px touch target after layout.
export function shapeOutlineSvg(shape, markerRadius = MARKER_RADIUS_SVG) {
  const m = shape && shape.marker;
  const marker = m
    ? `<circle class="rgx-marker" cx="${m.x}" cy="${m.y}" r="${markerRadius}" vector-effect="non-scaling-stroke"/>`
    : '';
  return `<path d="${shapePath(shape)}" vector-effect="non-scaling-stroke"/>${marker}`;
}
export function shapeSvg(shape) {
  const m = shape && shape.marker;
  const hit = m
    ? `<circle class="rgx-hit" cx="${m.x}" cy="${m.y}" r="${MARKER_TARGET_HALF_SVG}" vector-effect="non-scaling-stroke"/>`
    : '';
  return `${shapeOutlineSvg(shape)}${hit}`;
}

/* ---------- Pass 73/74: example map crop follows the selected region ---------- */
// The first-run example map is decorative: outlines only, no numbers. The
// Americas keep the tall Americas crop from Pass 71. Other regions get a tall
// crop around the selected region when whole outlines fit; very large or
// wrapping shapes (for example NZ) fall back to the whole world. Both use the
// frame's own ratio so the outlines fill the frame with no empty bands.
export const EXAMPLE_AMERICAS_CODES = ['US', 'CA', 'MX', 'BR', 'CL'];
export const EXAMPLE_CROP_ASPECT = 1.18;
export function exampleMapPlan(geom, countryCode) {
  const shapes = (geom && geom.shapes) || {};
  const codes = Object.keys(shapes).filter((code) => shapes[code]);
  if (!codes.length) return null;
  const W = geom.W || 1000;
  const H = geom.H || 378;
  const code = String(countryCode || '').toUpperCase();
  const americas = !code || EXAMPLE_AMERICAS_CODES.includes(code);
  if (americas) {
    // Tall example crop (complete Americas shapes only) so the outline fills the frame height with no clipped fragments.
    const padX = W * 0.002, padY = H * 0.003;
    const crop = { x: 12, y: -16, w: 424, h: 398 };
    const visible = codes.filter((c) => {
      const s = shapes[c];
      if (s.marker) return s.marker.x >= crop.x && s.marker.x <= crop.x + crop.w && s.marker.y >= crop.y && s.marker.y <= crop.y + crop.h;
      return s.minX >= crop.x + padX && s.maxX <= crop.x + crop.w - padX && s.minY >= crop.y + padY && s.maxY <= crop.y + crop.h - padY;
    });
    const draw = [...visible.filter((c) => !shapes[c].marker), ...visible.filter((c) => shapes[c].marker)];
    if (!draw.length) return null;
    return { world: false, fit: false, crop, draw };
  }
  const bounds = { x: 0, y: -16, w: W, h: H + 32 };
  const target = shapes[code];
  let crop = null;
  if (target) {
    const bw = Math.max(1, target.maxX - target.minX);
    const bh = Math.max(1, target.maxY - target.minY);
    const cx = (target.minX + target.maxX) / 2;
    const cy = (target.minY + target.maxY) / 2;
    let cw = Math.max(bw * 3.2, 220);
    let ch = cw / EXAMPLE_CROP_ASPECT;
    if (ch < bh * 2.4) { ch = bh * 2.4; cw = ch * EXAMPLE_CROP_ASPECT; }
    if (cw > bounds.w) { cw = bounds.w; ch = cw / EXAMPLE_CROP_ASPECT; }
    if (ch > bounds.h) { ch = bounds.h; cw = ch * EXAMPLE_CROP_ASPECT; }
    const pad = 0.5;
    const fit = (x, y) => {
      const box = { x, y, w: cw, h: ch };
      const visible = codes.filter((c) => {
        const sh = shapes[c];
        if (sh.marker) return sh.marker.x >= box.x && sh.marker.x <= box.x + box.w && sh.marker.y >= box.y && sh.marker.y <= box.y + box.h;
        return sh.minX >= box.x + pad && sh.maxX <= box.x + box.w - pad && sh.minY >= box.y + pad && sh.maxY <= box.y + box.h - pad;
      });
      const area = visible.reduce((a, c) => { const sh = shapes[c]; return a + (sh.maxX - sh.minX) * (sh.maxY - sh.minY); }, 0);
      return { box, visible, score: visible.length * 100 + area / 1000 };
    };
    const margin = Math.min(cw, ch) * 0.04;
    const xs = [cx - cw / 2, target.maxX + margin - cw, target.minX - margin, bounds.x, bounds.x + bounds.w - cw];
    const ys = [cy - ch / 2, target.maxY + margin - ch, target.minY - margin, bounds.y, bounds.y + bounds.h - ch];
    let best = null;
    for (const rawX of xs) for (const rawY of ys) {
      const x = Math.max(bounds.x, Math.min(bounds.x + bounds.w - cw, rawX));
      const y = Math.max(bounds.y, Math.min(bounds.y + bounds.h - ch, rawY));
      const cand = fit(x, y);
      if (!cand.visible.includes(code)) continue;
      if (!best || cand.score > best.score + 0.01) best = cand;
    }
    if (best) crop = best.box;
  }
  if (crop) {
    const pad = 0.5;
    const visible = codes.filter((c) => {
      const sh = shapes[c];
      if (sh.marker) return sh.marker.x >= crop.x && sh.marker.x <= crop.x + crop.w && sh.marker.y >= crop.y && sh.marker.y <= crop.y + crop.h;
      return sh.minX >= crop.x + pad && sh.maxX <= crop.x + crop.w - pad && sh.minY >= crop.y + pad && sh.maxY <= crop.y + crop.h - pad;
    });
    const draw = [...visible.filter((c) => !shapes[c].marker), ...visible.filter((c) => shapes[c].marker)];
    return { world: false, fit: true, crop, draw };
  }
  // Whole world, using the full outline bounds so no outline is cropped.
  const draw = [...codes.filter((c) => !shapes[c].marker), ...codes.filter((c) => shapes[c].marker)];
  return { world: true, fit: true, crop: bounds, draw };
}

/* ---------- Pass 44/46 map framing ---------- */
// Single-region results focus around the covered region with nearby outlines
// as context. Multi-region maps keep the whole world; on a phone the map is
// wider than the viewport and pans sideways at a readable height.
export const FOCUS_DESKTOP_AR = 2.67;
export const FOCUS_PHONE_AR = 1.28;
export const PHONE_MAP_BREAKPOINT = 599.98;
// The focused crop keeps whole shapes only, then fits their union box inside
// a frame with this even margin on all four sides at the reference widths.
export const FOCUS_PAD_DESKTOP_PX = 24;
export const FOCUS_PAD_PHONE_PX = 16;
export const FOCUS_FRAME_DESKTOP_PX = 1148;
export const FOCUS_FRAME_PHONE_PX = 351;
export function mapFocusBox(geom, code, narrow) {
  const W = (geom && geom.W) || 1000, H = (geom && geom.H) || 378;
  const full = { x: 0, y: 0, w: W, h: H };
  const shape = geom && geom.shapes && geom.shapes[code];
  if (!shape) return full;
  const ar = narrow ? FOCUS_PHONE_AR : FOCUS_DESKTOP_AR;
  const bw = Math.max(1, shape.maxX - shape.minX);
  const bh = Math.max(1, shape.maxY - shape.minY);
  const cx = (shape.minX + shape.maxX) / 2;
  const cy = (shape.minY + shape.maxY) / 2;
  const isMarker = !!shape.marker;
  let cw = isMarker ? (narrow ? 160 : 520) : Math.max(bw, bh * ar) * 5.5;
  let ch = cw / ar;
  // Large regions already read on the world map; keep that context intact.
  if (cw > W * 0.72 || ch > H * 0.72) return full;
  if (cw < 60) { cw = 60; ch = cw / ar; }
  let x = cx - cw / 2, y = cy - ch / 2;
  if (x < 0) x = 0;
  if (x + cw > W) x = W - cw;
  if (y < 0) y = 0;
  if (y + ch > H) y = H - ch;
  let box = { x, y, w: cw, h: ch };
  // Grow the crop around the focus shape until complete neighbour outlines
  // fit inside, so sparse single-region crops keep context without slicing a
  // polygon at the frame edge. Large crops fall back to the world map.
  const insideCount = (b) => {
    let n = 0;
    for (const codeKey of Object.keys(geom.shapes || {})) {
      if (shapeInsideBox(geom.shapes[codeKey], b)) n++;
    }
    return n;
  };
  const maxW = W * 0.72, maxH = H * 0.72;
  const target = narrow ? 6 : 4;
  const centered = (nw, nh) => {
    let nx = cx - nw / 2, ny = cy - nh / 2;
    if (nx < 0) nx = 0;
    if (nx + nw > W) nx = W - nw;
    if (ny < 0) ny = 0;
    if (ny + nh > H) ny = H - nh;
    return { x: nx, y: ny, w: nw, h: nh };
  };
  for (let i = 0; i < 10 && insideCount(box) < target; i++) {
    const nw = box.w * 1.22, nh = nw / ar;
    if (nw > maxW || nh > maxH) break;
    box = centered(nw, nh);
  }
  // A very sparse crop (no neighbours close by) still keeps at least a few
  // whole context shapes by using the largest allowed crop before world fallback.
  if (insideCount(box) < 4) {
    const nw = Math.min(maxW, maxH * ar), nh = nw / ar;
    if (nw > box.w) box = centered(nw, nh);
  }
  if (insideCount(box) < 2) return full;
  return box;
}
export function shapeIntersectsBox(shape, box) {
  if (!shape || !box) return false;
  const pad = shape.marker ? 0 : 2;
  return shape.maxX + pad >= box.x && shape.minX - pad <= box.x + box.w
    && shape.maxY + pad >= box.y && shape.minY - pad <= box.y + box.h;
}
// Focused crops only draw shapes that fit wholly inside the crop frame, so
// no coarse polygon is sliced at the frame edge and no stray fragment shows.
export function shapeInsideBox(shape, box) {
  if (!shape || !box) return false;
  const eps = 0.01;
  return shape.minX >= box.x - eps && shape.maxX <= box.x + box.w + eps
    && shape.minY >= box.y - eps && shape.maxY <= box.y + box.h + eps;
}
export function mapPlan(geom, data, order, narrow) {
  const shapes = (geom && geom.shapes) || {};
  const W = (geom && geom.W) || 1000, H = (geom && geom.H) || 378;
  const codes = (order || []).filter((c) => shapes[c]);
  const dataCodes = codes.filter((c) => { const r = data && data.byCode.get(c); return r && r.hasData; });
  const total = data && data.total ? data.total : codes.length;
  const world = { x: 0, y: 0, w: W, h: H };
  if (dataCodes.length === 1) {
    const crop = mapFocusBox(geom, dataCodes[0], narrow);
    const focused = !(crop.x === 0 && crop.y === 0 && crop.w === W && crop.h === H);
    if (!focused) return { focused: false, focusCode: dataCodes[0], pan: false, bands: [{ key: 'all', box: world, codes, label: `Map of ${total} regions` }] };
    const kept = codes.filter((c) => shapeInsideBox(shapes[c], crop));
    if (kept.length < 2) return { focused: false, focusCode: dataCodes[0], pan: false, bands: [{ key: 'all', box: world, codes, label: `Map of ${total} regions` }] };
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const c of kept) {
      const s = shapes[c];
      if (s.minX < minX) minX = s.minX;
      if (s.maxX > maxX) maxX = s.maxX;
      if (s.minY < minY) minY = s.minY;
      if (s.maxY > maxY) maxY = s.maxY;
    }
    const contentW = Math.max(1e-6, maxX - minX), contentH = Math.max(1e-6, maxY - minY);
    const framePx = narrow ? FOCUS_FRAME_PHONE_PX : FOCUS_FRAME_DESKTOP_PX;
    const padPx = narrow ? FOCUS_PAD_PHONE_PX : FOCUS_PAD_DESKTOP_PX;
    // Padding in geometry units: at the reference frame width this renders
    // as exactly padPx on every side, centred on the kept shapes' union box.
    const pad = (padPx / Math.max(1, framePx - 2 * padPx)) * contentW;
    const fit = { x: minX - pad, y: minY - pad, w: contentW + 2 * pad, h: contentH + 2 * pad };
    return { focused: true, focusCode: dataCodes[0], pan: false, bands: [{ key: 'all', box: fit, crop, codes, label: `Map of ${total} regions` }] };
  }
  // Narrow screens fit the whole world; no clipped map and no sideways pan.
  return { focused: false, focusCode: '', pan: false, bands: [{ key: 'all', box: world, codes, label: `Map of ${total} regions` }] };
}
