import { consumeFocusReturn, fetchWithTimeout, rememberFocusReturn, signinHref } from '../src/base.js';
import { safeGet } from '../src/storage-safe.js';
import { addSaved, loadSaved, removeSaved } from './analytics.js';
import { addManualRow, closeModelList, deleteKey, doConnect, download, filterModelOptions, modelPicker, openModelList, pickModel, removeManualRow, replaceKey, setActiveModelOption, startTrialFlow, visibleModelOptions } from './connect.js';
import { buildExportCsv, buildExportJson, exportFileName, loadLastExport, saveLastExport } from './export.js';
import { fmtUSD, sig, todayISO } from './format.js';
import { datePairErrors, isRealISO } from './date-rules.js';
import { captureDateBaseline, clearDateBaseline, dateFieldInputValue, dateGroupFor as dateGroupModel, invalidCustomRange, setDateBaseline, setDateFieldError } from './date-fields.js';
import { clearLocation, useMyLocation } from './helpers.js';
import { INBOX_SENTENCE, inboxAdd, inboxRead, inboxReadAll, loadInbox, resultSummaryLine, saveInbox } from './inbox.js';
import { ensureMap, ensureOnboarding, resetMapViewState } from './loaders.js';
import { findModel, modelFieldLabel } from './models.js';
import { PLAN_ORDER, PLAN_RULES, can, canChangePlan, canEdit, canInvite, canManageRoles, clearPendingCheckout, effectivePlanId, exportGraceActive, isOwner, lockNote, planRules, roleLabel, roleNote, saveAccount, savePendingCheckout, seatsUsed, signOut, visibleResults } from './plans.js';
import { PLAN_PRICES } from './prices.js';
import { addReceipt, cardDigits, downloadReceiptFile, findReceipt, fmtReceiptUsd, receiptDateText, validateCardDetails } from './receipts.js';
import { lastRoutePath, render } from './render.js';
import { activeRoute } from './router.js';
import { app, mapMod, mapUi, resultsApi } from './runtime.js';
import { announce, applySidebarState, clearKleenStorage, closeSearch, closeSearchPanel, renderSearchPanel, setAccountMenu, setDrawer, setSideCollapsed } from './shell.js';
import { CARBON_NAMES, CARBON_PRICES, INT_NAMES, account, clearOnboardingPendingLS, currentExport, currentResult, routingView, saveCheckoutDraft, saveDash, saveIntegrations, saveLocation, savePeriod, saveTeam, setAccount, setEstimateRegion, state, updateModelRoutingSummary } from './store.js';

export function initInteractions() {
let wrappedOpenerFocus = null;
const actionGuard = new Map();
function syncWorkspaceSave(el) {
  const input = el && el.id === 'ws-input' ? el : document.getElementById('ws-input');
  const btn = document.querySelector('[data-action="save-workspace"]');
  if (!input || !btn) return;
  const dirty = !input.disabled && String(input.value || '').trim() !== String(input.dataset.wsValue || '').trim();
  btn.hidden = !dirty;
  btn.disabled = !dirty;
  btn.setAttribute('aria-disabled', dirty ? 'false' : 'true');
  btn.classList.toggle('btn-primary', dirty);
  btn.classList.remove('btn-quiet');
}
function syncIntegrationRow(el) {
  const row = el && el.closest ? el.closest('.int-row') : null;
  if (!row) return;
  const target = row.querySelector('input[id^="int-"]');
  const btn = row.querySelector('[data-action="int-connect"]');
  if (!target || !btn) return;
  const dirty = String(target.value || '').trim() !== '';
  row.dataset.status = dirty ? 'dirty' : 'not saved';
  const st = row.querySelector('.int-state');
  if (st) st.textContent = dirty ? 'Unsaved changes' : 'Not saved';
  btn.disabled = !dirty;
  btn.setAttribute('aria-disabled', dirty ? 'false' : 'true');
  btn.classList.toggle('btn-primary', dirty);
  btn.classList.toggle('btn-secondary', !dirty);
  btn.classList.remove('btn-quiet');
}
function syncDateNative(id, value) {
  const native = document.getElementById(`${id}-native`);
  if (!native) return;
  const today = todayISO();
  native.max = today;
  native.value = isRealISO(value) && value <= today ? value : '';
}
function setDateMessage(id, msg) {
  setDateFieldError(state, id, msg);
  const input = document.getElementById(id);
  if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  const el = document.getElementById(`${id}-msg`);
  if (el) { el.textContent = msg; el.hidden = !msg; }
}
function validateDateGroup(g) {
  const today = todayISO();
  const fromVal = dateFieldInputValue(state, g.from, g.defaults.from);
  const toVal = dateFieldInputValue(state, g.to, g.defaults.to);
  const { fromErr, toErr, valid } = datePairErrors(fromVal, toVal, today);
  setDateMessage(g.from, fromErr);
  setDateMessage(g.to, toErr);
  syncDateNative(g.from, fromVal);
  syncDateNative(g.to, toVal);
  return { fromVal, toVal, fromErr, toErr, valid };
}
function handleDateTextChange(el) {
  const g = dateGroupModel(state, el.id, todayISO());
  if (!g) return;
  const today = todayISO();
  const prefix = g.kind === 'period' ? g.prefix : '';
  const hadError = !!(state.dateErrors[g.from] || state.dateErrors[g.to]);
  if (g.kind === 'period' || g.kind === 'dash') captureDateBaseline(state, g.kind, prefix, today);
  state.fields[el.id] = el.value;
  const r = validateDateGroup(g);
  if (!r.valid) {
    if (g.kind === 'manual') state.manualError = '';
    render({ keepFocus: true, focusSel: '#' + el.id });
    return;
  }
  if (g.kind === 'period') {
    state.openResultId = null;
    state.saveNote = '';
    state.period.from = r.fromVal;
    state.period.to = r.toVal;
    savePeriod();
    if (hadError) setDateBaseline(state, 'period', prefix, { from: r.fromVal, to: r.toVal });
  } else if (g.kind === 'dash') {
    state.dash.from = r.fromVal;
    state.dash.to = r.toVal;
    saveDash();
    if (hadError) setDateBaseline(state, 'dash', '', { from: r.fromVal, to: r.toVal });
  } else if (g.kind === 'manual' && state.manualError) {
    state.manualError = '';
  }
  render({ keepFocus: true, focusSel: '#' + el.id });
}

const REPEAT_GUARD = new Set(['checkout-plan', 'start-trial', 'checkout-confirm', 'delete-account-ask', 'delete-account-confirm', 'clear-ask', 'clear-confirm', 'delete-saved-ask', 'delete-saved-confirm', 'download-receipt', 'save-result', 'add-manual', 'export-all', 'cancel-renewal', 'resume-renewal', 'downgrade-confirm', 'team-invite', 'save-workspace', 'set-role', 'int-connect', 'int-disconnect', 'int-test', 'credits-buy', 'inbox-read-all', 'inbox-read']);
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  if (REPEAT_GUARD.has(action)) {
    const k = action + '|' + (id || '') + '|' + (btn.dataset.plan || '');
    const now = performance.now();
    if (now - (actionGuard.get(k) || -1e9) < 650) return;
    actionGuard.set(k, now);
  }
  state.flash = '';
  state.teamInviteNote = '';
  state.teamMemberNote = '';
  state.inboxNote = '';
  state.integrationsNote = '';
  state.creditsNote = '';
  if (action !== 'save-result') state.saveNote = '';
  if (action === 'retry-route') {
    render({ scrollTop: true, focusMain: true });
  } else if (action === 'map-retry') {
    state.mapData = { wide: {}, small: {} };
    state._mapLoading = new Map();
    state.mapError = '';
    const errEl = document.getElementById('map-error');
    if (errEl) errEl.hidden = true;
    ensureMap().then(() => render({ keepFocus: true })).catch(() => { state.mapError = 'The map could not load. Check your connection, then press Retry.'; render({ keepFocus: true }); });
  } else if (action === 'pick-model') {
    pickModel(btn.dataset.modelId);
  } else if (action === 'switch-model-region') {
    const code = btn.dataset.code || '';
    const applied = setEstimateRegion(code, '');
    if (applied) {
      state.openResultId = null;
      state.saveNote = '';
      state.flash = '';
      const name = btn.dataset.name || applied;
      const modelId = btn.dataset.modelId || state.fields['m-model'] || '';
      const view = modelId ? routingView(modelId) : null;
      const line = view && view.line ? ` ${view.line}` : '';
      render({ keepFocus: true }).then(() => {
        announce(`Region switched to ${name}.${line}`);
      });
    }
  } else if (action === 'set-period') {
    const v = btn.dataset.value;
    state.openResultId = null;
    state.saveNote = '';
    state.period.preset = v;
    savePeriod();
    render({ keepFocus: true });
  } else if (action === 'save-result') {
    if (state.period.preset === 'custom' && invalidCustomRange(state, 'period', 'r-', todayISO())) {
      state.saveNote = 'Fix the date range before saving.';
    } else if (!currentResult || !currentExport) {
      state.saveNote = 'There is no result on screen to save.';
    } else {
      const rng = { from: currentExport.range.from, to: currentExport.range.to };
      const info = addSaved(account, currentResult, rng, currentExport.rowCount || 0, currentExport.daysCovered);
      if (!info || !info.added) {
        state.saveNote = `This result is already saved for ${rng.from} to ${rng.to}.`;
      } else if (info.saved === false) {
        state.saveNote = 'Kleen could not save this result because browser storage is full or blocked. The estimate is still on screen, but nothing was saved.';
      } else {
        let note = info.updated
          ? `Updated the saved result for ${rng.from} to ${rng.to}.`
          : `Saved the result for ${rng.from} to ${rng.to}.`;
        if (info.limit && info.maxed) {
          note += info.replaced
            ? ` Free keeps ${info.limit} saved results; the oldest saved result was replaced.`
            : ` Free keeps ${info.limit} saved results.`;
        }
        state.saveNote = note;
        currentExport.savedId = info.id;
        const store = loadInbox();
        let dirty = false;
        if (inboxAdd(store, {
          kind: 'saved',
          title: `Result saved for ${rng.from} to ${rng.to}`,
          text: resultSummaryLine(currentResult),
          action: { label: 'Open Dashboard', href: '#/dashboard' },
        })) dirty = true;
        if (info.maxed && info.limit) {
          if (inboxAdd(store, {
            key: `saved-limit-${info.limit}`,
            kind: 'limit',
            title: 'Saved result limit reached',
            text: `Free keeps ${info.limit} saved results. A new save replaces the oldest.`,
            action: { label: 'See Personal plans', href: '#/billing' },
          })) dirty = true;
        }
        if (dirty) saveInbox(store);
      }
    }
    render({ keepFocus: true, focusSel: '[data-action="save-result"]' });
  } else if (action === 'connect') {
    doConnect(btn.dataset.id);
  } else if (action === 'toggle-reveal') {
    state.reveal[id] = !state.reveal[id];
    render({ keepFocus: true });
  } else if (action === 'delete-key') {
    deleteKey(id);
  } else if (action === 'replace-key') {
    replaceKey(id);
  } else if (action === 'use-my-location') {
    useMyLocation();
  } else if (action === 'clear-location') {
    clearLocation();
  } else if (action === 'goto-manual') {
    const go = () => {
      const m = document.getElementById('manual');
      if (m) m.scrollIntoView({ block: 'start' });
      const f = document.getElementById('m-model');
      if (f) f.focus();
    };
    if (activeRoute().path !== '') { location.hash = '#/'; setTimeout(go, 80); } else go();
  } else if (action === 'add-manual') {
    addManualRow();
  } else if (action === 'remove-manual') {
    removeManualRow(id);
  } else if (action === 'set-breakdown') {
    state.breakdown = btn.dataset.value;
    render({ keepFocus: true });
  } else if (action === 'set-group') {
    state.groupBy = btn.dataset.value;
    render({ keepFocus: true });
  } else if (action === 'sort') {
    const k = btn.dataset.key;
    if (state.sort.key === k) state.sort.dir = state.sort.dir === 'desc' ? 'asc' : 'desc';
    else state.sort = { key: k, dir: (k === 'model' || k === 'area' || k === 'region' || k === 'center') ? 'asc' : 'desc' };
    render({ keepFocus: true });
  } else if (action === 'select-pin') {
    const gid = btn.dataset.group;
    // toggle: if the selected center is in this group, clear
    const sel = currentResult && currentResult.centers.find((c) => c.id === state.selectedCenter);
    const inGroup = sel && gid.split('+').includes(sel.id);
    state.selectedCenter = inGroup ? null : btn.dataset.center;
    render({ keepFocus: true });
  } else if (action === 'select-center') {
    const cid = btn.dataset.center;
    state.selectedCenter = state.selectedCenter === cid ? null : cid;
    render({ keepFocus: true });
  } else if (action === 'open-inline-location') {
    state.locFormOpen = true;
    render({ keepFocus: true });
  } else if (action === 'close-inline-location') {
    state.locFormOpen = false;
    render({ keepFocus: true });
  } else if (action === 'dismiss-location') {
    state.locPromptDismissed = true;
    state.locFormOpen = false;
    render({ keepFocus: true });
  } else if (action === 'export') {
    if (resultsApi) resultsApi.doExport(btn.dataset.kind);
  } else if (action === 'toggle-eq') {
    const key = btn.dataset.eq;
    const open = !state.eqOpen[key];
    state.eqOpen[key] = open;
    const panel = document.getElementById(`eq-panel-${key}`);
    if (panel) panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-pressed', open ? 'true' : 'false');
  } else if (action === 'show-tour') {
    ensureOnboarding().then((mod) => mod.openOnboarding({ replay: true })).catch(() => {});
  } else if (action === 'toggle-sidebar') {
    if (window.innerWidth < 900) {
      setDrawer(false);
    } else {
      setSideCollapsed(!state.sideCollapsed);
      announce(state.sideCollapsed ? 'Sidebar collapsed.' : 'Sidebar expanded.');
    }
  } else if (action === 'toggle-drawer') {
    setDrawer(!state.drawerOpen);
  } else if (action === 'close-drawer') {
    setDrawer(false);
    const mb = document.getElementById('menu-btn');
    if (mb) mb.focus();
  } else if (action === 'toggle-account') {
    const menu = document.getElementById('account-menu');
    setAccountMenu(!!(menu && menu.hidden));
  } else if (action === 'menu-close') {
    setAccountMenu(false);
  } else if (action === 'sign-out') {
    setAccount(signOut(account));
    saveAccount(account);
    clearOnboardingPendingLS();
    setAccountMenu(false);
    state.openResultId = null;
    state.settingsNote = '';
    state.noteAt = '';
    delete state.fields['ws-name'];
    state.flash = 'Signed out.';
    render({ focusSel: '#avatar-btn' });
  } else if (action === 'inbox-read') {
    const store = loadInbox();
    if (inboxRead(store, id)) saveInbox(store);
    state.inboxNote = 'Notification marked read.';
    render({ keepFocus: true });
  } else if (action === 'inbox-read-all') {
    const store = loadInbox();
    if (inboxReadAll(store)) saveInbox(store);
    state.inboxNote = 'All notifications marked read.';
    render({ keepFocus: true });
  } else if (action === 'inbox-open-link') {
    const store = loadInbox();
    if (inboxRead(store, id)) saveInbox(store);
  } else if (action === 'search-go') {
    const href = btn.dataset.href || '#/';
    closeSearch();
    if (activeRoute().path === href.replace(/^#\/?/, '')) render({ scrollTop: true, focusMain: true });
    else location.hash = href;
  } else if (action === 'open-saved') {
    if (!id) return;
    const list = visibleResults(account, loadSaved());
    if (!list.some((r) => r.id === id)) {
      state.flash = 'That saved result is outside your plan limits. Open Billing to see plans.';
      render({ keepFocus: true });
      return;
    }
    closeSearch();
    state.openResultId = id;
    if (activeRoute().path === 'results') render({ scrollTop: true, focusMain: true });
    else location.hash = '#/results';
  } else if (action === 'close-saved') {
    state.openResultId = null;
    state.saveNote = '';
    render({ scrollTop: true, focusMain: true });
  } else if (action === 'dash-period') {
    const v = btn.dataset.value;
    state.dash.preset = ['7d', '30d', 'all', 'custom'].includes(v) ? v : '30d';
    saveDash();
    render({ keepFocus: true });
  } else if (action === 'dash-trend') {
    state.dash.trend = btn.dataset.value === 'week' ? 'week' : 'day';
    saveDash();
    render({ keepFocus: true });
  } else if (action === 'goto-key') {
    const el = document.getElementById(`key-input-${id}`);
    if (el) { el.scrollIntoView({ block: 'center' }); el.focus(); }
  } else if (action === 'manual-for-provider') {
    state.fields['m-provider'] = btn.dataset.provider || 'openai';
    const focusManual = () => {
      const m = document.getElementById('manual');
      if (m) m.scrollIntoView({ block: 'start' });
      const f = document.getElementById('m-model');
      if (f) f.focus();
    };
    if (activeRoute().path !== '') { location.hash = '#/'; setTimeout(focusManual, 120); }
    else {
      const prov = document.getElementById('m-provider');
      if (prov) prov.value = state.fields['m-provider'];
      focusManual();
    }
  } else if (action === 'set-role') {
    if (!can(account, 'teamDashboard')) {
      state.flash = lockNote(account, 'teamDashboard').text;
      render({ keepFocus: true });
    } else {
      const role = ['owner', 'member', 'viewer'].includes(btn.dataset.role) ? btn.dataset.role : 'owner';
      const prevRole = account.role;
      setAccount({ ...account, role });
      if (!saveAccount(account)) { setAccount({ ...account, role: prevRole }); state.flash = 'Kleen could not save the role because browser storage is full or blocked. Nothing changed.'; }
      else { state.settingsNote = ''; state.noteAt = ''; state.flash = `Viewing as ${roleLabel(role)}.`; }
      render({ keepFocus: true });
    }
  } else if (action === 'int-connect' || action === 'int-test' || action === 'int-disconnect') {
    const appId = ['slack', 'sheets', 'webhook'].includes(id) ? id : '';
    if (!appId) return;
    if (!state.integrations.apps) state.integrations.apps = {};
    if (action === 'int-connect') {
      const tE = document.getElementById(`int-${appId}-target`);
      const wE = document.getElementById(`int-${appId}-when`);
      const val = String(tE ? tE.value : '').trim();
      state.fields[`int-${appId}-target`] = val;
      state.fields[`int-${appId}-when`] = wE ? wE.value : '';
      if (!val) {
        state.integrationSaved = { app: appId, action: 'connect' };
        state.integrationsNote = appId === 'slack' ? 'Enter a channel first.' : appId === 'sheets' ? 'Enter a spreadsheet name first.' : 'Enter an endpoint URL first.';
      } else if (appId === 'webhook' && !/^https?:\/\//i.test(val)) {
        state.integrationSaved = { app: appId, action: 'connect' };
        state.integrationsNote = 'Enter a URL that starts with https://.';
      } else {
        const whenVal = wE ? wE.value : '';
        delete state.fields[`int-${appId}-target`];
        delete state.fields[`int-${appId}-when`];
        const prevApp = state.integrations.apps[appId];
        state.integrations.apps[appId] = { connected: true, target: val, when: whenVal, at: new Date().toISOString() };
        if (!saveIntegrations()) {
          if (prevApp) state.integrations.apps[appId] = prevApp; else delete state.integrations.apps[appId];
          state.integrationSaved = { app: appId, action: 'connect' };
          state.integrationsNote = 'Kleen could not save this target because browser storage is full or blocked. Nothing was saved.';
          render({ keepFocus: true });
          return;
        }
        if (state.intTestSaved) delete state.intTestSaved[appId];
        state.integrationSaved = { app: appId, action: 'connect' };
        state.integrationsNote = 'Saved. Test note added to Inbox.';
        const store = loadInbox();
        const count = loadSaved().length;
        inboxAdd(store, {
          kind: 'integration',
          title: `${INT_NAMES[appId] || 'App'} saved`,
          text: `${INT_NAMES[appId] || 'App'} target: ${val}${whenVal ? ` (${whenVal})` : ''}. ${count} saved ${count === 1 ? 'result' : 'results'}.`,
        });
        saveInbox(store);
      }
    } else if (action === 'int-test') {
      const st = state.integrations.apps[appId] || {};
      const count = loadSaved().length;
      if (!state.intTestSaved) state.intTestSaved = {};
      state.intTestSaved[appId] = true;
      state.integrationSaved = { app: appId, action: 'test' };
      state.integrationsNote = INBOX_SENTENCE;
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'integration',
        title: `${INT_NAMES[appId] || 'App'} test saved to Inbox`,
        text: `${INT_NAMES[appId] || 'App'} test for ${st.target || 'this browser'}: ${count} saved ${count === 1 ? 'result' : 'results'}.`,
      });
      saveInbox(store);
    } else {
      delete state.integrations.apps[appId];
      saveIntegrations();
      if (state.intTestSaved) delete state.intTestSaved[appId];
      state.integrationSaved = { app: appId, action: 'disconnect' };
      state.integrationsNote = `${INT_NAMES[appId] || 'App'} removed.`;
    }
    render({ keepFocus: true });
  } else if (action === 'credits-buy') {
    const pE = document.getElementById('cr-portfolio');
    const tE = document.getElementById('cr-tonnes');
    const port = pE && CARBON_PRICES[pE.value] ? pE.value : 'value';
    const tonnes = Number(tE ? tE.value : 0);
    if (!Number.isFinite(tonnes) || tonnes <= 0) {
      state.creditsNote = 'Enter a number of tonnes greater than 0.';
      render({ keepFocus: true });
    } else {
      const amountUsd = Math.round(tonnes * CARBON_PRICES[port] * 100) / 100;
      state.checkout = { kind: 'credit', tonnes: Math.round(tonnes * 10000) / 10000, portfolio: port, portfolioName: CARBON_NAMES[port], pricePerTonne: CARBON_PRICES[port], amountUsd };
      state.checkoutError = '';
      saveCheckoutDraft(state.checkout);
      for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
      if (activeRoute().path === 'checkout') render({ scrollTop: true, focusMain: true });
      else location.hash = '#/checkout';
    }
  } else if (action === 'checkout-plan') {
    const plan = btn.dataset.plan;
    if (!['personal', 'business'].includes(plan)) return;
    if (!canChangePlan(account)) {
      state.flash = roleNote(account) || 'Only an owner can change the plan.';
      render({ keepFocus: true });
    } else if (!account.signedIn) {
      savePendingCheckout({ kind: 'plan', plan });
      location.assign(signinHref(plan === 'business' ? 'Business' : 'Personal', '/#/billing'));
    } else {
      state.checkout = { kind: 'plan', plan };
      state.checkoutError = '';
      state.checkoutOffline = false;
      saveCheckoutDraft(state.checkout);
      for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
      if (activeRoute().path === 'checkout') render({ scrollTop: true, focusMain: true });
      else location.hash = '#/checkout';
    }
  } else if (action === 'checkout-cancel') {
    const back = state.checkout && state.checkout.kind === 'credit' ? '#/carbon' : '#/billing';
    state.checkout = null;
    state.checkoutError = '';
    saveCheckoutDraft(null);
    clearPendingCheckout();
    for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
    if (activeRoute().path === back.replace(/^#\//, '')) render({ keepFocus: true });
    else location.hash = back;
  } else if (action === 'checkout-confirm') {
    const co = state.checkout;
    if (!co || co.receiptId || state.checkoutBusy) return;
    const fld = (fid) => { const el = document.getElementById(fid); return el ? el.value : (state.fields[fid] || ''); };
    const card = { name: String(fld('co-name') || '').trim(), number: fld('co-card') || '', exp: fld('co-exp') || '', cvc: fld('co-cvc') || '' };
    const cardCheck = validateCardDetails(card);
    const cardErr = cardCheck.error;
    if (cardErr) {
      state.checkoutOffline = false;
      state.checkoutError = cardErr;
      const fieldId = { name: 'co-name', number: 'co-card', exp: 'co-exp', cvc: 'co-cvc' }[cardCheck.field] || 'co-card';
      render({ focusSel: `#${fieldId}` });
      return;
    }
    for (const fid of ['co-name', 'co-card', 'co-exp', 'co-cvc']) state.fields[fid] = fld(fid);
    state.checkoutBusy = true;
    let onlineOk = true;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) onlineOk = false;
    else {
      try { await fetchWithTimeout(new URL('data/model-energy.json?ping=' + Date.now(), document.baseURI), { cache: 'no-store' }, 2500); }
      catch (e) { onlineOk = false; }
    }
    state.checkoutBusy = false;
    if (!onlineOk) {
      state.checkoutOffline = true;
      state.checkoutError = 'You are offline or the connection is too slow to confirm this test order. Your card details are kept. Check your connection, then press Retry.';
      render({ focusSel: '#co-card' });
      return;
    }
    state.checkoutOffline = false;
    if (co.kind === 'plan') {
      const plan = co.plan;
      if (!['personal', 'business'].includes(plan)) return;
      if (!canChangePlan(account)) {
        state.checkoutError = roleNote(account) || 'Only an owner can change the plan.';
        render({ keepFocus: true });
        return;
      }
      const amount = PLAN_PRICES[plan];
      const now = Date.now();
      const prevAccount = account;
      setAccount({ ...account, plan, signedIn: true, canceled: false, exportGraceUntil: null, purchasedAt: now, renewalAt: now + 30 * 86400000, accessEnds: now + 30 * 86400000 });
      if (!saveAccount(account)) {
        setAccount(prevAccount);
        state.checkoutError = 'Kleen could not save your plan because browser storage is full or blocked. No test receipt was created. Your card details are kept.';
        render({ focusSel: '#co-card' });
        return;
      }
      const receipt = addReceipt({
        kind: 'plan',
        plan,
        title: `Kleen ${PLAN_RULES[plan].name} plan test order`,
        detail: `Test plan · $${amount} per month.`,
        amountUsd: amount,
        cardLast4: cardDigits(card.number).slice(-4),
      });
      if (!receipt) {
        setAccount(prevAccount); saveAccount(account);
        state.checkoutError = 'Kleen could not save the receipt because browser storage is full or blocked. No test order was made. Your card details are kept.';
        render({ focusSel: '#co-card' });
        return;
      }
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'plan',
        title: `Plan changed to ${PLAN_RULES[plan].name}`,
        text: `${PLAN_RULES[plan].name}. Test order ${receipt.id}: ${fmtReceiptUsd(amount)} on ${receiptDateText(receipt)} (${PLAN_RULES[plan].price}).`,
        action: { label: 'View Billing', href: '#/billing' },
      });
      saveInbox(store);
      clearPendingCheckout();
      for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
      state.checkout = { ...co, receiptId: receipt.id };
      state.checkoutError = '';
      saveCheckoutDraft(state.checkout);
      state.flash = `Test order ${receipt.id} saved.`;
      render({ scrollTop: true, focusMain: true });
    } else if (co.kind === 'credit') {
      const tonnes = Number(co.tonnes);
      const price = Number(co.pricePerTonne);
      if (!(tonnes > 0) || !(price > 0)) {
        state.checkoutError = 'Enter a number of tonnes greater than 0.';
        render({ keepFocus: true });
        return;
      }
      const amount = Math.round(tonnes * price * 100) / 100;
      const receipt = addReceipt({
        kind: 'credit',
        title: `${co.portfolioName || 'Carbon'} carbon credits test order`,
        detail: `Test order: ${sig(tonnes, 3)} ${Math.abs(tonnes - 1) < 0.0005 ? 'tonne' : 'tonnes'} of CO2 · $${price} per tonne.`,
        amountUsd: amount,
        tonnes: Math.round(tonnes * 10000) / 10000,
        portfolio: co.portfolio,
        portfolioName: co.portfolioName,
        pricePerTonne: price,
        cardLast4: cardDigits(card.number).slice(-4),
      });
      if (!receipt) {
        state.checkoutError = 'Kleen could not save the receipt because browser storage is full or blocked. No test order was made. Your card details are kept.';
        render({ focusSel: '#co-card' });
        return;
      }
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'receipt',
        title: 'Credit test receipt saved',
        text: `Test order ${receipt.id} on ${receiptDateText(receipt)}: ${sig(tonnes, 3)} t CO2 for ${fmtUSD(receipt.amountUsd)}. Receipt saved.`,
        action: { label: 'View Billing', href: '#/billing' },
      });
      saveInbox(store);
      clearPendingCheckout();
      for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
      state.checkout = { ...co, receiptId: receipt.id };
      state.checkoutError = '';
      saveCheckoutDraft(state.checkout);
      state.flash = `Credit test receipt ${receipt.id} saved.`;
      render({ scrollTop: true, focusMain: true });
    }
  } else if (action === 'download-receipt') {
    const rec = id ? findReceipt(id) : null;
    if (!rec) {
      state.flash = 'That receipt is not in this browser.';
    } else {
      const name = downloadReceiptFile(rec);
      state.flash = `Saved ${name}.`;
    }
    render({ keepFocus: true });
  } else if (action === 'export-last') {
    if (!exportGraceActive(account)) {
      state.flash = lockNote(account, 'exports').text;
    } else {
      const file = loadLastExport();
      if (!file) {
        state.flash = 'No export file was saved in this browser.';
      } else {
        download(file.name, file.text, file.mime || 'application/json');
        state.flash = `Saved ${file.name}.`;
      }
    }
    render({ keepFocus: true });
  } else if (action === 'cancel-renewal') {
    if (!canChangePlan(account)) {
      state.flash = roleNote(account) || 'Only an owner can change the plan.';
    } else if (!['personal', 'business'].includes(effectivePlanId(account))) {
      state.flash = 'Only a paid plan has a renewal to cancel.';
    } else {
      const now = Date.now();
      const end = account.renewalAt && account.renewalAt > now ? account.renewalAt : now + 30 * 86400000;
      const prevA = account;
      setAccount({ ...account, canceled: true, accessEnds: end, renewalAt: account.renewalAt || end, exportGraceUntil: end + 30 * 86400000 });
      if (!saveAccount(account)) { setAccount(prevA); state.flash = 'Kleen could not save the renewal change because browser storage is full or blocked. Nothing changed.'; render({ keepFocus: true }); return; }
      const endText = new Date(end).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'plan',
        title: 'Renewal canceled',
        text: `${planRules(account).name} stays active until ${endText}, then Free.`,
        action: { label: 'View Billing', href: '#/billing' },
      });
      saveInbox(store);
      state.flash = `Renewal canceled. Active until ${endText}.`;
    }
    render({ keepFocus: true });
  } else if (action === 'resume-renewal') {
    if (!canChangePlan(account)) {
      state.flash = roleNote(account) || 'Only an owner can change the plan.';
    } else {
      const now = Date.now();
      const prevA = account;
      setAccount({ ...account, canceled: false, accessEnds: null, exportGraceUntil: null, renewalAt: account.renewalAt && account.renewalAt > now ? account.renewalAt : now + 30 * 86400000 });
      if (!saveAccount(account)) { setAccount(prevA); state.flash = 'Kleen could not save the renewal change because browser storage is full or blocked. Nothing changed.'; render({ keepFocus: true }); return; }
      state.flash = 'Renewal resumed.';
    }
    render({ keepFocus: true });
  } else if (action === 'downgrade-ask') {
    const target = btn.dataset.plan;
    const from = effectivePlanId(account);
    if (!PLAN_RULES[target] || target === from || PLAN_ORDER.indexOf(target) >= PLAN_ORDER.indexOf(from)) {
      state.flash = 'Pick a lower plan to see what changes.';
    } else if (!canChangePlan(account)) {
      state.flash = roleNote(account) || 'Only an owner can change the plan.';
    } else {
      state.downgrade = target;
    }
    render({ keepFocus: true });
  } else if (action === 'downgrade-cancel') {
    state.downgrade = null;
    render({ keepFocus: true });
  } else if (action === 'downgrade-confirm') {
    const target = state.downgrade || btn.dataset.plan;
    const from = effectivePlanId(account);
    if (!PLAN_RULES[target] || target === from || PLAN_ORDER.indexOf(target) >= PLAN_ORDER.indexOf(from) || !canChangePlan(account)) {
      state.downgrade = null;
      state.flash = 'That downgrade is not available.';
    } else {
      const fromRules = planRules(account);
      const toRules = PLAN_RULES[target];
      const now = Date.now();
      const next = { ...account, plan: target, signedIn: true, canceled: false, renewalAt: null, accessEnds: null };
      let lockText = '';
      if (fromRules.exports && !toRules.exports) {
        next.exportGraceUntil = now + 30 * 86400000;
        lockText = ` Exports lock now, but your last export stays available to download on Billing until ${new Date(next.exportGraceUntil).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}.`;
      }
      const prevA = account;
      setAccount(next);
      if (!saveAccount(account)) { setAccount(prevA); state.downgrade = null; state.flash = 'Kleen could not save the plan change because browser storage is full or blocked. Nothing changed.'; render({ keepFocus: true }); return; }
      state.downgrade = null;
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'plan',
        title: `Plan changed to ${toRules.name}`,
        text: `You are on ${toRules.name}.${lockText}`,
        action: { label: 'View Billing', href: '#/billing' },
      });
      saveInbox(store);
      state.flash = `You downgraded to ${toRules.name}. Your account and data stay.${lockText}`;
    }
    render({ keepFocus: true });
  } else if (action === 'start-trial') {
    startTrialFlow();
    render({ keepFocus: true });
  } else if (action === 'delete-saved-ask') {
    state.confirmDeleteId = id || null;
    state.savedNote = '';
    render({ keepFocus: true });
  } else if (action === 'delete-saved-cancel') {
    state.confirmDeleteId = null;
    render({ keepFocus: true });
  } else if (action === 'delete-saved-confirm') {
    const rec = loadSaved().find((r) => r.id === id);
    if (!rec) {
      state.confirmDeleteId = null;
      state.savedNote = 'That saved result is already gone.';
    } else if (!removeSaved(id)) {
      state.savedNote = 'Kleen could not delete this saved result because browser storage is full or blocked. Nothing was removed.';
    } else {
      if (state.openResultId === id) state.openResultId = null;
      state.confirmDeleteId = null;
      state.savedNote = `Deleted the saved result from ${rec.range ? `${rec.range.from} to ${rec.range.to}` : (rec.day || 'this browser')}.`;
    }
    render({ keepFocus: true });
  } else if (action === 'export-saved') {
    const kind = btn.dataset.kind === 'csv' ? 'csv' : 'json';
    if (!can(account, 'exports')) {
      state.flash = lockNote(account, 'exports').text;
      render({ keepFocus: true });
    } else {
      const rec = loadSaved().find((r) => r.id === id);
      if (!rec) {
        state.flash = 'That saved result is no longer in this browser.';
      } else {
        const ctx = {
          result: rec.result,
          range: { from: rec.range.from, to: rec.range.to },
          rowCount: rec.rowCount || 0,
          daysCovered: rec.daysCovered != null ? rec.daysCovered : (rec.period && rec.period.daysCovered != null ? rec.period.daysCovered : null),
          savedId: rec.id,
        };
        let name = '';
        let text = '';
        let mime = '';
        if (kind === 'json') {
          name = exportFileName(ctx, 'json');
          text = JSON.stringify(buildExportJson(ctx), null, 2);
          mime = 'application/json';
        } else {
          name = exportFileName(ctx, 'csv');
          text = buildExportCsv(ctx);
          mime = 'text/csv;charset=utf-8';
        }
        download(name, text, mime);
        saveLastExport({ name, text, mime, at: new Date().toISOString() });
        state.savedNote = `Saved ${name}. Pick Delete to remove the result, or Cancel to keep it.`;
        const store = loadInbox();
        inboxAdd(store, { kind: 'export', title: `Export ready · ${name}`, text: `Saved ${name} to your downloads. ${resultSummaryLine(rec.result)}`.trim() });
        saveInbox(store);
      }
      render({ keepFocus: true });
    }
  } else if (action === 'team-invite') {
    if (!canEdit(account)) { state.teamInviteNote = roleNote(account) || 'You can view only.'; render({ keepFocus: true }); }
    else if (!canInvite(account)) { state.teamInviteNote = roleNote(account) || 'Only an owner or member can invite people.'; render({ keepFocus: true }); }
    else if (!can(account, 'teamDashboard')) { state.teamInviteNote = lockNote(account, 'teamDashboard').text; render({ keepFocus: true }); }
    else {
      const email = String(state.fields['team-email'] || '').trim().toLowerCase();
      const role = state.fields['team-role-select'] === 'viewer' ? 'viewer' : 'member';
      const rules = planRules(account);
      const used = seatsUsed(account, state.team);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        state.teamInviteNote = 'Enter a valid email address.';
        render({ keepFocus: true });
      } else if (email === String(account.email || '').toLowerCase() || state.team.members.some((m) => m.email === email)) {
        state.teamInviteNote = 'That email is already in the team list.';
        render({ keepFocus: true });
      } else if (typeof rules.seats === 'number' && used >= rules.seats) {
        state.teamInviteNote = `All ${rules.seats} included seats are in use. More seats are available on Enterprise.`;
        render({ keepFocus: true });
      } else {
        state.team.members.push({ id: `tm-${Date.now()}`, email, role, status: 'invited', addedAt: new Date().toISOString() });
        if (!saveTeam()) {
          state.team.members.pop();
          state.teamInviteNote = 'Kleen could not save the team member because browser storage is full or blocked. Nothing was added.';
          render({ keepFocus: true });
          return;
        }
        const store = loadInbox();
        inboxAdd(store, { kind: 'invite', title: 'Team member added', text: `Added ${email} as ${roleLabel(role)} to the team list.` });
        saveInbox(store);
        delete state.fields['team-email'];
        delete state.fields['team-role-select'];
        state.teamInviteNote = `Added ${email} as ${roleLabel(role)} to the team list.`;
        render({ keepFocus: true });
      }
    }
  } else if (action === 'team-remove') {
    if (!canEdit(account) || !canManageRoles(account)) { state.teamMemberNote = roleNote(account) || 'Only an owner can remove members.'; render({ keepFocus: true }); }
    else {
      const m = state.team.members.find((x) => x.id === id);
      if (m) {
        state.team.members = state.team.members.filter((x) => x.id !== id);
        saveTeam();
        state.teamMemberNote = `Removed ${m.email}.`;
        render({ keepFocus: true });
      }
    }
  } else if (action === 'save-workspace') {
    state.noteAt = 'workspace';
    if (!can(account, 'workspace')) { state.settingsNote = lockNote(account, 'workspace').text; render({ keepFocus: true }); }
    else if (!isOwner(account) || !canEdit(account)) { state.settingsNote = 'Only an owner can rename the workspace.'; render({ keepFocus: true }); }
    else {
      const name = String(state.fields['ws-name'] || '').trim();
      if (!name) { state.settingsNote = 'Enter a workspace name.'; render({ focusSel: '#ws-input' }); }
      else {
        const prevWs = account.workspaceName;
        setAccount({ ...account, workspaceName: name.slice(0, 60) });
        if (!saveAccount(account)) {
          setAccount({ ...account, workspaceName: prevWs });
          state.fields['ws-name'] = name;
          state.settingsNote = 'Kleen could not save the workspace name because browser storage is full or blocked. Nothing changed.';
          render({ focusSel: '#ws-input' });
        } else {
          delete state.fields['ws-name'];
          state.settingsNote = 'Workspace name saved.';
          render({ keepFocus: true });
        }
      }
    }
  } else if (action === 'export-all') {
    state.noteAt = 'export';
    if (!can(account, 'exports')) { state.settingsNote = lockNote(account, 'exports').text; render({ keepFocus: true }); }
    else if (state.readOnly) { state.settingsNote = 'Kleen could not read browser data because browser storage is blocked. Nothing was exported.'; render({ keepFocus: true }); }
    else {
      const data = { generator: 'Kleen', exportedAt: new Date().toISOString(), note: 'Saved provider keys are left out of this export.' };
      const skip = new Set(['kleen.keys.v1']);
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (!key || !key.startsWith('kleen.') || skip.has(key)) continue;
          try { data[key] = JSON.parse(localStorage.getItem(key)); } catch (e) { data[key] = safeGet('local', key); }
        }
      } catch (e) { state.settingsNote = 'Kleen could not read browser data because browser storage is blocked. Nothing was exported.'; render({ keepFocus: true }); return; }
      const name = `kleen-all-data-${todayISO()}.json`;
      const allText = JSON.stringify(data, null, 2);
      download(name, allText, 'application/json');
      saveLastExport({ name, text: allText, mime: 'application/json', at: new Date().toISOString() });
      const store = loadInbox();
      inboxAdd(store, { kind: 'export', title: `Export ready · ${name}`, text: `Saved ${name} to your downloads. Saved keys are left out.` });
      saveInbox(store);
      state.settingsNote = `Saved ${name}. Saved keys are left out.`;
      render({ keepFocus: true });
    }
  } else if (action === 'clear-ask') {
    if (!canEdit(account) || !isOwner(account)) { state.flash = roleNote(account) || 'Only an owner can clear browser data.'; render({ keepFocus: true }); }
    else { state.confirmClear = true; render({ keepFocus: true, focusSel: '[data-action="clear-confirm"]' }); }
  } else if (action === 'clear-cancel') {
    state.confirmClear = false;
    render({ keepFocus: true, focusSel: '[data-action="clear-ask"]' });
  } else if (action === 'clear-confirm') {
    if (!canEdit(account) || !isOwner(account)) { state.flash = roleNote(account) || 'Only an owner can clear browser data.'; render({ keepFocus: true }); }
    else if (!clearKleenStorage(false)) {
      state.flash = 'Kleen could not clear browser data because browser storage is blocked. Nothing was removed.';
      render({ keepFocus: true });
    } else {
      location.hash = '#/';
      location.reload();
    }
  } else if (action === 'delete-account-ask') {
    if (!canEdit(account) || !isOwner(account)) {
      state.flash = roleNote(account) || 'Only an owner can delete the account.';
      render({ keepFocus: true });
    } else {
      state.confirmDelete = true;
      render({ keepFocus: true, focusSel: '[data-action="delete-account-confirm"]' });
    }
  } else if (action === 'delete-account-cancel') {
    state.confirmDelete = false;
    render({ keepFocus: true, focusSel: '[data-action="delete-account-ask"]' });
  } else if (action === 'delete-account-confirm') {
    if (!canEdit(account) || !isOwner(account)) {
      state.flash = roleNote(account) || 'Only an owner can delete the account.';
      render({ keepFocus: true });
    } else if (!clearKleenStorage(true)) {
      state.settingsNote = 'Kleen could not delete the account because browser storage is blocked. Nothing was removed.';
      render({ focusSel: '[data-action="delete-account-ask"]' });
    } else {
      location.hash = '#/';
      location.reload();
    }
  }
});

app.addEventListener('click', (e) => {
  const btn = e.target && e.target.closest ? e.target.closest('[data-date-pick]') : null;
  if (!btn) return;
  e.preventDefault();
  const id = btn.dataset.datePick;
  const text = document.getElementById(id);
  const native = document.getElementById(`${id}-native`);
  if (!text || !native) return;
  const val = String(text.value || '').trim();
  const today = todayISO();
  native.max = today;
  native.value = isRealISO(val) && val <= today ? val : '';
  try {
    if (typeof native.showPicker === 'function') native.showPicker();
    else { native.focus(); native.click(); }
  } catch (err) {
    try { native.focus(); native.click(); } catch (err2) { /* picker unavailable */ }
  }
});

app.addEventListener('input', (e) => {
  const el = e.target;
  if (el.id === 'm-model' && el.getAttribute('role') === 'combobox') {
    state.modelQuery = el.value;
    modelPicker.query = el.value;
    if (state.fields['m-model']) {
      state.fields['m-model'] = '';
      const rf = document.getElementById('m-rate-fields');
      if (rf) rf.hidden = true;
      document.querySelectorAll('#m-model-listbox .combo-opt[aria-selected="true"]').forEach((o) => o.setAttribute('aria-selected', 'false'));
      updateModelRoutingSummary('');
    }
    const list = document.getElementById('m-model-listbox');
    if (!list) return;
    if (list.hidden) openModelList(el, false);
    filterModelOptions(el.value);
    const vis = visibleModelOptions();
    setActiveModelOption(vis[0] ? vis[0].id : null, true);
    return;
  }
  if (el.dataset.draft) {
    state.drafts[el.dataset.draft] = el.value;
  }
  if (el.dataset.field) {
    state.fields[el.dataset.field] = el.value;
  }
  if (el.matches && el.matches('input.date-iso')) {
    state.fields[el.id] = el.value;
    if (state.dateErrors[el.id]) setDateMessage(el.id, '');
    syncDateNative(el.id, el.value);
  }
  if (el.id === 'ws-input') syncWorkspaceSave(el);
  if (el.closest && el.closest('.int-row')) syncIntegrationRow(el);
});

app.addEventListener('focusout', (e) => {
  const el = e.target;
  if (!el || !el.matches || !el.matches('input.date-iso')) return;
  const g = dateGroupModel(state, el.id, todayISO());
  if (!g || !['period', 'dash'].includes(g.kind)) return;
  const group = el.closest('.custom-dates');
  const next = e.relatedTarget;
  if (group && next && group.contains(next)) return;
  const prefix = g.kind === 'period' ? g.prefix : '';
  if (!invalidCustomRange(state, g.kind, prefix, todayISO())) clearDateBaseline(state, g.kind, prefix);
});

function syncPlanCompare(el) {
  const root = el.closest('[data-compare-m]');
  const desktop = root && root.closest('section') && root.closest('section').querySelector('table.matrix-table, table.compare');
  if (!root || !desktop) return;
  const sourceRows = [...desktop.querySelectorAll('tbody tr')];
  const compactRows = [...root.querySelectorAll('tbody tr')];
  root.querySelectorAll('[data-compare-select]').forEach((select) => {
    const key = select.dataset.compareSelect;
    const plan = select.value;
    const head = root.querySelector(`[data-compare-head="${key}"]`);
    if (head) head.textContent = plan;
    compactRows.forEach((row, i) => {
      const src = sourceRows[i] && sourceRows[i].querySelector(`td[data-plan="${plan}"]`);
      const dst = row.querySelector(`[data-compare-cell="${key}"]`);
      if (!src || !dst) return;
      dst.innerHTML = src.innerHTML;
      dst.className = src.className;
      dst.setAttribute('data-compare-cell', key);
    });
  });
}

app.addEventListener('change', (e) => {
  const el = e.target;
  if (el.matches && el.matches('[data-compare-select]')) { syncPlanCompare(el); return; }
  if (el.id === 'm-rate-split') {
    state.rateSplit = el.checked;
    render({ keepFocus: true });
    return;
  }
  if (el.dataset.dateNative) {
    const text = document.getElementById(el.dataset.dateNative);
    if (text && el.value) {
      text.value = el.value;
      state.fields[text.id] = el.value;
      text.dispatchEvent(new Event('input', { bubbles: true }));
      text.dispatchEvent(new Event('change', { bubbles: true }));
    }
    return;
  }
  if (el.id === 'm-from' || el.id === 'm-to' || el.dataset.dashDate || el.dataset.periodDate) {
    if (el.dataset.field) state.fields[el.dataset.field] = el.value;
    handleDateTextChange(el);
    return;
  }
  if (el.dataset.draft) state.drafts[el.dataset.draft] = el.value;
  if (el.dataset.field) {
    state.fields[el.dataset.field] = el.value;
  }
  if (el.id === 'ws-input') syncWorkspaceSave(el);
  if (el.closest && el.closest('.int-row')) syncIntegrationRow(el);
  if (el.dataset.roleFor) {
    if (!canEdit(account) || !canManageRoles(account)) { state.flash = roleNote(account) || 'Only an owner can change roles.'; render({ keepFocus: true }); return; }
    if (!can(account, 'teamDashboard')) { state.flash = lockNote(account, 'teamDashboard').text; render({ keepFocus: true }); return; }
    const m = state.team.members.find((x) => x.id === el.dataset.roleFor);
    if (m) {
      m.role = ['owner', 'member', 'viewer'].includes(el.value) ? el.value : 'member';
      saveTeam();
      state.flash = '';
      state.teamMemberNote = `Role for ${m.email} set to ${roleLabel(m.role)}.`;
      render({ keepFocus: true });
    }
    return;
  }
  if (el.dataset.setting === 'region-country' || el.dataset.setting === 'region-area') {
    if (!canEdit(account)) { state.flash = roleNote(account) || 'You can view only.'; render({ keepFocus: true }); return; }
    if (el.dataset.setting === 'region-country') {
      state.location = { country: el.value, area: '', lat: null, lon: null, source: '', place: '' };
    } else {
      state.location = { country: state.location.country, area: el.value, lat: null, lon: null, source: '', place: '' };
    }
    state.locResolved = null;
    state.geoMsg = '';
    const locOk = saveLocation();
    state.settingsNote = locOk ? 'Default region saved.' : 'Kleen could not save the default region because browser storage is full or blocked. It applies for this visit only.';
    state.noteAt = 'region';
    render({ keepFocus: true });
    return;
  }
  if (el.dataset.location === 'country') {
    state.location = { country: el.value, area: '', lat: null, lon: null, source: '', place: '' };
    state.locResolved = null;
    state.geoMsg = '';
    saveLocation();
    render({ keepFocus: true });
  } else if (el.dataset.location === 'area') {
    state.location = { country: state.location.country, area: el.value, lat: null, lon: null, source: '', place: '' };
    state.locResolved = null;
    state.geoMsg = '';
    saveLocation();
    render({ keepFocus: true });
  }
});

// model combobox: open, filter, keyboard and close
app.addEventListener('click', (e) => {
  const input = e.target && e.target.id === 'm-model' ? e.target : null;
  if (!input) return;
  const list = document.getElementById('m-model-listbox');
  if (!list || !list.hidden) return;
  const selected = findModel(state.fields['m-model'] || '');
  if (selected && input.value === modelFieldLabel(selected)) {
    input.select();
    openModelList(input, true);
  } else {
    modelPicker.query = input.value;
    openModelList(input, false);
  }
});

// A held Enter must not repeat a button action: keep the first press only.
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.repeat) {
    const t = e.target;
    const el = t && t.closest && t.closest('button, [role="button"], [data-action]');
    if (el) { e.preventDefault(); e.stopImmediatePropagation(); }
  }
}, true);

app.addEventListener('keydown', (e) => {
  if (!e.target || e.target.id !== 'm-model' || e.target.getAttribute('role') !== 'combobox') return;
  const input = e.target;
  const list = document.getElementById('m-model-listbox');
  if (!list) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (list.hidden) {
      const selected = findModel(state.fields['m-model'] || '');
      modelPicker.query = selected && input.value === modelFieldLabel(selected) ? '' : input.value;
      openModelList(input, false);
      return;
    }
    const vis = visibleModelOptions();
    if (!vis.length) return;
    let idx = vis.findIndex((o) => o.id === modelPicker.activeId);
    if (idx < 0) idx = e.key === 'ArrowDown' ? 0 : vis.length - 1;
    else idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + vis.length) % vis.length;
    setActiveModelOption(vis[idx].id, true);
  } else if (e.key === 'Enter') {
    if (!list.hidden) {
      e.preventDefault();
      const active = modelPicker.activeId ? document.getElementById(modelPicker.activeId) : null;
      if (active && !active.hidden) pickModel(active.dataset.modelId);
    }
  } else if (e.key === 'Escape') {
    if (!list.hidden) {
      e.preventDefault();
      const selected = findModel(state.fields['m-model'] || '');
      if (selected) input.value = modelFieldLabel(selected);
      closeModelList(input);
    }
  } else if (e.key === 'Tab') {
    if (!list.hidden) closeModelList(input);
  }
});

app.addEventListener('focusout', (e) => {
  if (!e.target || e.target.id !== 'm-model') return;
  const to = e.relatedTarget;
  if (to && to.closest && to.closest('#m-model-listbox')) return;
  setTimeout(() => {
    const a = document.getElementById('m-model');
    const list = document.getElementById('m-model-listbox');
    if (a && list && !list.hidden && document.activeElement !== a) closeModelList(a);
  }, 160);
});

// global search
const searchInput = document.getElementById('global-search');
if (searchInput) {
  searchInput.addEventListener('input', renderSearchPanel);
  searchInput.addEventListener('click', () => {
    const panel = document.getElementById('search-panel');
    if (panel && panel.hidden) renderSearchPanel();
  });
  searchInput.addEventListener('keydown', (e) => {
    const panel = document.getElementById('search-panel');
    if (e.key === 'Escape') { e.preventDefault(); closeSearch(); searchInput.focus(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (panel && panel.hidden) { renderSearchPanel(); return; }
      const items = [...document.querySelectorAll('#search-panel .search-item')];
      if (items.length) (e.key === 'ArrowDown' ? items[0] : items[items.length - 1]).focus();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (panel && panel.hidden) renderSearchPanel();
      const first = document.querySelector('#search-panel .search-item');
      if (first) first.click();
    }
  });
}
const searchPanelEl = document.getElementById('search-panel');
if (searchPanelEl) {
  searchPanelEl.setAttribute('aria-label', 'Search results');
  searchPanelEl.addEventListener('keydown', (e) => {
    const items = [...searchPanelEl.querySelectorAll('.search-item')];
    const idx = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && idx >= 0) { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp' && idx >= 0) { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'Home' && idx >= 0) { e.preventDefault(); items[0].focus(); }
    else if (e.key === 'End' && idx >= 0) { e.preventDefault(); items[items.length - 1].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSearchPanel(); if (searchInput) searchInput.focus(); }
  });
}
// Enter in the workspace name or team email field runs its button
app.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || !e.target) return;
  if (e.target.id === 'ws-input') {
    e.preventDefault();
    const b = document.querySelector('[data-action="save-workspace"]');
    if (b && !b.disabled) b.click();
  } else if (e.target.id === 'team-email') {
    e.preventDefault();
    const b = document.querySelector('[data-action="team-invite"]');
    if (b && !b.disabled) b.click();
  }
});

// close menus and the drawer on an outside click
 document.addEventListener('click', (e) => {
  if (!e.target.closest('.top-search')) closeSearchPanel();
  if (!e.target.closest('#account-menu') && !e.target.closest('#avatar-btn')) setAccountMenu(false);
  if (e.target.closest('#sidebar a')) setDrawer(false);
  if (state.drawerOpen && !e.target.closest('#sidebar') && !e.target.closest('#menu-btn')) setDrawer(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || !state.drawerOpen) return;
  const sb = document.getElementById('sidebar');
  if (!sb) return;
  const items = [...sb.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (state.drawerOpen) {
    setDrawer(false);
    const mb = document.getElementById('menu-btn');
    if (mb) mb.focus();
  }
  const menu = document.getElementById('account-menu');
  if (menu && !menu.hidden) {
    setAccountMenu(false);
    const ab = document.getElementById('avatar-btn');
    if (ab) ab.focus();
  }
  const sp = document.getElementById('search-panel');
  if (sp && !sp.hidden) closeSearchPanel();
});

// account button: ArrowDown or ArrowUp opens the menu and focuses an item
document.addEventListener('keydown', (e) => {
  const ab = document.getElementById('avatar-btn');
  if (!ab || document.activeElement !== ab || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  const open = document.getElementById('account-menu');
  if (!open || !open.hidden) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  setAccountMenu(true);
  const items = [...open.querySelectorAll('button:not([disabled]), a[href]')];
  if (items.length) items[e.key === 'ArrowDown' ? 0 : items.length - 1].focus();
});

// account menu: arrow keys, Home and End move through items; Tab out closes it
document.addEventListener('keydown', (e) => {
  const menu = document.getElementById('account-menu');
  if (!menu || menu.hidden) return;
  const items = [...menu.querySelectorAll('button:not([disabled]), a[href]')];
  if (!items.length) return;
  const active = document.getElementById('avatar-btn');
  const cur = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (cur === -1) {
      if (document.activeElement === active) { e.preventDefault(); items[e.key === 'ArrowDown' ? 0 : items.length - 1].focus(); }
    } else {
      e.preventDefault();
      items[(cur + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
    }
  } else if (e.key === 'Home' && cur >= 0) { e.preventDefault(); items[0].focus(); }
  else if (e.key === 'End' && cur >= 0) { e.preventDefault(); items[items.length - 1].focus(); }
  else if (e.key === 'Tab') {
    setTimeout(() => {
      const m = document.getElementById('account-menu');
      if (m && !m.hidden && !m.contains(document.activeElement) && document.activeElement !== active) setAccountMenu(false);
    }, 0);
  }
});

// pressed-by-keyboard state for every button
document.addEventListener('keydown', (e) => {
  if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
    const el = e.target.closest && e.target.closest('button, [role="button"]');
    if (el) el.classList.add('is-pressed');
  }
});
document.addEventListener('keyup', (e) => {
  if (e.key === ' ' || e.key === 'Enter') {
    document.querySelectorAll('.is-pressed').forEach((el) => el.classList.remove('is-pressed'));
  }
});
document.addEventListener('focusout', () => {
  document.querySelectorAll('.is-pressed').forEach((el) => el.classList.remove('is-pressed'));
});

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

// Remember the Wrapped opener so focus returns there when the dialog closes.
document.addEventListener('click', (e) => {
  const a = e.target && e.target.closest ? e.target.closest('a[href*="#/wrapped"]') : null;
  if (!a) return;
  if (a.dataset.focus) wrappedOpenerFocus = `[data-focus="${a.dataset.focus}"]`;
  else if (a.id) wrappedOpenerFocus = `#${a.id}`;
  else wrappedOpenerFocus = null;
}, true);

// Remember the sign-in control so focus returns to it after the sign-in page.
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
