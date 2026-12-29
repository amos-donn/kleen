import { addSaved } from './analytics.js';
import { PROVIDER_CFG } from './connect.js';
import { todayISO } from './format.js';
import { hasCoords, placeText, wideFetchFrom } from './helpers.js';
import { INBOX_SENTENCE, inboxAdd, loadInbox, saveInbox } from './inbox.js';
import { providerForModel } from './models.js';
import { can, canEdit, lockNote, roleNote, saveAccount } from './plans.js';
import { ProviderError, fetchProvider } from './providers.js';
import { render } from './render.js';
import { activeRoute } from './router.js';
import { engine } from './runtime.js';
import { activeNav, announce, renderSidebar, updateTopbar } from './shell.js';
import { INT_NAMES, LS, account, saveIntegrations, saveKeys, saveLS, saveLocation, saveUsage, setAccount, state } from './store.js';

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

export const onboardingUi = {
  getAccount: () => account,
  patchAccount: (patch) => { setAccount({ ...account, ...patch }); saveAccount(account); },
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
