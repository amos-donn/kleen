// Pure data model for the Regions route (Pass 43). No DOM, storage or fetch:
// source resolution, center aggregation, the Results unit rule, map bins,
// legend labels and axis ticks all live here so they can be checked directly.

import { sig, unitFor } from './format.js';
import { buildRegionGeometry, MARKER_RADIUS_SVG, MARKER_TARGET_HALF_SVG } from './region-hits.js';

export const LS_KEY = 'kleen.regions.v1';
export const METRICS = [['co2', 'CO2'], ['water', 'Water'], ['energy', 'Energy']];
export const VIEWS = [['map', 'Map'], ['bar', 'Bar'], ['ranked', 'Ranked']];
export const LABEL = { metric: Object.fromEntries(METRICS), view: Object.fromEntries(VIEWS) };
export const EMPTY_MSG = 'No estimate data in this period.';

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
export function regionParts(rec, kind) {
  const u = unitFor(kind, rec.mid);
  const f = u.factor;
  return {
    unit: u.unit,
    lowText: sig(rec.low * f, 3), midText: sig(rec.mid * f, 3), highText: sig(rec.high * f, 3),
  };
}
export function rowValue(rec, kind) {
  const p = regionParts(rec, kind);
  return `${p.lowText} – ${p.highText} ${p.unit}`;
}
export function mapLabel(rec, kind) {
  if (!rec || !rec.hasData) return `${rec ? rec.name : ''}. Region not covered.`;
  const p = regionParts(rec, kind);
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
  const p = regionParts(rec, data.metric);
  return {
    kind: 'data', name,
    value: `${p.midText} ${p.unit} · Range ${p.lowText} – ${p.highText} ${p.unit}`,
    plain: `${rec.name}. ${p.midText} ${p.unit}. Range ${p.lowText} to ${p.highText} ${p.unit}.`,
  };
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
  let emptyMsg = '';
  if (unavailable) emptyMsg = result.line || 'No estimate for this region.';
  else if (!hasEstimate || !data.length) emptyMsg = EMPTY_MSG;
  const total = Math.max(list.length, geo && geo.regions ? Object.keys(geo.regions).length : 0) || list.length || 40;
  const out = {
    metric, data, gaps, byCode, nameByCode, maxHigh, maxScale: maxHigh > 0 ? maxHigh : 1,
    total, hasEstimate, unavailable, emptyMsg, bins: [],
  };
  out.bins = mapBins(out);
  return out;
}

export function mapBins(data) {
  if (!data.data.length) return [];
  const kind = data.metric;
  if (data.data.length === 1) {
    const p = regionParts(data.data[0], kind);
    return [{ cls: 'rgx-fill-k2', max: Infinity, label: `${p.lowText} – ${p.highText} ${p.unit}` }];
  }
  const mids = data.data.map((r) => r.mid).sort((a, b) => a - b);
  const min = mids[0];
  const max = mids[mids.length - 1];
  // All legend cut points use the top bin's unit, so the shared boundary reads
  // the same on both labels. Each region's full low-high range stays in its
  // own label and readout, in that region's natural unit.
  const u = unitFor(kind, max);
  const fmt = (v) => sig(v * u.factor, 3);
  if (!(max > min)) return [{ cls: 'rgx-fill-k1', max: Infinity, label: `${fmt(max)} ${u.unit}` }];
  let cut = mids[Math.floor(mids.length / 2)];
  if (!(cut > min && cut < max)) cut = min + (max - min) / 2;
  return [
    { cls: 'rgx-fill-k1', max: cut, label: `${fmt(min)} – ${fmt(cut)} ${u.unit}` },
    { cls: 'rgx-fill-k2', max: Infinity, label: `${fmt(cut)} – ${fmt(max)} ${u.unit}` },
  ];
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
  const u = unitFor(data.metric, data.maxHigh);
  return {
    mid: sig((data.maxScale * u.factor) / 2, 3),
    max: `${sig(data.maxScale * u.factor, 3)} ${u.unit}`,
  };
}

export function contextText(source, data) {
  if (!source || !data) return '';
  const rng = source.range ? `${source.range.from} to ${source.range.to}` : '';
  if (source.kind === 'empty') return `No usage · ${rng}`;
  if (data.unavailable) return `No estimate · ${rng}`;
  const n = `${data.data.length} of ${data.total} regions with data`;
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
// whose polygons are sub-pixel at phone size. Draw the same 6-unit dot the
// shared explorer uses, plus its 13-unit target circle for pointer/tap.
export function shapeSvg(shape) {
  const m = shape && shape.marker;
  const marker = m
    ? `<circle class="rgx-marker" cx="${m.x}" cy="${m.y}" r="${MARKER_RADIUS_SVG}" vector-effect="non-scaling-stroke"/>`
    : '';
  const hit = m
    ? `<circle class="rgx-hit" cx="${m.x}" cy="${m.y}" r="${MARKER_TARGET_HALF_SVG}"/>`
    : '';
  return `<path d="${shapePath(shape)}" vector-effect="non-scaling-stroke"/>${marker}${hit}`;
}
