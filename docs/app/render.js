import { startPulse, viewConnect } from './connect.js';
import { esc } from './format.js';
import { ensureOnboarding, loadExplorer, loadPages, loadResults, loadWrapped, wrappedMod } from './loaders.js';
import { activeRoute } from './router.js';
import { app, engine, mapMod, mapUi } from './runtime.js';
import { animateResultNumbers, announce, captureFocus, renderShell, restoreFocus, routeErrorView, syncTableScrollHints } from './shell.js';
import { account, bumpRenderSeq, onboardingPending, renderSeq, state, syncInboxWithAccount } from './store.js';

export let lastRoutePath = '';
let wrappedInstance = null;
let lastPaintPath = null;
export async function render(opts = {}) {
  const seq = bumpRenderSeq();
  const route = activeRoute();
  lastRoutePath = route.path;
  const f = opts.keepFocus ? captureFocus() : null;
  syncInboxWithAccount();
  let html = '';
  let nav = '';
  const p = route.path;
  const isWrapped = p === 'wrapped' || p.startsWith('wrapped/');
  if (wrappedInstance) { wrappedInstance.destroy(); wrappedInstance = null; }
  document.body.classList.toggle('wr-open', isWrapped);
  if (p === '') {
    nav = 'connect';
    document.title = 'Connect · Kleen';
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
    const ex = await loadExplorer().catch(() => null);
    if (seq !== renderSeq) return;
    html = ex ? await ex.viewRegions(seq).catch(() => null) : null;
    if (seq !== renderSeq) return;
    if (html == null) html = routeErrorView('Regions', 'Regions could not load. Check your connection, then retry.');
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
  const routeChanged = lastPaintPath !== route.path;
  const prevStack = app.querySelector(':scope > .stack');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (routeChanged && prevStack && !reduceMotion) {
    prevStack.classList.add('is-route-out');
    await new Promise((resolve) => setTimeout(resolve, 110));
    if (seq !== renderSeq) return;
  }
  app.innerHTML = storageBanner + html;
  lastPaintPath = route.path;
  renderShell(nav);
  if (routeChanged) {
    const stack = app.querySelector('.stack');
    if (stack) stack.classList.add('is-route-in');
  }
  animateResultNumbers(app);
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
