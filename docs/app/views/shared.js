import { esc, fmtRange } from '../format.js';
import { lockNote, roleNote } from '../plans.js';

export const DAY_MS = 86400000;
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

export function lockPanel(account, feature, title, intro = '') {
  const note = lockNote(account, feature);
  if (!note) return '';
  return `<section class="panel lock-box" aria-label="${esc(title)} locked">
    <div class="lock-head"><h2 class="section-title">${esc(title)}</h2><span class="pill pill-optional">Locked</span></div>
    ${intro ? `<p class="hint mt8">${esc(intro)}</p>` : ''}
    <p class="lock-line mt8">${esc(note.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${esc(note.ctaLabel || 'See plans')}</a></p>
  </section>`;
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
