// Kleen UI. Static, no framework. Calls the engine through app/engine.js only.
import * as engine from './engine.js';
import { fmtRange, fmtMidOnly, fmtRangeOnly, sig, fmtTokens, fmtInt, fmtPct, fmtUSD, esc, todayISO, addDays, daysBetween, minISO, maxISO, isValidISO } from './format.js';
import { fetchProvider, ProviderError } from './providers.js';
import { MAP_DIMS, MAP_LEVELS, renderMapSection, layoutMap, attachMap, resetMapView } from './map.js';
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
import { checkPair, TOKEN_MSG } from './tokens.js';
import { withBase, signinHref, rememberFocusReturn, consumeFocusReturn } from '../src/base.js';
import { buildExportJson, buildExportCsv, exportFileName, loadLastExport, saveLastExport } from './export.js';
import { addReceipt, findReceipt, downloadReceiptFile, validateCard, cardDigits } from './receipts.js';
import {
  loadInbox, saveInbox, inboxAdd, inboxRemoveKey, inboxRead, inboxReadAll, inboxUnread, INBOX_SENTENCE,
} from './inbox.js';
import {
  viewDashboard, viewIntegrations, viewCarbon, viewTeam, viewBilling, viewCheckout, viewSettings, viewInbox,
} from './pages.js';
import { viewWrapped, initWrapped } from './wrapped.js';
import { initOnboarding, maybeAutoStartOnboarding, openOnboarding, registerSignInEvent, clearOnboardingPending } from './onboarding.js';
import { CONFIDENCE_LABEL, CONFIDENCE_RAISED_NOTE, RANGE_MULTIPLIERS } from '../src/constants.js';

// ------------------------------------------------------------------ icons
const ICON = {
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9"/><path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  chevronUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 20h18L12 4Z"/><path d="M12 10v4"/><path d="M12 17h.01"/></svg>',
  results: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M7.5 16.5V11"/><path d="M12 16.5V6"/><path d="M16.5 16.5V9"/></svg>',
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
  connect: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3.5v4M15 3.5v4"/><path d="M6 7.5h12v3.2a6 6 0 0 1-12 0V7.5Z"/><path d="M12 16.8v3.7"/></svg>',
  integrations: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 13.5v6M13.5 16.5h6"/></svg>',
  carbon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 19.5C4.5 11 10 5 20 4.5c.5 9.5-4.5 15-13 15Z"/><path d="M4.5 19.5 14 10"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13.5 6.4 5.5h11.2L20 13.5v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4Z"/><path d="M4 13.5h4.4l1.2 2.5h4.8l1.2-2.5H20"/></svg>',
  team: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M16 5.6a3 3 0 0 1 0 5.8"/><path d="M17.2 14.6a4.6 4.6 0 0 1 3.3 4.4"/></svg>',
  billing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M7 14.5h3.5"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h8M17 8h2M5 16h2M11 16h8"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/></svg>',
  sidebar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/><path d="m16 9-2.5 3 2.5 3"/></svg>',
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
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage full or blocked */ }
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
  confirmClear: false,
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
  sources: {},
  meta: null,
  mapData: null,
  mapsLoaded: false,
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
let account = loadAccount();
const firstSignIn = takeSignInEvent();
saveAccount(account);
if (firstSignIn) noteSignInEvent(firstSignIn);
if (firstSignIn) registerSignInEvent(firstSignIn);

// ------------------------------------------------------------------ inbox events
function trialOfferNotice() {
  const days = PLAN_RULES.trial.trialDays || 14;
  return {
    key: 'trial-offer',
    kind: 'trial',
    title: `You have a ${days} day Trial available`,
    text: `Start it for ${days} days of Personal: full history, exports and provider keys kept in this browser.`,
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
      action: { label: 'See Billing', href: '#/billing' },
    };
  }
  const rules = PLAN_RULES[targetId] || PLAN_RULES.free;
  return {
    kind: 'plan',
    title: `Plan changed to ${rules.name}`,
    text: `You are on ${rules.name}. ${rules.price}.`,
    action: { label: 'See Billing', href: '#/billing' },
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
      ? 'You are on Free. Your data stays in this browser.'
      : ev.plan === 'trial'
        ? `You are on Trial. ${trialDaysLeft(account)} days of Personal features are unlocked.`
        : `You are on ${rules.name}. ${rules.price}.`;
    if (inboxAdd(store, {
      key: 'welcome',
      kind: 'welcome',
      title: 'Welcome to Kleen',
      text: welcomeText,
      action: ev.plan === 'free' ? { label: 'Open the calculator', href: '#/' } : { label: 'See Billing', href: '#/billing' },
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
  chainPanel: (c, g, r) => chainPanel(c, g, r),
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
  const meta = [fig.year ? String(fig.year) : '', fig.source || ''].filter(Boolean).join(', ');
  return `${esc(fmtNum(fig.value))}${unit ? ' ' + esc(unit) : ''}${meta ? ` (${esc(meta)})` : ''}${factorTagHtml(fig)}`;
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
    const n = res && res.nearest && res.nearest[0];
    if (n) return `Near ${n.site} (${fmtKm(n.distanceKm)})`;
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
    state.locResolved = res;
    state.location = {
      country: (ur && ur.countryCode) || (n && n.countryCode) || state.location.country,
      area: n ? n.areaId : state.location.area,
      lat: la,
      lon: lo,
      source,
      place: userRegionLabel(res) || (n ? n.site : ''),
    };
    state.geoMsg = '';
    state.locPromptDismissed = true;
    if (n) state.selectedCenter = n.areaId;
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
  if (n) {
    rows.push(`<div class="lr-line"><span class="lr-k">Nearest region</span><span class="lr-v">${esc(n.region || n.site)} · ${esc(n.country)}</span></div>`);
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
  const note = p
    ? 'Nearest sites and the provider answer come from the engine area profile coordinates. Deterministic, not a measured request route.'
    : 'Nearest from area profile coordinates. Not a provider routing report.';
  return `<div class="loc-resolved" role="status">
      ${rows.join('')}
      <div class="lr-note">${pill('estimated', 'Estimated', 'hollow')}<span>${esc(note)}</span></div>
    </div>`;
}

function savePeriod() { saveLS(LS.period, state.period); }
function saveKeys() { saveLS(LS.keys, state.keys); }
function saveUsage() { saveLS(LS.usage, state.usage); }
function saveManual() { saveLS(LS.manual, state.manual); }
function saveLocation() { saveLS(LS.location, state.location); }
function saveDash() { saveLS(LS.dash, state.dash); }
function saveTeam() { saveLS(LS.team, state.team); }
function saveIntegrations() { saveLS(LS.integrations, state.integrations); }
function saveCredits() { saveLS(LS.credits, state.credits); }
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
    hint: 'Admin key, starts with sk-admin-. Needs usage read access.',
    connected: 'Usage by model and day, and spend.',
    placeholder: 'sk-admin-…',
  },
  anthropic: {
    name: 'Anthropic',
    prefix: 'sk-ant-admin',
    hint: 'Console Admin key (sk-ant-admin...). Workspace keys do not work.',
    connected: 'Usage and cost by model and day.',
    placeholder: 'sk-ant-admin…',
  },
  openrouter: {
    name: 'OpenRouter',
    prefix: 'sk-or-v1-',
    hint: 'Management key (sk-or-v1-...). Reads tokens and spend by model and day. Normal keys are not supported.',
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
  if (!modelId) { state.manualError = 'Choose a model from the list.'; render(keepAdd); return; }
  // One set of token rules for the app, the landing demo and the API preview.
  const pair = checkPair(inputRaw, outputRaw);
  if (pair.error) { state.manualError = pair.error; render(keepAdd); return; }
  const inputTokens = pair.input;
  const outputTokens = pair.output;
  if (!isValidISO(from) || !isValidISO(to)) { state.manualError = 'Pick a From and To date.'; render(keepAdd); return; }
  if (from > to) { state.manualError = 'From must be on or before To.'; render(keepAdd); return; }
  const isCustom = modelId === CUSTOM_MODEL.id;
  let customRate = null;
  if (isCustom) {
    if (state.rateSplit) {
      const rin = Number(f['m-rate-in']);
      const rout = Number(f['m-rate-out']);
      if (f['m-rate-in'] === undefined || f['m-rate-in'] === '' || f['m-rate-out'] === undefined || f['m-rate-out'] === '' || !Number.isFinite(rin) || !Number.isFinite(rout) || rin < 0 || rout < 0) {
        state.manualError = 'Enter input and output rates in Wh per 1k tokens (0 or more).'; render(keepAdd); return;
      }
      customRate = { inputWhPer1k: rin, outputWhPer1k: rout };
    } else {
      const r = Number(f['m-rate']);
      if (f['m-rate'] === undefined || f['m-rate'] === '' || !Number.isFinite(r) || r < 0) {
        state.manualError = 'Enter a rate in Wh per 1k tokens (0 or more).'; render(keepAdd); return;
      }
      customRate = { inputWhPer1k: r, outputWhPer1k: r };
    }
  }
  state.manual.push({
    id: `m-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    provider, model: isCustom ? 'Custom rate' : modelId,
    ...(customRate ? { customRate } : {}),
    inputTokens,
    outputTokens,
    from, to,
  });
  state.manualNote = pair.notes.join(' ');
  saveManual();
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
    const isCustom = group.dataset.group === 'custom';
    group.querySelectorAll('.combo-opt').forEach((opt) => {
      const hit = isCustom || !s || (opt.dataset.search || '').includes(s);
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
  closeModelList(input);
  if (input) input.focus();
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
    if (!keySupport) keyPath = `<span class="hint">No key reader for ${esc(pname)}. Enter tokens by hand.</span>`;
    else if (!apiAllowed) keyPath = `<a class="btn btn-secondary btn-sm" href="#/billing">See Personal plans</a>`;
    else keyPath = `<button type="button" class="btn btn-secondary btn-sm" data-action="goto-key" data-id="${pid}"${editor ? '' : ' disabled aria-disabled="true"'}>Paste a key</button>`;
    return `<section class="panel prov-card" aria-label="${esc(pname)}" data-status="${status}">
      <div class="title-row"><h2 class="panel-title">${esc(pname)}</h2><span class="pill ${pillCls}">${pillLbl}</span></div>
      <p class="hint">${keySupport ? (apiAllowed ? 'Paste a provider key that stays in this browser, or enter tokens by hand.' : 'Provider key input unlocks on Trial and above. Enter tokens by hand on Free.') : 'Enter tokens by hand. Kleen has no key reader for this provider.'}</p>
      <div class="prov-actions mt12">
        <button type="button" class="btn btn-secondary btn-sm" data-action="manual-for-provider" data-provider="${pid}"${editor ? '' : ' disabled aria-disabled="true"'}>Enter tokens by hand</button>
        ${keyPath}
      </div>
    </section>`;
  }).join('');
  const panels = cfgOrder.map((id) => {
    const cfg = PROVIDER_CFG[id];
    if (!apiAllowed) {
      return `<section class="panel key-panel lock-box" aria-label="${esc(cfg.name)} key locked">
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

    return `<section class="panel key-panel" aria-label="${esc(cfg.name)} key">
      <div class="title-row"><h2 class="panel-title">${esc(cfg.name)}</h2>${statusPill}</div>
      <p class="hint">${esc(cfg.hint)}</p>
      <div class="key-form">
        <div class="input-wrap">
          <input class="input ${err ? 'invalid' : ''}" id="key-input-${id}" data-draft="${id}" type="${show ? 'text' : 'password'}" value="${esc(show ? val : val)}" placeholder="${esc(cfg.placeholder)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(cfg.name)} key" ${busy ? 'disabled' : ''}>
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
  const modelOptions = MODEL_GROUPS.map((g) => `<div class="combo-group" data-group="${esc(g.id)}" role="group" aria-labelledby="mg-${esc(g.id)}">
      <div class="combo-group-label" id="mg-${esc(g.id)}" role="presentation">${esc(g.label)}</div>
      ${g.models.map((m, i) => `<div class="combo-opt" id="mo-${esc(g.id)}-${i}" role="option" data-action="pick-model" data-model-id="${esc(m.id)}" data-search="${esc((m.name + ' ' + g.label).toLowerCase())}" aria-selected="${selModelId === m.id ? 'true' : 'false'}"><span class="co-name">${esc(m.name)}</span></div>`).join('')}
    </div>`).join('') + `<div class="combo-group" data-group="custom" role="group" aria-labelledby="mg-custom">
      <div class="combo-group-label" id="mg-custom" role="presentation">Custom</div>
      <div class="combo-opt" id="mo-custom" role="option" data-action="pick-model" data-model-id="${CUSTOM_MODEL.id}" data-search="custom rate" aria-selected="${selModelId === CUSTOM_MODEL.id ? 'true' : 'false'}"><span class="co-name">Custom rate</span><span class="co-sub">Enter Wh per 1k tokens</span></div>
    </div>`;
  const isCustomSel = selModelId === CUSTOM_MODEL.id;
  const manualForm = `<div class="manual-form">
    <label><span class="field-label">Provider</span><select class="input" id="m-provider" data-field="m-provider">${provOpts}</select></label>
    <div class="combo-field">
      <label for="m-model"><span class="field-label">Model</span></label>
      <div class="combo-control">
        <input class="combo-input" id="m-model" type="text" role="combobox" aria-expanded="false" aria-controls="m-model-listbox" aria-autocomplete="list" aria-haspopup="listbox" autocomplete="off" spellcheck="false" placeholder="Search models or providers" value="${esc(modelValue)}">
        <span class="combo-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
      </div>
      <div class="combo-list" id="m-model-listbox" role="listbox" aria-label="Models" hidden>${modelOptions}</div>
    </div>
    <span class="hide-sm"></span>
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
    <label><span class="field-label">Input tokens</span><input class="input mono" id="m-in" data-field="m-in" type="number" min="0" max="1000000000000" step="any" inputmode="numeric" placeholder="5000" value="${esc(f['m-in'] || '')}"></label>
    <label><span class="field-label">Output tokens</span><input class="input mono" id="m-out" data-field="m-out" type="number" min="0" max="1000000000000" step="any" inputmode="numeric" placeholder="40000" value="${esc(f['m-out'] || '')}"></label>
    <span class="hide-sm"></span>
    <label><span class="field-label">From</span><input class="input" id="m-from" data-field="m-from" type="date" value="${esc(f['m-from'] || addDays(today, -29))}" max="${today}"></label>
    <label><span class="field-label">To</span><input class="input" id="m-to" data-field="m-to" type="date" value="${esc(f['m-to'] || today)}" max="${today}"></label>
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
      <h1>Connect your AI use</h1>
      <p class="lead">See the energy, water and CO2 behind your AI use, with a range for each number.</p>
      <p class="fine">Your key stays in this browser. It goes only to the provider it belongs to, not to Kleen.</p>
    </div>
    ${roleNote(account) ? `<section class="panel role-banner" aria-label="Role limits"><p class="hint">${esc(roleNote(account))}</p></section>` : ''}

    <section aria-label="Providers">
      <div class="panel-head"><h2 class="section-title">Providers</h2><span class="pill pill-optional">${esc(planRules(account).name)}</span></div>
      <p class="hint">Two paths per provider: paste a key that stays in this browser, or enter tokens by hand. Status shows connected, manual or not connected.</p>
      <p class="hint mt8">Key reading works only with admin or management keys from OpenAI, Anthropic and OpenRouter. The key stays in this browser, and the browser calls the provider directly, so a provider may block the call. Manual entry works for every provider.</p>
      <div class="card-grid mt12">${providerCards}</div>
    </section>

    <section class="stack" aria-label="Period">
      ${periodBar('c-')}
      <p class="hint">The period filters results only.</p>
    </section>

    <section class="stack" aria-label="Provider keys">
      ${panels}
    </section>

    <section class="panel" id="manual" aria-label="Manual entry">
      <div class="panel-head"><h2 class="section-title">Manual entry</h2></div>
      <p class="hint">No key? Enter tokens you already know. A row that overlaps the period only in part is scaled by days.</p>
      <div class="mt12">${manualForm}</div>
      ${manualTable}
    </section>

    <section class="panel" aria-label="Location">
      <div class="panel-head"><h2 class="section-title">Where are you?</h2><span class="pill pill-optional">Optional</span></div>
      <p class="hint">Used only to choose the nearest region on the map. Kept in this browser. Use the browser location, drop a pin on the map, or pick a country and area.</p>
      <div class="mt12">${locationControls()}</div>
      <div class="mt12">${locationFields()}</div>
    </section>

    ${see}

    <p class="hint">Keys are stored unencrypted in this browser on this device. Use Delete saved key on a shared device.</p>
  </div>`;
}

// ------------------------------------------------------------------ Results helpers
function kvRow(label, value, extra = '') {
  return `<div class="kv"><span class="k">${label}${extra}</span><span class="v">${value}</span></div>`;
}

function breakdownPanel(result) {
  const mode = state.breakdown;
  let items;
  let nameOf;
  if (mode === 'provider') {
    items = [...result.byProvider].sort((a, b) => b.tokens - a.tokens);
    nameOf = (x) => providerName(x.provider);
  } else if (mode === 'month') {
    items = [...result.byMonth].sort((a, b) => (a.month < b.month ? 1 : -1));
    nameOf = (x) => x.month;
  } else {
    items = [...result.byModel].sort((a, b) => b.tokens - a.tokens);
    nameOf = (x) => x.model;
  }
  const rowsHtml = items.map((x) => {
    const e = fmtRange(x.energy, 'energy');
    const w = fmtRange(x.water, 'water');
    const c = fmtRange(x.co2, 'co2');
    return `<tr>
      <td><span class="model-name">${esc(nameOf(x))}</span>${mode === 'model' ? `<span class="sub hide-mid">${esc(providerName(x.provider))}</span>` : ''}</td>
      <td class="r num">${fmtTokens(x.tokens)}</td>
      <td class="r num">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></td>
    </tr>`;
  }).join('');
  const cards = items.map((x) => {
    const e = fmtRange(x.energy, 'energy');
    const w = fmtRange(x.water, 'water');
    const c = fmtRange(x.co2, 'co2');
    return `<div class="card-sm">
      <div class="c-top"><span class="c-name">${esc(nameOf(x))}</span><span class="num muted">${fmtTokens(x.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${e.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${w.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${c.mid}</span></div>
        <div class="c-pair"><span>Range</span><span class="v">${e.range}</span></div>
      </div>
    </div>`;
  }).join('');

  return `<section class="panel" aria-label="Breakdown">
    <div class="panel-head">
      <h2 class="section-title">Breakdown</h2>
      <div class="seg" role="group" aria-label="Breakdown by">
        <button type="button" data-action="set-breakdown" data-value="model" aria-pressed="${mode === 'model'}">By model</button>
        <button type="button" data-action="set-breakdown" data-value="provider" aria-pressed="${mode === 'provider'}">By provider</button>
        <button type="button" data-action="set-breakdown" data-value="month" aria-pressed="${mode === 'month'}">By month</button>
      </div>
    </div>
    ${items.length === 0 ? `<p class="hint">No breakdown for this period.</p>` : `<div class="table-wrap responsive">
      <table class="table">
        <caption class="sr-only">Usage breakdown by ${esc(mode)}</caption>
        <thead><tr><th scope="col">Name</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="cards-sm">${cards}</div>
    </div>`}
  </section>`;
}

// ------------------------------------------------------------------ map
function project(lat, lon, cols, rows) {
  const lonN = Math.max(-180, Math.min(180, lon));
  const latN = Math.max(-58, Math.min(78, lat));
  return {
    col: Math.round((lonN + 180) / 360 * (cols - 1)),
    row: Math.round((78 - latN) / 136 * (rows - 1)),
  };
}
function glyphFor(share) {
  if (share < 0.05) return 'o';
  if (share < 0.2) return 'O';
  if (share < 0.5) return '@';
  return '#';
}

function buildPinGroups(centers, cols, rows, wide) {
  const groups = [];
  for (const c of centers) {
    if (c.lat == null || c.lon == null) continue;
    const { col, row } = project(c.lat, c.lon, cols, rows);
    let g = groups.find((x) => (wide ? (x.col === col && x.row === row) : (Math.abs(x.col - col) <= 1 && Math.abs(x.row - row) <= 1)));
    if (!g) {
      g = { id: '', col, row, centers: [], share: 0, confidenceGrade: 'high' };
      groups.push(g);
    }
    g.centers.push(c);
    g.share += c.share;
    g.confidenceGrade = lowerConf(g.confidenceGrade, gradeOf(c));
  }
  for (const g of groups) {
    g.centers.sort((a, b) => b.share - a.share);
    g.id = g.centers.map((c) => c.id).join('+');
  }
  return groups.sort((a, b) => b.share - a.share);
}

function bresenham(c0, r0, c1, r1) {
  const pts = [];
  let dc = Math.abs(c1 - c0), dr = Math.abs(r1 - r0);
  let sc = c0 < c1 ? 1 : -1, sr = r0 < r1 ? 1 : -1;
  let err = dc - dr;
  let c = c0, r = r0;
  for (let i = 0; i < 500; i++) {
    pts.push([c, r]);
    if (c === c1 && r === r1) break;
    const e2 = 2 * err;
    if (e2 > -dr) { err -= dr; c += sc; }
    if (e2 < dc) { err += dc; r += sr; }
  }
  return pts;
}

function pinAriaLabel(group) {
  const pct = Math.round(group.share * 100);
  if (group.centers.length === 1) {
    const c = group.centers[0];
    return `${c.name}, ${c.country}, ${pct} percent of tokens, confidence ${CONFIDENCE_LABEL}`;
  }
  const names = group.centers.map((c) => c.name);
  const joined = names.length === 2 ? `${names[0]} and ${names[1]}` : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
  return `${joined}, ${pct} percent of tokens, confidence ${CONFIDENCE_LABEL}`;
}

function mapSection(result) {
  const wide = state.isWide;
  const cols = wide ? 64 : 32;
  const rows = wide ? 26 : 13;
  const landText = state.mapData ? (wide ? state.mapData.wide : state.mapData.small) : null;
  const land = landText ? landText.replace(/\n$/, '').split('\n').map((l) => l.padEnd(cols, ' ').slice(0, cols)) : [];
  while (land.length < rows) land.push(' '.repeat(cols));

  const groups = buildPinGroups(result.centers, cols, rows, wide);
  let selCenter = result.centers.find((c) => c.id === state.selectedCenter) || null;
  const selGroup = selCenter ? groups.find((g) => g.centers.some((c) => c.id === selCenter.id)) || null : null;

  // land + pins text layer
  const canvas = land.map((l) => l.split(''));
  for (const g of groups) {
    if (canvas[g.row] && canvas[g.row][g.col] !== undefined) canvas[g.row][g.col] = glyphFor(g.share);
  }
  const canvasText = canvas.map((r) => r.join('')).join('\n');

  // route overlay
  let overlayHtml = '';
  if (selCenter && selCenter.areaLat != null && selCenter.areaLon != null && selGroup) {
    const a = project(selCenter.areaLat, selCenter.areaLon, cols, rows);
    const t = { col: selGroup.col, row: selGroup.row };
    const ov = Array.from({ length: rows }, () => Array(cols).fill(' '));
    if (ov[a.row]) ov[a.row][a.col] = 'x';
    const drawLine = wide || (a.col === t.col || a.row === t.row);
    if (drawLine) {
      for (const [c, r] of bresenham(a.col, a.row, t.col, t.row)) {
        if ((c === a.col && r === a.row) || (c === t.col && r === t.row)) continue;
        if (ov[r] && ov[r][c] === ' ') ov[r][c] = ':';
      }
    }
    overlayHtml = `<pre class="map-route" aria-hidden="true">${ov.map((r) => r.map((ch) => (ch === 'x' ? '<span class="x">x</span>' : ch === ':' ? ':' : ' ')).join('')).join('\n')}</pre>`;
  }

  const pinsHtml = groups.map((g) => {
    const selected = selGroup && g.id === selGroup.id;
    const g2 = glyphFor(g.share);
    return `<button type="button" class="map-pin conf-${gradeOf(g)}" id="pin-${esc(g.id)}" data-action="select-pin" data-group="${esc(g.id)}" data-center="${esc(g.centers[0].id)}" data-focus="pin-${esc(g.id)}" style="--col:${g.col};--row:${g.row}" aria-pressed="${selected ? 'true' : 'false'}" aria-label="${esc(pinAriaLabel(g))}"><span class="pin-glyph" aria-hidden="true">${g2}</span></button>`;
  }).join('');

  const stage = `<div class="map-stage" role="group" aria-label="World map with data center pins">
      <pre aria-hidden="true">${esc(canvasText)}</pre>
      ${overlayHtml}
      ${pinsHtml}
    </div>`;

  // legend
  const legend = `<div class="legend" aria-label="Map legend">
    <div class="legend-row">
      <span class="lg"><span class="glyph">o</span> under 5%</span>
      <span class="lg"><span class="glyph">O</span> 5–20%</span>
      <span class="lg"><span class="glyph">@</span> 20–50%</span>
      <span class="lg"><span class="glyph">#</span> 50% or more</span>
    </div>
    <div class="legend-row">
      <span class="lg"><span class="glyph bold">O</span> Bold = more site data</span>
      <span class="lg"><span class="glyph">O</span> Normal = partial site data</span>
      <span class="lg"><span class="glyph dim">O</span> Dim = fallback data</span>
      <span class="lg"><span class="glyph x">x</span> you</span>
      <span class="lg"><span class="glyph colon">:</span> route</span>
    </div>
  </div>`;

  const gridEmpty = result.centers.length === 0
    ? `<p class="centers-empty">No data center matches these models and location.</p>`
    : stage + legend;

  // panel
  let panel;
  if (!selCenter || !selGroup) {
    panel = `<div class="chain-panel" aria-live="polite" aria-label="Selected data center"><p class="empty">Select a pin, or a row in the grid, to see its chain and numbers.</p></div>`;
  } else {
    panel = chainPanel(selCenter, selGroup, result);
  }

  // location prompt
  let prompt = '';
  if (result.areaUnknown && !state.locPromptDismissed) {
    prompt = `<div class="loc-prompt">
      <span class="grow">Add your location to sharpen the map.</span>
      ${state.locFormOpen ? `${locationFields()}<button type="button" class="btn btn-secondary btn-sm" data-action="close-inline-location">Close</button>` : `<button type="button" class="btn btn-secondary btn-sm" data-action="open-inline-location">Add location</button>`}
      <button type="button" class="btn btn-quiet btn-sm" data-action="dismiss-location">Dismiss</button>
    </div>`;
  }

  // pin list
  const pinList = result.centers.length ? `<div class="pin-list" aria-label="Data centers on the map">
    ${result.centers.map((c) => {
      const selected = state.selectedCenter === c.id;
      const g2 = glyphFor(c.share);
      const cg = gradeOf(c);
      const gcls = cg === 'high' ? 'bold' : cg === 'low' ? 'under' : '';
      return `<button type="button" class="pin-row conf-${cg}" data-action="select-center" data-center="${esc(c.id)}" data-focus="row-c-${esc(c.id)}" aria-pressed="${selected ? 'true' : 'false'}">
        <span class="g ${gcls}" aria-hidden="true">${g2}</span>
        <span class="pc-name">${esc(c.name)}</span>
        <span class="pc-region">${esc(c.region || c.country)} · ${fmtPct(c.share)}</span>
        <span class="pc-share">${fmtPct(c.share)}</span>
        <span class="pill-cell">${confPill(c.confidence)}</span>
      </button>`;
    }).join('')}
  </div>` : '';

  return `<section aria-label="Routing map">
    <h2 class="section-title">Where it runs</h2>
    <p class="hint mt8">Each pin is a data center the engine routes your use to. Select a pin to see its chain and numbers.</p>
    <div class="map-layout mt12">
      <div class="map-main">
        <div class="map-stage-wrap">${result.centers.length ? stage : ''}</div>
        ${result.centers.length === 0 ? `<p class="centers-empty">No data center matches these models and location.</p>` : legend}
        ${pinList}
      </div>
      <div class="map-side">
        ${prompt}
        ${panel}
      </div>
    </div>
  </section>`;
}

function chainPanel(c, group, result) {
  const sources = state.sources || {};
  const pueHtml = c.profile && c.profile.pue ? factorValueHtml(c.profile.pue) : 'not published';
  const wueHtml = c.profile && c.profile.wue ? factorValueHtml(c.profile.wue) : 'not published';
  const gcHtml = c.profile && c.profile.gridCarbon ? factorValueHtml(c.profile.gridCarbon, 'g/kWh') : 'not published';
  const gwHtml = c.profile && c.profile.gridWater ? factorValueHtml(c.profile.gridWater, 'L/kWh') : 'not published';
  const swInfo = siteWaterInfo(c.siteWater);
  const seInfo = siteEnergyInfo(c.siteEnergy);
  const swHtml = swInfo
    ? `<span title="${esc(swInfo.title)}">${esc(swInfo.label)}</span> (${esc(swInfo.meta)})`
    : '<span class="dim">not published</span>';
  const seHtml = seInfo ? `${esc(seInfo.label)} (${esc(seInfo.meta)})` : '<span class="dim">not published</span>';
  const provHtml = providerChainHtml();
  const areaLabel = (hasCoords() && state.locResolved && (userRegionLabel(state.locResolved) || placeText())) || (c.areaLabel || (c.paths[0] && c.paths[0].area && c.paths[0].area.label) || placeText() || 'Unknown area');
  const locSource = state.location.source === 'gps' ? 'browser location' : state.location.source === 'pin' ? 'map pin' : (state.location.area ? 'area set' : '');

  const e = fmtRange(c.energy, 'energy');
  const w = fmtRange(c.water, 'water');
  const co2 = fmtRange(c.co2, 'co2');

  const pathRows = c.paths.map((p) => `<div class="path-row">
      <span class="pm">${esc(p.model)}</span>
      <span class="pa">${esc(p.area.label)}</span>
      <span class="ps">${fmtPct(p.share)}</span>
      <span class="pc">${fmtRange(p.co2, 'co2').mid}</span>
    </div>`).join('');

  const srcRows = c.sources.map((s) => {
    const info = sources[s.id] || {};
    const url = info.url ? ` href="${esc(info.url)}"` : '';
    return `<div class="src-item">${ICON.external}<a${url} target="_blank" rel="noopener noreferrer">${esc(info.publisher || s.publisher || '')} — ${esc(info.title || s.label)} — ${esc(info.date || s.date || '')}</a></div>`;
  }).join('');

  const groupNote = group.centers.length > 1
    ? `<p class="chain-note">This pin groups ${group.centers.length} centers: ${esc(group.centers.map((x) => x.name).join(', '))}. Showing ${esc(c.name)}.</p>`
    : '';

  const tokensText = `${fmtTokens(c.tokens.mid)} tokens`;

  return `<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${esc(c.name)}</h3>
        <span class="sub">${esc(c.operator)} · ${esc(c.region || c.country)} · ${esc(c.country)}</span>
      </div>
      ${confPill(c.confidence)}
    </div>
    ${groupNote}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${esc(areaLabel)}${locSource ? ` <span class="dim">· ${esc(locSource)}</span>` : ''}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${esc(c.region ? `${c.region}, ${c.country}` : c.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${esc(c.name)} · ${esc(c.operator)}</span></div>
        ${provHtml ? `<div class="chain-line"><span class="cl">Provider</span><span class="cv">${provHtml}</span></div>` : ''}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${swHtml}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${seHtml}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${pueHtml} · WUE ${wueHtml}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${gcHtml} · water ${gwHtml}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
      <p class="chain-note">Site water and site energy are shown only where the operator reports them. PUE, WUE and grid factors come from the area profile row; proxies and fallbacks carry their row name. Per-request figure = yearly reported total ÷ requests served per year, which is not published.</p>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${estimatedPill()}</span><span class="v"><span class="mid">${fmtPct(c.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${tokensText}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${e.mid}</span><span class="rng">${e.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${w.mid}</span><span class="rng">${w.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${co2.mid}</span><span class="rng">${co2.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${pathRows}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${srcRows || '<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`;
}

// ------------------------------------------------------------------ routing grid
const SORT_GET = {
  model: (g) => `${g.model} ${g.provider}`.toLowerCase(),
  area: (g) => (g.area.label || '').toLowerCase(),
  region: (g) => (g.region.name || '').toLowerCase(),
  center: (g) => (g.center.name || '').toLowerCase(),
  share: (g) => g.share,
  energy: (g) => g.energy.mid,
  water: (g) => g.water.mid,
  co2: (g) => g.co2.mid,
  confidence: (g) => ({ low: 0, medium: 1, high: 2 }[gradeOf(g)] ?? 0),
};

function gridTagsHtml(g) {
  const tags = [];
  if (g.assumedShare) tags.push({ kind: 'assumed', field: 'Share', from: 'OpenRouter host share' });
  for (const t of (g.tags || [])) tags.push(t);
  if (!tags.length) return '';
  const wordOf = (t) => (t.kind === 'proxy' ? 'Proxy' : t.kind === 'fallback' ? 'Fallback' : 'Assumed');
  const textOf = (t) => `${wordOf(t)} ${t.field}: ${t.from}`;
  const each = (t) => {
    const name = t.kind === 'assumed' ? t.from : `${t.field}: ${t.from}`;
    return `<span class="tagline"><span class="pill pill-optional tag-pill">${wordOf(t)}</span><span class="from-name">${esc(name)}</span></span>`;
  };
  const shown = tags.slice(0, 2);
  const rest = tags.slice(2);
  const more = rest.length ? `<span class="tagline dim" title="${esc(rest.map(textOf).join('; '))}">+${rest.length} more</span>` : '';
  return `<span class="row-tags">${shown.map(each).join('')}${more}</span>`;
}

function sortGrid(grid) {
  const { key, dir } = state.sort;
  const get = SORT_GET[key] || SORT_GET.energy;
  const sign = dir === 'asc' ? 1 : -1;
  const groupBy = state.groupBy;
  const groupOf = (g) => (groupBy === 'center' ? `${g.center.name}|${g.center.id}` : `${g.model}|${g.provider}`);
  return [...grid].sort((a, b) => {
    const ga = groupOf(a), gb = groupOf(b);
    if (ga !== gb) return ga < gb ? -1 : 1;
    const va = get(a), vb = get(b);
    if (va < vb) return -sign;
    if (va > vb) return sign;
    return 0;
  });
}

function routingGridSection(result) {
  const sorted = sortGrid(result.grid);
  const wide = state.isWide;
  const groupBy = state.groupBy;
  const isSel = (g) => state.selectedCenter === g.center.id;
  const centerCount = new Set(result.grid.map((g) => g.center.id)).size;

  const sortBtn = (key, label, right = false) => {
    const active = state.sort.key === key;
    const icon = active ? (state.sort.dir === 'asc' ? ICON.chevronUp : ICON.chevronDown) : ICON.chevronDown;
    return `<button type="button" class="sortbtn" data-action="sort" data-key="${key}" aria-pressed="${active}" aria-label="Sort by ${esc(label)}">${esc(label)}${icon}</button>`;
  };

  const head = `<tr>
    <th scope="col">${sortBtn('model', 'Model')}</th>
    <th scope="col">${sortBtn('area', 'Area')}</th>
    <th scope="col">${sortBtn('region', 'Region')}</th>
    <th scope="col">${sortBtn('center', 'Data center')}</th>
    <th scope="col" class="r">${sortBtn('share', 'Share')}</th>
    <th scope="col" class="r">${sortBtn('energy', 'Energy')}</th>
    <th scope="col" class="r">${sortBtn('water', 'Water')}</th>
    <th scope="col" class="r">${sortBtn('co2', 'CO2')}</th>
    <th scope="col">${sortBtn('confidence', 'Confidence')}</th>
  </tr>`;

  let prevGroup = null;
  const bodyRows = [];
  const cards = [];
  for (const g of sorted) {
    const gk = groupBy === 'center' ? `${g.center.name} · ${g.center.operator}` : `${g.model} · ${providerName(g.provider)}`;
    if (gk !== prevGroup) {
      prevGroup = gk;
      bodyRows.push(`<tr class="group-row"><td colspan="9">${esc(gk)}</td></tr>`);
      cards.push(`<div class="group-head">${esc(gk)}</div>`);
    }
    const e = fmtRange(g.energy, 'energy');
    const w = fmtRange(g.water, 'water');
    const c = fmtRange(g.co2, 'co2');
    const focus = `rg-${g.model}-${g.provider}-${g.center.id}`;
    const pressed = isSel(g);
    bodyRows.push(`<tr class="route-row" data-action="select-center" data-center="${esc(g.center.id)}" aria-pressed="${pressed ? 'true' : 'false'}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${esc(g.center.id)}" data-focus="${esc(focus)}" aria-label="${esc(`${g.model}, ${g.host ? g.host + ' via ' : ''}${g.center.name}, ${fmtPct(g.share)} of tokens, confidence ${CONFIDENCE_LABEL}`)}"><span class="model-name">${esc(g.model)}</span></button><span class="sub hide-mid">${esc(providerName(g.provider))}${g.host ? ` · ${esc(g.host)}` : ''}</span></td>
      <td>${esc(g.area.label)}</td>
      <td>${esc(g.region.name)}</td>
      <td>${esc(g.center.name)}<span class="sub hide-mid">${esc(g.center.operator)}</span></td>
      <td class="r num">${fmtPct(g.share)}</td>
      <td class="r num">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></td>
      <td>${confPill(g.confidence)}${gridTagsHtml(g)}</td>
    </tr>`);
    cards.push(`<button type="button" class="route-card" data-action="select-center" data-center="${esc(g.center.id)}" data-focus="${esc(focus)}" aria-pressed="${pressed ? 'true' : 'false'}">
      <span class="rc-top"><span class="rc-model">${esc(g.model)}</span>${confPill(g.confidence)}</span>
      <span class="rc-path">${esc(g.area.label)} → ${esc(g.region.name)} → ${esc(g.center.name)}</span>
      <span class="rc-nums"><span><span class="lbl">Share </span>${fmtPct(g.share)}</span><span><span class="lbl">CO2 </span>${c.mid}</span><span><span class="lbl">Water </span>${w.mid}</span></span>
      ${gridTagsHtml(g)}
    </button>`);
  }

  return `<section class="panel" aria-label="Every route">
    <div class="panel-head">
      <div>
        <h2 class="section-title">Every route</h2>
        <p class="hint mt8">${result.grid.length} rows · ${centerCount} data centers</p>
      </div>
      <div class="route-tools">
        <div class="seg" role="group" aria-label="Group rows">
          <button type="button" data-action="set-group" data-value="model" aria-pressed="${groupBy === 'model'}">Rows by model</button>
          <button type="button" data-action="set-group" data-value="center" aria-pressed="${groupBy === 'center'}">Rows by center</button>
        </div>
      </div>
    </div>
    <div class="table-wrap scroll" tabindex="0" role="region" aria-label="Every route table, scroll sideways if needed">
      <table class="rg-table">
        <caption class="sr-only">Every route</caption>
        <thead>${head}</thead>
        <tbody>${bodyRows.join('')}</tbody>
      </table>
      <div class="rg-cards">${cards.join('')}</div>
    </div>
  </section>`;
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

function doExport(kind) {
  if (!can(account, 'exports')) {
    state.exportStatus = exportGraceActive(account)
      ? `Exports are locked. Your last export is available on Billing until ${new Date(account.exportGraceUntil).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}.`
      : lockNote(account, 'exports').text;
    render({ keepFocus: true });
    return;
  }
  if (!currentResult) return;
  // Export the result on screen: its own period, totals, provider and sources.
  const ctx = currentExport || { result: currentResult, range: periodRange(), daysCovered: null, savedId: state.openResultId || null };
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
  state.exportStatus = `Saved ${name}.`;
  const store = loadInbox();
  inboxAdd(store, { kind: 'export', title: `Export ready · ${name}`, text: `Saved ${name} to your downloads.` });
  saveInbox(store);
  render({ keepFocus: true, focusSel: `[data-action="export"][data-kind="${kind}"]` });
}

function startTrialFlow() {
  if (!canChangePlan(account)) {
    state.flash = roleNote(account) || 'Only an owner can change the plan.';
    return false;
  }
  if (!account.signedIn) {
    savePendingCheckout({ kind: 'trial' });
    location.assign(signinHref('Trial', '/#/billing'));
    return false;
  }
  const now = Date.now();
  account = { ...account, plan: 'trial', signedIn: true, canceled: false, renewalAt: null, accessEnds: null, exportGraceUntil: null, trialStart: now, trialEnd: now + (PLAN_RULES.trial.trialDays || 14) * 86400000 };
  saveAccount(account);
  const store = loadInbox();
  inboxAdd(store, planNotice('trial', account));
  saveInbox(store);
  state.flash = 'Trial started. 14 days of Personal features are unlocked.';
  return true;
}

// ------------------------------------------------------------------ view: Results
function openRouterNormalView(extras) {
  const usage = typeof extras.usage === 'number' ? extras.usage : (typeof extras.spendUSD === 'number' ? extras.spendUSD : null);
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
  const money = (v) => fmtUSD(v);
  const reset = extras.limitReset ? ` · resets ${esc(extras.limitReset)}` : '';
  const limitLabel = num(extras.limit) != null ? `Credit limit on this key${reset}` : 'Credit limit on this key';
  const spendRows = [];
  spendRows.push(kvRow('All-time spend on this key', usage == null ? '—' : money(usage), measuredPill()));
  if (num(extras.usageMonthly) != null) spendRows.push(kvRow('This month', money(extras.usageMonthly), measuredPill()));
  if (num(extras.usageWeekly) != null) spendRows.push(kvRow('This week', money(extras.usageWeekly), measuredPill()));
  if (num(extras.usageDaily) != null) spendRows.push(kvRow('Today', money(extras.usageDaily), measuredPill()));
  if (num(extras.byokUsage) != null && extras.byokUsage > 0) spendRows.push(kvRow('BYOK spend on this key', money(extras.byokUsage), measuredPill()));
  if (num(extras.byokUsageMonthly) != null && extras.byokUsageMonthly > 0) spendRows.push(kvRow('BYOK this month', money(extras.byokUsageMonthly), measuredPill()));
  const limitText = num(extras.limit) != null ? money(extras.limit) : 'No limit set on this key';
  const remainingText = num(extras.limitRemaining) != null ? money(extras.limitRemaining) : 'No limit set on this key';
  const zeroLine = usage === 0
    ? `<p class="hint mt8">This key has no spend yet. Spend is $0.00, measured.</p>`
    : '';
  return `<div class="stack">
    <div class="page-head">
      <h1>Results</h1>
      <p class="lead">OpenRouter normal key: measured spend only.</p>
    </div>
    <section aria-label="Period">${periodBar('r-')}</section>
    <section class="panel" aria-label="OpenRouter normal key spend">
      <div class="panel-head"><h2 class="section-title">OpenRouter normal key</h2>${pill('connected', 'Connected', 'fill')}</div>
      <p class="hint">A normal key reads spend and key limits from OpenRouter. OpenRouter does not give token counts to a normal key, so Kleen cannot build token totals, energy, water, CO2 or the map from it.</p>
      <div class="mt12">
        ${spendRows.join('')}
        ${kvRow(limitLabel, limitText, pill('optional', 'Key limit', 'hollow'))}
        ${kvRow('Remaining on this key', remainingText)}
      </div>
      ${zeroLine}
      <div class="hairline mt12"></div>
      <h3 class="panel-title">Two ways forward</h3>
      <p class="hint mt8">A management key reads tokens by model and day. Manual entry works now, with no key.</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="goto-openrouter-management">Add a management key</button>
        <button type="button" class="btn btn-secondary" data-action="goto-manual">Use manual entry</button>
      </div>
    </section>
  </div>`;
}

// ------------------------------------------------------------------ equivalents
// Sources (looked up 2026-12-21):
// - 2026 Honda Pilot base trim (Sport 2WD): EPA combined 22 mpg (city 19, hwy 27).
//   https://www.fueleconomy.gov/feg/noframes/50113.shtml
// - Gasoline CO2: US EPA 8,887 g CO2 per gallon of gasoline (EPA GHG equivalencies).
// - Philips LED Filament Bulb Clear 60W A19 E26 (046677573478): 8 W.
//   https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications
const EQ = {
  bottleMl: 500,
  bulbName: 'Philips LED Filament Bulb Clear 60W A19 (8 W)',
  bulbW: 8,
  carName: '2026 Honda Pilot Sport 2WD',
  carMpg: 22,
  co2PerGal: 8887,
  // The Odyssey: Samuel Butler translation, Project Gutenberg eBook #1727.
  // Word counts counted for Kleen from the plain text (pg1727.txt):
  // 117,384 = Books I-XXIV only (no book headings, preface or footnotes);
  // 126,689 = Books I-XXIV plus translator's footnotes;
  // 129,435 = whole edition text with front matter and footnotes.
  odysseyEdition: 'The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)',
  odysseyWordsLow: 117384,
  odysseyWordsMid: 126689,
  odysseyWordsHigh: 129435,
  // Tokens per word for English prose, modern OpenAI tokenizer: 1.29-1.39 measured,
  // 1.33 OpenAI's 100 tokens = about 75 words rule of thumb.
  odysseyTpwLow: 1.29,
  odysseyTpwMid: 1.33,
  odysseyTpwHigh: 1.39,
};

function eqNum(n) {
  if (!Number.isFinite(n)) return '—';
  if (n >= 100) return Math.round(n).toLocaleString('en-US');
  if (n >= 10) return Number(n.toFixed(1)).toLocaleString('en-US');
  return Number(n.toFixed(2)).toLocaleString('en-US');
}

function odysseyNum(n) {
  if (!Number.isFinite(n)) return '—';
  if (n >= 100) return Math.round(n).toLocaleString('en-US');
  if (n >= 10) return Number(n.toFixed(1)).toLocaleString('en-US');
  if (n >= 0.01) return Number(n.toFixed(2)).toLocaleString('en-US');
  if (n >= 0.001) return Number(n.toFixed(3)).toLocaleString('en-US');
  if (n > 0) return '<0.001';
  return '0';
}

function odysseyRange(low, high) {
  if (high > 0 && high < 0.001) return 'under 0.001';
  const fmt = (n) => (n > 0 && n < 0.1 ? n.toFixed(3) : odysseyNum(n));
  return `${fmt(low)} – ${fmt(high)}`;
}

function bottleSvg(frac) {
  const f = Math.max(0, Math.min(1, frac));
  const top = 26;
  const maxH = 16.5;
  const h = f * maxH;
  const fill = f <= 0 ? '' : `<rect class="b-fill" x="2.7" y="${(top - h).toFixed(2)}" width="6.6" height="${h.toFixed(2)}" rx="1"/>`;
  return `<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${fill}</svg>`;
}

// Small accordion toggle used for each inline equivalent. Closed by default;
// the click handler flips aria-expanded/aria-pressed and the hidden panel.
function eqToggleHtml(key, label) {
  const open = !!state.eqOpen[key];
  return `<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${esc(key)}" data-focus="eq-toggle-${esc(key)}" aria-expanded="${open ? 'true' : 'false'}" aria-pressed="${open ? 'true' : 'false'}" aria-controls="eq-panel-${esc(key)}" aria-label="${esc(label)}">${ICON.chevronDown}</button>`;
}

function eqPanelHidden(key) { return state.eqOpen[key] ? '' : ' hidden'; }

const EQ_SRC = {
  bulb: 'https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications',
  car: 'https://www.fueleconomy.gov/feg/noframes/50113.shtml',
  bottle: 'https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water',
  odyssey: 'https://www.gutenberg.org/ebooks/1727',
  odysseyText: 'https://www.gutenberg.org/cache/epub/1727/pg1727.txt',
  openaiTokenizer: 'https://developers.openai.com/api/docs/tokenizer',
  finxterTokenizer: 'https://blog.finxter.com/openai-tokenizer/',
};

function resultsEmpty() {
  const has = hasAnySource();
  const apiAllowed = can(account, 'apiKeys');
  const name = planRules(account).name;
  if (!has) {
    if (!apiAllowed) {
      const hiddenKeys = hasStoredKeyData();
      return `<div class="stack">
        <div class="page-head"><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>
        <section class="panel empty-state" aria-label="${hiddenKeys ? 'Provider keys locked' : 'No source yet'}">
          <h2 class="panel-title">${hiddenKeys ? 'Your provider keys are locked on Free.' : 'Nothing to show yet.'}</h2>
          <p class="hint mt8">${hiddenKeys ? `Provider keys connect on Trial and above. Free keeps 30 days of history. Your saved keys and synced usage stay in this browser and come back when you upgrade. On ${esc(name)}, enter tokens by hand.` : `On ${esc(name)}, enter tokens by hand. Provider keys and exports are on Trial and above.`}</p>
          <p class="mt16 row-actions"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>${hiddenKeys ? `<a class="btn btn-secondary" href="${signinHref('Personal')}">Upgrade to Personal</a>` : `<a class="btn btn-secondary" href="#/billing">See Personal plans</a>`}</p>
        </section>
      </div>`;
    }
    return `<div class="stack">
      <div class="page-head"><h1>Results</h1><p class="lead">Your results will show here once a source is added.</p></div>
      <section class="panel empty-state" aria-label="No source yet">
        <h2 class="panel-title">Nothing to show yet.</h2>
        <p class="hint mt8">Add a key on Connect, or add a manual row.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Connect</a></p>
      </section>
    </div>`;
  }
  return `<div class="stack">
    <div class="page-head"><h1>Results</h1><p class="lead">Nothing matched the current period.</p></div>
    <section aria-label="Period">${periodBar('r-')}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period, or check the dates on your manual rows.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`;
}

function usageDateBounds() {
  let oldest = null;
  let newest = null;
  for (const id of Object.keys(state.usage)) {
    const u = state.usage[id];
    for (const r of (u && u.rows) || []) {
      if (!r.day) continue;
      if (!oldest || r.day < oldest) oldest = r.day;
      if (!newest || r.day > newest) newest = r.day;
    }
  }
  for (const m of state.manual) {
    if (m.from && (!oldest || m.from < oldest)) oldest = m.from;
    if (m.to && (!newest || m.to > newest)) newest = m.to;
  }
  return { oldest, newest };
}

// Free history dead end: an older row gets a plain limit message and a direct
// path to a paid plan. The period bar stays active, so All repeats this answer.
function historyEmpty() {
  const rules = planRules(account);
  const days = rules.historyDays || 30;
  const b = usageDateBounds();
  const who = rules.name === 'Free' ? `Free keeps ${days} days of history.` : `${rules.name} keeps ${days} days of history.`;
  return `<div class="stack">
    <div class="page-head"><h1>Results</h1><p class="lead">Your usage is older than the history on ${esc(rules.name)}.</p></div>
    <section aria-label="Period">${periodBar('r-')}</section>
    <section class="panel lock-box" aria-label="Plan history limit">
      <div class="lock-head"><h2 class="section-title">${esc(rules.name)} keeps ${days} days of history</h2><span class="pill pill-optional">History limit</span></div>
      <p class="lock-line mt8">${esc(who)} You have usage${b.oldest && b.newest ? ` from ${esc(b.oldest)} to ${esc(b.newest)}` : ''}, which is outside the ${days} day window ending ${esc(todayISO())}.</p>
      <p class="hint mt8">Personal keeps full history. Upgrade to open all of your past usage.</p>
      <p class="mt12 row-actions"><a class="btn btn-primary" href="${signinHref('Personal')}">Upgrade to Personal</a><a class="btn btn-secondary" href="#/billing">See plans</a></p>
    </section>
  </div>`;
}

async function viewResults(seq) {
  state.locProvider = null;
  currentExport = null;
  let savedRec = null;
  if (state.openResultId) {
    const wanted = state.openResultId;
    const visible = visibleResults(account, loadSaved());
    savedRec = visible.find((r) => r.id === wanted) || null;
    if (!savedRec) state.openResultId = null;
  }
  let range;
  let rowCount;
  let result;
  let daysCovered = null;
  let clampInfo = { limited: false };
  if (savedRec) {
    result = savedRec.result;
    range = savedRec.range;
    rowCount = savedRec.rowCount || 0;
    daysCovered = savedRec.daysCovered != null ? savedRec.daysCovered : (savedRec.period && savedRec.period.daysCovered != null ? savedRec.period.daysCovered : null);
    if (daysCovered == null) daysCovered = daysBetween(range.from, range.to) + 1;
    currentResult = result;
  } else {
    if (!hasAnySource()) return resultsEmpty();
    const pr = periodRange();
    range = clampHistoryRange(account, pr.from, pr.to);
    clampInfo = { limited: range.limited };
    const rows = buildRows(range);
    if (rows.length === 0) {
      const rules = planRules(account);
      const allRows = buildRows({ from: '0000-01-01', to: '9999-12-31' });
      if (allRows.length > 0 && rules.historyDays) {
        const min = historyStartISO(account);
        const recent = min ? buildRows({ from: min, to: todayISO() }) : [];
        if (recent.length === 0) return historyEmpty();
      }
      return resultsEmpty();
    }
    rowCount = countSourceRows(range);
    // Days with use, not the width of the period.
    const keyDays = can(account, 'apiKeys') ? Object.values(state.usage).flatMap((u) => (u && u.rows) || []) : [];
    daysCovered = daysWithUse(range, state.manual, keyDays);

    const areaRow = state.location.area ? state.areas.find((a) => a.id === state.location.area) : null;
    try {
      result = await engine.estimate({
        rows,
        period: { from: range.from, to: range.to },
        context: {
          accountCountry: state.location.country || null,
          area: areaRow ? areaRow.id : null,
          areaLabel: placeText() || (areaRow ? areaRow.site : (state.location.country ? `${state.location.country} (no area set)` : null)),
          lat: hasCoords() ? state.location.lat : null,
          lon: hasCoords() ? state.location.lon : null,
          locationSource: state.location.source || null,
        },
      });
    } catch (e) {
      return `<div class="stack"><div class="page-head"><h1>Results</h1></div><section class="panel"><p class="err" role="alert">Could not build the estimate from these rows.</p></section></div>`;
    }
    if (seq !== renderSeq) return null;
    currentResult = result;
  }
  if (seq !== renderSeq) return null;
  currentResult = result;
  currentExport = { result, range: { from: range.from, to: range.to }, rowCount, daysCovered, savedId: savedRec ? savedRec.id : null };

  // Provider-specific answer (engine.resolveProviderLocation) for the selected center's
  // top route, or the top route overall when no center is selected.
  state.locProvider = null;
  if (hasCoords()) {
    const byEnergy = [...result.grid].sort((a, b) => b.energy.mid - a.energy.mid);
    let target = state.selectedCenter ? byEnergy.find((g) => g.center.id === state.selectedCenter) : null;
    if (!target) target = byEnergy[0] || null;
    const provider = target ? target.provider : 'auto';
    const model = target ? target.model : ((savedRec && savedRec.models && savedRec.models[0]) || (result.byModel[0] && result.byModel[0].model));
    if (model) {
      try {
        state.locProvider = await engine.resolveProviderLocation({
          lat: state.location.lat, lon: state.location.lon, provider, model,
        });
      } catch (err) {
        state.locProvider = null;
      }
    }
  }
  if (seq !== renderSeq) return null;

  const t = result.totals;
  const e = fmtRange(t.energy, 'energy');
  const w = fmtRange(t.water.total, 'water');
  const c = fmtRange(t.co2, 'co2');
  const wd = fmtRange(t.water.direct, 'water');
  const wi = fmtRange(t.water.indirect, 'water');

  // Inline equivalents: compute from the same low, mid and high totals.
  const bulbKw = EQ.bulbW / 1000;
  const hLow = t.energy.low / bulbKw;
  const hMid = t.energy.mid / bulbKw;
  const hHigh = t.energy.high / bulbKw;
  const gPerMile = EQ.co2PerGal / EQ.carMpg;
  const mLow = t.co2.low / gPerMile;
  const mMid = t.co2.mid / gPerMile;
  const mHigh = t.co2.high / gPerMile;
  const bLow = (t.water.total.low / EQ.bottleMl) * 1000;
  const bMid = (t.water.total.mid / EQ.bottleMl) * 1000;
  const bHigh = (t.water.total.high / EQ.bottleMl) * 1000;
  // Odyssey copies: total tokens divided by words per copy and tokens per word.
  // Low copies pair high words and high tokens per word; high copies pair low values.
  const tokTotal = t.tokens.in + t.tokens.out;
  const odTpcLow = EQ.odysseyWordsLow * EQ.odysseyTpwLow;
  const odTpcMid = EQ.odysseyWordsMid * EQ.odysseyTpwMid;
  const odTpcHigh = EQ.odysseyWordsHigh * EQ.odysseyTpwHigh;
  const odLow = tokTotal / odTpcHigh;
  const odMid = tokTotal / odTpcMid;
  const odHigh = tokTotal / odTpcLow;
  const bottleShown = Math.min(5, Math.ceil(bMid));
  let bottleIcons = '';
  for (let i = 0; i < bottleShown; i++) bottleIcons += bottleSvg(bMid - i);
  const bottleAllCount = Math.min(2000, Math.ceil(bHigh));
  let bottleAllIcons = '';
  for (let i = 0; i < bottleAllCount; i++) bottleAllIcons += bottleSvg(1);
  const bottlesOpen = !!state.eqOpen.bottles;
  const bottlesMore = bHigh > 5
    ? `<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${bottlesOpen ? 'true' : 'false'}" aria-pressed="${bottlesOpen ? 'true' : 'false'}" aria-controls="eq-panel-bottles">Show every bottle (${eqNum(bottleAllCount)} at most use)<span class="eq-chev">${ICON.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${bottlesOpen ? '' : ' hidden'}><div class="eq-bottles mt8">${bottleAllIcons}</div>${bHigh > 2000 ? `<p class="hint mt8">Showing the first 2,000 bottles.</p>` : ''}</div>`
    : '';

  const energyPanel = `<div class="eq-panel" id="eq-panel-energy"${eqPanelHidden('energy')}>
      <p class="eq-detail"><strong>≈ ${eqNum(hMid)} hours</strong> of running a ${esc(EQ.bulbName)}.</p>
      <p class="eq-range">Range: ${eqNum(hLow)} – ${eqNum(hHigh)} hours</p>
      <p class="hint">Comparison figure: ${EQ.bulbW} W bulb. One hour uses ${EQ.bulbW} Wh. Source: <a href="${EQ_SRC.bulb}" target="_blank" rel="noopener noreferrer">Philips product specifications, wattage 8 W</a>.</p>
    </div>`;

  const waterPanel = `<div class="eq-panel" id="eq-panel-water"${eqPanelHidden('water')}>
      <p class="eq-detail"><strong>≈ ${eqNum(bMid)} bottles</strong> of water (${EQ.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${eqNum(bLow)} – ${eqNum(bHigh)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${bottleIcons}</div>
      ${bottlesMore}
      <p class="hint">Comparison figure: ${EQ.bottleMl} mL bottle.${Math.abs(bMid - Math.floor(bMid)) > 0.05 ? ' Part-filled bottles show the part.' : ''} Source: <a href="${EQ_SRC.bottle}" target="_blank" rel="noopener noreferrer">Zephyrhills, 500 mL bottled water</a>.</p>
    </div>`;

  const co2Panel = `<div class="eq-panel" id="eq-panel-co2"${eqPanelHidden('co2')}>
      <p class="eq-detail"><strong>≈ ${eqNum(mMid)} miles</strong> in a ${esc(EQ.carName)}.</p>
      <p class="eq-range">Range: ${eqNum(mLow)} – ${eqNum(mHigh)} miles</p>
      <p class="hint">Comparison figures: EPA combined ${EQ.carMpg} mpg and ${EQ.co2PerGal.toLocaleString('en-US')} g CO2 per gallon of gasoline. Source: <a href="${EQ_SRC.car}" target="_blank" rel="noopener noreferrer">fueleconomy.gov, 2026 Honda Pilot FWD</a>.</p>
    </div>`;

  const odysseyPanel = `<div class="eq-panel" id="eq-panel-tokens"${eqPanelHidden('tokens')}>
      <p class="eq-detail"><strong>≈ ${odysseyNum(odMid)} copies</strong> of ${esc(EQ.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${odysseyRange(odLow, odHigh)} copies</p>
      <p class="eq-range">Words per copy: ${EQ.odysseyWordsLow.toLocaleString('en-US')} – ${EQ.odysseyWordsHigh.toLocaleString('en-US')} (mid ${EQ.odysseyWordsMid.toLocaleString('en-US')})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(odTpcLow).toLocaleString('en-US')} – ${Math.round(odTpcHigh).toLocaleString('en-US')} (mid ≈ ${Math.round(odTpcMid).toLocaleString('en-US')})</p>
      <p class="hint">Edition and word count: Samuel Butler translation, Project Gutenberg eBook #1727. Word count counted for Kleen from the <a href="${EQ_SRC.odysseyText}" target="_blank" rel="noopener noreferrer">Project Gutenberg plain text</a> (also on the <a href="${EQ_SRC.odyssey}" target="_blank" rel="noopener noreferrer">eBook page</a>): ${EQ.odysseyWordsLow.toLocaleString('en-US')} words in the 24 books only; ${EQ.odysseyWordsMid.toLocaleString('en-US')} with the translator's footnotes; ${EQ.odysseyWordsHigh.toLocaleString('en-US')} for the whole edition with front matter and footnotes.</p>
      <p class="hint">Assumption: English prose with a modern OpenAI tokenizer. OpenAI's rule of thumb is 100 tokens ≈ 75 words (${EQ.odysseyTpwMid} tokens per word): <a href="${EQ_SRC.openaiTokenizer}" target="_blank" rel="noopener noreferrer">OpenAI Tokenizer docs</a>. Measured English prose on OpenAI's o200k_base tokenizer is ${EQ.odysseyTpwLow} tokens per word on average and up to ${EQ.odysseyTpwHigh} across 10 Gutenberg books: <a href="${EQ_SRC.finxterTokenizer}" target="_blank" rel="noopener noreferrer">Finxter, OpenAI Tokenizer Tested</a>. Other tokenizers can differ.</p>
    </div>`;

  const totalsHtml = `<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${tokenPill(t)}</div>
        <div class="t-value-row"><span class="t-big">${fmtTokens(tokTotal)}</span><span class="t-eq">≈ ${odysseyNum(odMid)} copies of The Odyssey</span>${eqToggleHtml('tokens', 'Token comparison details')}</div>
        <span class="t-range">in ${fmtTokens(t.tokens.in)} · out ${fmtTokens(t.tokens.out)}</span>
        ${odysseyPanel}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${estimatedPill()}</div>
        <div class="t-value-row"><span class="t-big">${e.mid}</span><span class="t-eq">≈ ${eqNum(hMid)} h of a Philips 8 W LED bulb</span>${eqToggleHtml('energy', 'Energy comparison details')}</div>
        <span class="t-range">${e.range}</span>
        ${energyPanel}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${estimatedPill()}</div>
        <div class="t-value-row"><span class="t-big">${w.mid}</span><span class="t-eq">≈ ${eqNum(bMid)} bottles of water</span>${eqToggleHtml('water', 'Water comparison details')}</div>
        <span class="t-range">${w.range}</span>
        ${waterPanel}
        <span class="t-detail">direct ${wd.mid} · indirect ${wi.mid}</span>
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${estimatedPill()}</div>
        <div class="t-value-row"><span class="t-big">${c.mid}</span><span class="t-eq">≈ ${eqNum(mMid)} mi in a 2026 Honda Pilot</span>${eqToggleHtml('co2', 'CO2 comparison details')}</div>
        <span class="t-range">${c.range}</span>
        ${co2Panel}
      </div>
    </div>
  </section>`;

  const days = daysCovered == null ? (daysBetween(range.from, range.to) + 1) : daysCovered;
  const ev = [];
  if (t.trainingShare) ev.push(kvRow('Training share (optional, not added)', fmtMidOnly(t.trainingShare, 'energy'), pill('optional', 'Optional', 'hollow')));
  if (t.embodied) ev.push(kvRow('Embodied CO2 (optional, not added)', fmtMidOnly(t.embodied, 'co2'), pill('optional', 'Optional', 'hollow')));
  ev.push(kvRow('Region split', 'Likely, see map', ''));
  ev.push(kvRow('CO2', `<span title="${esc(c.range)}">${c.mid}</span>`));
  ev.push(kvRow('Indirect water', wi.mid));
  ev.push(kvRow('Direct water', wd.mid));
  ev.push(kvRow('Energy', e.mid));

  const mveHtml = `<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${kvRow('Tokens in', `<span>${fmtInt(t.tokens.in)}</span> ${tokenPill(t)}`)}
        ${kvRow('Tokens out', `<span>${fmtInt(t.tokens.out)}</span> ${tokenPill(t)}`)}
        ${kvRow('Requests', t.requests.value != null ? fmtInt(t.requests.value) + ' ' + measuredPill() : '—')}
        ${kvRow('Spend', t.spend.value != null ? fmtUSD(t.spend.value) + ' ' + measuredPill() : '—')}
        ${kvRow('Days covered', fmtInt(days))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${ev.join('')}
      </div>
    </div>
    ${result.notes && result.notes.length ? `<details class="mt12" ${result.notes.length <= 3 ? 'open' : ''}><summary class="hint" style="cursor:pointer">Engine notes (${result.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${result.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></details>` : ''}
  </section>`;

  const orNote = '';

  const mapHtml = `<div class="mt16">${renderMapSection(result, mapUi)}</div>`;

  const exportHtml = can(account, 'exports')
    ? `<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Exports cover the period on screen, from ${esc(range.from)} to ${esc(range.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids. Neither file holds a key.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${ICON.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${ICON.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${esc(state.exportStatus)}</p>
  </section>`
    : `<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2><span class="pill pill-optional">Locked</span></div>
    <p class="hint">Exports cover the period on screen, from ${esc(range.from)} to ${esc(range.to)}. JSON holds the full result. CSV holds one row per route with tokens, units, ranges and source ids.</p>
    <p class="lock-line mt8">${esc(lockNote(account, 'exports').text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${esc(lockNote(account, 'exports').ctaLabel)}</a></p>
  </section>`;

  const providerIds = [...new Set((result.byModel || []).map((m) => m.provider))];
  const providerText = providerIds.length
    ? ` Provider used: ${providerIds.map((p) => providerName(p)).join(', ')}${result.meta && result.meta.providerMode === 'auto' ? ' (auto route)' : ''}.`
    : '';
  const leadText = `${savedRec ? `Saved result from ${savedRec.day}. ` : ''}${range.from} to ${range.to}. ${rowCount} usage ${rowCount === 1 ? 'row' : 'rows'} went into the engine.${providerText}`;
  const resultNotesHtml = `<div class="result-notes mt12">
    <p class="hint range-math" data-range-arithmetic>${esc(rangeMathText)}</p>
    <p class="hint" data-confidence-note>${esc(CONFIDENCE_RAISED_NOTE)}</p>
  </div>`;
  const keysLockedNote = !savedRec && !can(account, 'apiKeys') && hasStoredKeyData()
    ? `<section class="panel lock-box" aria-label="Plan provider key limit"><p class="hint">Provider keys connect on Trial and above. Your saved keys and synced usage are hidden on ${esc(planRules(account).name)}. <a href="#/billing">See plans</a></p></section>`
    : '';
  const saveHtml = `<section class="panel" aria-label="Save result">
    <div class="panel-head"><h2 class="section-title">Save result</h2><span class="pill pill-optional">${esc(range.from)} to ${esc(range.to)}</span></div>
    <p class="hint">Viewing Results does not save anything. Save result adds one row for this period to Dashboard. Saving the same period again updates that row.</p>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result">Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${esc(state.saveNote || '')}</p>
  </section>`;
  return `<div class="stack">
    <div class="page-head">
      <h1>Results</h1>
      <p class="lead">${esc(leadText)}</p>
    </div>
    ${savedRec ? `<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${esc(savedRec.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>` : ''}
    ${keysLockedNote}
    <section aria-label="Period">${periodBar('r-')}${orNote}</section>
    ${clampInfo.limited ? `<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${planRules(account).historyDays} days of history. Showing ${esc(range.from)} to ${esc(range.to)}. Longer periods are on Trial and above. <a href="${signinHref('Personal')}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>` : ''}
    ${saveHtml}
    ${totalsHtml}
    ${resultNotesHtml}
    ${mveHtml}
    ${breakdownPanel(result)}
    ${mapHtml}
    ${routingGridSection(result)}
    ${exportHtml}
  </div>`;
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
    if (state.drawerOpen) el.setAttribute('aria-hidden', 'true');
    else el.removeAttribute('aria-hidden');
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
  if (['Chat Plus', 'Chat Pro', 'Chat Team'].includes(account.chatPlan)) return true;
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
  const chatLink = hasChatPlanAccount() ? `<a href="${withBase('/mockup/chat/')}" data-action="menu-close">Open Kleen Chat</a>` : '';
  const badge = account.chatPlan || planLabel(account);
  return `<div class="menu-head"><span class="menu-email">${esc(who)}</span><span class="pill pill-optional">${esc(badge)}</span></div>
    <p class="menu-note">${esc(rules.workspace && account.signedIn ? 'Workspace: ' + workspaceLabel(account) : 'Account and plan stay in this browser.')}</p>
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
  const items = [
    { id: 'results', href: '#/results', label: 'Results', icon: 'results' },
    { id: 'dashboard', href: '#/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'connect', href: '#/', label: 'Connect', icon: 'connect' },
    { id: 'integrations', href: '#/integrations', label: 'Integrations', icon: 'integrations' },
    { id: 'carbon', href: '#/carbon', label: 'Carbon', icon: 'carbon' },
    { id: 'inbox', href: '#/inbox', label: 'Inbox', icon: 'inbox', dot: inboxCount > 0, unread: inboxCount },
    { divider: true },
    { id: 'team', href: '#/team', label: 'Team', icon: 'team', feature: 'teamDashboard' },
    { id: 'billing', href: '#/billing', label: 'Billing', icon: 'billing' },
    { id: 'settings', href: '#/settings', label: 'Settings', icon: 'settings' },
  ];
  const links = items.map((it) => {
    if (it.divider) return '<div class="side-divider" role="separator"></div>';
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
      <span class="side-label">${esc(it.label)}</span>${dot}${locked ? '<span class="side-tag">Locked</span>' : ''}
    </a>`;
  }).join('');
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
      <a class="side-plan-link" href="#/billing">${canChangePlan(account) ? 'Change plan' : 'View plans'}</a>
      <p class="side-note">Account and plan stay in this browser.</p>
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
  input.setAttribute('aria-expanded', 'true');
}

function closeSearchPanel() {
  const panel = document.getElementById('search-panel');
  if (panel) { panel.hidden = true; panel.innerHTML = ''; }
  const input = document.getElementById('global-search');
  if (input) input.setAttribute('aria-expanded', 'false');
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
    html = await viewResults(seq);
    if (html == null || seq !== renderSeq) return;
  } else if (p === 'dashboard') {
    nav = 'dashboard';
    document.title = 'Dashboard · Kleen';
    html = viewDashboard(state, account);
  } else if (p === 'integrations') {
    nav = 'integrations';
    document.title = 'Integrations · Kleen';
    html = viewIntegrations(state, account);
  } else if (p === 'carbon') {
    nav = 'carbon';
    document.title = 'Carbon · Kleen';
    html = viewCarbon(state, account);
  } else if (p === 'team') {
    nav = 'team';
    document.title = 'Team · Kleen';
    html = viewTeam(state, account);
  } else if (p === 'billing') {
    nav = 'billing';
    document.title = 'Billing · Kleen';
    html = viewBilling(state, account);
  } else if (p === 'checkout') {
    nav = state.checkout && state.checkout.kind === 'credit' ? 'carbon' : 'billing';
    document.title = 'Checkout · Kleen';
    html = viewCheckout(state, account);
  } else if (p === 'settings') {
    nav = 'settings';
    document.title = 'Settings · Kleen';
    html = viewSettings(state, account);
  } else if (p === 'inbox') {
    nav = 'inbox';
    document.title = 'Inbox · Kleen';
    html = viewInbox(state, account);
  } else if (p === 'wrapped' || p.startsWith('wrapped/')) {
    nav = 'dashboard';
    let yr = p.split('/')[1] || String(new Date().getFullYear());
    if (!/^\d{4}$/.test(yr)) yr = String(new Date().getFullYear());
    document.title = `Wrapped ${yr} · Kleen`;
    html = viewWrapped(state, account, yr);
  } else {
    location.hash = '#/';
    return;
  }
  app.innerHTML = html;
  renderShell(nav);
  layoutMap(mapUi);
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
    if (deck) {
      wrappedInstance = initWrapped(deck);
      if (!restored) {
        try { deck.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
    }
  }
  announce(state.flash || state.inboxNote || state.teamInviteNote || state.teamMemberNote || state.settingsNote || '');
  if (opts.scrollTop) window.scrollTo(0, 0);
  if (route.path === '' && state.busy) startPulse(state.busy);
  maybeAutoStartOnboarding();
}

// ------------------------------------------------------------------ events
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  state.flash = '';
  state.teamInviteNote = '';
  state.teamMemberNote = '';
  state.inboxNote = '';
  state.integrationsNote = '';
  state.creditsNote = '';
  if (action !== 'save-result') state.saveNote = '';
  if (action === 'pick-model') {
    pickModel(btn.dataset.modelId);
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
      } else {
        state.saveNote = info.updated
          ? `Updated the saved result for ${rng.from} to ${rng.to}.`
          : `Saved the result for ${rng.from} to ${rng.to}.`;
        currentExport.savedId = info.id;
        const store = loadInbox();
        let dirty = false;
        if (inboxAdd(store, {
          kind: 'saved',
          title: `Result saved for ${rng.from} to ${rng.to}`,
          text: `${info.updated ? 'Updated' : 'Saved'} one result for ${rng.from} to ${rng.to} in this browser.`,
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
    doExport(btn.dataset.kind);
  } else if (action === 'toggle-eq') {
    const key = btn.dataset.eq;
    const open = !state.eqOpen[key];
    state.eqOpen[key] = open;
    const panel = document.getElementById(`eq-panel-${key}`);
    if (panel) panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-pressed', open ? 'true' : 'false');
  } else if (action === 'show-tour') {
    openOnboarding({ replay: true });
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
    clearOnboardingPending();
    setAccountMenu(false);
    state.openResultId = null;
    state.settingsNote = '';
    state.noteAt = '';
    delete state.fields['ws-name'];
    state.flash = 'You signed out. Your plan, email and data stay in this browser.';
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
      state.flash = 'That saved result is outside your plan limits. See Billing.';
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
      account = { ...account, role };
      saveAccount(account);
      state.settingsNote = '';
      state.noteAt = '';
      state.flash = `Viewing as ${roleLabel(role)}.`;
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
      if (!val) {
        state.integrationsNote = appId === 'slack' ? 'Enter a channel first.' : appId === 'sheets' ? 'Enter a spreadsheet name first.' : 'Enter an endpoint URL first.';
      } else if (appId === 'webhook' && !/^https?:\/\//i.test(val)) {
        state.integrationsNote = 'Enter a URL that starts with https://.';
      } else {
        const whenVal = wE ? wE.value : '';
        state.integrations.apps[appId] = { connected: true, target: val, when: whenVal, at: new Date().toISOString() };
        saveIntegrations();
        if (state.intTestSaved) delete state.intTestSaved[appId];
        state.integrationSaved = { app: appId, action: 'connect' };
        state.integrationsNote = 'Saved in this browser and added an Inbox note. Kleen sends nothing.';
        const store = loadInbox();
        const count = loadSaved().length;
        inboxAdd(store, {
          kind: 'integration',
          title: `${INT_NAMES[appId] || 'App'} saved in this browser`,
          text: `Saved in this browser and added to your Inbox. Kleen sends nothing. ${INT_NAMES[appId] || 'App'} target: ${val}${whenVal ? ` (${whenVal})` : ''}. ${count} saved ${count === 1 ? 'result' : 'results'} in this browser.`,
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
        text: `${INBOX_SENTENCE} ${INT_NAMES[appId] || 'App'} test for ${st.target || 'this browser'}: ${count} saved ${count === 1 ? 'result' : 'results'} in this browser. Nothing was sent.`,
      });
      saveInbox(store);
    } else {
      delete state.integrations.apps[appId];
      saveIntegrations();
      if (state.intTestSaved) delete state.intTestSaved[appId];
      state.integrationSaved = null;
      state.integrationsNote = `${INT_NAMES[appId] || 'App'} removed from this browser.`;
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
      for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
      if (activeRoute().path === 'checkout') render({ scrollTop: true, focusMain: true });
      else location.hash = '#/checkout';
    }
  } else if (action === 'checkout-cancel') {
    const back = state.checkout && state.checkout.kind === 'credit' ? '#/carbon' : '#/billing';
    state.checkout = null;
    state.checkoutError = '';
    clearPendingCheckout();
    for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
    if (activeRoute().path === back.replace(/^#\//, '')) render({ keepFocus: true });
    else location.hash = back;
  } else if (action === 'checkout-confirm') {
    const co = state.checkout;
    if (!co || co.receiptId) return;
    const fld = (fid) => { const el = document.getElementById(fid); return el ? el.value : (state.fields[fid] || ''); };
    const card = { name: String(fld('co-name') || '').trim(), number: fld('co-card') || '', exp: fld('co-exp') || '', cvc: fld('co-cvc') || '' };
    const cardErr = validateCard(card);
    if (cardErr) {
      state.checkoutError = cardErr;
      render({ keepFocus: true });
    } else if (co.kind === 'plan') {
      const plan = co.plan;
      if (!['personal', 'business'].includes(plan)) return;
      if (!canChangePlan(account)) {
        state.checkoutError = roleNote(account) || 'Only an owner can change the plan.';
        render({ keepFocus: true });
        return;
      }
      const amount = PLAN_PRICES[plan];
      const now = Date.now();
      account = { ...account, plan, signedIn: true, canceled: false, exportGraceUntil: null, purchasedAt: now, renewalAt: now + 30 * 86400000, accessEnds: now + 30 * 86400000 };
      saveAccount(account);
      const receipt = addReceipt({
        kind: 'plan',
        plan,
        title: `Kleen ${PLAN_RULES[plan].name} plan test order`,
        detail: `Test plan · $${amount} per month in this browser. No money moved.`,
        amountUsd: amount,
        cardLast4: cardDigits(card.number).slice(-4),
      });
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'plan',
        title: `Plan changed to ${PLAN_RULES[plan].name}`,
        text: `You are on ${PLAN_RULES[plan].name} in this browser. ${PLAN_RULES[plan].price}. Test order ${receipt.id}. No money moved.`,
        action: { label: 'See Billing', href: '#/billing' },
      });
      saveInbox(store);
      clearPendingCheckout();
      for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
      state.checkout = { ...co, receiptId: receipt.id };
      state.checkoutError = '';
      state.flash = `Test order ${receipt.id} saved in this browser. No money moved.`;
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
        detail: `Test order: ${sig(tonnes, 3)} tonnes of CO2 · $${price} per tonne. No credits retired.`,
        amountUsd: amount,
        tonnes: Math.round(tonnes * 10000) / 10000,
        portfolio: co.portfolio,
        portfolioName: co.portfolioName,
        pricePerTonne: price,
        cardLast4: cardDigits(card.number).slice(-4),
      });
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'receipt',
        title: 'Credit test receipt saved',
        text: `Test order ${receipt.id}: ${sig(tonnes, 3)} t CO2 for ${fmtUSD(receipt.amountUsd)}. Receipt saved in this browser. No money moved, no credits were retired, and no row was added to the public ledger.`,
        action: { label: 'See Billing', href: '#/billing' },
      });
      saveInbox(store);
      for (const k of ['co-name', 'co-card', 'co-exp', 'co-cvc']) delete state.fields[k];
      state.checkout = { ...co, receiptId: receipt.id };
      state.checkoutError = '';
      state.flash = `Credit test receipt ${receipt.id} saved in this browser. No money moved. No credits retired.`;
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
      account = { ...account, canceled: true, accessEnds: end, renewalAt: account.renewalAt || end, exportGraceUntil: end + 30 * 86400000 };
      saveAccount(account);
      const endText = new Date(end).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'plan',
        title: 'Test renewal canceled',
        text: `Your ${planRules(account).name} plan stays active in this browser until ${endText}. Then it moves to Free and your data stays. No billing runs.`,
        action: { label: 'See Billing', href: '#/billing' },
      });
      saveInbox(store);
      state.flash = `Test renewal canceled. Your plan stays active in this browser until ${endText}.`;
    }
    render({ keepFocus: true });
  } else if (action === 'resume-renewal') {
    if (!canChangePlan(account)) {
      state.flash = roleNote(account) || 'Only an owner can change the plan.';
    } else {
      const now = Date.now();
      account = { ...account, canceled: false, accessEnds: null, exportGraceUntil: null, renewalAt: account.renewalAt && account.renewalAt > now ? account.renewalAt : now + 30 * 86400000 };
      saveAccount(account);
      state.flash = 'Test renewal resumed. This changes only the preview in this browser. No billing runs.';
    }
    render({ keepFocus: true });
  } else if (action === 'downgrade-ask') {
    const target = btn.dataset.plan;
    const from = effectivePlanId(account);
    if (!PLAN_RULES[target] || target === from || PLAN_ORDER.indexOf(target) >= PLAN_ORDER.indexOf(from)) {
      state.flash = 'Pick a lower plan to preview a downgrade.';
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
        lockText = ` Exports lock now, but your last export stays available to download on Billing until ${new Date(next.exportGraceUntil).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}.`;
      }
      account = next;
      saveAccount(account);
      state.downgrade = null;
      const store = loadInbox();
      inboxAdd(store, {
        kind: 'plan',
        title: `Plan changed to ${toRules.name}`,
        text: `You are on ${toRules.name}. Your account, email and data stay in this browser.${lockText}`,
        action: { label: 'See Billing', href: '#/billing' },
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
    } else {
      removeSaved(id);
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
        inboxAdd(store, { kind: 'export', title: `Export ready · ${name}`, text: `Saved ${name} to your downloads.` });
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
        saveTeam();
        const store = loadInbox();
        inboxAdd(store, { kind: 'invite', title: 'Team member added', text: `Added ${email} as ${roleLabel(role)} to the team list in this browser. No email was sent.` });
        saveInbox(store);
        delete state.fields['team-email'];
        delete state.fields['team-role-select'];
        state.teamInviteNote = `Added ${email} as ${roleLabel(role)} to the team list in this browser. No email was sent.`;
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
      if (!name) { state.settingsNote = 'Enter a workspace name.'; render({ keepFocus: true }); }
      else {
        account = { ...account, workspaceName: name.slice(0, 60) };
        saveAccount(account);
        delete state.fields['ws-name'];
        state.settingsNote = 'Workspace name saved.';
        render({ keepFocus: true });
      }
    }
  } else if (action === 'export-all') {
    state.noteAt = 'export';
    if (!can(account, 'exports')) { state.settingsNote = lockNote(account, 'exports').text; render({ keepFocus: true }); }
    else {
      const data = { generator: 'Kleen', exportedAt: new Date().toISOString(), note: 'Saved provider keys are left out of this export.' };
      const skip = new Set(['kleen.keys.v1']);
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith('kleen.') || skip.has(key)) continue;
        try { data[key] = JSON.parse(localStorage.getItem(key)); } catch (e) { data[key] = localStorage.getItem(key); }
      }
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
    else {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('kleen.')) keys.push(key);
      }
      keys.forEach((k) => localStorage.removeItem(k));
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
    saveLocation();
    state.settingsNote = 'Default region saved.';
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
  if (activeRoute().path !== 'dashboard') { state.confirmDeleteId = null; state.savedNote = ''; }
  state.downgrade = null;
  state.settingsNote = '';
  state.noteAt = '';
  state.teamInviteNote = '';
  state.teamMemberNote = '';
  state.inboxNote = '';
  delete state.fields['ws-name'];
  if (activeRoute().path !== 'results') { state.openResultId = null; state.saveNote = ''; }
  setDrawer(false);
  setAccountMenu(false);
  closeSearch();
  resetMapView(state);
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
    resetMapView(state);
    render({ keepFocus: true });
  }
};
if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);
window.addEventListener('resize', () => { applySidebarState(); layoutMap(mapUi); });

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
    return { ok: true, message: `${cfg.name} connected. Usage stays in this browser.` };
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
    title: `${INT_NAMES[app] || 'App'} saved in this browser`,
    text: `${INBOX_SENTENCE} ${INT_NAMES[app] || 'App'} target: ${val}.`,
  });
  saveInbox(store);
  return { ok: true, message: `${INT_NAMES[app] || 'Integration'} target saved for ${val} in this browser. Nothing was sent.` };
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
  connectKey: connectOnboardingKey,
  connectIntegration: connectOnboardingIntegration,
  canUseKeys: () => can(account, 'apiKeys'),
  signedIn: () => !!account.signedIn,
  routePath: () => activeRoute().path,
  announce: (text) => announce(text),
};
initOnboarding(onboardingUi);

// ------------------------------------------------------------------ boot
async function boot() {
  try {
    const [areas, sources, meta] = await Promise.all([engine.listAreas(), engine.getSources(), engine.getMeta()]);
    state.areas = areas;
    state.sources = sources;
    state.meta = meta;
    // bundled land masks: 110m at 1x, 50m at 3x base, 10m at 6x base (for wide and small)
    const files = [];
    for (const bp of ['wide', 'small']) for (const lv of MAP_LEVELS) files.push([bp, lv]);
    const texts = await Promise.all(files.map(([bp, lv]) =>
      fetch(new URL(`assets/map-${bp}-${lv.id}.txt`, document.baseURI)).then((r) => r.text())));
    state.mapData = { wide: {}, small: {} };
    files.forEach(([bp, lv], i) => {
      state.mapData[bp][lv.id] = {
        cols: MAP_DIMS[bp].cols * lv.scale,
        rows: MAP_DIMS[bp].rows * lv.scale,
        text: texts[i],
      };
    });
    state.mapsLoaded = true;
    // OpenRouter takes a management key only: drop a saved normal key and its data
    if (state.keys.openrouter && state.keys.openrouter.type === 'normal') {
      delete state.keys.openrouter;
      delete state.usage.openrouter;
      saveKeys();
      saveUsage();
    }
    // drop a saved area that the engine does not know
    if (state.location.area && !areas.some((a) => a.id === state.location.area) && !hasCoords()) state.location.area = '';
    // resolve saved coordinates once, in this browser only
    if (hasCoords()) {
      try {
        state.locResolved = await engine.resolveLocation({ lat: state.location.lat, lon: state.location.lon });
      } catch (err) {
        state.locResolved = null;
      }
    }
    attachMap(mapUi);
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
        if (activeRoute().path !== 'checkout') history.replaceState(null, '', '#/checkout');
      }
    }
    await render();
    consumeFocusReturn();
  } catch (e) {
    console.error('Kleen boot failed', e);
    app.innerHTML = `<section class="panel"><p class="err" role="alert">Kleen could not load its data files. Check your connection and reload.</p></section>`;
  }
}
initSideTips();
applySidebarState();
boot();

/* Live total for the Carbon buy panel */
app.addEventListener('input', (e) => { if (e.target && e.target.id === 'cr-tonnes') updateCarbonTotal(); });
app.addEventListener('change', (e) => { if (e.target && (e.target.id === 'cr-portfolio' || e.target.id === 'cr-tonnes')) updateCarbonTotal(); });
