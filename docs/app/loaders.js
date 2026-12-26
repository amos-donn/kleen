import { loadSaved } from './analytics.js';
import { buildRows, countSourceRows, download, hasAnySource, hasStoredKeyData, periodBar } from './connect.js';
import { confPill, estimatedPill, factorValueHtml, gradeOf, hasCoords, measuredPill, periodRange, pill, placeText, providerChainHtml, rangeMathText, siteEnergyInfo, siteWaterInfo, tokenPill, userRegionLabel } from './helpers.js';
import { onboardingUi } from './onboarding-glue.js';
import { clampHistoryRange, visibleResults } from './plans.js';
import { engine, hooks, mapMod, mapUi, setMapMod, setResultsApi } from './runtime.js';
import { account, currentExport, currentResult, renderSeq, setCurrentExport, setCurrentResult, setEstimateRegion, state } from './store.js';

let mapLoadPromise = null;
export async function ensureMap() {
  if (!mapMod) {
    if (!mapLoadPromise) {
      mapLoadPromise = import('./map.js').then((mod) => {
        setMapMod(mod);
        mod.attachMap(mapUi);
        return mod;
      }).catch((err) => { mapLoadPromise = null; throw err; });
    }
    await mapLoadPromise;
  }
  return mapMod;
}

let pagesModPromise = null;
export function loadPages() {
  if (!pagesModPromise) pagesModPromise = import('./pages.js').catch((err) => { pagesModPromise = null; throw err; });
  return pagesModPromise;
}

export let wrappedMod = null;
let wrappedModPromise = null;
export function loadWrapped() {
  if (!wrappedModPromise) {
    wrappedModPromise = import('./wrapped.js').then((mod) => { wrappedMod = mod; return mod; }).catch((err) => { wrappedModPromise = null; throw err; });
  }
  return wrappedModPromise;
}

let resultsModPromise = null;
export function loadResults() {
  if (!resultsModPromise) {
    resultsModPromise = (async () => {
      await ensureMap();
      const mod = await import('./results.js');
      const api = mod.createResults({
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
        render: (opts) => hooks.render(opts), periodRange: () => periodRange(),
        download: (...a) => download(...a),
        getCurrentResult: () => currentResult, setCurrentResult: (r) => { setCurrentResult(r); },
        getCurrentExport: () => currentExport, setCurrentExport: (e) => { setCurrentExport(e); },
        getRenderSeq: () => renderSeq,
      });
      setResultsApi(api);
      return api;
    })().catch((err) => { resultsModPromise = null; throw err; });
  }
  return resultsModPromise;
}

export const loadExplorer = () => import('./explorer.js').then((m) => m.createExplorer({
  state, getAccount: () => account, engine, rangeMathText, periodRange, buildRows,
  visibleResults, loadSaved, clampHistoryRange,
  setRegion: (code, areaId) => setEstimateRegion(code, areaId),
}));

let onboardingModPromise = null;
export function ensureOnboarding() {
  if (!onboardingModPromise) {
    onboardingModPromise = import('./onboarding.js').then((mod) => {
      mod.initOnboarding(onboardingUi);
      return mod;
    }).catch((err) => { onboardingModPromise = null; throw err; });
  }
  return onboardingModPromise;
}

export function resetMapViewState() {
  if (mapMod) { mapMod.resetMapView(state); return; }
  state.mapView = { k: 1, lon: 0, lat: 12 };
  state._tipCenter = null;
}
