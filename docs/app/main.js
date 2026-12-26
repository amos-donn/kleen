// Kleen UI. Static, no framework. Calls the engine through app/engine.js only.
// Route views, map, onboarding and engine data load on demand.
import { loadAreaProfile, loadRoutingMap } from './areas.js';
import { createModelRouting, routingCopyText, ROUTING_UNKNOWN_LINE } from './model-routing.js';
import { fmtRange, fmtMidOnly, fmtRangeOnly, sig, fmtTokens, fmtInt, fmtPct, fmtUSD, esc, todayISO, addDays, daysBetween, minISO, maxISO, isValidISO } from './format.js';
import { fetchProvider, ProviderError } from './providers.js';
import { MODEL_GROUPS, CUSTOM_MODEL, providerName, findModel, modelDisplayName, modelFieldLabel, providerForModel } from './models.js';
import {
  loadAccount, saveAccount, setPlan, signOut, planRules, PLAN_RULES, PLAN_ORDER, can, canEdit,
  isOwner, canChangePlan, canManageRoles, canInvite, trialDaysLeft, trialExpired, trialEndISO,
  lockNote, workspaceLabel, visibleResults, roleNote, roleLabel, clampHistoryRange,
  seatsUsed, planLabel, SIGNIN_HREF, effectivePlanId, takeSignInEvent, historyStartISO,
  canExport, exportGraceActive, loadPendingCheckout, savePendingCheckout, clearPendingCheckout,
} from './plans.js';
import { PLAN_PRICES } from './prices.js';
import { loadSaved, addSaved, daysWithUse, removeSaved } from './analytics.js';
import { checkPair, parseTokens } from './tokens.js';
import { withBase, signinHref, rememberFocusReturn, consumeFocusReturn, fetchWithTimeout } from '../src/base.js';
import { auditStorage, onStorageFailure, safeSet, safeRemove, safeGet, STORAGE_MSG } from '../src/storage-safe.js';
import { initTouchPress } from '../src/touch-press.js';

window.__kleenBootStarted = true;
initTouchPress();
import { buildExportJson, buildExportCsv, exportFileName, loadLastExport, saveLastExport } from './export.js';
import { addReceipt, findReceipt, downloadReceiptFile, validateCardDetails, cardDigits, fmtReceiptUsd, receiptDateText } from './receipts.js';
import {
  loadInbox, saveInbox, inboxAdd, inboxRemoveKey, inboxRead, inboxReadAll, inboxUnread, INBOX_SENTENCE,
} from './inbox.js';
import { CONFIDENCE_LABEL, CONFIDENCE_RAISED_NOTE, RANGE_MULTIPLIERS } from '../src/constants.js';

// ------------------------------------------------------------------ lazy route loaders
let engineModPromise = null;
const engine = new Proxy({}, {
  get(_target, prop) {
    return async (...args) => {
      if (!engineModPromise) engineModPromise = import('./engine.js');
      const mod = await engineModPromise;
      return mod[prop](...args);
    };
  },
});

let mapMod = null;
let mapLoadPromise = null;
async function ensureMap() {
  if (!mapMod) {
    if (!mapLoadPromise) {
      mapLoadPromise = import('./map.js').then((mod) => {
        mapMod = mod;
        mod.attachMap(mapUi);
        return mod;
      }).catch((err) => { mapLoadPromise = null; throw err; });
    }
    await mapLoadPromise;
  }
  return mapMod;
}

let pagesModPromise = null;
function loadPages() {
  if (!pagesModPromise) pagesModPromise = import('./pages.js').catch((err) => { pagesModPromise = null; throw err; });
  return pagesModPromise;
}

let wrappedMod = null;
let wrappedModPromise = null;
function loadWrapped() {
  if (!wrappedModPromise) {
    wrappedModPromise = import('./wrapped.js').then((mod) => { wrappedMod = mod; return mod; }).catch((err) => { wrappedModPromise = null; throw err; });
  }
  return wrappedModPromise;
}

let resultsApi = null;
let resultsModPromise = null;
function loadResults() {
  if (!resultsModPromise) {
    resultsModPromise = (async () => {
      await ensureMap();
      const mod = await import('./results.js');
      resultsApi = mod.createResults({
        state, getAccount: () => account, engine, mapUi, mapMod,
        pill: (...a) => pill(...a), tokenPill: (...a) => tokenPill(...a), confPill: (...a) => confPill(...a),
        estimatedPill: (...a) => estimatedPill(...a), measuredPill: (...a) => measuredPill(...a),
        gradeOf: (...a) => gradeOf(...a), hasAnySource: (...a) => hasAnySource(...a),
        hasStoredKeyData: (...a) => hasStoredKeyData(...a), periodBar: (...a) => periodBar(...a),
        placeText: (...a) => placeText(...a), hasCoords: (...a) => hasCoords(...a),
        userRegionLabel: (...a) => userRegionLabel(...a), siteWaterInfo: (...a) => siteWaterInfo(...a),
        siteEnergyInfo: (...a) => siteEnergyInfo(...a), factorValueHtml: (...a) => factorValueHtml(...a),
        providerChainHtml: (...a) => providerChainHtml(...a), buildRows: (...a) => buildRows(...a),
        countSourceRows: (...a) => countSourceRows(...a), rangeMathText,
        render: (opts) => render(opts), periodRange: () => periodRange(),
        download: (...a) => download(...a),
        getCurrentResult: () => currentResult, setCurrentResult: (r) => { currentResult = r; },
        getCurrentExport: () => currentExport, setCurrentExport: (e) => { currentExport = e; },
        getRenderSeq: () => renderSeq,
      });
      return resultsApi;
    })().catch((err) => { resultsModPromise = null; throw err; });
  }
  return resultsModPromise;
}

const loadExplorer = () => import('./explorer.js').then((m) => m.createExplorer({
  state, getAccount: () => account, engine, rangeMathText, periodRange, buildRows,
  visibleResults, loadSaved, clampHistoryRange,
  setRegion: (code, areaId) => setEstimateRegion(code, areaId),
}));

let onboardingModPromise = null;
function ensureOnboarding() {
  if (!onboardingModPromise) {
    onboardingModPromise = import('./onboarding.js').then((mod) => {
      mod.initOnboarding(onboardingUi);
      return mod;
    }).catch((err) => { onboardingModPromise = null; throw err; });
  }
  return onboardingModPromise;
}

const ONBOARDING_DONE_KEY = 'kleen.onboarding.done.v1';
const ONBOARDING_PENDING_KEY = 'kleen.onboarding.pending.v1';
function onboardingDone() {
  try {
    const v = JSON.parse(localStorage.getItem(ONBOARDING_DONE_KEY) || 'null');
    return !!(v && typeof v === 'object' && v.done === true);
  } catch (e) { return false; }
}
function onboardingPending() {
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
function clearOnboardingPendingLS() {
  try { localStorage.removeItem(ONBOARDING_PENDING_KEY); } catch (e) { /* storage blocked */ }
}
function resetMapViewState() {
  if (mapMod) { mapMod.resetMapView(state); return; }
  state.mapView = { k: 1, lon: 0, lat: 12 };
  state._tipCenter = null;
}

// ------------------------------------------------------------------ icons
const ICON_SVG = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  eye: ICON_SVG('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
  eyeOff: ICON_SVG('<path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9"/><path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
  results: ICON_SVG('<path d="M4 20h16"/><path d="M7.5 16.5V11"/><path d="M12 16.5V6"/><path d="M16.5 16.5V9"/>'),
  regions: ICON_SVG('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2Z"/>'),
  dashboard: ICON_SVG('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'),
  connect: ICON_SVG('<path d="M9 3.5v4M15 3.5v4"/><path d="M6 7.5h12v3.2a6 6 0 0 1-12 0V7.5Z"/><path d="M12 16.8v3.7"/>'),
  integrations: ICON_SVG('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 13.5v6M13.5 16.5h6"/>'),
  carbon: ICON_SVG('<path d="M4.5 19.5C4.5 11 10 5 20 4.5c.5 9.5-4.5 15-13 15Z"/><path d="M4.5 19.5 14 10"/>'),
  inbox: ICON_SVG('<path d="M4 13.5 6.4 5.5h11.2L20 13.5v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4Z"/><path d="M4 13.5h4.4l1.2 2.5h4.8l1.2-2.5H20"/>'),
  team: ICON_SVG('<circle cx="9" cy="8" r="3"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M16 5.6a3 3 0 0 1 0 5.8"/><path d="M17.2 14.6a4.6 4.6 0 0 1 3.3 4.4"/>'),
  billing: ICON_SVG('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M7 14.5h3.5"/>'),
  settings: ICON_SVG('<path d="M5 8h8M17 8h2M5 16h2M11 16h8"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>'),
  sidebar: ICON_SVG('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/><path d="m16 9-2.5 3 2.5 3"/>'),
};

// ------------------------------------------------------------------ state
const LS = {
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
function saveLS(key, val) {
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

const state = {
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
    if (booted) render({ keepFocus: true });
  }, 80);
});
let account = loadAccount();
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

function planNotice(targetId, acc) {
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

function syncInboxWithAccount() {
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

let renderSeq = 0;
let pulseTimer = null;
let currentResult = null;
let currentExport = null;
const app = document.getElementById('app');
const mapUi = {
  state,
  render: (o) => render(o),
  getResult: () => currentResult,
  esc, fmtPct, fmtRange, fmtTokens, fmtInt,
  pill: (...a) => pill(...a),
  confPill: (c) => confPill(c),
  estimatedPill: () => estimatedPill(),
  measuredPill: () => measuredPill(),
  placeText: () => placeText(),
  hasCoords: () => hasCoords(),
  resolvedBlock: () => resolvedBlock(),
  fmtKm: (km) => fmtKm(km),
  siteWaterInfo: (sw) => siteWaterInfo(sw),
  siteEnergyInfo: (se) => siteEnergyInfo(se),
  providerChainHtml: () => providerChainHtml(),
  locationFields: () => locationFields(),
  chainPanel: (c, g, r) => (resultsApi ? resultsApi.chainPanel(c, g, r) : ''),
  placeAt: (lat, lon) => placeAtCoordinate(lat, lon),
};

// ------------------------------------------------------------------ helpers
function lowerConf(a, b) {
  const rank = { low: 0, medium: 1, high: 2 };
  return rank[a] <= rank[b] ? a : b;
}

function pill(kind, label, dot) {
  let mark = '';
  if (dot === 'half') {
    mark = '<svg width="9" height="9" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="3.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 .75a3.25 3.25 0 0 1 0 6.5z" fill="currentColor"/></svg>';
  } else if (dot === 'hollow') {
    mark = '<span class="dot hollow" aria-hidden="true"></span>';
  } else {
    mark = '<span class="dot fill" aria-hidden="true"></span>';
  }
  return `<span class="pill pill-${kind}">${mark}${esc(label)}</span>`;
}
const measuredPill = () => pill('measured', 'Measured', 'fill');
const tokenPill = (t) => (t.tokens.measured && t.tokens.entered)
  ? pill('optional', 'Entered + key', 'hollow')
  : t.tokens.measured ? measuredPill() : pill('optional', 'Entered by hand', 'hollow');
const estimatedPill = () => pill('estimated', CONFIDENCE_LABEL, 'hollow');
function confPill() {
  return pill('estimated', CONFIDENCE_LABEL, 'hollow');
}
const gradeOf = (x) => x && (x.confidenceGrade || (['low', 'medium', 'high'].includes(x.confidence) ? x.confidence : 'medium'));
const xMul = (n) => `×${Number(n).toFixed(2)}`;
const rangeMathText = (() => {
  const r = RANGE_MULTIPLIERS;
  return `Range arithmetic: mid × ${Number(r.modelEnergy.low).toFixed(2)} (low) or × ${Number(r.modelEnergy.high).toFixed(2)} (high) for model energy; then PUE ${xMul(r.pue.low)} to ${xMul(r.pue.high)}, WUE ${xMul(r.wue.low)} to ${xMul(r.wue.high)}, grid carbon ${xMul(r.gridCarbonIntensity.low)} to ${xMul(r.gridCarbonIntensity.high)}, grid water ${xMul(r.gridWaterIntensity.low)} to ${xMul(r.gridWaterIntensity.high)}.`;
})();

function earliestDay() {
  let min = null;
  for (const id of Object.keys(state.usage)) {
    const u = state.usage[id];
    for (const r of (u && u.rows) || []) if (r.day) min = minISO(min, r.day);
  }
  for (const m of state.manual) if (m.from) min = minISO(min, m.from);
  return min;
}

function periodRange() {
  const today = todayISO();
  const p = state.period;
  if (p.preset === 'all') {
    const from = earliestDay() || addDays(today, -29);
    return { from, to: today, all: true, preset: 'all' };
  }
  if (p.preset === 'custom') {
    let f = isValidISO(p.from) ? p.from : addDays(today, -29);
    let t = isValidISO(p.to) ? p.to : today;
    if (f > t) { const x = f; f = t; t = x; }
    return { from: f, to: t, preset: 'custom' };
  }
  const days = { '7d': 7, '30d': 30, '90d': 90, '365d': 365 }[p.preset] || 30;
  return { from: addDays(today, -(days - 1)), to: today, preset: p.preset };
}

function wideFetchFrom() {
  const r = periodRange();
  const base = addDays(todayISO(), -364);
  const wf = isValidISO(r.from) && r.from < base ? r.from : base;
  return wf;
}

// ------------------------------------------------------------------ location helpers
function hasCoords() {
  return typeof state.location.lat === 'number' && typeof state.location.lon === 'number';
}

function fmtNum(n) { return Number(n).toLocaleString('en-US'); }
function fmtKm(km) { return `${Math.round(Number(km)).toLocaleString('en-US')} km`; }

function userRegionLabel(res) {
  const ur = res && res.userRegion;
  if (!ur) return '';
  const s = [ur.state, ur.country].filter(Boolean).join(', ');
  return s;
}

// Format site water from the area profile (withdrawal and consumption where both exist).
function siteWaterInfo(sw) {
  if (!sw) return null;
  let label = '';
  const unit = sw.unit || '';
  if (typeof sw.withdrawal === 'number') {
    label = `${fmtNum(sw.withdrawal)} ${unit}`.trim() + ' withdrawal';
    if (typeof sw.consumption === 'number') label += ` · ${fmtNum(sw.consumption)} ${unit} consumption`;
  } else if (typeof sw.withdrawalGalPerYear === 'number') {
    label = `${fmtNum(sw.withdrawalGalPerYear)} gal/yr`;
  } else if (typeof sw.withdrawalGalPerDay === 'number') {
    label = `${fmtNum(sw.withdrawalGalPerDay)} gal/day`;
  } else if (typeof sw.consumptionGalPerDay === 'number') {
    label = `${fmtNum(sw.consumptionGalPerDay)} gal/day consumption`;
  } else if (typeof sw.withdrawalM3PerDay === 'number') {
    label = `${fmtNum(sw.withdrawalM3PerDay)} m3/day`;
  } else if (typeof sw.maxM3PerDay === 'number') {
    label = `${fmtNum(sw.maxM3PerDay)} m3/day max`;
  } else if (typeof sw.consumption === 'number') {
    label = `${fmtNum(sw.consumption)} ${unit}`.trim();
  }
  if (!label) return null;
  const meta = [sw.year ? String(sw.year) : '', sw.source || ''].filter(Boolean).join(', ');
  return { label, meta, source: sw.source || null, title: sw.note || '' };
}

function siteEnergyInfo(se) {
  if (!se || typeof se.mwh !== 'number') return null;
  const meta = [se.year ? String(se.year) : '', se.source || ''].filter(Boolean).join(', ');
  return { label: `${fmtNum(se.mwh)} MWh`, meta, source: se.source || null, title: '' };
}

// Small tag for a proxy or fallback figure, naming the row it came from.
function factorTagHtml(fig) {
  if (!fig) return '';
  const word = fig.kind === 'proxy' ? 'Proxy' : fig.kind === 'fallback' ? 'Fallback' : '';
  if (!word) return '';
  const from = fig.from ? ` <span class="from-name">${esc(fig.from)}</span>` : '';
  return ` <span class="pill pill-optional tag-pill">${word}</span>${from}`;
}

function factorValueHtml(fig, unit = '') {
  if (!fig) return 'not published';
  const parts = [];
  if (fig.year) parts.push(esc(String(fig.year)));
  if (fig.sourceUrl) parts.push(`<a class="inline-link" href="${esc(fig.sourceUrl)}" target="_blank" rel="noopener noreferrer">source</a>`);
  else if (fig.source) parts.push(esc(fig.source));
  const meta = parts.length ? ` (${parts.join(', ')})` : '';
  return `${esc(fmtNum(fig.value))}${unit ? ' ' + esc(unit) : ''}${meta}${factorTagHtml(fig)}`;
}

// Compact provider-specific location answer from engine.resolveProviderLocation.
function providerChainHtml() {
  const p = state.locProvider;
  if (!p) return '';
  const conf = p.confidence ? ' ' + confPill(p.confidence) : '';
  if (p.routingScope === 'country' && p.onlyCountry) {
    const site = p.likely ? ` Nearest provider site: ${esc(p.likely.site)} · ${esc(fmtKm(p.likely.distanceKm))}.` : '';
    return `<span class="pill pill-optional tag-pill">Country-only</span> Routes only within ${esc(p.onlyCountry.country)} (${esc(p.onlyCountry.countryCode)}).${site}${conf}`;
  }
  if (p.routingScope === 'multi-host') {
    const hosts = p.hosts || [];
    const top = hosts.slice(0, 2).map((h) => `${esc(h.provider)} ${fmtPct(h.routeShare)}`).join(', ');
    const site = p.likely ? `${esc(p.likely.site)}${p.likelyHost ? ` via ${esc(p.likelyHost)}` : ''}` : '—';
    return `${esc(p.providerLabel || 'OpenRouter')} · ${hosts.length} hosts · nearest ${site} · ${top}${hosts.length > 2 ? ` +${hosts.length - 2} more` : ''} (assumed shares)${conf}`;
  }
  if (p.likely) {
    return `${esc(p.providerLabel || p.provider)} likely: ${esc(p.likely.site)} · ${esc(p.likely.operator)} · ${esc(fmtKm(p.likely.distanceKm))}${conf}`;
  }
  return '';
}

function placeText() {
  const loc = state.location;
  if (hasCoords()) {
    const res = state.locResolved;
    const ur = userRegionLabel(res);
    if (ur) return ur;
    if (loc.place) return loc.place;
    return `${loc.lat.toFixed(2)}, ${loc.lon.toFixed(2)}`;
  }
  if (loc.area) {
    const ar = state.areas.find((a) => a.id === loc.area);
    if (ar) return ar.site;
  }
  if (loc.country) return `${loc.country} (no area set)`;
  return '';
}

async function setCoordinateLocation(lat, lon, source, opts = {}) {
  const la = Math.round(lat * 1000) / 1000;
  const lo = Math.round(lon * 1000) / 1000;
  try {
    // engine.resolveLocation: nearest serving sites, user region (US state from outlines), providers per site
    const res = await engine.resolveLocation({ lat: la, lon: lo, limit: 5 });
    const n = res.nearest && res.nearest[0];
    const ur = res.userRegion;
    const covered = res.covered != null ? !!res.covered : !!(ur && ur.countryCode);
    state.locResolved = res;
    if (covered) {
      state.location = {
        country: (ur && ur.countryCode) || (n && n.countryCode) || '',
        area: n ? n.areaId : '',
        lat: la,
        lon: lo,
        source,
        place: userRegionLabel(res) || (n ? n.site : ''),
      };
      if (n) state.selectedCenter = n.areaId;
    } else {
      // A pin outside the covered regions has no data. Keep the pin only;
      // Results shows no estimate and one control to switch to the nearest region with data.
      state.location = { country: '', area: '', lat: la, lon: lo, source, place: `${la.toFixed(2)}, ${lo.toFixed(2)}` };
      state.selectedCenter = null;
    }
    state.geoMsg = '';
    state.locPromptDismissed = true;
    saveLocation();
  } catch (e) {
    state.geoMsg = 'Could not resolve that place. Try again.';
  }
  if (opts.render !== false) render({ keepFocus: opts.keepFocus !== false });
}

function useMyLocation() {
  if (state.geoBusy) return;
  state.geoMsg = '';
  if (!navigator.geolocation) {
    state.geoMsg = 'This browser cannot get a location. Pick a country and area, or drop a pin on the map.';
    render({ keepFocus: true });
    return;
  }
  state.geoBusy = true;
  render({ keepFocus: true });
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.geoBusy = false;
      setCoordinateLocation(pos.coords.latitude, pos.coords.longitude, 'gps');
    },
    (err) => {
      state.geoBusy = false;
      state.geoMsg = err && err.code === 1
        ? 'Location permission was denied. Pick a country and area, or drop a pin on the map.'
        : 'Your browser could not get a location. Pick a country and area, or drop a pin on the map.';
      render({ keepFocus: true });
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
  );
}

async function placeAtCoordinate(lat, lon) {
  await setCoordinateLocation(lat, lon, 'pin', { render: false });
  const n = state.locResolved && state.locResolved.nearest && state.locResolved.nearest[0];
  state.pinMode = false;
  state.pinDraft = null;
  if (n) state.selectedCenter = n.areaId;
  state.locPromptDismissed = true;
  saveLocation();
  render();
}

function clearLocation() {
  state.location = { country: '', area: '', lat: null, lon: null, source: '', place: '' };
  state.locResolved = null;
  state.locProvider = null;
  state.geoMsg = '';
  state.pinDraft = null;
  state.pinMode = false;
  saveLocation();
  render({ keepFocus: true });
}

function locationControls() {
  return `<div class="loc-actions">
      <button type="button" class="btn btn-secondary btn-sm" data-action="use-my-location" ${state.geoBusy ? 'aria-busy="true"' : ''}>${state.geoBusy ? 'Finding location…' : 'Use my location'}</button>
      ${(hasCoords() || state.location.country || state.location.area) ? `<button type="button" class="btn btn-quiet btn-sm" data-action="clear-location">Clear location</button>` : ''}
    </div>
    ${state.geoMsg ? `<p class="key-status error" role="alert">${esc(state.geoMsg)}</p>` : ''}
    ${resolvedBlock()}`;
}

function resolvedBlock() {
  const loc = state.location;
  if (!hasCoords()) return '';
  const res = state.locResolved;
  const n = res && res.nearest && res.nearest[0];
  const ur = res && res.userRegion;
  const src = loc.source === 'gps' ? 'Browser location' : loc.source === 'pin' ? 'Map pin' : 'Coordinate';
  const rows = [];
  rows.push(`<div class="lr-line"><span class="lr-k">You</span><span class="lr-v">${esc(userRegionLabel(res) || loc.place || 'Placed point')} · ${esc(src)}${ur && ur.confidence ? ' ' + confPill(ur.confidence) : ''}</span></div>`);
  if (res && res.covered === false) {
    rows.push(`<div class="lr-line"><span class="lr-k">Estimate</span><span class="lr-v">No estimate for this location.</span></div>`);
  }
  if (n) {
    const nearLabel = res && res.covered === false ? 'Nearest region with data' : 'Nearest region';
    rows.push(`<div class="lr-line"><span class="lr-k">${nearLabel}</span><span class="lr-v">${esc(n.country)}</span></div>`);
    rows.push(`<div class="lr-line"><span class="lr-k">Data center</span><span class="lr-v">${esc(n.site)} · ${esc(n.operator)} ${confPill(n.confidence)}</span></div>`);
    rows.push(`<div class="lr-line"><span class="lr-k">Distance</span><span class="lr-v">${esc(fmtKm(n.distanceKm))}</span></div>`);
    if (n.providers && n.providers.length) {
      const labels = n.providers.map((p) => p.label || p.provider);
      const shown = labels.slice(0, 3).join(', ') + (labels.length > 3 ? ` +${labels.length - 3} more` : '');
      rows.push(`<div class="lr-line"><span class="lr-k">Provider routes</span><span class="lr-v" title="${esc(labels.join(', '))}">${esc(shown)}</span></div>`);
    }
  }
  const p = state.locProvider;
  if (p) {
    const scope = p.routingScope === 'country' ? ' <span class="pill pill-optional tag-pill">Country-only</span>' : '';
    rows.push(`<div class="lr-line"><span class="lr-k">Provider answer</span><span class="lr-v">${esc(p.providerLabel || p.provider || '')}${p.model ? ` · ${esc(p.model)}` : ''}${scope}${p.confidence ? ' ' + confPill(p.confidence) : ''}</span></div>`);
    if (p.routingScope === 'country' && p.onlyCountry) {
      rows.push(`<div class="lr-line"><span class="lr-k">Route rule</span><span class="lr-v">Routes only within ${esc(p.onlyCountry.country)} (${esc(p.onlyCountry.countryCode)}).${p.likely ? ` Nearest ${esc(p.likely.site)} · ${esc(fmtKm(p.likely.distanceKm))}.` : ''}</span></div>`);
    } else if (p.routingScope === 'multi-host') {
      const hs = (p.hosts || []);
      rows.push(`<div class="lr-line"><span class="lr-k">Likely host</span><span class="lr-v">${p.likely ? `${esc(p.likely.site)} · ${esc(p.likely.operator)} · ${esc(fmtKm(p.likely.distanceKm))}${p.likelyHost ? ` · via ${esc(p.likelyHost)}` : ''}` : '—'}</span></div>`);
      rows.push(`<div class="lr-line"><span class="lr-k">Hosts</span><span class="lr-v" title="${esc(hs.map((h) => `${h.provider} ${fmtPct(h.routeShare)}`).join(', '))}">${esc(hs.slice(0, 3).map((h) => `${h.provider} ${fmtPct(h.routeShare)}`).join(', ') + (hs.length > 3 ? ` +${hs.length - 3} more` : ''))} · assumed shares</span></div>`);
    } else if (p.likely) {
      rows.push(`<div class="lr-line"><span class="lr-k">Provider site</span><span class="lr-v">${esc(p.likely.site)} · ${esc(p.likely.operator)} · ${esc(fmtKm(p.likely.distanceKm))}</span></div>`);
    }
  }
  return `<div class="loc-resolved" role="status">
      ${rows.join('')}
    </div>`;
}

function savePeriod() { return saveLS(LS.period, state.period); }

// Checkout survives a reload in this tab. Receipt state lives in localStorage;
// the active checkout draft is session-only and card fields are never stored.
const CHECKOUT_SS = 'kleen.checkout.v1';
function saveCheckoutDraft(co) {
  if (!co) return safeRemove('session', CHECKOUT_SS);
  return safeSet('session', CHECKOUT_SS, JSON.stringify(co));
}
function loadCheckoutDraft() {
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
function saveKeys() { return saveLS(LS.keys, state.keys); }
function saveUsage() { return saveLS(LS.usage, state.usage); }
function saveManual() { return saveLS(LS.manual, state.manual); }
function saveLocation() { return saveLS(LS.location, state.location); }

// The selected estimate region lives in the existing location setting:
// state.location.country (country code) and state.location.area (optional
// profile row). An empty country means no region chosen: default routing.
// Regions actions store only the chosen region, never raw coordinates.
function setEstimateRegion(code, areaId) {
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

function regionCopyLine(result) {
  const rm = result && result.region;
  const base = rm && rm.mode === 'selected' ? (rm.line || `Region: ${rm.name || rm.code}.`) : 'No region selected; default provider routing split.';
  const route = routingCopyText(result);
  return route ? `${base} ${route}` : base;
}

// Routing line and model-region pair for the current picker choice and region.
function routingView(modelId) {
  const r = state.routing;
  const id = modelId || 'unknown';
  const code = state.location.country || '';
  const name = id === CUSTOM_MODEL.id ? CUSTOM_MODEL.name : (modelDisplayName(id) || id);
  if (!r) {
    const regionName = code || 'Default';
    return {
      line: ROUTING_UNKNOWN_LINE,
      pair: `Model: ${name} · Region: ${regionName}`, status: 'unpublished', hosted: null, nearest: null,
      vendorAverage: true, rangeLabel: 'Vendor-average range', regionCode: code || null, regionName,
    };
  }
  const rec = r.recordFor(id);
  return { ...r.describe(rec, code), modelId: rec.modelId, modelName: rec.modelName };
}

function routingSummaryHtml(view) {
  if (!view) return '<p class="hint combo-route-line" data-route-line>Choose a model to see where it runs.</p>';
  const near = view.nearest && view.hosted === false
    ? `<button type="button" class="btn btn-secondary btn-sm combo-route-switch" data-action="switch-model-region" data-code="${esc(view.nearest.code)}" data-name="${esc(view.nearest.name)}" data-model-id="${esc(view.modelId || '')}">Switch region to ${esc(view.nearest.name)}</button>`
    : '';
  return `<p class="hint combo-route-line" data-route-line>${esc(view.line)}</p><p class="hint combo-route-pair" data-route-pair>${esc(view.pair)}</p>${near}`;
}

function updateModelRoutingSummary(modelId) {
  const el = document.getElementById('m-model-routing');
  const view = modelId ? routingView(modelId) : null;
  if (el) el.innerHTML = routingSummaryHtml(view);
  return view;
}
function saveDash() { return saveLS(LS.dash, state.dash); }
function saveTeam() { return saveLS(LS.team, state.team); }
function saveIntegrations() { return saveLS(LS.integrations, state.integrations); }
const CARBON_PRICES = { value: 12, impactLite: 16, impact: 20 };
const CARBON_NAMES = { value: 'Value', impactLite: 'Impact Lite', impact: 'Impact' };
const INT_NAMES = { slack: 'Slack', sheets: 'Google Sheets', webhook: 'Webhook' };
function updateCarbonTotal() {
  const p = document.getElementById('cr-portfolio');
  const t = document.getElementById('cr-tonnes');
  const out = document.getElementById('cr-total');
  if (!out) return;
  const usd = (Number(t && t.value) || 0) * (CARBON_PRICES[p && p.value] || 12);
  out.textContent = fmtUSD(usd > 0 ? usd : 0);
}

function activeRoute() {
  const raw = (location.hash || '#/').replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '', params };
}

// ------------------------------------------------------------------ provider config
const PROVIDER_CFG = {
  openai: {
    name: 'OpenAI',
    prefix: 'sk-admin-',
    hint: 'Admin key (sk-admin...).',
    connected: 'Usage by model and day, and spend.',
    placeholder: 'sk-admin-…',
  },
  anthropic: {
    name: 'Anthropic',
    prefix: 'sk-ant-admin',
    hint: 'Console Admin key (sk-ant-admin...).',
    connected: 'Usage and cost by model and day.',
    placeholder: 'sk-ant-admin…',
  },
  openrouter: {
    name: 'OpenRouter',
    prefix: 'sk-or-v1-',
    hint: 'Management key (sk-or-v1-...).',
    connectedManagement: 'Management key connected. Usage and spend by model and day.',
    placeholder: 'sk-or-v1-…',
  },
};

function keyStatusText(id) {
  const k = state.keys[id];
  if (!k) return null;
  const cfg = PROVIDER_CFG[id];
  if (id === 'openrouter') return cfg.connectedManagement;
  return cfg.connected;
}

// ------------------------------------------------------------------ Connect actions
function startPulse(id) {
  stopPulse();
  const btn = document.getElementById(`connect-btn-${id}`);
  if (!btn) return;
  let n = 0;
  btn.textContent = 'Checking';
  pulseTimer = setInterval(() => {
    n = (n + 1) % 4;
    const b = document.getElementById(`connect-btn-${id}`);
    if (b) b.textContent = 'Checking' + (n === 0 ? '' : ' ' + '.'.repeat(n));
  }, 350);
}
function stopPulse() {
  if (pulseTimer) { clearInterval(pulseTimer); pulseTimer = null; }
}

async function doConnect(id) {
  if (state.busy) return;
  if (!can(account, 'apiKeys')) {
    state.keyErrors[id] = { kind: 'bad', message: lockNote(account, 'apiKeys').text, manual: true };
    render();
    return;
  }
  if (!canEdit(account)) {
    state.keyErrors[id] = { kind: 'bad', message: roleNote(account) || 'You can view only.', manual: false };
    render();
    return;
  }
  stopPulse();
  const cfg = PROVIDER_CFG[id];
  const draft = (state.drafts[id] || '').trim();
  const saved = state.keys[id];
  const key = draft || (saved && saved.key) || '';
  state.keyStatus[id] = null;
  if (!key) {
    state.keyErrors[id] = { kind: 'bad', message: 'Enter a key.', manual: false };
    render();
    return;
  }
  if (!key.startsWith(cfg.prefix)) {
    state.keyErrors[id] = {
      kind: 'bad',
      message: 'This does not look like an admin key. Check the key type, or use manual entry.',
      manual: true,
    };
    render();
    return;
  }
  state.keyErrors[id] = null;
  state.busy = id;
  render();
  startPulse(id);
  const from = wideFetchFrom();
  const to = todayISO();
  const type = id === 'openrouter' ? 'management' : 'admin';
  try {
    const data = await fetchProvider(id, key, from, to, type);
    stopPulse();
    state.busy = null;
    state.keys[id] = { key, type: data.type || type, savedAt: new Date().toISOString(), status: 'connected' };
    saveKeys();
    state.usage[id] = {
      rows: data.rows || [],
      extras: data.extras || null,
      from,
      to,
      at: new Date().toISOString(),
    };
    saveUsage();
    state.drafts[id] = '';
    delete state.fields[`key-${id}`];
    state.keyStatus[id] = 'ok';
    render();
  } catch (e) {
    stopPulse();
    state.busy = null;
    const kind = e instanceof ProviderError ? e.kind : 'network';
    const message = e instanceof ProviderError
      ? e.message
      : 'Could not reach the provider from this browser. Some providers block browser calls.';
    state.keyErrors[id] = { kind, message, manual: true };
    if (kind === 'auth' && state.keys[id]) {
      state.keys[id].status = 'rejected';
      saveKeys();
    }
    render();
  }
}

function deleteKey(id) {
  if (!canEdit(account)) { state.flash = roleNote(account) || 'You can view only.'; render(); return; }
  delete state.keys[id];
  delete state.usage[id];
  delete state.keyErrors[id];
  delete state.drafts[id];
  delete state.fields[`key-${id}`];
  saveKeys();
  saveUsage();
  state.keyStatus[id] = 'deleted';
  render();
}

function replaceKey(id) {
  if (!canEdit(account)) { state.flash = roleNote(account) || 'You can view only.'; render(); return; }
  delete state.keyErrors[id];
  const saved = state.keys[id];
  if (saved) state.drafts[id] = '';
  render();
  const input = document.getElementById(`key-input-${id}`);
  if (input) input.focus();
}

// ------------------------------------------------------------------ manual rows
function addManualRow() {
  const keepAdd = { keepFocus: true, focusSel: '[data-action="add-manual"]' };
  if (!canEdit(account)) { state.manualError = roleNote(account) || 'You can view only.'; render(keepAdd); return; }
  const f = state.fields;
  const provider = f['m-provider'] || 'auto';
  const modelId = (f['m-model'] || '').trim();
  const inputRaw = String(f['m-in'] ?? '').trim();
  const outputRaw = String(f['m-out'] ?? '').trim();
  const from = f['m-from'] || addDays(todayISO(), -29);
  const to = f['m-to'] || todayISO();
  state.manualError = '';
  state.manualNote = '';
  const failAt = (msg, sel) => { state.manualError = msg; render({ focusSel: sel }); };
  if (!modelId) { failAt('Choose a model from the list.', '#m-model'); return; }
  // One set of token rules for the app, the landing demo and the API preview.
  const pair = checkPair(inputRaw, outputRaw);
  if (pair.error) { const afterIn = parseTokens(inputRaw); failAt(pair.error, afterIn.error ? '#m-in' : '#m-out'); return; }
  const inputTokens = pair.input;
  const outputTokens = pair.output;
  if (!isValidISO(from) || !isValidISO(to)) { failAt('Pick a From and To date.', '#m-from'); return; }
  if (from > to) { failAt('From must be on or before To.', '#m-to'); return; }
  const isCustom = modelId === CUSTOM_MODEL.id;
  let customRate = null;
  if (isCustom) {
    if (state.rateSplit) {
      const rin = Number(f['m-rate-in']);
      const rout = Number(f['m-rate-out']);
      if (f['m-rate-in'] === undefined || f['m-rate-in'] === '' || f['m-rate-out'] === undefined || f['m-rate-out'] === '' || !Number.isFinite(rin) || !Number.isFinite(rout) || rin < 0 || rout < 0) {
        failAt('Enter input and output rates in Wh per 1k tokens (0 or more).', '#m-rate-in'); return;
      }
      customRate = { inputWhPer1k: rin, outputWhPer1k: rout };
    } else {
      const r = Number(f['m-rate']);
      if (f['m-rate'] === undefined || f['m-rate'] === '' || !Number.isFinite(r) || r < 0) {
        failAt('Enter a rate in Wh per 1k tokens (0 or more).', '#m-rate'); return;
      }
      customRate = { inputWhPer1k: r, outputWhPer1k: r };
    }
  }
  const dupe = state.manual.some((m) => m.provider === provider && m.model === (isCustom ? 'Custom rate' : modelId) && m.inputTokens === inputTokens && m.outputTokens === outputTokens && m.from === from && m.to === to && JSON.stringify(m.customRate || null) === JSON.stringify(customRate || null));
  if (dupe) { failAt('This manual row is already in the list.', '[data-action="add-manual"]'); return; }
  const row = {
    id: `m-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    provider, model: isCustom ? 'Custom rate' : modelId,
    ...(customRate ? { customRate } : {}),
    inputTokens,
    outputTokens,
    from, to,
  };
  state.manual.push(row);
  if (!saveManual()) {
    state.manual.pop();
    state.manualError = 'Kleen could not save this row because browser storage is full or blocked. Nothing was added.';
    render({ focusSel: '[data-action="add-manual"]' });
    return;
  }
  state.manualNote = pair.notes.join(' ');
  for (const k of ['m-model', 'm-in', 'm-out', 'm-rate', 'm-rate-in', 'm-rate-out']) delete state.fields[k];
  state.rateSplit = false;
  state.modelQuery = '';
  render(keepAdd);
}

function removeManualRow(id) {
  if (!canEdit(account)) { state.flash = roleNote(account) || 'You can view only.'; render(); return; }
  state.manual = state.manual.filter((m) => m.id !== id);
  state.manualNote = '';
  saveManual();
  render();
}

function manualRowModel(m) {
  const custom = !!m.customRate || m.model === 'Custom rate';
  if (custom) {
    const cr = m.customRate || {};
    const same = cr.inputWhPer1k === cr.outputWhPer1k;
    const detail = same
      ? `Rate: ${cr.inputWhPer1k} Wh per 1k tokens`
      : `Input: ${cr.inputWhPer1k} Wh per 1k tokens · Output: ${cr.outputWhPer1k} Wh per 1k tokens`;
    return { name: 'Custom rate', detail };
  }
  const known = findModel(m.model);
  return { name: known ? known.name : modelDisplayName(m.model), detail: `Model ID: ${m.model}` };
}

// ------------------------------------------------------------------ model combobox
const modelPicker = { activeId: null };

function visibleModelOptions() {
  return [...document.querySelectorAll('#m-model-listbox .combo-opt')].filter((o) => !o.hidden && !o.closest('.combo-group').hidden);
}

function filterModelOptions(q) {
  const s = String(q || '').trim().toLowerCase();
  document.querySelectorAll('#m-model-listbox .combo-group').forEach((group) => {
    let any = false;
        group.querySelectorAll('.combo-opt').forEach((opt) => {
      const hit = !s || (opt.dataset.search || '').includes(s);
      opt.hidden = !hit;
      if (hit) any = true;
    });
    group.hidden = !any;
  });
}

function setActiveModelOption(id, scroll) {
  document.querySelectorAll('#m-model-listbox .combo-opt.is-active').forEach((o) => o.classList.remove('is-active'));
  const input = document.getElementById('m-model');
  modelPicker.activeId = id || null;
  if (!id || !input) {
    if (input) input.removeAttribute('aria-activedescendant');
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  input.setAttribute('aria-activedescendant', id);
  el.classList.add('is-active');
  if (scroll) {
    const list = document.getElementById('m-model-listbox');
    if (list) {
      const er = el.getBoundingClientRect();
      const lr = list.getBoundingClientRect();
      if (er.top < lr.top) list.scrollTop -= (lr.top - er.top);
      else if (er.bottom > lr.bottom) list.scrollTop += (er.bottom - lr.bottom);
    }
  }
}

function openModelList(input, resetQuery) {
  const list = document.getElementById('m-model-listbox');
  if (!list || !input) return;
  if (resetQuery) modelPicker.query = '';
  filterModelOptions(modelPicker.query);
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  const vis = visibleModelOptions();
  const selId = state.fields['m-model'] || '';
  const active = vis.find((o) => o.dataset.modelId === selId) || vis[0] || null;
  setActiveModelOption(active ? active.id : null, true);
}

function closeModelList(input) {
  const list = document.getElementById('m-model-listbox');
  const el = input || document.getElementById('m-model');
  if (list) list.hidden = true;
  if (el) {
    el.setAttribute('aria-expanded', 'false');
    el.removeAttribute('aria-activedescendant');
  }
  modelPicker.activeId = null;
}

function pickModel(id) {
  const m = findModel(id);
  if (!m) return;
  const prevFieldId = state.fields['m-model'] || '';
  state.fields['m-model'] = m.id;
  // Keep the provider the user chose. Auto stays auto and the engine reports
  // the provider it actually used on the result.
  state.modelQuery = '';
  modelPicker.query = '';
  const input = document.getElementById('m-model');
  if (input) input.value = modelFieldLabel(m);
  const rateFields = document.getElementById('m-rate-fields');
  if (rateFields) rateFields.hidden = m.id !== CUSTOM_MODEL.id;
  document.querySelectorAll('#m-model-listbox .combo-opt').forEach((o) => o.setAttribute('aria-selected', o.dataset.modelId === m.id ? 'true' : 'false'));
  const prevId = prevFieldId || '';
  const prevView = prevId ? routingView(prevId) : null;
  const view = updateModelRoutingSummary(m.id);
  closeModelList(input);
  if (input) input.focus();
  if (view && (!prevView || prevView.line !== view.line || prevView.pair !== view.pair)) {
    announce(`${view.pair}. ${view.line}`);
  }
}

// ------------------------------------------------------------------ rows for engine
function buildRows(range) {
  const rows = [];
  if (can(account, 'apiKeys')) {
    for (const id of ['openai', 'anthropic', 'openrouter']) {
      const u = state.usage[id];
      if (!u || !Array.isArray(u.rows)) continue;
      for (const r of u.rows) {
        if (r.day >= range.from && r.day <= range.to) {
          rows.push({ ...r, provider: id, source: 'key' });
        }
      }
    }
  }
  for (const m of state.manual) {
    const s = maxISO(m.from, range.from);
    const e = minISO(m.to, range.to);
    if (!s || !e || s > e) continue;
    const overlapDays = daysBetween(s, e) + 1;
    const totalDays = daysBetween(m.from, m.to) + 1;
    const inTok = Math.round(m.inputTokens * overlapDays / totalDays);
    const outTok = Math.round(m.outputTokens * overlapDays / totalDays);
    if (inTok + outTok <= 0) continue;
    // split by month so the month breakdown is right
    let cur = s;
    let guard = 0;
    while (cur <= e && guard < 240) {
      guard++;
      const month = cur.slice(0, 7);
      const monthEnd = month + '-31' <= e ? month + '-31' : e;
      // find real last day of month inside [s, e]
      let last = cur;
      while (addDays(last, 1) <= e && addDays(last, 1).slice(0, 7) === month) last = addDays(last, 1);
      const segDays = daysBetween(cur, last) + 1;
      const isLast = last === e;
      const segIn = isLast ? inTok - Math.round(inTok * (daysBetween(s, cur)) / overlapDays) : Math.round(inTok * segDays / overlapDays);
      const segOut = isLast ? outTok - Math.round(outTok * (daysBetween(s, cur)) / overlapDays) : Math.round(outTok * segDays / overlapDays);
      if (segIn + segOut > 0) {
        rows.push({
          provider: m.provider, model: m.model, day: cur,
          ...(m.customRate ? { customEnergy: m.customRate } : {}),
          inputTokens: Math.max(0, segIn), outputTokens: Math.max(0, segOut),
          source: 'manual',
        });
      }
      cur = addDays(last, 1);
    }
  }
  return rows;
}

function countSourceRows(range) {
  let n = 0;
  if (can(account, 'apiKeys')) {
    for (const id of ['openai', 'anthropic', 'openrouter']) {
      const u = state.usage[id];
      if (!u || !Array.isArray(u.rows)) continue;
      for (const r of u.rows) if (r.day >= range.from && r.day <= range.to) n++;
    }
  }
  for (const m of state.manual) {
    const s = maxISO(m.from, range.from);
    const e = minISO(m.to, range.to);
    if (!s || !e || s > e) continue;
    const overlapDays = daysBetween(s, e) + 1;
    const totalDays = daysBetween(m.from, m.to) + 1;
    const inTok = Math.round(m.inputTokens * overlapDays / totalDays);
    const outTok = Math.round(m.outputTokens * overlapDays / totalDays);
    if (inTok + outTok > 0) n++;
  }
  return n;
}

function hasStoredKeyData() {
  for (const id of Object.keys(state.keys)) if (state.keys[id]) return true;
  for (const id of Object.keys(state.usage)) if (state.usage[id] && state.usage[id].rows && state.usage[id].rows.length) return true;
  return false;
}

function hasAnySource() {
  if (can(account, 'apiKeys') && hasStoredKeyData()) return true;
  return state.manual.length > 0;
}

// ------------------------------------------------------------------ views: shared parts
function periodBar(prefix = '') {
  const p = state.period;
  const opts = [['7d', '7 days'], ['30d', '30 days'], ['90d', '90 days'], ['365d', '1 year'], ['all', 'All'], ['custom', 'Custom']];
  const seg = opts.map(([v, l]) => `<button type="button" data-action="set-period" data-value="${v}" aria-pressed="${p.preset === v}">${l}</button>`).join('');
  let custom = '';
  if (p.preset === 'custom') {
    const today = todayISO();
    const fromV = state.fields[prefix + 'period-from'] || (isValidISO(p.from) ? p.from : addDays(today, -29));
    const toV = state.fields[prefix + 'period-to'] || (isValidISO(p.to) ? p.to : today);
    custom = `<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="${prefix}period-from" data-field="${prefix}period-from" data-period-date="from" value="${esc(fromV)}" max="${today}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="${prefix}period-to" data-field="${prefix}period-to" data-period-date="to" value="${esc(toV)}" max="${today}"></label>
    </div>`;
  }
  return `<div class="period-row"><div class="seg" role="group" aria-label="Period">${seg}</div>${custom}</div>`;
}

function locationFields() {
  const countries = new Map();
  for (const a of state.areas) {
    if (a.kind === 'anchor') continue;
    if (a.countryCode && a.country) countries.set(a.countryCode, a.country);
  }
  const list = [...countries.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const country = state.location.country || '';
  const countryOpts = `<option value="">No country selected</option>` + list.map(([code, name]) => `<option value="${esc(code)}" ${country === code ? 'selected' : ''}>${esc(name)}</option>`).join('');
  let areaHtml = '';
  if (country) {
    const areas = state.areas.filter((a) => a.countryCode === country && a.kind !== 'anchor');
    if (areas.length) {
      const opts = `<option value="">Default area for this country</option>` + areas.map((a) => `<option value="${esc(a.id)}" ${state.location.area === a.id ? 'selected' : ''}>${esc(a.site)}</option>`).join('');
      areaHtml = `<label><span class="field-label">Area</span><select class="input" id="loc-area" data-location="area">${opts}</select></label>`;
    }
  }
  return `<div class="location-grid">
    <label><span class="field-label">Country</span><select class="input" id="loc-country" data-location="country">${countryOpts}</select></label>
    ${areaHtml}
  </div>`;
}

// ------------------------------------------------------------------ view: Connect
function viewConnect() {
  const cfgOrder = ['openai', 'anthropic', 'openrouter'];
  const apiAllowed = can(account, 'apiKeys');
  const editor = canEdit(account);
  const apiLock = apiAllowed ? null : lockNote(account, 'apiKeys');
  const PROV_CARDS = [
    ['openai', 'OpenAI', true], ['anthropic', 'Anthropic', true], ['google', 'Google', false],
    ['xai', 'xAI', false], ['meta', 'Meta', false], ['mistral', 'Mistral', false],
    ['deepseek', 'DeepSeek', false], ['alibaba', 'Alibaba / Qwen', false], ['openrouter', 'OpenRouter', true],
  ];
  const providerCards = PROV_CARDS.map(([pid, pname, keySupport]) => {
    const connected = apiAllowed && !!(state.keys[pid] && state.keys[pid].status !== 'rejected');
    const manual = state.manual.some((m) => m.provider === pid);
    const status = connected ? 'connected' : manual ? 'manual' : 'not connected';
    const pillCls = connected ? 'pill-connected' : manual ? 'pill-medium' : 'pill-off';
    const pillLbl = connected ? 'Connected' : manual ? 'Manual' : 'Not connected';
    let keyPath;
    if (!keySupport) keyPath = '';
    else if (!apiAllowed) keyPath = `<a class="btn btn-secondary btn-sm" href="#/billing">See Personal plans</a>`;
    else keyPath = `<button type="button" class="btn btn-secondary btn-sm" data-action="goto-key" data-id="${pid}"${editor ? '' : ' disabled aria-disabled="true"'}>Paste a key</button>`;
    return `<article class="prov-row" aria-label="${esc(pname)}" data-status="${status}">
      <span class="row-mark" aria-hidden="true"></span>
      <div class="prov-id"><h2 class="prov-name">${esc(pname)}</h2></div>
      <div class="prov-meta">
        <span class="pill ${pillCls}">${pillLbl}</span>
        <p class="prov-hint">${keySupport ? (apiAllowed ? 'Paste a key or enter tokens.' : 'Provider keys on Trial and above. Manual entry works on Free.') : 'Manual entry only.'}</p>
      </div>
      <div class="prov-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-action="manual-for-provider" data-provider="${pid}"${editor ? '' : ' disabled aria-disabled="true"'}>Enter tokens by hand</button>
        ${keyPath}
      </div>
    </article>`;
  }).join('');
  const panels = cfgOrder.map((id) => {
    const cfg = PROVIDER_CFG[id];
    if (!apiAllowed) {
      return `<section class="panel key-band key-panel lock-box" aria-label="${esc(cfg.name)} key locked">
      <div class="title-row"><h2 class="panel-title">${esc(cfg.name)}</h2><span class="pill pill-optional">Locked</span></div>
      <p class="hint">${esc(cfg.hint)}</p>
      <p class="lock-line">${esc(apiLock.text)}</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${esc(apiLock.ctaLabel)}</a></p>
    </section>`;
    }
    const k = state.keys[id];
    const err = state.keyErrors[id];
    const busy = state.busy === id;
    const val = state.drafts[id] || '';
    const show = !!state.reveal[id];
    let statusPill;
    if (k && k.status === 'rejected') statusPill = pill('rejected', 'Rejected', 'fill');
    else if (k) statusPill = pill('connected', 'Connected', 'fill');
    else statusPill = pill('off', 'Off', 'hollow');


    let statusLine = '';
    if (err) {
      statusLine = `<p class="key-status error" role="alert"><span class="msg">${esc(err.message)}</span></p>`;
    } else if (state.keyStatus[id] === 'deleted') {
      statusLine = `<p class="key-status" role="status">Key deleted.</p>`;
    } else if (k && k.status === 'rejected') {
      statusLine = `<p class="key-status error" role="alert"><span class="msg">The provider rejected this key. It may be invalid, or it may need admin access with usage read.</span></p>`;
    } else if (k) {
      statusLine = `<p class="key-status" role="status">${esc(keyStatusText(id))}</p>`;
    }

    let actions = '';
    const needManual = err && err.manual;
    if (needManual) actions += `<button type="button" class="linkbtn" data-action="goto-manual">Use manual entry</button>`;
    if (err && (err.kind === 'auth' || k && k.status === 'rejected')) actions += `<button type="button" class="btn btn-secondary btn-sm" data-action="replace-key" data-id="${id}"${!editor ? ' disabled aria-disabled="true"' : ''}>Replace key</button>`;
    if (k) actions += `<button type="button" class="btn btn-danger btn-sm" data-action="delete-key" data-id="${id}"${!editor ? ' disabled aria-disabled="true"' : ''}>Delete saved key</button>`;

    return `<section class="panel key-band key-panel" aria-label="${esc(cfg.name)} key">
      <div class="title-row"><h2 class="panel-title">${esc(cfg.name)}</h2>${statusPill}</div>
      <p class="hint">${esc(cfg.hint)}</p>
      <div class="key-form">
        <div class="input-wrap">
          <input class="input ${err ? 'invalid' : ''}" id="key-input-${id}" data-draft="${id}" type="${show ? 'text' : 'password'}" value="${esc(show ? val : val)}" placeholder="${esc(cfg.placeholder)}" autocomplete="off" enterkeyhint="done" autocapitalize="off" spellcheck="false" aria-label="${esc(cfg.name)} key" ${busy ? 'disabled' : ''}>
          <button type="button" class="btn btn-quiet btn-icon" data-action="toggle-reveal" data-id="${id}" aria-label="${show ? 'Hide key' : 'Show key'}" aria-pressed="${show}">${show ? ICON.eyeOff : ICON.eye}</button>
        </div>
        <button type="button" class="btn btn-primary" id="connect-btn-${id}" data-action="connect" data-id="${id}" ${busy ? 'aria-busy="true"' : ''}${!editor ? ' disabled aria-disabled="true"' : ''}>${busy ? 'Checking' : 'Connect'}</button>
      </div>
      ${statusLine}
      ${actions ? `<div class="key-actions">${actions}</div>` : ''}
    </section>`;
  }).join('');

  // manual rows
  const f = state.fields;
  const provOpts = [['auto', 'Auto'], ['openai', 'OpenAI'], ['anthropic', 'Anthropic'], ['google', 'Google'], ['xai', 'xAI'], ['meta', 'Meta'], ['mistral', 'Mistral'], ['deepseek', 'DeepSeek'], ['alibaba', 'Alibaba / Qwen'], ['openrouter', 'OpenRouter']]
    .map(([v, l]) => `<option value="${v}" ${(f['m-provider'] || 'auto') === v ? 'selected' : ''}>${l}</option>`).join('');
  const today = todayISO();
  const selModelId = f['m-model'] || '';
  const selModel = findModel(selModelId);
  const modelValue = selModel ? modelFieldLabel(selModel) : (state.modelQuery || '');
  const customRoute = routingView(CUSTOM_MODEL.id);
  const modelOptions = MODEL_GROUPS.map((g) => `<div class="combo-group" data-group="${esc(g.id)}" role="group" aria-labelledby="mg-${esc(g.id)}">
      <div class="combo-group-label" id="mg-${esc(g.id)}" role="presentation">${esc(g.label)}</div>
      ${g.models.map((m, i) => {
        const rv = routingView(m.id);
        const search = `${m.name} ${g.label} ${rv.line} ${rv.pair}`.toLowerCase();
        return `<div class="combo-opt" id="mo-${esc(g.id)}-${i}" role="option" data-action="pick-model" data-model-id="${esc(m.id)}" data-search="${esc(search)}" aria-selected="${selModelId === m.id ? 'true' : 'false'}"><span class="co-name">${esc(m.name)}</span><span class="co-sub co-route">${esc(rv.line)}</span></div>`;
      }).join('')}
    </div>`).join('') + `<div class="combo-group" data-group="custom" role="group" aria-labelledby="mg-custom">
      <div class="combo-group-label" id="mg-custom" role="presentation">Custom</div>
      <div class="combo-opt" id="mo-custom" role="option" data-action="pick-model" data-model-id="${CUSTOM_MODEL.id}" data-search="custom rate ${esc(customRoute.line.toLowerCase())}" aria-selected="${selModelId === CUSTOM_MODEL.id ? 'true' : 'false'}"><span class="co-name">Custom rate</span><span class="co-sub co-route">${esc(customRoute.line)}</span></div>
    </div>`;
  const isCustomSel = selModelId === CUSTOM_MODEL.id;
  const manualForm = `<div class="manual-form">
    <label><span class="field-label">Provider</span><select class="input" id="m-provider" data-field="m-provider">${provOpts}</select></label>
    <div class="combo-field">
      <label for="m-model"><span class="field-label">Model</span></label>
      <div class="combo-control">
        <input class="combo-input" id="m-model" type="text" inputmode="search" enterkeyhint="search" role="combobox" aria-expanded="false" aria-controls="m-model-listbox" aria-autocomplete="list" aria-haspopup="listbox" autocomplete="off" spellcheck="false" placeholder="Search models or providers" value="${esc(modelValue)}">
        <span class="combo-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
      </div>
      <div class="combo-list" id="m-model-listbox" role="listbox" aria-label="Models" hidden>${modelOptions}</div>
    </div>
    <span class="hide-sm"></span>
    <div class="combo-route-summary span-3" id="m-model-routing" data-model-routing>${routingSummaryHtml(selModel ? routingView(selModel.id) : null)}</div>
    <div class="rate-fields span-3" id="m-rate-fields"${isCustomSel ? '' : ' hidden'}>
      <div class="rate-grid">
        <div class="rate-single"${state.rateSplit ? ' hidden' : ''}><label><span class="field-label">Wh per 1k tokens</span><input class="input mono" id="m-rate" data-field="m-rate" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 0.6" value="${esc(f['m-rate'] || '')}"></label></div>
        <label class="rate-check"><input type="checkbox" id="m-rate-split" data-focus="m-rate-split"${state.rateSplit ? ' checked' : ''}><span>Use separate input and output rates</span></label>
      </div>
      <div class="rate-split"${state.rateSplit ? '' : ' hidden'}>
        <label><span class="field-label">Input Wh per 1k tokens</span><input class="input mono" id="m-rate-in" data-field="m-rate-in" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 0.06" value="${esc(f['m-rate-in'] || '')}"></label>
        <label><span class="field-label">Output Wh per 1k tokens</span><input class="input mono" id="m-rate-out" data-field="m-rate-out" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 0.62" value="${esc(f['m-rate-out'] || '')}"></label>
      </div>
      <p class="hint">Energy per token for a model the engine does not list. Routing uses the generic fallback.</p>
    </div>
    <label><span class="field-label">Input tokens</span><input class="input mono" id="m-in" data-field="m-in" type="number" min="0" max="1000000000000" step="any" inputmode="numeric" enterkeyhint="next" autocomplete="off" placeholder="5000" value="${esc(f['m-in'] || '')}"></label>
    <label><span class="field-label">Output tokens</span><input class="input mono" id="m-out" data-field="m-out" type="number" min="0" max="1000000000000" step="any" inputmode="numeric" enterkeyhint="next" autocomplete="off" placeholder="40000" value="${esc(f['m-out'] || '')}"></label>
    <span class="hide-sm"></span>
    <label><span class="field-label">From</span><input class="input" id="m-from" data-field="m-from" type="date" value="${esc(f['m-from'] || addDays(today, -29))}" max="${today}" autocomplete="off" enterkeyhint="next"></label>
    <label><span class="field-label">To</span><input class="input" id="m-to" data-field="m-to" type="date" value="${esc(f['m-to'] || today)}" max="${today}" autocomplete="off" enterkeyhint="done"></label>
    <div class="span-3 row-actions"><button type="button" class="btn btn-secondary" data-action="add-manual"${!editor ? ' disabled aria-disabled="true"' : ''}>Add row</button>
    ${state.manualError ? `<span class="key-status error" role="alert">${esc(state.manualError)}</span>` : ''}${state.manualNote ? `<span class="key-status" role="status">${esc(state.manualNote)}</span>` : ''}</div>
  </div>`;

  const manualTable = state.manual.length === 0
    ? `<p class="hint mt12">No manual rows yet.</p>`
    : `    <div class="table-wrap responsive mt12">
        <table class="table">
          <caption class="sr-only">Manual usage rows</caption>
          <thead><tr><th scope="col">Provider</th><th scope="col">Model</th><th scope="col" class="r">In</th><th scope="col" class="r">Out</th><th scope="col">From</th><th scope="col">To</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${state.manual.map((m) => {
            const mm = manualRowModel(m);
            return `<tr>
            <td>${esc(providerName(m.provider))}</td><td><span class="m-model-name">${esc(mm.name)}</span><details class="m-details"><summary>Details</summary><div class="m-details-body">${esc(mm.detail)}</div></details></td>
            <td class="r num">${fmtInt(m.inputTokens)}</td><td class="r num">${fmtInt(m.outputTokens)}</td>
            <td class="num">${esc(m.from)}</td><td class="num">${esc(m.to)}</td>
            <td class="r"><button type="button" class="btn btn-quiet btn-sm" data-action="remove-manual" data-id="${esc(m.id)}" aria-label="Remove ${esc(mm.name)}"${!editor ? ' disabled aria-disabled="true"' : ''}>Remove</button></td>
          </tr>`; }).join('')}</tbody>
        </table>
        <div class="cards-sm">${state.manual.map((m) => {
          const mm = manualRowModel(m);
          return `<div class="card-sm">
          <div class="c-top"><span class="c-name">${esc(mm.name)} <span class="m-provider-inline">${esc(providerName(m.provider))}</span></span><button type="button" class="btn btn-quiet btn-sm" data-action="remove-manual" data-id="${esc(m.id)}" aria-label="Remove ${esc(mm.name)}"${!editor ? ' disabled aria-disabled="true"' : ''}>Remove</button></div>
          <div class="c-pairs">
            <div class="c-pair"><span>Provider</span><span class="v">${esc(providerName(m.provider))}</span></div>
            <div class="c-pair"><span>In</span><span class="v">${fmtInt(m.inputTokens)}</span></div>
            <div class="c-pair"><span>Out</span><span class="v">${fmtInt(m.outputTokens)}</span></div>
            <div class="c-pair"><span>Dates</span><span class="v">${esc(m.from.slice(5))} – ${esc(m.to.slice(5))}</span></div>
          </div>
          <details class="m-details"><summary>Details</summary><div class="m-details-body">${esc(mm.detail)}</div></details>
        </div>`; }).join('')}</div>
      </div>`;

  const see = hasAnySource()
    ? `<div class="row-actions"><a class="btn btn-primary" href="#/results">See results</a></div>`
    : `<p class="muted">Add a key or a manual row to see results.</p>`;

  return `<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Connect your AI use</h1>
      <p class="lead">Energy, water and CO2 for your AI use.</p>
    </div>
    ${roleNote(account) ? `<section class="panel role-banner" aria-label="Role limits"><p class="hint">${esc(roleNote(account))}</p></section>` : ''}

    <section aria-label="Providers">
      <div class="panel-head prov-head"><h2 class="section-title">Providers</h2><span class="pill pill-optional">${esc(planRules(account).name)}</span></div>
      <p class="hint">Paste a key, or enter tokens by hand.</p>
      <div class="prov-list mt12">${providerCards}</div>
    </section>

    <section class="stack" aria-label="Period">
      ${periodBar('c-')}
    </section>

    <section class="stack" aria-label="Provider keys">
      ${panels}
    </section>

    <section class="panel" id="manual" aria-label="Manual entry">
      <div class="panel-head"><h2 class="section-title">Manual entry</h2></div>
      <div class="mt12">${manualForm}</div>
      ${manualTable}
    </section>

    <section class="panel" aria-label="Location">
      <div class="panel-head"><h2 class="section-title">Where are you?</h2><span class="pill pill-optional">Optional</span></div>
      <p class="hint">Sets the nearest region.</p>
      <div class="mt12">${locationControls()}</div>
      <div class="mt12">${locationFields()}</div>
    </section>

    ${see}

    <p class="hint">Keys stay on this device, unencrypted.</p>
  </div>`;
}

// ------------------------------------------------------------------ exports
function download(filename, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function startTrialFlow() {
  if (!canChangePlan(account)) {
    state.flash = roleNote(account) || 'Only an owner can change the plan.';
    return false;
  }
  if (effectivePlanId(account) !== 'free') {
    state.flash = 'Trial is available on Free only. Your current plan stays as it is.';
    return false;
  }
  if (!account.signedIn) {
    savePendingCheckout({ kind: 'trial' });
    location.assign(signinHref('Trial', '/#/billing'));
    return false;
  }
  const now = Date.now();
  const prevAccount = account;
  account = { ...account, plan: 'trial', signedIn: true, canceled: false, renewalAt: null, accessEnds: null, exportGraceUntil: null, trialStart: now, trialEnd: now + (PLAN_RULES.trial.trialDays || 14) * 86400000 };
  if (!saveAccount(account)) { account = prevAccount; state.flash = 'Kleen could not save the Trial because browser storage is full or blocked. Your plan did not change.'; return false; }
  const store = loadInbox();
  inboxAdd(store, planNotice('trial', account));
  saveInbox(store);
  state.flash = 'Trial started. 14 days of Personal features are unlocked.';
  return true;
}

// ------------------------------------------------------------------ render
// ------------------------------------------------------------------ app shell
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

let wrappedInstance = null;
let activeNav = '';
let lastRoutePath = '';
let wrappedOpenerFocus = null;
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
function initSideTips() {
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
function syncTableScrollHints() {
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

function applySidebarState() {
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
function setSideCollapsed(collapsed) {
  state.sideCollapsed = !!collapsed;
  saveLS(LS.analyzeSidebar, { collapsed: state.sideCollapsed });
  applySidebarState();
}
function setDrawer(open) {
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

function setAccountMenu(open) {
  const el = document.getElementById('account-menu');
  const btn = document.getElementById('avatar-btn');
  if (!el || !btn) return;
  el.hidden = !open;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  el.innerHTML = open ? accountMenuHtml() : '';
}

function renderSidebar(active) {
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

function updateTopbar() {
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

function renderSearchPanel() {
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

function closeSearchPanel() {
  const panel = document.getElementById('search-panel');
  if (panel) { panel.hidden = true; panel.innerHTML = ''; }
}
function closeSearch() {
  const input = document.getElementById('global-search');
  if (input) input.value = '';
  closeSearchPanel();
}
function renderShell(active) {
  renderSidebar(active);
  updateTopbar();
  renderPlanStrip();
}

function captureFocus() {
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
function restoreFocus(f) {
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
function announce(text) {
  const el = document.getElementById('live-status');
  if (!el) return;
  clearTimeout(announceTimer);
  el.textContent = '';
  if (!text) return;
  announceTimer = setTimeout(() => { el.textContent = text; }, 80);
}

function routeErrorView(title, msg) {
  return `<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Kleen</p><h1>${esc(title)}</h1></div><section class="panel"><p class="err" role="alert">${esc(msg)}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section></div>`;
}
function clearKleenStorage(keepTheme) {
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
function animateResultNumbers(root) {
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

let lastPaintPath = null;
async function render(opts = {}) {
  const seq = ++renderSeq;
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

// ------------------------------------------------------------------ events
const actionGuard = new Map();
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
    if (v === 'custom') {
      const today = todayISO();
      if (!isValidISO(state.period.from)) state.period.from = addDays(today, -29);
      if (!isValidISO(state.period.to)) state.period.to = today;
    }
    savePeriod();
    render({ keepFocus: true });
  } else if (action === 'save-result') {
    if (!currentResult || !currentExport) {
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
          text: `${info.updated ? 'Updated' : 'Saved'} one result for ${rng.from} to ${rng.to}. ${regionCopyLine(currentResult)}`.trim(),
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
  } else if (action === 'toggle-account') {
    const menu = document.getElementById('account-menu');
    setAccountMenu(!!(menu && menu.hidden));
  } else if (action === 'menu-close') {
    setAccountMenu(false);
  } else if (action === 'sign-out') {
    account = signOut(account);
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
    if (state.dash.preset === 'custom') {
      const today = todayISO();
      if (!isValidISO(state.dash.from)) state.dash.from = addDays(today, -29);
      if (!isValidISO(state.dash.to)) state.dash.to = today;
    }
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
      account = { ...account, role };
      if (!saveAccount(account)) { account = { ...account, role: prevRole }; state.flash = 'Kleen could not save the role because browser storage is full or blocked. Nothing changed.'; }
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
      account = { ...account, plan, signedIn: true, canceled: false, exportGraceUntil: null, purchasedAt: now, renewalAt: now + 30 * 86400000, accessEnds: now + 30 * 86400000 };
      if (!saveAccount(account)) {
        account = prevAccount;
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
        account = prevAccount; saveAccount(account);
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
      account = { ...account, canceled: true, accessEnds: end, renewalAt: account.renewalAt || end, exportGraceUntil: end + 30 * 86400000 };
      if (!saveAccount(account)) { account = prevA; state.flash = 'Kleen could not save the renewal change because browser storage is full or blocked. Nothing changed.'; render({ keepFocus: true }); return; }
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
      account = { ...account, canceled: false, accessEnds: null, exportGraceUntil: null, renewalAt: account.renewalAt && account.renewalAt > now ? account.renewalAt : now + 30 * 86400000 };
      if (!saveAccount(account)) { account = prevA; state.flash = 'Kleen could not save the renewal change because browser storage is full or blocked. Nothing changed.'; render({ keepFocus: true }); return; }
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
      account = next;
      if (!saveAccount(account)) { account = prevA; state.downgrade = null; state.flash = 'Kleen could not save the plan change because browser storage is full or blocked. Nothing changed.'; render({ keepFocus: true }); return; }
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
        inboxAdd(store, { kind: 'export', title: `Export ready · ${name}`, text: `Saved ${name} to your downloads. ${regionCopyLine(rec.result)}` });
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
        account = { ...account, workspaceName: name.slice(0, 60) };
        if (!saveAccount(account)) {
          account = { ...account, workspaceName: prevWs };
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
});

app.addEventListener('change', (e) => {
  const el = e.target;
  if (el.id === 'm-rate-split') {
    state.rateSplit = el.checked;
    render({ keepFocus: true });
    return;
  }
  if (el.dataset.draft) state.drafts[el.dataset.draft] = el.value;
  if (el.dataset.field) {
    state.fields[el.dataset.field] = el.value;
  }
  if (el.dataset.periodDate) {
    state.openResultId = null;
    state.period[el.dataset.periodDate] = el.value;
    if (isValidISO(state.period.from) && isValidISO(state.period.to) && state.period.from > state.period.to) {
      const x = state.period.from; state.period.from = state.period.to; state.period.to = x;
    }
    savePeriod();
    render({ keepFocus: true });
  }
  if (el.dataset.dashDate) {
    state.dash[el.dataset.dashDate] = el.value;
    if (isValidISO(state.dash.from) && isValidISO(state.dash.to) && state.dash.from > state.dash.to) {
      const x = state.dash.from; state.dash.from = state.dash.to; state.dash.to = x;
    }
    saveDash();
    render({ keepFocus: true });
    return;
  }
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

// ------------------------------------------------------------------ onboarding glue
function applyOnboardingLocation(loc, resolved, centerId) {
  if (!loc || typeof loc !== 'object') return;
  state.location = {
    country: typeof loc.country === 'string' ? loc.country : '',
    area: typeof loc.area === 'string' ? loc.area : '',
    lat: typeof loc.lat === 'number' && Number.isFinite(loc.lat) ? loc.lat : null,
    lon: typeof loc.lon === 'number' && Number.isFinite(loc.lon) ? loc.lon : null,
    source: typeof loc.source === 'string' ? loc.source : '',
    place: typeof loc.place === 'string' ? loc.place : '',
  };
  state.locResolved = resolved || null;
  state.geoMsg = '';
  if (centerId) state.selectedCenter = centerId;
  saveLocation();
}

function saveOnboardingEstimate(result) {
  if (!result || !result.totals) return false;
  const range = { from: todayISO(), to: todayISO() };
  const info = addSaved(account, result, range, 1, 1);
  if (!info || !info.id || info.saved === false) return false;
  state.openResultId = null;
  state.saveNote = '';
  state.dash = { ...state.dash, preset: '30d', from: '', to: '' };
  saveLS(LS.dash, state.dash);
  if (activeRoute().path !== 'dashboard') location.hash = '#/dashboard';
  else render({ scrollTop: true, focusMain: true });
  return true;
}

async function estimateFirstOnboarding({ model, inputTokens, outputTokens }) {
  const areaRow = state.location.area ? state.areas.find((a) => a.id === state.location.area) : null;
  const row = { model, provider: providerForModel(model), inputTokens, outputTokens, day: todayISO(), source: 'manual' };
  return engine.estimate({
    rows: [row],
    period: { from: todayISO(), to: todayISO() },
    context: {
      accountCountry: state.location.country || null,
      area: areaRow ? areaRow.id : null,
      areaLabel: placeText() || (areaRow ? areaRow.site : (state.location.country ? `${state.location.country} (no area set)` : null)),
      lat: hasCoords() ? state.location.lat : null,
      lon: hasCoords() ? state.location.lon : null,
      locationSource: state.location.source || null,
    },
  });
}

async function connectOnboardingKey(providerId, key) {
  const id = ['openai', 'anthropic', 'openrouter'].includes(providerId) ? providerId : '';
  if (!id) return { ok: false, message: 'Choose OpenAI, Anthropic or OpenRouter.' };
  if (!can(account, 'apiKeys')) return { ok: false, message: lockNote(account, 'apiKeys').text };
  if (!canEdit(account)) return { ok: false, message: roleNote(account) || 'You can view only.' };
  const cfg = PROVIDER_CFG[id];
  const clean = String(key || '').trim();
  if (!clean) return { ok: false, message: 'Enter an admin key.' };
  if (!clean.startsWith(cfg.prefix)) return { ok: false, message: 'This does not look like an admin key. Check the key type, or connect an integration below.' };
  const from = wideFetchFrom();
  const to = todayISO();
  const type = id === 'openrouter' ? 'management' : 'admin';
  try {
    const data = await fetchProvider(id, clean, from, to, type);
    state.keys[id] = { key: clean, type: data.type || type, savedAt: new Date().toISOString(), status: 'connected' };
    saveKeys();
    state.usage[id] = { rows: data.rows || [], extras: data.extras || null, from, to, at: new Date().toISOString() };
    saveUsage();
    return { ok: true, message: `${cfg.name} connected.` };
  } catch (e) {
    const message = e instanceof ProviderError ? e.message : 'Could not reach the provider from this browser. Some providers block browser calls.';
    return { ok: false, message };
  }
}

function connectOnboardingIntegration(appId, target) {
  const app = ['slack', 'sheets', 'webhook'].includes(appId) ? appId : '';
  if (!app) return { ok: false, message: 'Choose Slack, Google Sheets or Webhook.' };
  if (!canEdit(account)) return { ok: false, message: roleNote(account) || 'You can view only.' };
  const val = String(target || '').trim();
  if (!val) return { ok: false, message: app === 'slack' ? 'Enter a Slack channel first.' : app === 'sheets' ? 'Enter a spreadsheet name first.' : 'Enter an endpoint URL first.' };
  if (app === 'webhook' && !/^https?:\/\//i.test(val)) return { ok: false, message: 'Enter a URL that starts with https://.' };
  if (!state.integrations.apps || typeof state.integrations.apps !== 'object') state.integrations.apps = {};
  state.integrations.apps[app] = { connected: true, target: val, when: '', at: new Date().toISOString() };
  saveIntegrations();
  const store = loadInbox();
  inboxAdd(store, {
    kind: 'integration',
    title: `${INT_NAMES[app] || 'App'} saved`,
    text: `${INBOX_SENTENCE} ${INT_NAMES[app] || 'App'} target: ${val}.`,
  });
  saveInbox(store);
  return { ok: true, message: `${INT_NAMES[app] || 'Integration'} target saved${val ? `: ${val}` : ''}.` };
}

const onboardingUi = {
  getAccount: () => account,
  patchAccount: (patch) => { account = { ...account, ...patch }; saveAccount(account); },
  refreshShell: () => { updateTopbar(); renderSidebar(activeNav); },
  getAreas: () => state.areas || [],
  getLocation: () => ({ ...state.location }),
  applyLocation: applyOnboardingLocation,
  resolveLocation: (args) => engine.resolveLocation(args),
  estimateFirst: estimateFirstOnboarding,
  saveFirstEstimate: saveOnboardingEstimate,
  connectKey: connectOnboardingKey,
  connectIntegration: connectOnboardingIntegration,
  canUseKeys: () => can(account, 'apiKeys'),
  signedIn: () => !!account.signedIn,
  routePath: () => activeRoute().path,
  announce: (text) => announce(text),
};

// ------------------------------------------------------------------ boot
async function boot() {
  try {
    // First paint needs the area profile and routing map: enough for state.areas,
    // the model picker routing lines and the region list. The rest of the engine
    // data loads with Results.
    const [profile, routingMap] = await Promise.all([loadAreaProfile(), loadRoutingMap()]);
    const areas = (profile && Array.isArray(profile.areas)) ? profile.areas : [];
    state.areas = areas;
    state.sourced = {
      meta: (profile && profile.sourcedMeta) || null,
      regions: (profile && Array.isArray(profile.sourcedRegions)) ? profile.sourcedRegions : [],
      providers: (profile && Array.isArray(profile.sourcedProviders)) ? profile.sourcedProviders : [],
    };
    state.routing = createModelRouting({ areaProfile: profile, routingMap });
    // Map masks load lazily when the map view renders: base 110m first, then preload the next
    // level (50m), and fetch 10m only when the user zooms toward it. The Connect start page
    // has no map, so it requests no map masks at boot.
    state.mapData = { wide: {}, small: {} };
    state.mapsLoaded = false;
    // OpenRouter takes a management key only: drop a saved normal key and its data
    if (state.keys.openrouter && state.keys.openrouter.type === 'normal') {
      delete state.keys.openrouter;
      delete state.usage.openrouter;
      saveKeys();
      saveUsage();
    }
    // drop a saved area that the engine does not know
    if (state.location.area && !areas.some((a) => a.id === state.location.area) && !hasCoords()) state.location.area = '';
    // A plan or trial chosen on the sign-in page waits here until checkout or trial start.
    const pending = loadPendingCheckout();
    if (pending) {
      if (!account.signedIn) {
        clearPendingCheckout();
      } else if (pending.kind === 'trial') {
        clearPendingCheckout();
        startTrialFlow();
      } else if (pending.kind === 'plan') {
        clearPendingCheckout();
        state.checkout = { kind: 'plan', plan: pending.plan };
        state.checkoutError = '';
        saveCheckoutDraft(state.checkout);
        if (activeRoute().path !== 'checkout') history.replaceState(null, '', '#/checkout');
      }
    }
    if (!pending) {
      if (activeRoute().path === 'checkout') {
        const draft = loadCheckoutDraft();
        if (draft) { state.checkout = draft; state.checkoutError = ''; }
      } else {
        saveCheckoutDraft(null);
      }
    }
    await render();
    window.__kleenBootDone = true;
    if (window.__kleenBootTimer) clearTimeout(window.__kleenBootTimer);
    booted = true;
    if (state.readOnly && !state.storageNotice) { state.storageNotice = STORAGE_MSG.write; render({ keepFocus: true }); }
    consumeFocusReturn();
    // Saved coordinates resolve after first paint; this loads the rest of the engine data only for visitors with a saved point.
    if (hasCoords()) {
      engine.resolveLocation({ lat: state.location.lat, lon: state.location.lon }).then((res) => {
        state.locResolved = res;
        if (activeRoute().path === '' && !state.geoBusy) render({ keepFocus: true });
      }).catch(() => { state.locResolved = null; });
    }
  } catch (e) {
    console.error('Kleen boot failed', e);
    app.innerHTML = `<section class="panel"><p class="err" role="alert">Kleen could not load its data files. Check your connection, then try again.</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" onclick="location.reload()">Retry</button><a class="btn btn-secondary" href="/mockup/">Open the public site</a></p></section>`;
  }
}
initSideTips();
applySidebarState();
boot();

/* Live total for the Carbon buy panel */
app.addEventListener('input', (e) => { if (e.target && e.target.id === 'cr-tonnes') updateCarbonTotal(); });
app.addEventListener('change', (e) => { if (e.target && (e.target.id === 'cr-portfolio' || e.target.id === 'cr-tonnes')) updateCarbonTotal(); });
