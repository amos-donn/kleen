import { withBase } from '../src/base.js';
import { loadSaved } from './analytics.js';
import { esc, fmtRange } from './format.js';
import { ICON } from './icons.js';
import { inboxUnread, loadInbox } from './inbox.js';
import { modelDisplayName } from './models.js';
import { SIGNIN_HREF, can, canChangePlan, planLabel, planRules, trialDaysLeft, trialEndISO, trialExpired, visibleResults, workspaceLabel } from './plans.js';
import { CHECKOUT_SS, LS, account, saveLS, state } from './store.js';

const SEARCH_PAGES = [
  ['Results', '#/results', 'calculator map totals breakdown export routes'],
  ['Dashboard', '#/dashboard', 'totals trend top models top regions saved results'],
  ['Inbox', '#/inbox', 'notifications unread messages trial offer'],
  ['Connect', '#/', 'providers provider keys manual entry tokens period location'],
  ['Integrations', '#/integrations', 'slack google sheets webhook'],
  ['Carbon', '#/carbon', 'credits offsets projects receipts'],
  ['Team', '#/team', 'members roles seats invite'],
  ['Billing', '#/billing', 'plan usage limits matrix trial'],
  ['Settings', '#/settings', 'workspace region units export clear browser data'],
  ['Wrapped 2026', '#/wrapped/2026', 'year wrapped year in review'],
];

export let activeNav = '';
function setNav(active) {
  activeNav = active || '';
  document.querySelectorAll('.side-link').forEach((a) => {
    if (a.dataset.nav === activeNav) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

let sideTipEl = null;
let sideTipCurrent = null;
let sideTipsBound = false;
function hideSideTip() {
  if (sideTipEl) sideTipEl.hidden = true;
  if (sideTipCurrent) { sideTipCurrent.removeAttribute('aria-describedby'); sideTipCurrent = null; }
}
function showSideTip(el) {
  if (!el || !sideTipEl || !state.sideCollapsed || window.innerWidth < 900) return;
  if (!el.closest('#sidebar')) return;
  const label = el.getAttribute('data-side-tip');
  if (!label) return;
  if (sideTipCurrent && sideTipCurrent !== el) sideTipCurrent.removeAttribute('aria-describedby');
  sideTipCurrent = el;
  sideTipEl.textContent = label;
  sideTipEl.hidden = false;
  const r = el.getBoundingClientRect();
  const t = sideTipEl.getBoundingClientRect();
  let left = r.right + 10;
  if (left + t.width > window.innerWidth - 6) left = Math.max(6, window.innerWidth - t.width - 6);
  let top = r.top + (r.height - t.height) / 2;
  top = Math.max(6, Math.min(window.innerHeight - t.height - 6, top));
  sideTipEl.style.left = `${Math.round(left)}px`;
  sideTipEl.style.top = `${Math.round(top)}px`;
  el.setAttribute('aria-describedby', 'side-tip');
}
export function initSideTips() {
  if (sideTipsBound) return;
  sideTipsBound = true;
  sideTipEl = document.createElement('div');
  sideTipEl.id = 'side-tip';
  sideTipEl.className = 'side-tip';
  sideTipEl.setAttribute('role', 'tooltip');
  sideTipEl.hidden = true;
  document.body.appendChild(sideTipEl);
  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest && e.target.closest('#sidebar [data-side-tip]');
    if (el) showSideTip(el);
  });
  document.addEventListener('mouseout', (e) => {
    const el = e.target.closest && e.target.closest('#sidebar [data-side-tip]');
    if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) hideSideTip();
  });
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest && e.target.closest('#sidebar [data-side-tip]');
    if (el) showSideTip(el);
    else if (!(e.target.closest && e.target.closest('#sidebar'))) hideSideTip();
  });
  document.addEventListener('focusout', (e) => {
    const el = e.target.closest && e.target.closest('#sidebar [data-side-tip]');
    if (el) hideSideTip();
  });
  const sb = document.getElementById('sidebar');
  if (sb) sb.addEventListener('scroll', hideSideTip, true);
  window.addEventListener('resize', hideSideTip);
}
export function syncTableScrollHints() {
  const app = document.getElementById('app');
  if (!app) return;
  for (const wrap of app.querySelectorAll('.table-wrap')) {
    let hint = wrap.previousElementSibling;
    if (!wrap.classList.contains('scroll') || wrap.classList.contains('matrix-wrap')) {
      if (hint && hint.classList && hint.classList.contains('table-scroll-hint')) hint.hidden = true;
      continue;
    }
    if (!hint || !hint.classList || !hint.classList.contains('table-scroll-hint')) {
      hint = document.createElement('p');
      hint.className = 'hint table-scroll-hint';
      hint.textContent = 'Scroll sideways to see all columns.';
      wrap.parentNode.insertBefore(hint, wrap);
    }
    hint.hidden = wrap.scrollWidth <= wrap.clientWidth + 1;
  }
}

export function applySidebarState() {
  const collapsed = !!state.sideCollapsed;
  document.body.classList.toggle('side-collapsed', collapsed);
  const mobile = window.innerWidth < 900;
  const btn = document.getElementById('side-toggle');
  if (btn) {
    const name = mobile ? 'Collapse sidebar' : (collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    btn.setAttribute('aria-label', name);
    btn.setAttribute('aria-expanded', String(mobile ? true : !collapsed));
    if (!mobile && collapsed) btn.setAttribute('data-side-tip', name);
    else btn.removeAttribute('data-side-tip');
  }
  const menu = document.getElementById('menu-btn');
  if (menu) {
    menu.setAttribute('aria-label', state.drawerOpen ? 'Collapse sidebar' : 'Expand sidebar');
    menu.setAttribute('aria-expanded', String(state.drawerOpen));
  }
  hideSideTip();
  syncTableScrollHints();
}
export function setSideCollapsed(collapsed) {
  state.sideCollapsed = !!collapsed;
  saveLS(LS.analyzeSidebar, { collapsed: state.sideCollapsed });
  applySidebarState();
}
export function setDrawer(open) {
  const sb = document.getElementById('sidebar');
  const wasInside = !!(sb && document.activeElement && sb.contains(document.activeElement));
  state.drawerOpen = !!open;
  document.body.classList.toggle('drawer-open', state.drawerOpen);
  const bd = document.getElementById('drawer-backdrop');
  if (bd) bd.hidden = !state.drawerOpen;
  const topbar = document.getElementById('topbar');
  const shellMain = document.querySelector('.shell-main');
  [topbar, shellMain].forEach((el) => {
    if (!el) return;
    el.inert = state.drawerOpen;
  });
  const btn = document.getElementById('menu-btn');
  if (btn) {
    btn.setAttribute('aria-expanded', state.drawerOpen ? 'true' : 'false');
    btn.setAttribute('aria-label', state.drawerOpen ? 'Collapse sidebar' : 'Expand sidebar');
  }
  applySidebarState();
  if (state.drawerOpen) {
    const first = document.querySelector('#sidebar #side-toggle') || document.querySelector('#sidebar a');
    if (first) first.focus();
  } else if (wasInside) {
    const mb = document.getElementById('menu-btn');
    if (mb && mb.offsetParent !== null) mb.focus();
  }
}

function hasChatPlanAccount() {
  if (account.signedIn && ['Chat Plus', 'Chat Pro', 'Chat Team'].includes(account.chatPlan)) return true;
  try {
    const mock = JSON.parse(localStorage.getItem('kleen.mock.account.v1') || 'null');
    return !!(mock && typeof mock === 'object' && ['Chat Plus', 'Chat Pro', 'Chat Team'].includes(mock.plan));
  } catch (e) { return false; }
}

function accountMenuHtml() {
  const rules = planRules(account);
  const who = account.signedIn ? (account.email || 'Account') : (account.email ? `${account.email} · signed out` : 'Browser only');
  const signIn = account.signedIn
    ? `<button type="button" class="linkbtn menu-signout" data-action="sign-out">Sign out</button>`
    : `<a href="${SIGNIN_HREF}" data-action="menu-close">Sign in</a>`;
  const chatActive = hasChatPlanAccount();
  const chatLink = chatActive ? `<a href="${withBase('/mockup/chat/')}" data-action="menu-close">Open Kleen Chat</a>` : '';
  const badge = (chatActive && account.chatPlan) || planLabel(account);
  return `<div class="menu-head"><span class="menu-email">${esc(who)}</span><span class="pill pill-optional">${esc(badge)}</span></div>
    ${rules.workspace && account.signedIn ? `<p class="menu-note">${esc('Workspace: ' + workspaceLabel(account))}</p>` : ''}
    <div class="menu-links">
      ${chatLink}
      <a href="#/billing" data-action="menu-close">Billing</a>
      <a href="#/settings" data-action="menu-close">Settings</a>
      ${signIn}
    </div>`;
}

export function setAccountMenu(open) {
  const el = document.getElementById('account-menu');
  const btn = document.getElementById('avatar-btn');
  if (!el || !btn) return;
  el.hidden = !open;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  el.innerHTML = open ? accountMenuHtml() : '';
}

export function renderSidebar(active) {
  const sb = document.getElementById('sidebar');
  if (!sb) return;
  const inboxCount = inboxUnread(loadInbox());
  const groups = [
    { label: 'Analyze', items: [
      { id: 'connect', href: '#/', label: 'Connect', icon: 'connect' },
      { id: 'results', href: '#/results', label: 'Results', icon: 'results' },
      { id: 'regions', href: '#/regions', label: 'Regions', icon: 'regions' },
      { id: 'dashboard', href: '#/dashboard', label: 'Dashboard', icon: 'dashboard' },
    ] },
    { label: 'Workspace', items: [
      { id: 'integrations', href: '#/integrations', label: 'Integrations', icon: 'integrations' },
      { id: 'carbon', href: '#/carbon', label: 'Carbon', icon: 'carbon' },
      { id: 'inbox', href: '#/inbox', label: 'Inbox', icon: 'inbox', dot: inboxCount > 0, unread: inboxCount },
    ] },
    { label: 'Account', items: [
      { id: 'team', href: '#/team', label: 'Team', icon: 'team', feature: 'teamDashboard' },
      { id: 'billing', href: '#/billing', label: 'Billing', icon: 'billing' },
      { id: 'settings', href: '#/settings', label: 'Settings', icon: 'settings' },
    ] },
  ];
  const linkHtml = (it) => {
    const locked = it.feature && !can(account, it.feature);
    const current = active === it.id;
    const dot = it.dot ? '<span class="side-unread" aria-hidden="true"></span>' : '';
    let name = it.label;
    if (it.dot && it.unread) name += `, ${it.unread} unread`;
    if (locked) name += ', locked';
    let tip = it.label;
    if (it.dot && it.unread) tip += ` · ${it.unread} unread`;
    if (locked) tip += ' · Locked';
    return `<a class="side-link${locked ? ' is-locked' : ''}" href="${it.href}" data-nav="${it.id}"${current ? ' aria-current="page"' : ''} aria-label="${esc(name)}" data-side-tip="${esc(tip)}">
      <span class="side-ico" aria-hidden="true">${ICON[it.icon] || ''}</span>
      <span class="side-label">${esc(it.label)}</span>${dot}${locked ? ' <span class="side-tag">Locked</span>' : ''}
    </a>`;
  };
  const links = groups.map((g) => `    <div class="side-group">
      <p class="side-group-label">${esc(g.label)}</p>
      <div class="side-group-links">
${g.items.map(linkHtml).join('\n')}
      </div>
    </div>`).join('\n');
  const planLine = account.plan === 'trial'
    ? (trialExpired(account) ? 'Trial ended · Free' : `Trial · ${trialDaysLeft(account)} days left`)
    : planRules(account).name;
  const toggleName = state.sideCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
  sb.innerHTML = `<div class="side-head">
      <button type="button" class="side-toggle" id="side-toggle" data-action="toggle-sidebar" aria-controls="side-nav" aria-expanded="${state.sideCollapsed ? 'false' : 'true'}" aria-label="${toggleName}"${state.sideCollapsed ? ` data-side-tip="${toggleName}"` : ''}>
        <span class="side-ico" aria-hidden="true">${ICON.sidebar}</span>
        <span class="side-toggle-text">Collapse</span>
      </button>
    </div>
    <nav class="side-nav" id="side-nav" aria-label="App pages">${links}</nav>
    <div class="side-foot">
      <div class="side-plan"><span class="side-plan-k">Plan</span><span class="side-plan-v">${esc(planLine)}</span></div>
      <a class="side-plan-link" href="#/billing">${canChangePlan(account) ? 'Change plan' : 'See plans'}</a>
    </div>`;
  setNav(active);
  applySidebarState();
}

export function updateTopbar() {
  const ws = document.getElementById('ws-name');
  if (ws) ws.textContent = workspaceLabel(account);
  const av = document.getElementById('avatar-initial');
  if (av) av.textContent = account.signedIn && account.email ? account.email[0].toUpperCase() : 'F';
  const btn = document.getElementById('avatar-btn');
  if (btn) btn.setAttribute('aria-label', `Account menu, ${planLabel(account)} plan`);
  const menu = document.getElementById('account-menu');
  if (menu && !menu.hidden) menu.innerHTML = accountMenuHtml();
}

function renderPlanStrip() {
  const el = document.getElementById('plan-strip');
  if (!el) return;
  let msg = '';
  let cta = '';
  if (account.plan === 'trial') {
    if (trialExpired(account)) {
      msg = 'Your trial ended. You are on Free and your data stays.';
    } else {
      const d = trialDaysLeft(account);
      msg = `Trial: ${d} ${d === 1 ? 'day' : 'days'} left. Ends ${trialEndISO(account)}.`;
    }
    cta = '<a class="strip-link" href="#/billing">Pick a plan</a>';
  }
  if (state.flash) { msg = state.flash; cta = ''; }
  if (!msg) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  el.innerHTML = `<span class="strip-msg">${esc(msg)}</span>${cta}`;
}

function searchSaved(q) {
  const s = String(q || '').trim().toLowerCase();
  const list = visibleResults(account, loadSaved());
  return list.filter((r) => {
    if (!s) return true;
    const names = (r.models || []).map((m) => `${m} ${modelDisplayName(m)}`).join(' ');
    return names.toLowerCase().includes(s) || String(r.day || '').includes(s);
  }).slice(0, 5);
}

export function renderSearchPanel() {
  const input = document.getElementById('global-search');
  const panel = document.getElementById('search-panel');
  if (!input || !panel) return;
  const q = input.value.trim();
  const s = q.toLowerCase();
  const pages = SEARCH_PAGES.filter(([label, , keys]) => !s || label.toLowerCase().includes(s) || keys.includes(s)).slice(0, 5);
  const saved = searchSaved(q);
  let html = '';
  if (pages.length) {
    html += `<div class="search-group-label">Pages</div>` + pages.map(([label, href, keys]) => `<button type="button" class="search-item" data-action="search-go" data-href="${href}"><span class="si-title">${esc(label)}</span><span class="si-sub">${esc(keys)}</span></button>`).join('');
  }
  if (saved.length) {
    html += `<div class="search-group-label">Saved results</div>` + saved.map((r) => {
      const e = fmtRange(r.energy, 'energy');
      const names = (r.models || []).map((m) => modelDisplayName(m)).join(', ') || 'Unknown model';
      return `<button type="button" class="search-item" data-action="open-saved" data-id="${esc(r.id)}"><span class="si-title">${esc(names)}</span><span class="si-sub">Saved ${esc(r.day || '')} · ${esc(e.mid)} · range ${esc(e.range)}</span></button>`;
    }).join('');
  }
  if (!html) html = '<div class="search-empty">No pages or saved results match.</div>';
  panel.innerHTML = html;
  panel.hidden = false;
}

export function closeSearchPanel() {
  const panel = document.getElementById('search-panel');
  if (panel) { panel.hidden = true; panel.innerHTML = ''; }
}
export function closeSearch() {
  const input = document.getElementById('global-search');
  if (input) input.value = '';
  closeSearchPanel();
}
export function renderShell(active) {
  renderSidebar(active);
  updateTopbar();
  renderPlanStrip();
}

export function captureFocus() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const d = el.dataset || {};
  return {
    id: el.id || null,
    focus: (el.getAttribute && el.getAttribute('data-focus')) || null,
    action: d.action || null,
    value: d.value != null ? d.value : null,
    plan: d.plan != null ? d.plan : null,
    role: d.role != null ? d.role : null,
    kind: d.kind != null ? d.kind : null,
    provider: d.provider != null ? d.provider : null,
    dataId: d.id != null ? d.id : null,
    roleFor: d.roleFor != null ? d.roleFor : null,
  };
}
export function restoreFocus(f) {
  if (!f) return false;
  let el = null;
  if (f.focus) el = document.querySelector(`[data-focus="${CSS.escape(f.focus)}"]`);
  if (!el && f.action) {
    let sel = `[data-action="${CSS.escape(f.action)}"]`;
    for (const [key, attr] of [['value', 'data-value'], ['plan', 'data-plan'], ['role', 'data-role'], ['kind', 'data-kind'], ['provider', 'data-provider'], ['dataId', 'data-id']]) {
      if (f[key] != null) sel += `[${attr}="${CSS.escape(f[key])}"]`;
    }
    try { el = document.querySelector(sel); } catch (e) { el = null; }
  }
  if (!el && f.roleFor) {
    try { el = document.querySelector(`[data-role-for="${CSS.escape(f.roleFor)}"]`); } catch (e) { el = null; }
  }
  if (!el && f.id) el = document.getElementById(f.id);
  if (el && el.focus) {
    el.focus({ preventScroll: false });
    if (document.activeElement === el) return true;
  }
  return false;
}

let announceTimer = 0;
export function announce(text) {
  const el = document.getElementById('live-status');
  if (!el) return;
  clearTimeout(announceTimer);
  el.textContent = '';
  if (!text) return;
  announceTimer = setTimeout(() => { el.textContent = text; }, 80);
}

export function routeErrorView(title, msg) {
  return `<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Kleen</p><h1>${esc(title)}</h1></div><section class="panel"><p class="err" role="alert">${esc(msg)}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`;
}
export function clearKleenStorage(keepTheme) {
  try {
    const ls = window.localStorage;
    const keys = [];
    for (let i = 0; i < ls.length; i++) {
      const key = ls.key(i);
      if (key && key.startsWith('kleen.') && !(keepTheme && key === 'kleen.theme.v1')) keys.push(key);
    }
    keys.forEach((k) => ls.removeItem(k));
    try { window.sessionStorage.removeItem(CHECKOUT_SS); } catch (e) { /* blocked */ }
    return true;
  } catch (e) { return false; }
}
let lastCountKey = '';
export function animateResultNumbers(root) {
  if (!root) return;
  const els = [...root.querySelectorAll('.total .t-big, .stats .stat-big')];
  if (!els.length) return;
  const key = location.hash + '|' + els.map((el) => el.textContent.trim()).join('|');
  if (key === lastCountKey) return;
  lastCountKey = key;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const el of els) {
    if (el.getAttribute('data-counting') === '1') continue;
    const original = el.textContent.trim();
    const m = original.match(/^([^\d-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/s);
    if (!m) continue;
    const pre = m[1];
    const numText = m[2];
    const post = m[3];
    const target = Number(numText.replace(/,/g, ''));
    if (!Number.isFinite(target) || target === 0) continue;
    const decimals = (numText.split('.')[1] || '').length;
    const hasComma = numText.includes(',');
    const fmt = (v) => {
      let out = v.toFixed(decimals);
      if (hasComma) out = Number(out).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      return pre + out + post;
    };
    el.setAttribute('data-counting', '1');
    const start = performance.now();
    const dur = 480;
    const tick = (now) => {
      const t = Math.max(0, Math.min(1, (now - start) / dur));
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(target * eased);
      if (t < 1) requestAnimationFrame(tick);
      else { el.textContent = original; el.removeAttribute('data-counting'); }
    };
    requestAnimationFrame(tick);
  }
}
