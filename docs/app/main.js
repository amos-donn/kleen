import { initTouchPress } from '../src/touch-press.js';
import { boot } from './boot.js';
import { locationFields, setTokenRules } from './connect.js';
import { esc, fmtInt, fmtPct, fmtRange, fmtTokens } from './format.js';
import { confPill, estimatedPill, fmtKm, hasCoords, measuredPill, pill, placeAtCoordinate, placeText, providerChainHtml, resolvedBlock, siteEnergyInfo, siteWaterInfo } from './helpers.js';
import { initInteractions } from './interactions.js';
import { render } from './render.js';
import { app, hooks, resultsApi, setMapUi } from './runtime.js';
import { applySidebarState, initSideTips } from './shell.js';
import { currentResult, installStorageSync, setStorageRenderHook, state, updateCarbonTotal } from './store.js';
import { checkPair, parseTokens } from './tokens.js';

// Kleen app entry. Wires runtime, renderer, interactions and boot.
window.__kleenBootStarted = true;
initTouchPress();
setStorageRenderHook(render);
installStorageSync();
setTokenRules({ checkPair, parseTokens });
hooks.render = render;
setMapUi({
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
});
initInteractions();
initSideTips();
applySidebarState();
boot();
/* Live total for the Carbon buy panel */
app.addEventListener('input', (e) => { if (e.target && e.target.id === 'cr-tonnes') updateCarbonTotal(); });
app.addEventListener('change', (e) => { if (e.target && (e.target.id === 'cr-portfolio' || e.target.id === 'cr-tonnes')) updateCarbonTotal(); });
