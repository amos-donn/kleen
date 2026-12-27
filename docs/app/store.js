import { signinHref } from '../src/base.js';
import { STORAGE_MSG, auditStorage, onStorageFailure, safeRemove, safeSet } from '../src/storage-safe.js';
import { esc, fmtUSD } from './format.js';
import { inboxAdd, inboxRemoveKey, loadInbox, saveInbox } from './inbox.js';
import { ROUTING_UNKNOWN_LINE, routingCopyText } from './model-routing.js';
import { CUSTOM_MODEL, modelDisplayName } from './models.js';
import { PLAN_RULES, effectivePlanId, loadAccount, saveAccount, takeSignInEvent, trialDaysLeft } from './plans.js';
import { findReceipt } from './receipts.js';

const ONBOARDING_DONE_KEY = 'kleen.onboarding.done.v1';
const ONBOARDING_PENDING_KEY = 'kleen.onboarding.pending.v1';
function onboardingDone() {
  try {
    const v = JSON.parse(localStorage.getItem(ONBOARDING_DONE_KEY) || 'null');
    return !!(v && typeof v === 'object' && v.done === true);
  } catch (e) { return false; }
}
export function onboardingPending() {
  try {
    const p = JSON.parse(localStorage.getItem(ONBOARDING_PENDING_KEY) || 'null');
    return !!(p && typeof p === 'object' && !onboardingDone());
  } catch (e) { return false; }
}
function registerOnboardingSignIn(ev) {
  if (!ev || typeof ev !== 'object') return;
  if (ev.restored) return;
  if (ev.chatPlan && ev.plan === 'free' && !ev.prevSignedIn) return;
  if (onboardingDone()) return;
  try { localStorage.setItem(ONBOARDING_PENDING_KEY, JSON.stringify({ at: Date.now() })); } catch (e) { /* storage blocked */ }
}
export function clearOnboardingPendingLS() {
  try { localStorage.removeItem(ONBOARDING_PENDING_KEY); } catch (e) { /* storage blocked */ }
}

// ------------------------------------------------------------------ state
export const LS = {
  period: 'kleen.period.v1',
  keys: 'kleen.keys.v1',
  usage: 'kleen.usage.v1',
  manual: 'kleen.manual.v1',
  location: 'kleen.location.v1',
  dash: 'kleen.dash.v1',
  team: 'kleen.team.v1',
  integrations: 'kleen.integrations.v1',
  credits: 'kleen.credits.v1',
  analyzeSidebar: 'kleen.analyze.sidebar.v1',
};

const storageAudit = auditStorage();
let booted = false;
export function setBooted(v) { booted = v; }
function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const val = JSON.parse(raw);
    return val == null ? fallback : val;
  } catch (e) {
    return fallback;
  }
}
export function saveLS(key, val) {
  return safeSet('local', key, JSON.stringify(val));
}
function loadSideCollapsed() {
  try {
    const raw = localStorage.getItem(LS.analyzeSidebar);
    if (!raw) return false;
    const v = JSON.parse(raw);
    return v === true || !!(v && v.collapsed === true);
  } catch (e) {
    return false;
  }
}

export const state = {
  dash: loadLS(LS.dash, { preset: '30d', trend: 'day', from: '', to: '' }),
  team: loadLS(LS.team, { members: [] }),
  integrations: loadLS(LS.integrations, { apps: {} }),
  credits: loadLS(LS.credits, { receipts: [] }),
  integrationsNote: '',
  integrationSaved: null,
  intTestSaved: {},
  creditsNote: '',
  openResultId: null,
  routing: null,
  confirmClear: false,
  confirmDelete: false,
  confirmDeleteId: null,
  savedNote: '',
  saveNote: '',
  checkout: null,
  checkoutError: '',
  downgrade: null,
  flash: '',
  drawerOpen: false,
  sideCollapsed: loadSideCollapsed(),
  settingsNote: '',
  noteAt: '',
  teamInviteNote: '',
  teamMemberNote: '',
  inboxNote: '',
  period: loadLS(LS.period, { preset: '30d' }),
  keys: loadLS(LS.keys, {}),
  usage: loadLS(LS.usage, {}),
  manual: loadLS(LS.manual, []),
  location: (() => {
    const l = loadLS(LS.location, {});
    return {
      country: typeof l.country === 'string' ? l.country : '',
      area: typeof l.area === 'string' ? l.area : '',
      lat: typeof l.lat === 'number' && Number.isFinite(l.lat) ? l.lat : null,
      lon: typeof l.lon === 'number' && Number.isFinite(l.lon) ? l.lon : null,
      source: typeof l.source === 'string' ? l.source : '',
      place: typeof l.place === 'string' ? l.place : '',
    };
  })(),
  locResolved: null,
  locProvider: null,
  eqOpen: {},
  geoBusy: false,
  geoMsg: '',
  pinMode: false,
  pinDraft: null,
  mapView: { k: 1, lon: 0, lat: 12 },
  pinListOpen: false,
  rateSplit: false,
  modelQuery: '',
  mapFs: 10,
  mapViewReset: false,
  _tipCenter: null,
  orType: 'management',
  selectedCenter: null,
  breakdown: 'model',
  groupBy: 'model',
  sort: { key: 'energy', dir: 'desc' },
  isWide: window.matchMedia('(min-width: 640px)').matches,
  fields: {},
  dateErrors: {},
  dateBaseline: {},
  reveal: {},
  busy: null,
  keyErrors: {},
  keyStatus: {},
  drafts: {},
  manualError: '',
  manualNote: '',
  locPromptDismissed: false,
  locFormOpen: false,
  exportStatus: '',
  areas: [],
  sourced: { meta: null, regions: [], providers: [] },
  sources: {},
  meta: null,
  mapData: null,
  mapsLoaded: false,
  storageNotice: storageAudit.notice,
  readOnly: !!storageAudit.blocked,
  _storageRenderPending: false,
  checkoutOffline: false,
  checkoutBusy: false,
};
if (!['7d', '30d', '90d', '365d', 'all', 'custom'].includes(state.period.preset)) state.period = { preset: '30d' };
if (!state.dash || !['7d', '30d', 'all', 'custom'].includes(state.dash.preset)) state.dash = { preset: '30d', trend: 'day', from: '', to: '' };
if (!['day', 'week'].includes(state.dash.trend)) state.dash.trend = 'day';
if (!state.team || !Array.isArray(state.team.members)) state.team = { members: [] };
if (state.integrations && typeof state.integrations === 'object' && !state.integrations.apps) {
  const legacy = state.integrations;
  const migrated = {};
  for (const key of ['slack', 'sheets', 'webhook']) if (legacy[key] && legacy[key].connected) migrated[key] = legacy[key];
  state.integrations = { apps: migrated };
  saveIntegrations();
}
if (!state.integrations || typeof state.integrations !== 'object' || !state.integrations.apps || typeof state.integrations.apps !== 'object') state.integrations = { apps: {} };
if (!state.credits || typeof state.credits !== 'object' || !Array.isArray(state.credits.receipts)) state.credits = { receipts: [] };
onStorageFailure(() => {
  state.readOnly = true;
  if (!state.storageNotice) state.storageNotice = STORAGE_MSG.write;
  if (!booted || state._storageRenderPending) return;
  state._storageRenderPending = true;
  setTimeout(() => {
    state._storageRenderPending = false;
    if (booted && storageRenderHook) storageRenderHook({ keepFocus: true });
  }, 80);
});
export let account = loadAccount();
export function setAccount(next) { account = next; }
const firstSignIn = takeSignInEvent();
saveAccount(account);
if (firstSignIn) noteSignInEvent(firstSignIn);
if (firstSignIn) registerOnboardingSignIn(firstSignIn);

// ------------------------------------------------------------------ inbox events
function trialOfferNotice() {
  const days = PLAN_RULES.trial.trialDays || 14;
  return {
    key: 'trial-offer',
    kind: 'trial',
    title: `You have a ${days} day Trial available`,
    text: `${days} days of Personal: full history, exports and provider keys.`,
    action: { label: 'Start Trial', href: signinHref('Trial', '/#/inbox') },
  };
}

export function planNotice(targetId, acc) {
  if (targetId === 'trial') {
    const days = trialDaysLeft(acc);
    return {
      kind: 'trial',
      title: 'Trial started',
      text: `You are on Trial with ${days} ${days === 1 ? 'day' : 'days'} left. Personal features are unlocked.`,
      action: { label: 'View Billing', href: '#/billing' },
    };
  }
  const rules = PLAN_RULES[targetId] || PLAN_RULES.free;
  return {
    kind: 'plan',
    title: `Plan changed to ${rules.name}`,
    text: `You are on ${rules.name}. ${rules.price}.`,
          action: { label: 'View Billing', href: '#/billing' },
  };
}

function noteSignInEvent(ev) {
  const store = loadInbox();
  let dirty = false;
  const rules = PLAN_RULES[ev.plan] || PLAN_RULES.free;
  if (!store.intro) {
    store.intro = true;
    dirty = true;
    const welcomeText = ev.plan === 'free'
      ? 'You are on Free.'
      : ev.plan === 'trial'
        ? `Trial: ${trialDaysLeft(account)} days left.`
        : `You are on ${rules.name}. ${rules.price}.`;
    if (inboxAdd(store, {
      key: 'welcome',
      kind: 'welcome',
      title: 'Welcome to Kleen',
      text: welcomeText,
      action: ev.plan === 'free' ? { label: 'Open Dashboard', href: '#/' } : { label: 'View Billing', href: '#/billing' },
    })) dirty = true;
  }
  if (ev.plan === 'free') {
    if (!store.offer) {
      if (inboxAdd(store, trialOfferNotice())) dirty = true;
      store.offer = true;
      dirty = true;
    }
  } else {
    if (inboxRemoveKey(store, 'trial-offer')) dirty = true;
    if (!store.offer) { store.offer = true; dirty = true; }
    if (ev.plan === 'trial') {
      if (inboxAdd(store, planNotice('trial', account))) dirty = true;
    } else if (ev.prevPlan !== ev.plan) {
      if (inboxAdd(store, planNotice(ev.plan, account))) dirty = true;
    }
  }
  if (dirty) saveInbox(store);
}

export function syncInboxWithAccount() {
  const store = loadInbox();
  let dirty = false;
  if (account.plan === 'trial' && (!account.trialEnd || Date.now() >= account.trialEnd)) {
    if (inboxRemoveKey(store, 'trial-offer')) dirty = true;
    if (!store.offer) { store.offer = true; dirty = true; }
    if (inboxAdd(store, {
      key: `trial-ended-${account.trialEnd || 0}`,
      kind: 'trial-ended',
      title: 'Your Trial ended',
      text: 'You are on Free. Your data stays. Pick a plan to unlock features again.',
      action: { label: 'See plans', href: '#/billing' },
    })) dirty = true;
  } else if (effectivePlanId(account) !== 'free') {
    if (inboxRemoveKey(store, 'trial-offer')) dirty = true;
    if (!store.offer) { store.offer = true; dirty = true; }
  }
  if (dirty) saveInbox(store);
}


export function setStorageRenderHook(fn) { storageRenderHook = fn; }

let storageRenderHook = null;

export function savePeriod() { return saveLS(LS.period, state.period); }

// Checkout survives a reload in this tab. Receipt state lives in localStorage;
// the active checkout draft is session-only and card fields are never stored.
export const CHECKOUT_SS = 'kleen.checkout.v1';
export function saveCheckoutDraft(co) {
  if (!co) return safeRemove('session', CHECKOUT_SS);
  return safeSet('session', CHECKOUT_SS, JSON.stringify(co));
}
export function loadCheckoutDraft() {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_SS);
    if (!raw) return null;
    const co = JSON.parse(raw);
    if (!co || typeof co !== 'object') return null;
    if (co.receiptId && !findReceipt(co.receiptId)) return null;
    if (co.kind === 'plan' && ['personal', 'business'].includes(co.plan)) return co;
    if (co.kind === 'credit' && Number(co.tonnes) > 0 && Number(co.amountUsd) >= 0) return co;
    return null;
  } catch (e) { return null; }
}
export function saveKeys() { return saveLS(LS.keys, state.keys); }

// ------------------------------------------------------------------ shared rows across tabs
export function normalizeManualRows(value) {
  return Array.isArray(value) ? value.filter((r) => r && typeof r === 'object' && typeof r.id === 'string' && r.id) : [];
}
export function appendManualRowToRows(rows, row) {
  const base = normalizeManualRows(rows);
  if (!row || typeof row.id !== 'string' || !row.id) return base;
  return base.some((r) => r.id === row.id) ? base.map((r) => (r.id === row.id ? row : r)) : [...base, row];
}
export function removeManualRowFromRows(rows, id) {
  return normalizeManualRows(rows).filter((r) => r.id !== id);
}
export function normalizeUsageMap(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}
export function mergeUsageMaps(fresh, current) {
  const out = { ...normalizeUsageMap(fresh) };
  for (const [id, cur] of Object.entries(normalizeUsageMap(current))) {
    const prev = out[id];
    if (!prev) { out[id] = cur; continue; }
    const prevAt = prev && typeof prev.at === 'string' ? Date.parse(prev.at) : 0;
    const curAt = cur && typeof cur.at === 'string' ? Date.parse(cur.at) : 0;
    if (!(prevAt > curAt)) out[id] = cur;
  }
  return out;
}
function readStoredManualRows() {
  const raw = loadLS(LS.manual, null);
  return Array.isArray(raw) ? normalizeManualRows(raw) : null;
}
function readStoredUsageMap() {
  const raw = loadLS(LS.usage, null);
  return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : null;
}
export function latestManualRows() {
  return readStoredManualRows() || [];
}
export function addManualRowToStore(row) {
  // Re-read before writing: another tab may have added rows since this page loaded.
  const stored = readStoredManualRows() || [];
  const merged = appendManualRowToRows(stored, row);
  if (!saveLS(LS.manual, merged)) return false;
  state.manual = merged;
  return true;
}
export function removeManualRowFromStore(id) {
  const stored = readStoredManualRows();
  const merged = removeManualRowFromRows(stored || state.manual, id);
  const ok = saveLS(LS.manual, merged);
  state.manual = merged;
  return ok;
}
export function saveManual() {
  // Generic save keeps rows from another tab by combining fresh stored rows with current rows.
  const stored = readStoredManualRows() || [];
  let merged = normalizeManualRows(stored);
  for (const row of normalizeManualRows(state.manual)) merged = appendManualRowToRows(merged, row);
  const ok = saveLS(LS.manual, merged);
  if (ok) state.manual = merged;
  return ok;
}
// Provider usage is written per provider so a stale tab cannot erase another provider's rows.
// Call saveUsage(id) after setting state.usage[id]; call saveUsage(id, { remove: true }) to delete.
export function saveUsage(id, opts = {}) {
  const stored = readStoredUsageMap() || {};
  if (id) {
    const merged = { ...stored };
    if (opts.remove) delete merged[id];
    else if (state.usage[id]) merged[id] = state.usage[id];
    else delete merged[id];
    const ok = saveLS(LS.usage, merged);
    if (ok) state.usage = merged;
    return ok;
  }
  const merged = mergeUsageMaps(stored, state.usage);
  const ok = saveLS(LS.usage, merged);
  if (ok) state.usage = merged;
  return ok;
}
export function saveLocation() { return saveLS(LS.location, state.location); }

// ------------------------------------------------------------------ storage event sync
let storageSyncInstalled = false;
let storageSyncRenderPending = false;
function rowsFromEventValue(raw, fallback) {
  try {
    const parsed = raw == null ? fallback : JSON.parse(raw);
    return parsed == null ? fallback : parsed;
  } catch (e) { return fallback; }
}
export function installStorageSync() {
  if (storageSyncInstalled || typeof window === 'undefined' || !window.addEventListener) return;
  storageSyncInstalled = true;
  window.addEventListener('storage', (event) => {
    if (event.storageArea && event.storageArea !== window.localStorage) return;
    const reset = event.key === null;
    let changed = false;
    if (reset || event.key === LS.manual) {
      state.manual = reset ? [] : normalizeManualRows(rowsFromEventValue(event.newValue, []));
      changed = true;
    }
    if (reset || event.key === LS.usage) {
      state.usage = reset ? {} : normalizeUsageMap(rowsFromEventValue(event.newValue, {}));
      changed = true;
    }
    if (reset || event.key === LS.keys) {
      state.keys = reset ? {} : normalizeUsageMap(rowsFromEventValue(event.newValue, {}));
      changed = true;
    }
    if (!changed || !booted) return;
    if (storageSyncRenderPending) return;
    storageSyncRenderPending = true;
    setTimeout(() => {
      storageSyncRenderPending = false;
      if (booted && storageRenderHook) storageRenderHook({ keepFocus: true });
    }, 0);
  });
}

export function setEstimateRegion(code, areaId) {
  const c = String(code || '').trim().toUpperCase();
  const ok = c && state.areas.some((a) => a.kind !== 'anchor' && a.countryCode === c) ? c : '';
  const ar = ok && areaId ? state.areas.find((a) => a.id === areaId && a.countryCode === ok && a.kind !== 'anchor') : null;
  state.location = { country: ok, area: ar ? ar.id : '', lat: null, lon: null, source: '', place: '' };
  state.locResolved = null;
  state.locProvider = null;
  state.geoMsg = '';
  saveLocation();
  return ok;
}

export function regionCopyLine(result) {
  const rm = result && result.region;
  const base = rm && rm.mode === 'selected' ? (rm.line || `Region: ${rm.name || rm.code}.`) : 'No region selected; default provider routing split.';
  const route = routingCopyText(result);
  return route ? `${base} ${route}` : base;
}

// Routing line and model-region pair for the current picker choice and region.
export function routingView(modelId) {
  const r = state.routing;
  const id = modelId || 'unknown';
  const code = state.location.country || '';
  const name = id === CUSTOM_MODEL.id ? CUSTOM_MODEL.name : (modelDisplayName(id) || id);
  if (!r) {
    const regionName = code || 'Default';
    return {
      line: ROUTING_UNKNOWN_LINE,
      pair: `Model: ${name}`, status: 'unpublished', hosted: null, nearest: null,
      vendorAverage: true, rangeLabel: 'Vendor-average range', regionCode: code || null, regionName,
    };
  }
  const rec = r.recordFor(id);
  return { ...r.describe(rec, code), modelId: rec.modelId, modelName: rec.modelName };
}

export function routingSummaryHtml(view) {
  if (!view) return '<p class="hint combo-route-line" data-route-line>Choose a model to see where it runs.</p>';
  const near = view.nearest && view.hosted === false
    ? `<button type="button" class="btn btn-secondary btn-sm combo-route-switch" data-action="switch-model-region" data-code="${esc(view.nearest.code)}" data-name="${esc(view.nearest.name)}" data-model-id="${esc(view.modelId || '')}">Switch region to ${esc(view.nearest.name)}</button>`
    : '';
  return `<p class="hint combo-route-line" data-route-line>${esc(view.line)}</p><p class="hint combo-route-pair" data-route-pair>${esc(view.pair)}</p>${near}`;
}

export function updateModelRoutingSummary(modelId) {
  const el = document.getElementById('m-model-routing');
  const view = modelId ? routingView(modelId) : null;
  if (el) el.innerHTML = routingSummaryHtml(view);
  return view;
}
export function saveDash() { return saveLS(LS.dash, state.dash); }
export function saveTeam() { return saveLS(LS.team, state.team); }
export function saveIntegrations() { return saveLS(LS.integrations, state.integrations); }
export const CARBON_PRICES = { value: 12, impactLite: 16, impact: 20 };
export const CARBON_NAMES = { value: 'Value', impactLite: 'Impact Lite', impact: 'Impact' };
export const INT_NAMES = { slack: 'Slack', sheets: 'Google Sheets', webhook: 'Webhook' };
export function updateCarbonTotal() {
  const p = document.getElementById('cr-portfolio');
  const t = document.getElementById('cr-tonnes');
  const out = document.getElementById('cr-total');
  if (!out) return;
  const usd = (Number(t && t.value) || 0) * (CARBON_PRICES[p && p.value] || 12);
  out.textContent = fmtUSD(usd > 0 ? usd : 0);
}


export let renderSeq = 0;
export let currentResult = null;
export let currentExport = null;
export function setCurrentResult(r) { currentResult = r; }
export function setCurrentExport(e) { currentExport = e; }
export function bumpRenderSeq() { return ++renderSeq; }
