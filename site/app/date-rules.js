// App-only date input rules. Kept out of format.js so public mockup bundles stay byte-identical.
import { addDays, todayISO } from './format.js';

export function isRealISO(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split('-').map(Number);
  if (y < 1900 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function dateFieldError(s, today = todayISO()) {
  const raw = String(s == null ? '' : s).trim();
  if (!raw) return 'Enter date: YYYY-MM-DD.';
  if (!isRealISO(raw)) return 'Invalid date: YYYY-MM-DD.';
  if (raw > today) return 'No dates after today.';
  return '';
}

export function datePairErrors(fromVal, toVal, today = todayISO()) {
  const from = String(fromVal == null ? '' : fromVal).trim();
  const to = String(toVal == null ? '' : toVal).trim();
  const fromErr = dateFieldError(from, today);
  let toErr = dateFieldError(to, today);
  if (!fromErr && !toErr && from > to) toErr = 'To is before From.';
  return { fromErr, toErr, valid: !fromErr && !toErr };
}

// Applied custom range stays safe on load; raw stored text is shown with its error.
export function safeCustomRange(fromVal, toVal, today = todayISO()) {
  const fromRaw = String(fromVal == null ? '' : fromVal).trim();
  const toRaw = String(toVal == null ? '' : toVal).trim();
  let from = isRealISO(fromRaw) && fromRaw <= today ? fromRaw : addDays(today, -29);
  let to = isRealISO(toRaw) && toRaw <= today ? toRaw : today;
  if (from > to) { from = addDays(today, -29); to = today; }
  return { from, to };
}
