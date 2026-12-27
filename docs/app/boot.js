import { consumeFocusReturn } from '../src/base.js';
import { STORAGE_MSG } from '../src/storage-safe.js';
import { loadAreaProfile, loadRoutingMap } from './areas.js';
import { startTrialFlow } from './connect.js';
import { hasCoords } from './helpers.js';
import { createModelRouting } from './model-routing.js';
import { clearPendingCheckout, loadPendingCheckout } from './plans.js';
import { render } from './render.js';
import { activeRoute } from './router.js';
import { app, engine } from './runtime.js';
import { account, loadCheckoutDraft, saveCheckoutDraft, saveKeys, saveUsage, setBooted, state } from './store.js';

export async function boot() {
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
      saveUsage('openrouter', { remove: true });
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
    setBooted(true);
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
