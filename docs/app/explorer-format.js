// Pure constants and formatting helpers for the Regions explorer.
// Number and text formatting comes from the shared app formatter.
import { esc, sig, unitFor } from './format.js';

export { esc, sig, unitFor };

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
