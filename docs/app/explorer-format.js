// Pure constants and formatting helpers for the Regions explorer.
export const VOL_MAX = 1000000000000;
export const PRIV_NOTE = 'Location stays in this browser.';
export const DEFAULT_LINE = 'No region selected. Kleen uses the default provider routing split.';
export const METRICS = [['co2', 'CO2'], ['water', 'Water'], ['energy', 'Energy']];
export const VIEWS = [['map', 'Map'], ['bar', 'Bar'], ['ranked', 'Ranked']];
export const NAME_FIX = { HK: 'Hong Kong' };
export const LABEL = { metric: Object.fromEntries(METRICS), view: Object.fromEntries(VIEWS) };
export const GRID_CARBON_UNIT = 'g CO2e/kWh';
export const CONF_RANK = { low: 0, medium: 1, high: 2 };
export const ownFig = (f) => !!(f && typeof f === 'object' && !f.proxy);
export const zero = () => ({ low: 0, mid: 0, high: 0 });
export const add = (a, b) => ({ low: a.low + b.low, mid: a.mid + b.mid, high: a.high + b.high });
export const scaleR = (r, k) => ({ low: r.low * k, mid: r.mid * k, high: r.high * k });

export function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function sig(v, n = 3) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return '—';
  if (v === 0) return '0';
  const p = Math.floor(Math.log10(Math.abs(v)));
  const decimals = Math.max(0, Math.min(12, n - 1 - p));
  return Number(v.toFixed(decimals)).toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: 0 });
}

export function unitFor(kind, mid) {
  if (kind === 'energy') return mid < 1 ? { unit: 'Wh', factor: 1000 } : { unit: 'kWh', factor: 1 };
  if (kind === 'water') return mid < 1 ? { unit: 'mL', factor: 1000 } : { unit: 'L', factor: 1 };
  if (kind === 'co2') return mid < 1000 ? { unit: 'g', factor: 1 } : { unit: 'kg', factor: 0.001 };
  return { unit: '', factor: 1 };
}

export function fetchJsonTimeout(url, opts = {}, ms = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { ...opts, signal: ctrl.signal }).then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  }).finally(() => clearTimeout(timer));
}

export function fmtPair(lo, hi) {
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return ['—', '—'];
  let a = sig(lo, 4), b = sig(hi, 4), n = 4;
  while (a === b && lo !== hi && n < 10) { n++; a = sig(lo, n); b = sig(hi, n); }
  return [a, b];
}

export function gridCarbonNumber(row) {
  if (!row) return null;
  const g = row.gridCarbonIntensity;
  const v = g && typeof g === 'object' ? g.value : g;
  const n = Number(v);
  return v !== null && v !== undefined && v !== '' && Number.isFinite(n) ? n : null;
}

export function fmtGridCarbon(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 'No data';
  return `${n.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${GRID_CARBON_UNIT}`;
}
