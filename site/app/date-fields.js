// App-only date field state: raw values, stored fallbacks, initial errors and
// legacy manual-row status. Rules stay in date-rules.js.
import { addDays, todayISO } from './format.js';
import { datePairErrors, isRealISO, safeCustomRange } from './date-rules.js';

function fieldValue(state, id, fallback) {
  const raw = state.fields[id];
  return raw !== undefined ? raw : fallback;
}
function storedValue(value, fallback) {
  return value != null && String(value).trim() !== '' ? String(value).trim() : fallback;
}
function initialError(state, id, computed) {
  return state.dateErrors[id] !== undefined ? state.dateErrors[id] : computed;
}

export function manualDateFields(state, today = todayISO()) {
  const defaults = { from: addDays(today, -29), to: today };
  const from = fieldValue(state, 'm-from', defaults.from);
  const to = fieldValue(state, 'm-to', defaults.to);
  return {
    fromId: 'm-from', toId: 'm-to', from, to, defaults,
    fromErr: state.dateErrors['m-from'] || '',
    toErr: state.dateErrors['m-to'] || '',
    pair: datePairErrors(from, to, today),
  };
}

function customDateFields(state, kind, prefix, today) {
  const period = kind === 'period';
  const fromId = period ? `${prefix}period-from` : 'dash-from';
  const toId = period ? `${prefix}period-to` : 'dash-to';
  const stored = (period ? state.period : state.dash) || {};
  const defaults = safeCustomRange(stored.from, stored.to, today);
  const from = fieldValue(state, fromId, storedValue(stored.from, defaults.from));
  const to = fieldValue(state, toId, storedValue(stored.to, defaults.to));
  const pair = datePairErrors(from, to, today);
  return {
    kind, fromId, toId, from, to, defaults, pair,
    fromErr: initialError(state, fromId, pair.fromErr),
    toErr: initialError(state, toId, pair.toErr),
  };
}

export function periodDateFields(state, prefix = '', today = todayISO()) {
  return customDateFields(state, 'period', prefix, today);
}
export function dashboardDateFields(state, today = todayISO()) {
  return customDateFields(state, 'dash', '', today);
}

// Last valid custom range stays on screen while either raw date field is invalid.
// The baseline is captured before the first edit in a custom-date group and is
// cleared when focus leaves a valid group, so a later edit starts from the range
// that was actually applied.
function customKey(kind, prefix = '') {
  return kind === 'period' ? `period:${prefix}` : 'dash';
}
export function invalidCustomRange(state, kind, prefix = '', today = todayISO()) {
  const f = kind === 'period' ? periodDateFields(state, prefix, today) : dashboardDateFields(state, today);
  return !!(f.pair && !f.pair.valid);
}
export function captureDateBaseline(state, kind, prefix = '', today = todayISO()) {
  if (!state.dateBaseline || typeof state.dateBaseline !== 'object') state.dateBaseline = {};
  const key = customKey(kind, prefix);
  if (state.dateBaseline[key]) return state.dateBaseline[key];
  const stored = (kind === 'period' ? state.period : state.dash) || {};
  const r = safeCustomRange(stored.from, stored.to, today);
  state.dateBaseline[key] = { from: r.from, to: r.to };
  return state.dateBaseline[key];
}
export function setDateBaseline(state, kind, prefix = '', range) {
  if (!state.dateBaseline || typeof state.dateBaseline !== 'object') state.dateBaseline = {};
  if (!range || !isRealISO(range.from) || !isRealISO(range.to) || range.from > range.to) return;
  state.dateBaseline[customKey(kind, prefix)] = { from: range.from, to: range.to };
}
export function clearDateBaseline(state, kind, prefix = '') {
  if (state.dateBaseline && typeof state.dateBaseline === 'object') delete state.dateBaseline[customKey(kind, prefix)];
}
export function lastValidCustomRange(state, kind, prefix = '', today = todayISO()) {
  const key = customKey(kind, prefix);
  const b = state.dateBaseline && state.dateBaseline[key];
  if (b && isRealISO(b.from) && isRealISO(b.to) && b.from <= b.to) return { from: b.from, to: b.to };
  const stored = (kind === 'period' ? state.period : state.dash) || {};
  return safeCustomRange(stored.from, stored.to, today);
}
export function effectiveCustomRange(state, kind, prefix = '', today = todayISO()) {
  if (invalidCustomRange(state, kind, prefix, today)) return lastValidCustomRange(state, kind, prefix, today);
  const stored = (kind === 'period' ? state.period : state.dash) || {};
  return safeCustomRange(stored.from, stored.to, today);
}

export function dateGroupFor(state, id, today = todayISO()) {
  if (!id) return null;
  if (id === 'm-from' || id === 'm-to') {
    return { kind: 'manual', from: 'm-from', to: 'm-to', defaults: manualDateFields(state, today).defaults };
  }
  if (id === 'dash-from' || id === 'dash-to') {
    return { kind: 'dash', from: 'dash-from', to: 'dash-to', defaults: dashboardDateFields(state, today).defaults };
  }
  const m = /^(r-)?period-(from|to)$/.exec(id);
  if (!m) return null;
  const prefix = m[1] || '';
  return {
    kind: 'period', prefix,
    from: `${prefix}period-from`, to: `${prefix}period-to`,
    defaults: periodDateFields(state, prefix, today).defaults,
  };
}

export function dateFieldInputValue(state, id, fallback) {
  const el = typeof document !== 'undefined' ? document.getElementById(id) : null;
  if (el && typeof el.value === 'string') return el.value.trim();
  const raw = state.fields[id];
  return raw !== undefined ? String(raw).trim() : fallback;
}

export function setDateFieldError(state, id, msg) {
  if (msg) state.dateErrors[id] = msg; else delete state.dateErrors[id];
  return msg || '';
}
export function clearDateFieldErrors(state, ids) {
  for (const id of ids) delete state.dateErrors[id];
}

// Stored rows follow the same rule as new rows: real dates, not after today,
// From not after To. Invalid rows stay visible but do not enter totals.
export function manualRowStatus(row, today = todayISO()) {
  const pair = datePairErrors(row && row.from, row && row.to, today);
  return { valid: pair.valid, message: pair.fromErr || pair.toErr || '' };
}
