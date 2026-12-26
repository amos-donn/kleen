// Subpath support. GitHub Pages serves the site at /kleen/; local previews serve
// it at the root. The deployed HTML sets <meta name="kleen-base" content="/kleen">.
const meta = typeof document !== 'undefined' && document.querySelector
  ? document.querySelector('meta[name="kleen-base"]')
  : null;
export const BASE_PATH = meta ? String(meta.getAttribute('content') || '').replace(/\/+$/, '') : '';

export function withBase(path) {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) return path;
  if (!BASE_PATH) return path;
  if (path === BASE_PATH || path.startsWith(BASE_PATH + '/')) return path;
  return BASE_PATH + path;
}

export function signinHref(plan, returnPath = '/#/billing') {
  const ret = withBase(returnPath);
  return withBase(`/signin?plan=${encodeURIComponent(plan)}&return=${encodeURIComponent(ret)}`);
}

// Keep focus through full-page sign-in navigation. The sign-in page and the return
// page share this marker in this browser tab. With no matching control on return,
// focus lands on the main region instead of the page body.
const FOCUS_RETURN_KEY = 'kleen.focus.return.v1';

function selectorPart(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function focusSelectorFor(el) {
  if (!el || !el.closest) return null;
  if (el.closest('#account-menu')) return '#avatar-btn';
  if (el.id) return `#${el.id}`;
  const d = el.dataset || {};
  if (d.focus) return `[data-focus="${selectorPart(d.focus)}"]`;
  if (d.action) {
    let sel = `[data-action="${selectorPart(d.action)}"]`;
    for (const [key, attr] of [['plan', 'data-plan'], ['value', 'data-value'], ['kind', 'data-kind'], ['role', 'data-role'], ['id', 'data-id']]) {
      if (d[key] != null) sel += `[${attr}="${selectorPart(d[key])}"]`;
    }
    return sel;
  }
  const href = el.getAttribute && el.getAttribute('href');
  if (href) return `a[href="${selectorPart(href)}"]`;
  return null;
}

export function rememberFocusReturn(el) {
  try {
    const selector = focusSelectorFor(el);
    sessionStorage.setItem(FOCUS_RETURN_KEY, JSON.stringify({ selector }));
  } catch (e) { /* storage blocked */ }
}

export function markFocusReturnFallback() {
  try {
    if (!sessionStorage.getItem(FOCUS_RETURN_KEY)) sessionStorage.setItem(FOCUS_RETURN_KEY, JSON.stringify({ selector: null }));
  } catch (e) { /* storage blocked */ }
}

export function consumeFocusReturn() {
  let raw = null;
  try {
    raw = sessionStorage.getItem(FOCUS_RETURN_KEY);
    if (raw) sessionStorage.removeItem(FOCUS_RETURN_KEY);
  } catch (e) { return false; }
  if (!raw) return false;
  let selector = null;
  try { selector = JSON.parse(raw).selector || null; } catch (e) { selector = null; }
  const usable = (el) => !!(el && !el.hidden && el.offsetParent !== null && el.focus);
  let target = null;
  if (selector) {
    try { target = document.querySelector(selector); } catch (e) { target = null; }
    if (!usable(target)) target = null;
  }
  if (!target) {
    for (const alt of ['#account-btn', '#avatar-btn', '#cta-signin', '#cta-start']) {
      const cand = document.querySelector(alt);
      if (usable(cand)) { target = cand; break; }
    }
  }
  if (!target) target = document.getElementById('main');
  if (!target) target = document.querySelector('h1');
  if (!target || !target.focus) return false;
  const tag = target.tagName;
  if (!target.hasAttribute('tabindex') && tag !== 'A' && tag !== 'BUTTON' && !['INPUT', 'SELECT', 'TEXTAREA'].includes(tag)) {
    target.setAttribute('tabindex', '-1');
  }
  target.focus({ preventScroll: true });
  return document.activeElement === target;
}

// Fetch helpers with a hard timeout. A failed or slow file fetch must end in a
// visible error, never in a spinner that never stops.
export async function fetchWithTimeout(url, opts = {}, timeoutMs = 8000) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, ctrl ? { ...opts, signal: ctrl.signal } : opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res;
  } catch (e) {
    if (e && e.name === 'AbortError') throw new Error('The request timed out. Check your connection and try again.');
    throw e;
  } finally { if (timer) clearTimeout(timer); }
}
export async function fetchJsonTimeout(url, opts = {}, timeoutMs = 8000) {
  const res = await fetchWithTimeout(url, opts, timeoutMs);
  return res.json();
}
export async function fetchTextTimeout(url, opts = {}, timeoutMs = 8000) {
  const res = await fetchWithTimeout(url, opts, timeoutMs);
  return res.text();
}
