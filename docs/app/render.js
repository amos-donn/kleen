import { startPulse, viewConnect } from './connect.js';
import { esc } from './format.js';
import { ensureOnboarding, loadRegions, loadPages, loadResults, loadWrapped, wrappedMod } from './loaders.js';
import { activeRoute } from './router.js';
import { app, engine, mapMod, mapUi } from './runtime.js';
import { announce, captureFocus, renderShell, restoreFocus, routeErrorView, syncTableScrollHints } from './shell.js';
import { account, bumpRenderSeq, onboardingPending, renderSeq, state, syncInboxWithAccount } from './store.js';

export let lastRoutePath = '';
let wrappedInstance = null;
let regionsUi = null;
let lastPaintPath = null;
function keepUnits(root) {
  if (!root) return;
  const rx = /(\d)\s+(kWh|Wh|mL|kg|mi|miles?|tonnes?|g|L|t)\b/g;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentElement;
      if (!p || p.closest('code, pre, script, style, textarea, select, option')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const v = n.nodeValue;
    if (!v || !/\d/.test(v)) continue;
    const nv = v.replace(rx, '$1\u00A0$2');
    if (nv !== v) n.nodeValue = nv;
  }
}

// Pass 73: keep the focused data bar readable and never leave a tick clipped
// at the scroll edge. The chart scrolls sideways on phones; after choosing the
// nearest valid scrollLeft, every tick is either fully inside or fully outside.
function fitTrendTicks(scroll) {
  const cw = scroll.clientWidth;
  const max = Math.max(0, scroll.scrollWidth - cw);
  if (max <= 0.5) return;
  const sr = scroll.getBoundingClientRect();
  const sl = scroll.scrollLeft;
  const bar = scroll.querySelector('.trend-bar');
  const slot = bar && bar.closest('.trend-slot');
  if (!slot) { scroll.scrollLeft = 0; return; }
  const br = slot.getBoundingClientRect();
  const barLeft = br.left - sr.left + sl;
  const barRight = br.right - sr.left + sl;
  const centerL = Math.max(0, Math.min(max, (barLeft + barRight) / 2 - cw / 2));
  const ticks = [];
  scroll.querySelectorAll('.trend-tick').forEach((tick) => {
    if (!tick.textContent.trim()) return;
    const range = document.createRange();
    range.selectNodeContents(tick);
    const r = range.getBoundingClientRect();
    if (!r.width) return;
    ticks.push({ left: r.left - sr.left + sl, right: r.right - sr.left + sl });
  });
  const eps = 0.5;
  const valid = (L) => {
    if (L < -eps || L > max + eps) return false;
    if (barLeft < L - eps || barRight > L + cw + eps) return false;
    for (const t of ticks) {
      const inside = t.left >= L - eps && t.right <= L + cw + eps;
      const outside = t.right <= L + eps || t.left >= L + cw - eps;
      if (!inside && !outside) return false;
    }
    return true;
  };
  if (valid(centerL)) { scroll.scrollLeft = centerL; return; }
  const candidates = [];
  for (const t of ticks) {
    for (const edge of [t.left, t.right, t.left - cw, t.right - cw]) {
      for (const d of [0, -1, 1]) candidates.push(edge + d);
    }
  }
  let best = null;
  let bestDist = Infinity;
  for (const c of candidates) {
    const L = Math.max(0, Math.min(max, c));
    if (!valid(L)) continue;
    const dist = Math.abs(L - centerL);
    if (dist < bestDist - 1e-6) { best = L; bestDist = dist; }
  }
  scroll.scrollLeft = best == null ? centerL : best;
}

export async function render(opts = {}) {
  const seq = bumpRenderSeq();
  if (regionsUi) { regionsUi.destroy(); regionsUi = null; }
  let regionsNext = null;
  const route = activeRoute();
  lastRoutePath = route.path;
  const f = opts.keepFocus ? captureFocus() : null;
  syncInboxWithAccount();
  let html = '';
  let nav = '';
  const p = route.path;
  const isWrapped = p === 'wrapped' || p.startsWith('wrapped/');
  if (wrappedInstance) { wrappedInstance.destroy(); wrappedInstance = null; }
  if (p === '') {
    nav = 'connect';
    document.title = 'Analyze home · Kleen';
    html = viewConnect();
  } else if (p === 'results') {
    nav = 'results';
    document.title = 'Results · Kleen';
    const results = await loadResults().catch(() => null);
    if (seq !== renderSeq) return;
    if (!results) html = routeErrorView('Results', 'Kleen could not load the Results screen. Check your connection, then try again.');
    else {
      html = await results.viewResults(seq).catch(() => routeErrorView('Results', 'Kleen could not build the Results screen. Check your connection, then try again.'));
      if (html == null || seq !== renderSeq) return;
    }
  } else if (p === 'regions') {
    nav = 'regions';
    document.title = 'Regions · Kleen';
    const ex = await loadRegions().catch(() => null);
    if (seq !== renderSeq) return;
    html = ex ? await ex.viewRegions(route.params).catch(() => null) : null;
    if (seq !== renderSeq) return;
    if (html == null) html = routeErrorView('Regions', 'Regions could not load. Check your connection, then retry.');
    else regionsNext = ex;
  } else if (['dashboard', 'integrations', 'carbon', 'team', 'billing', 'checkout', 'settings', 'inbox'].includes(p)) {
    const pages = await loadPages().catch(() => null);
    if (seq !== renderSeq) return;
    if (!pages) html = routeErrorView('Kleen', 'Kleen could not load this screen. Check your connection, then try again.');
    else if (p === 'dashboard') {
      nav = 'dashboard';
      document.title = 'Dashboard · Kleen';
      html = await pages.viewDashboard(state, account, engine);
      if (seq !== renderSeq) return;
    } else if (p === 'integrations') {
      nav = 'integrations';
      document.title = 'Integrations · Kleen';
      html = await pages.viewIntegrations(state, account);
      if (seq !== renderSeq) return;
    } else if (p === 'carbon') {
      nav = 'carbon';
      document.title = 'Carbon · Kleen';
      html = await pages.viewCarbon(state, account);
      if (seq !== renderSeq) return;
    } else if (p === 'team') {
      nav = 'team';
      document.title = 'Team · Kleen';
      html = pages.viewTeam(state, account);
    } else if (p === 'billing') {
      nav = 'billing';
      document.title = 'Billing · Kleen';
      html = pages.viewBilling(state, account);
    } else if (p === 'checkout') {
      nav = state.checkout && state.checkout.kind === 'credit' ? 'carbon' : 'billing';
      document.title = 'Checkout · Kleen';
      html = pages.viewCheckout(state, account);
    } else if (p === 'settings') {
      nav = 'settings';
      document.title = 'Settings · Kleen';
      html = pages.viewSettings(state, account);
    } else {
      nav = 'inbox';
      document.title = 'Inbox · Kleen';
      html = pages.viewInbox(state, account);
    }
  } else if (p === 'wrapped' || p.startsWith('wrapped/')) {
    nav = 'dashboard';
    let yr = p.split('/')[1] || String(new Date().getFullYear());
    if (!/^\d{4}$/.test(yr)) yr = String(new Date().getFullYear());
    document.title = `Wrapped ${yr} · Kleen`;
    const wrapped = await loadWrapped().catch(() => null);
    if (seq !== renderSeq) return;
    html = wrapped ? wrapped.viewWrapped(state, account, yr) : routeErrorView(`Wrapped ${yr}`, 'Kleen could not load this story. Check your connection, then try again.');
  } else {
    location.hash = '#/';
    return;
  }
  const storageBanner = state.storageNotice ? `<section class="panel" role="alert" data-storage-notice><p class="hint">${esc(state.storageNotice)}</p></section>` : '';
  if (seq !== renderSeq) return;
  app.innerHTML = storageBanner + html;
  keepUnits(app);
  const trendScroll = app.querySelector('[data-trend-scroll]');
  if (trendScroll) {
    const focusTrend = () => {
      const slots = [...trendScroll.querySelectorAll('.trend-slot')];
      let target = -1;
      slots.forEach((slot, i) => { if (slot.querySelector('.trend-bar')) target = i; });
      if (target < 0) { trendScroll.scrollLeft = 0; return; }
      fitTrendTicks(trendScroll);
    };
    focusTrend();
    requestAnimationFrame(focusTrend);
  }
  lastPaintPath = route.path;
  renderShell(nav);
  if (regionsNext) { regionsUi = regionsNext; regionsUi.mount(); }
  syncTableScrollHints();
  if (mapMod) mapMod.layoutMap(mapUi);
  let restored = false;
  if (f) restored = restoreFocus(f);
  if (!restored && opts.focusSel) {
    const t = document.querySelector(opts.focusSel);
    if (t && t.focus) { t.focus(); restored = true; }
  }
  if (!restored && (opts.focusMain || opts.keepFocus)) {
    const main = document.getElementById('main');
    if (main) main.focus({ preventScroll: true });
  }
  if (isWrapped) {
    const deck = app.querySelector('.wr-deck');
    if (deck && wrappedMod) {
      wrappedInstance = wrappedMod.initWrapped(deck);
      if (!restored) {
        try { deck.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
    }
  }
  announce(state.flash || state.inboxNote || state.teamInviteNote || state.teamMemberNote || state.settingsNote || '');
  if (opts.scrollTop) window.scrollTo(0, 0);
  if (route.path === '' && state.busy) startPulse(state.busy);
  if (onboardingPending() && account.signedIn && state.areas.length && p !== 'checkout' && p !== 'wrapped' && !p.startsWith('wrapped/')) {
    ensureOnboarding().then((mod) => { if (seq === renderSeq) mod.maybeAutoStartOnboarding(); }).catch(() => {});
  }
}
