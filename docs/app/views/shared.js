import { esc, fmtRange } from '../format.js';
import { roleNote } from '../plans.js';

export const DAY_MS = 86400000;

// One owner for saved-result routing copy and the locked chip row.
export function cleanRouteMeta(rt) {
  if (!rt) return rt;
  const pair = (s) => String(s || '').replace(/\s*·\s*Region:\s*[^·]+$/, '');
  const line = (s) => String(s || '').replace(/(using your region):\s*[^·]+/g, '$1');
  const out = { ...rt, pair: pair(rt.pair), line: line(rt.line) };
  if (Array.isArray(rt.items)) out.items = rt.items.map((i) => ({ ...i, pair: pair(i.pair), line: line(i.line) }));
  return out;
}
export function lockChips(lock) {
  if (!lock) return '';
  return `<span class="lock-chips"><span class="pill pill-optional">Locked</span><span class="lock-sep" aria-hidden="true">·</span><span class="lock-short">${esc(lock.short)}</span></span>`;
}
export function isoDateInput({ id, value, attrs = '', enter = '' }) {
  const more = attrs ? ` ${attrs}` : '';
  return `<input class="input date-iso" id="${id}"${more} type="text" inputmode="numeric" pattern="\\d{4}-\\d{2}-\\d{2}" placeholder="YYYY-MM-DD" maxlength="10" autocomplete="off" spellcheck="false"${enter ? ` enterkeyhint="${enter}"` : ''} value="${esc(value)}">`;
}
export function fmtDay(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
}
export function fmtISODay(value) {
  const raw = String(value || '');
  if (!raw) return '';
  const d = new Date(raw.length === 10 ? raw + 'T00:00:00Z' : raw);
  if (Number.isNaN(d.getTime())) return raw.slice(0, 10);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
export function displayField(value, fallback = 'Not published') {
  const raw = String(value == null ? '' : value).trim();
  return !raw || /^Missing:/i.test(raw) ? fallback : raw;
}
export function kvLine(label, value) {
  return `<div class="kv"><span class="k">${esc(label)}</span><span class="v">${value}</span></div>`;
}

export function roleBanner(account) {
  const note = roleNote(account);
  if (!note) return '';
  return `<section class="panel role-banner" aria-label="Role limits"><p class="hint">${esc(note)}</p></section>`;
}

export function statCard(label, kind, range, sourceHtml) {
  const f = fmtRange(range, kind);
  return `<div class="stat">
    <div class="stat-head"><span class="stat-name">${esc(label)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big"><span class="stat-num">${f.midNum}</span> <span class="stat-unit">${esc(f.unit)}</span></div>
    <div class="stat-range">Range ${f.range}</div>
    ${sourceHtml ? `<div class="stat-src">${sourceHtml}</div>` : ''}
  </div>`;
}
