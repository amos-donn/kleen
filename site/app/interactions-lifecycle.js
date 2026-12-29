// Kleen app lifecycle: hash routes, focus memory, responsive match and resize.
import { consumeFocusReturn, rememberFocusReturn } from '../src/base.js';
import { resetMapViewState } from './loaders.js';
import { lastRoutePath, render } from './render.js';
import { activeRoute } from './router.js';
import { mapMod, mapUi } from './runtime.js';
import { applySidebarState, closeSearch, setAccountMenu, setDrawer } from './shell.js';
import { saveCheckoutDraft, state } from './store.js';

export function registerLifecycleEvents() {
  let wrappedOpenerFocus = null;

  window.addEventListener('hashchange', () => {
    const prevPath = lastRoutePath;
    const leavingWrapped = prevPath === 'wrapped' || prevPath.startsWith('wrapped/');
    state.selectedCenter = null;
    state.pinListOpen = false;
    state.exportStatus = '';
    state.pinMode = false;
    state.pinDraft = null;
    state.flash = '';
    state.confirmClear = false;
    state.confirmDelete = false;
    if (prevPath === 'checkout' && activeRoute().path !== 'checkout') {
      state.checkout = null;
      state.checkoutError = '';
      state.checkoutOffline = false;
      saveCheckoutDraft(null);
      for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
    }
    if (activeRoute().path !== 'dashboard') { state.confirmDeleteId = null; state.savedNote = ''; }
    state.downgrade = null;
    state.settingsNote = '';
    state.noteAt = '';
    state.teamInviteNote = '';
    state.teamMemberNote = '';
    state.inboxNote = '';
    delete state.fields['ws-name'];
    if (!['results', 'regions'].includes(activeRoute().path)) { state.openResultId = null; state.saveNote = ''; }
    setDrawer(false);
    setAccountMenu(false);
    closeSearch();
    resetMapViewState();
    const focusSel = leavingWrapped ? (wrappedOpenerFocus || '[data-focus="open-wrapped"]') : null;
    render({ scrollTop: true, focusMain: !leavingWrapped, ...(focusSel ? { focusSel } : {}) });
    if (leavingWrapped) wrappedOpenerFocus = null;
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) consumeFocusReturn();
  });

  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href*="#/wrapped"]') : null;
    if (!a) return;
    if (a.dataset.focus) wrappedOpenerFocus = `[data-focus="${a.dataset.focus}"]`;
    else if (a.id) wrappedOpenerFocus = `#${a.id}`;
    else wrappedOpenerFocus = null;
  }, true);

  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (/(^|\/)signin(?:[/?#]|$)/.test(href)) rememberFocusReturn(a);
  }, true);

  const mq = window.matchMedia('(min-width: 640px)');

  const onMq = () => {
    const now = mq.matches;
    if (now !== state.isWide) {
      state.isWide = now;
      state.pinMode = false;
      state.pinDraft = null;
      resetMapViewState();
      render({ keepFocus: true });
    }
  };

  if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);

  window.addEventListener('resize', () => { applySidebarState(); if (mapMod) mapMod.layoutMap(mapUi); });
}
