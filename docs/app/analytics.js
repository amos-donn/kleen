// Saved results and the sums the Dashboard, Carbon and Wrapped pages read.
// No estimate math lives here: every range comes from a saved engine result.
import { addDays, todayISO } from './format.js';
import { planRules, historyStartISO } from './plans.js';
import { safeSet } from '../src/storage-safe.js';

export const RESULTS_KEY = 'kleen.results.v1';

export function loadSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem(RESULTS_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((r) => r && r.id && r.result && r.result.totals) : [];
  } catch (e) {
    return [];
  }
}

export function saveSaved(list) {
  return safeSet('local', RESULTS_KEY, JSON.stringify(list));
}

function zero() { return { low: 0, mid: 0, high: 0 }; }
function addRange(a, b) {
  return { low: a.low + (b.low || 0), mid: a.mid + (b.mid || 0), high: a.high + (b.high || 0) };
}
function scaleRange(a, k) {
  return { low: a.low * k, mid: a.mid * k, high: a.high * k };
}

function fingerprint(result, range) {
  const t = result.totals;
  const models = [...new Set((result.byModel || []).map((m) => m.model))].sort().join(',');
  const region = result.region && result.region.mode === 'selected' ? `${result.region.code}:${result.region.areaId}` : 'default';
  const routing = result.routing ? `${result.routing.status}:${result.routing.line}:${result.routing.pair}` : '';
  return [range.from, range.to, models, region, routing, t.tokens.in, t.tokens.out,
    t.energy.mid.toFixed(6), t.water.total.mid.toFixed(6), t.co2.mid.toFixed(6)].join('|');
}

export function makeSaved(result, range, rowCount, daysCovered = null) {
  const t = result.totals;
  const models = [...new Set((result.byModel || []).map((m) => m.model))];
  const now = new Date().toISOString();
  return {
    id: `r-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    savedAt: now,
    day: todayISO(),
    range: { from: range.from, to: range.to },
    period: { from: range.from, to: range.to, daysCovered: daysCovered == null ? null : daysCovered },
    daysCovered: daysCovered == null ? null : daysCovered,
    rowCount,
    models,
    tokens: { in: t.tokens.in, out: t.tokens.out, total: t.tokens.in + t.tokens.out },
    energy: { ...t.energy },
    water: { ...t.water.total },
    co2: { ...t.co2 },
    region: result.region || null,
    routing: result.routing || null,
    sources: Array.isArray(result.sources) ? [...result.sources] : [],
    result,
  };
}

// Save a calculated result. One snapshot covers one period: a new calculation
// for the same range replaces that snapshot instead of stacking on top of it.
// Free plan limits are applied here (saved results kept) and read side (history window).
export function addSaved(account, result, range, rowCount, daysCovered = null) {
  const list = loadSaved();
  const fp = fingerprint(result, range);
  const existing = list.find((r) => r.range && r.range.from === range.from && r.range.to === range.to) || null;
  if (existing && existing.fingerprint === fp) return { list, added: false, id: existing.id };
  const rec = { ...makeSaved(result, range, rowCount, daysCovered), fingerprint: fp };
  if (existing) rec.id = existing.id;
  let next = existing ? [rec, ...list.filter((r) => r.id !== existing.id)] : [rec, ...list];
  const rules = planRules(account);
  const limit = typeof rules.maxSavedResults === 'number' ? rules.maxSavedResults : null;
  const beforeLimit = next.length;
  if (limit) next = next.slice(0, limit);
  const replaced = beforeLimit > next.length;
  const min = historyStartISO(account);
  if (min) next = next.filter((r) => r.day >= min);
  const saved = saveSaved(next);
  return { list: next, added: true, updated: !!existing, id: rec.id, limit, maxed: !!limit && next.length >= limit, replaced, saved };
}

// ---- overlap-safe saved totals ----
// A saved result is a whole-period snapshot, not a day row. When two snapshots
// cover the same days, count the newest one only. That makes every total a sum
// of non-overlapping periods and never adds a snapshot on top of its own window.
export function savedRange(r) {
  if (r && r.range && r.range.from && r.range.to) return { from: r.range.from, to: r.range.to };
  const day = (r && (r.day || String(r.savedAt || '').slice(0, 10))) || '';
  return { from: day, to: day };
}

export function rangesOverlap(a, b) {
  return a.from <= b.to && b.from <= a.to;
}

export function nonOverlappingSaved(list) {
  const sorted = [...(list || [])].sort((a, b) => String(b.savedAt || '').localeCompare(String(a.savedAt || '')) || String(b.id || '').localeCompare(String(a.id || '')));
  const picked = [];
  for (const r of sorted) {
    const rng = savedRange(r);
    if (picked.some((p) => rangesOverlap(savedRange(p), rng))) continue;
    picked.push(r);
  }
  return picked;
}

// Days covered means calendar days with usage in the range, not the width of
// the period. A single row dated 2026-12-24 is 1 day.
export function daysWithUse(range, manual, keyRows) {
  const days = new Set();
  for (const r of keyRows || []) {
    if (r && r.day && r.day >= range.from && r.day <= range.to) days.add(r.day);
  }
  for (const m of manual || []) {
    if (!m || !m.from || !m.to) continue;
    const s = m.from > range.from ? m.from : range.from;
    const e = m.to < range.to ? m.to : range.to;
    if (s > e) continue;
    let cur = s;
    let guard = 0;
    while (cur <= e && guard < 20000) {
      days.add(cur);
      cur = addDays(cur, 1);
      guard++;
    }
  }
  return days.size;
}

export function removeSaved(id) {
  const next = loadSaved().filter((r) => r.id !== id);
  return saveSaved(next);
  return next;
}

export function filterByDay(list, from, to) {
  return (list || []).filter((r) => {
    const day = r.day || String(r.savedAt || '').slice(0, 10);
    return day >= from && day <= to;
  });
}

// Period presets filter the Dashboard view only. A saved snapshot belongs to a
// whole period, so include it only when that whole period sits inside the window.
export function filterByPeriod(list, from, to) {
  return (list || []).filter((r) => {
    const rng = savedRange(r);
    return rng.from >= from && rng.to <= to;
  });
}

export function weekStart(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const wd = dt.getUTCDay(); // 0 Sun .. 6 Sat
  const back = (wd + 6) % 7; // Monday start
  dt.setUTCDate(dt.getUTCDate() - back);
  return dt.toISOString().slice(0, 10);
}

export function monthLabel(month) {
  const [y, m] = month.split('-').map(Number);
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${names[m - 1] || month} ${y}`;
}

export function aggregate(list) {
  const totals = { count: 0, energy: zero(), water: zero(), co2: zero(), tokens: { in: 0, out: 0, total: 0 }, requests: null };
  const models = new Map();
  const regions = new Map();
  for (const r of list || []) {
    totals.count += 1;
    totals.energy = addRange(totals.energy, r.energy);
    totals.water = addRange(totals.water, r.water);
    totals.co2 = addRange(totals.co2, r.co2);
    totals.tokens.in += (r.tokens && r.tokens.in) || 0;
    totals.tokens.out += (r.tokens && r.tokens.out) || 0;
    totals.tokens.total += (r.tokens && r.tokens.total) || 0;
    const req = r.result && r.result.totals && r.result.totals.requests;
    if (req && typeof req.value === 'number') totals.requests = (totals.requests || 0) + req.value;

    for (const m of (r.result.byModel || [])) {
      const key = `${m.provider}|${m.model}`;
      let item = models.get(key);
      if (!item) {
        item = { provider: m.provider, model: m.model, tokens: 0, energy: zero(), water: zero(), co2: zero() };
        models.set(key, item);
      }
      item.tokens += m.tokens || 0;
      item.energy = addRange(item.energy, m.energy);
      item.water = addRange(item.water, m.water);
      item.co2 = addRange(item.co2, m.co2);
    }
    for (const c of (r.result.centers || [])) {
      let item = regions.get(c.id);
      if (!item) {
        item = { id: c.id, name: c.name, operator: c.operator, region: c.region || c.country || '', country: c.country || '', tokens: 0, energy: zero(), water: zero(), co2: zero(), confidence: c.confidence || 'Estimated' };
        regions.set(c.id, item);
      }
      item.tokens += (c.tokens && c.tokens.mid) || 0;
      item.energy = addRange(item.energy, c.energy);
      item.water = addRange(item.water, c.water);
      item.co2 = addRange(item.co2, c.co2);
    }
  }
  const totalTokens = [...models.values()].reduce((s, m) => s + m.tokens, 0) || totals.tokens.total || 1;
  const modelList = [...models.values()].sort((a, b) => b.energy.mid - a.energy.mid).map((m) => ({
    ...m,
    share: totalTokens > 0 ? m.tokens / totalTokens : 0,
  }));
  const regionList = [...regions.values()].sort((a, b) => b.energy.mid - a.energy.mid).map((c) => ({
    ...c,
    share: totalTokens > 0 ? c.tokens / totalTokens : 0,
  }));
  return { totals, models: modelList, regions: regionList };
}

export function trendBuckets(list, mode) {
  const map = new Map();
  for (const r of list || []) {
    const day = r.day || String(r.savedAt || '').slice(0, 10);
    const key = mode === 'week' ? weekStart(day) : day;
    let b = map.get(key);
    if (!b) {
      b = { key, count: 0, energy: zero(), water: zero(), co2: zero(), tokens: 0 };
      map.set(key, b);
    }
    b.count += 1;
    b.energy = addRange(b.energy, r.energy);
    b.water = addRange(b.water, r.water);
    b.co2 = addRange(b.co2, r.co2);
    b.tokens += (r.tokens && r.tokens.total) || 0;
  }
  return [...map.values()].sort((a, b) => (a.key < b.key ? -1 : 1));
}

export function busiestMonth(list) {
  const map = new Map();
  for (const r of list || []) {
    const day = r.day || String(r.savedAt || '').slice(0, 10);
    const month = day.slice(0, 7);
    let b = map.get(month);
    if (!b) { b = { key: month, count: 0, energy: zero(), water: zero(), co2: zero() }; map.set(month, b); }
    b.count += 1;
    b.energy = addRange(b.energy, r.energy);
    b.water = addRange(b.water, r.water);
    b.co2 = addRange(b.co2, r.co2);
  }
  return [...map.values()].sort((a, b) => b.energy.mid - a.energy.mid || (a.key < b.key ? 1 : -1))[0] || null;
}

export function busiestWeek(list) {
  const buckets = trendBuckets(list, 'week');
  return [...buckets].sort((a, b) => b.energy.mid - a.energy.mid || (a.key < b.key ? 1 : -1))[0] || null;
}

export function topProvider(agg) {
  const map = new Map();
  for (const m of agg.models) {
    let p = map.get(m.provider);
    if (!p) { p = { provider: m.provider, tokens: 0, energy: zero(), water: zero(), co2: zero() }; map.set(m.provider, p); }
    p.tokens += m.tokens;
    p.energy = addRange(p.energy, m.energy);
    p.water = addRange(p.water, m.water);
    p.co2 = addRange(p.co2, m.co2);
  }
  return [...map.values()].sort((a, b) => b.energy.mid - a.energy.mid)[0] || null;
}

export function yearResults(list, year) {
  const y = String(year);
  return (list || []).filter((r) => String(r.day || String(r.savedAt || '').slice(0, 10)).startsWith(y));
}

// Equivalents use the same figures and sources as the Results page.
export const EQ = {
  bottleMl: 500,
  bulbName: 'Philips LED Filament Bulb Clear 60W A19 (8 W)',
  bulbW: 8,
  carName: '2026 Honda Pilot Sport 2WD',
  carMpg: 22,
  co2PerGal: 8887,
  odysseyEdition: 'The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)',
  odysseyWordsLow: 117384,
  odysseyWordsMid: 126689,
  odysseyWordsHigh: 129435,
  odysseyTpwLow: 1.29,
  odysseyTpwMid: 1.33,
  odysseyTpwHigh: 1.39,
};

export function equivalents(totals) {
  const bulbKw = EQ.bulbW / 1000;
  const gPerMile = EQ.co2PerGal / EQ.carMpg;
  const odTpcLow = EQ.odysseyWordsLow * EQ.odysseyTpwLow;
  const odTpcMid = EQ.odysseyWordsMid * EQ.odysseyTpwMid;
  const odTpcHigh = EQ.odysseyWordsHigh * EQ.odysseyTpwHigh;
  const tokTotal = totals.tokens.total;
  return {
    bulb: { low: totals.energy.low / bulbKw, mid: totals.energy.mid / bulbKw, high: totals.energy.high / bulbKw },
    miles: { low: totals.co2.low / gPerMile, mid: totals.co2.mid / gPerMile, high: totals.co2.high / gPerMile },
    bottles: { low: (totals.water.low / EQ.bottleMl) * 1000, mid: (totals.water.mid / EQ.bottleMl) * 1000, high: (totals.water.high / EQ.bottleMl) * 1000 },
    odyssey: { low: tokTotal / odTpcHigh, mid: tokTotal / odTpcMid, high: tokTotal / odTpcLow },
  };
}

export { addDays };
