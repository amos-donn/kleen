// By-region data explorer: public API and view entry. State, data, rendering and events live in sibling modules.
import { buildModel, computeResult, effVolume, estimateRows, loadBase, resultRegionCode } from './explorer-data.js';
import { attach, chooseRegion, useDefaultRegion } from './explorer-events.js';
import { embedMessageHtml, emptyHtml, errorHtml, finishMapPaint, pageHtml, panelHtml, syncPicker } from './explorer-render.js';
import { ensureCss, ensureGeo, loadState, regionCodeFromValue, syncRegionUrl, urlRegionParam } from './explorer-state.js';
import { S } from './explorer-state.js';

export async function view(opts = {}) {
  S.embedded = !!opts.panel;
  await ensureCss();
  S.st = loadState();
  S.estRegion = '';
  S.focusCode = null;
  S.pin = null;
  S.pinNoData = null;
  S.pinMode = false;
  S.pinMsg = '';
  S.pinBusy = false;
  S.geoBusy = false;
  S.geoMsg = '';
  S.geoAttempt++;
  S.activeSeq = 0;
  S.lastPickCode = null;
  const rawParam = urlRegionParam();
  const urlCode = rawParam != null ? regionCodeFromValue(rawParam) : '';
  if (urlCode) {
    S.estRegion = urlCode;
    S.focusCode = urlCode;
    if (S.ctx.setRegion) S.ctx.setRegion(urlCode, '');
  } else if (rawParam != null && rawParam !== '') {
    syncRegionUrl('');
  }
  if (S.st.view === 'map') { try { await ensureGeo(); } catch (e) { /* handled in chart */ } }
  let loaded;
  try {
    loaded = await loadBase();
  } catch (e) {
    if (S.embedded) { S.base = null; S.model = null; return embedMessageHtml('Kleen could not build the region map for this request.'); }
    return errorHtml('Kleen could not build the region explorer from these rows. Check the data and try again.');
  }
  if (loaded.empty) { S.base = null; S.model = null; return S.embedded ? embedMessageHtml('Enter tokens to see this request by region.') : await emptyHtml(loaded.range); }
  S.base = loaded;
  if (S.embedded && !S.base.saved && Array.isArray(S.base.rows) && S.base.rows.length) {
    try {
      const engineModel = buildModel(await estimateRows(S.base.rows, S.base.range, ''));
      S.base.engineRegionCount = engineModel.byCode.size;
      S.base.engineRegionCodes = new Set(engineModel.byCode.keys());
    } catch (e) {
      S.base.engineRegionCount = null;
      S.base.engineRegionCodes = null;
    }
  }
  S.estRegion = urlCode || S.base.regionCode || resultRegionCode(S.base.result);
  S.focusCode = S.estRegion || null;
  const eff = effVolume();
  let result;
  try {
    result = await computeResult(eff, S.estRegion);
  } catch (e) {
    if (S.embedded) { S.base = null; S.model = null; return embedMessageHtml('Kleen could not build the region map for this request.'); }
    return errorHtml('Kleen could not build the region explorer from these rows. Check the data and try again.');
  }
  S.model = buildModel(result);
  S.estRegion = resultRegionCode(result) || S.estRegion;
  S.focusCode = S.estRegion || null;
  if (urlCode) syncRegionUrl(S.estRegion);
  S.redrawCount = 0;
  attach();
  const html = S.embedded ? panelHtml() : pageHtml();
  const afterPaint = () => { if (document.getElementById('rg-pick')) syncPicker(); finishMapPaint(); };
  setTimeout(afterPaint, 0);
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => requestAnimationFrame(afterPaint));
  return html;
}

export async function viewRegions() { return view({ panel: false }); }

export async function viewPanel() { return view({ panel: true }); }

export async function selectFromHost(code) {
  if (!document.getElementById('region-explorer') || !S.base || !S.model) return;
  const want = String(code || '').trim().toUpperCase();
  if (!want) { await useDefaultRegion(); return; }
  if (want === String(S.estRegion || '').toUpperCase()) return;
  await chooseRegion(want, { focusAfter: false });
}

export function createExplorer(c) {
  S.ctx = c;
  ({ visibleResults: S.visibleResults, loadSaved: S.loadSaved, clampHistoryRange: S.clampHistoryRange } = c);
  return { viewRegions, viewPanel, selectFromHost };
}
