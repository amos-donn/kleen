// Number and unit formatting for Kleen. Base input units: kWh, L, g.
export function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Format a number with n significant digits, no trailing zeros.
export function sig(v, n = 3) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return '—';
  if (v === 0) return '0';
  const abs = Math.abs(v);
  const p = Math.floor(Math.log10(abs));
  const decimals = Math.max(0, Math.min(12, n - 1 - p));
  const rounded = Number(v.toFixed(decimals));
  return rounded.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: 0 });
}

export function unitFor(kind, mid) {
  if (kind === 'energy') return mid < 1 ? { unit: 'Wh', factor: 1000 } : { unit: 'kWh', factor: 1 };
  if (kind === 'water') return mid < 1 ? { unit: 'mL', factor: 1000 } : { unit: 'L', factor: 1 };
  if (kind === 'co2') return mid < 1000 ? { unit: 'g', factor: 1 } : { unit: 'kg', factor: 0.001 };
  return { unit: '', factor: 1 };
}

// range is { low, mid, high } in base units. Returns display strings.
export function fmtRange(range, kind) {
  if (!range || typeof range.mid !== 'number') {
    return { mid: '—', midNum: '—', range: '—', rangeNum: '—', unit: '' };
  }
  const u = unitFor(kind, range.mid);
  const low = range.low * u.factor;
  const mid = range.mid * u.factor;
  const high = range.high * u.factor;
  const wide = low > 0 && high / low > 3;
  const midDigits = wide ? 2 : 3;
  const midNum = sig(mid, midDigits);
  const rangeNum = `${sig(low, 2)} – ${sig(high, 2)}`;
  return {
    mid: `${midNum} ${u.unit}`,
    midNum,
    range: `${rangeNum} ${u.unit}`,
    rangeNum,
    unit: u.unit,
  };
}

export function fmtMidOnly(range, kind) {
  if (!range || typeof range.mid !== 'number') return '—';
  const u = unitFor(kind, range.mid);
  const mid = range.mid * u.factor;
  const low = range.low * u.factor;
  const high = range.high * u.factor;
  const wide = low > 0 && high / low > 3;
  return `${sig(mid, wide ? 2 : 3)} ${u.unit}`;
}

export function fmtRangeOnly(range, kind) {
  if (!range || typeof range.mid !== 'number') return '—';
  const u = unitFor(kind, range.mid);
  const low = range.low * u.factor;
  const high = range.high * u.factor;
  return `${sig(low, 2)} – ${sig(high, 2)} ${u.unit}`;
}

export function fmtNum(n, digits = 2) {
  const x = Number(n);
  if (!Number.isFinite(x)) return '—';
  return x.toLocaleString('en-US', { maximumFractionDigits: digits });
}

export function fmtTokens(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${sig(n / 1e9, 3)}B`;
  if (abs >= 1e6) return `${sig(n / 1e6, 3)}M`;
  if (abs >= 1e4) return `${sig(n / 1e3, 3)}K`;
  return Math.round(n).toLocaleString('en-US');
}

export function fmtInt(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return '—';
  return Math.round(n).toLocaleString('en-US');
}

export function fmtPct(x, digits = 0) {
  if (typeof x !== 'number' || !Number.isFinite(x)) return '—';
  const p = x * 100;
  return `${p.toFixed(digits)}%`;
}

export function fmtUSD(x) {
  if (typeof x !== 'number' || !Number.isFinite(x)) return '—';
  return x.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
}

// ---- dates (ISO YYYY-MM-DD, local) ----
export function toISO(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
export function todayISO() { return toISO(new Date()); }
export function addDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return toISO(dt);
}
export function daysBetween(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / 86400000);
}
export function minISO(a, b) { return a && b ? (a < b ? a : b) : (a || b); }
export function maxISO(a, b) { return a && b ? (a > b ? a : b) : (a || b); }
export function isValidISO(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }
export function unix(dt, iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.floor(new Date(y, m - 1, d).getTime() / 1000);
}
