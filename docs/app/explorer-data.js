// Regions explorer data: region lookup, engine estimates and display rows.
import { CONF_RANK, DEFAULT_LINE, NAME_FIX, add, gridCarbonNumber, ownFig, scaleR, unitFor, zero } from './explorer-format.js';
import { mapView } from './explorer-state.js';
import { S } from './explorer-state.js';

export function sourcedRegions() {
  const regs = S.ctx && S.ctx.state && S.ctx.state.sourced && S.ctx.state.sourced.regions;
  return Array.isArray(regs) ? regs : [];
}

export function totalRegions() {
  return sourcedRegions().length;
}

export function regionsWithData() {
  return new Set(sourcedRegions().filter((r) => r && r.gridCarbon != null && Number.isFinite(Number(r.gridCarbon)) && r.gridYear && r.gridSource).map((r) => String(r.code).toUpperCase()));
}

export function areaFor(id) {
  return (S.ctx.state.areas || []).find((a) => a.id === id) || null;
}

export function regName(code, fallback) {
  return (S.geo && S.geo.regions && S.geo.regions[code] && S.geo.regions[code].n) || NAME_FIX[code] || fallback || code;
}

export function pickRegionArea(code, preferredId) {
  const rows = ((S.ctx && S.ctx.state && Array.isArray(S.ctx.state.areas)) ? S.ctx.state.areas : [])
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

export function regionProfile(code) {
  const up = String(code || '').toUpperCase();
  const loc = (S.ctx && S.ctx.state && S.ctx.state.location) || {};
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

export function resultRegionCode(res) {
  const rm = res && res.region;
  return rm && rm.mode === 'selected' ? (rm.code || '') : '';
}

export function regionMeta() {
  return (S.model && S.model.result && S.model.result.region) || null;
}

export function regionLineText() {
  if (S.pinNoData) return '';
  const rm = regionMeta();
  if (rm && rm.mode === 'selected') return rm.line || `Region: ${rm.name || rm.code}.`;
  return DEFAULT_LINE;
}

export function regionName(code, fallback) { return regName(code, fallback); }

export function routingMeta() { return (S.model && S.model.result && S.model.result.routing) || null; }

export function routingLineText() { if (S.pinNoData) return ''; const rt = routingMeta(); return rt && rt.line ? rt.line : ''; }

export function routingPairText() { if (S.pinNoData) return ''; const rt = routingMeta(); return rt && rt.pair ? rt.pair : ''; }

export function routingRangeText() { if (S.pinNoData) return ''; const rt = routingMeta(); return rt && rt.rangeLabel ? rt.rangeLabel : ''; }

export async function estimateRows(rows, range, regionCode) {
  const loc = S.ctx.state.location || {};
  const rc = regionCode != null ? String(regionCode || '').toUpperCase() : String(loc.country || '').toUpperCase();
  const ar = loc.area ? areaFor(loc.area) : null;
  const arOk = ar && (!rc || ar.countryCode === rc) ? ar : null;
  const hasC = typeof loc.lat === 'number' && typeof loc.lon === 'number';
  return S.ctx.engine.estimate({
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

export async function loadBase() {
  const account = S.ctx.getAccount();
  let savedRec = null;
  if (S.ctx.state.openResultId) {
    const rec = S.visibleResults(account, S.loadSaved()).find((r) => r.id === S.ctx.state.openResultId);
    if (rec) savedRec = rec; else S.ctx.state.openResultId = null;
  }
  if (savedRec) {
    return { result: savedRec.result, range: savedRec.range, saved: savedRec, rows: null, regionCode: resultRegionCode(savedRec.result) };
  }
  const pr = S.ctx.periodRange();
  const range = S.clampHistoryRange(account, pr.from, pr.to);
  const rows = S.ctx.buildRows(range);
  if (!rows.length) return { empty: true, range };
  const wanted = String((S.ctx.state.location && S.ctx.state.location.country) || '').toUpperCase();
  const result = await estimateRows(rows, range, wanted);
  return { result, range, saved: null, rows, regionCode: resultRegionCode(result) || wanted };
}

export function baseTokens() {
  const t = (S.base && S.base.result && S.base.result.totals && S.base.result.totals.tokens) || { in: 0, out: 0 };
  return { in: Number(t.in) || 0, out: Number(t.out) || 0 };
}

export function effVolume() {
  const bt = baseTokens();
  return { in: S.st.inTok == null ? bt.in : S.st.inTok, out: S.st.outTok == null ? bt.out : S.st.outTok };
}

export function scaleResult(res, f) {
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

export async function computeResult(eff, regionCode) {
  const bt = baseTokens();
  const rc = String(regionCode == null ? (S.base.regionCode || '') : (regionCode || '')).toUpperCase();
  const sameVol = eff.in === bt.in && eff.out === bt.out;
  if (!S.base.saved && S.base.rows && S.base.rows.length) {
    const both = bt.in > 0 && bt.out > 0;
    const mix = bt.in + bt.out > 0 ? (eff.in + eff.out) / (bt.in + bt.out) : 1;
    const fin = both ? eff.in / bt.in : mix;
    const fout = both ? eff.out / bt.out : mix;
    const rows = S.base.rows
      .map((r) => ({ ...r, inputTokens: (r.inputTokens || 0) * fin, outputTokens: (r.outputTokens || 0) * fout }))
      .filter((r) => (r.inputTokens || 0) + (r.outputTokens || 0) > 0);
    if (rows.length) return estimateRows(rows, S.base.range, rc);
  }
  if (S.base.saved) {
    if (rc !== String(S.base.regionCode || '').toUpperCase()) return S.base.result;
    if (sameVol) return S.base.result;
    const total = bt.in + bt.out;
    const f = total > 0 ? (eff.in + eff.out) / total : 1;
    return scaleResult(S.base.result, f);
  }
  return S.base.result;
}

export function buildModel(result) {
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

export function viewData(metric) {
  const res = S.model.result;
  if (!res || res.unavailable || !res.totals) {
    return { metric, unit: '', list: [], maxHigh: 0, totalRegions: totalRegions(), hasGeo: !!S.geo, unavailable: true };
  }
  const range = metric === 'water' ? res.totals.water.total : res.totals[metric];
  const u = unitFor(metric, range.mid);
  const list = [...S.model.byCode.values()].map((r) => {
    const v = metric === 'water' ? r.water : metric === 'energy' ? r.energy : r.co2;
    return {
      code: r.code, name: regName(r.code, r.fallbackName),
      low: v.low * u.factor, mid: v.mid * u.factor, high: v.high * u.factor,
    };
  }).sort((a, b) => b.high - a.high || b.mid - a.mid || a.name.localeCompare(b.name));
  let maxHigh = 0;
  for (const r of list) if (r.high > maxHigh) maxHigh = r.high;
  return { metric, unit: u.unit, list, maxHigh, totalRegions: totalRegions(), hasGeo: !!S.geo };
}

export function pathFor(entry) {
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

export function pickerRegions() {
  const src = sourcedRegions();
  const regions = S.geo && S.geo.regions ? S.geo.regions : null;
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

export function mapPointToLatLon(svg, e) {
  if (!svg || !S.geo) return null;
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
