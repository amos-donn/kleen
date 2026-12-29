// Shared loader for the real Kleen engine in the browser (landing demos and previews).
// Fetches each read-only data file on demand and returns the same createEngine the app uses.
import { createEngine } from '../src/estimator.js';
import { fmtRange } from '../app/format.js';
import { MODEL_CATALOG, providerForModel } from '../app/models.js';
import { CONFIDENCE_LABEL } from '../src/constants.js';
import { fetchJsonTimeout } from '../src/base.js';

export const READ_DATE = '2026-12-26';

// The app sends each model with its own provider. Landing demos use the same rule.
export { providerForModel };

export function modelOptionsHtml() {
  return MODEL_CATALOG.map((m) => `<option value="${m.id}">${m.name} (${m.groupLabel})</option>`).join('');
}

const filePromises = new Map();

// Each engine JSON file is fetched once, and only when a caller needs it.
export function loadEngineFile(name) {
  if (!filePromises.has(name)) {
    filePromises.set(name, (async () => {
      const path = `../data/${name}`;
      return fetchJsonTimeout(new URL(path, import.meta.url), {}, 8000);
    })().catch((err) => { filePromises.delete(name); throw err; }));
  }
  return filePromises.get(name);
}

// us-states.json is only needed for geolocation lookups, not for estimates.
export function loadUsStates() {
  return loadEngineFile('us-states.json');
}

let enginePromise = null;

// An estimate needs only the area profile, routing map and model energy table.
// us-states.json is left out and fetched on demand by location callers.
export function loadEngine() {
  if (!enginePromise) {
    enginePromise = (async () => {
      const [areaProfile, routingMap, modelEnergy] = await Promise.all([
        loadEngineFile('area-profile.json'),
        loadEngineFile('routing-map.json'),
        loadEngineFile('model-energy.json'),
      ]);
      return createEngine({ areaProfile, routingMap, modelEnergy });
    })().catch((err) => { enginePromise = null; throw err; });
  }
  return enginePromise;
}

// Engine totals are in Wh, mL and g. app/format.js takes kWh, L and g bases and gives display strings.
export function rangeOf(range, kind) {
  const scaled = kind === 'energy' || kind === 'water'
    ? { low: range.low / 1000, mid: range.mid / 1000, high: range.high / 1000 }
    : range;
  const out = fmtRange(scaled, kind);
  return { range: out.range, mid: `mid ${out.mid}`, raw: out };
}

// One estimate row -> display halves plus routing facts.
export function summarize(res) {
  const t = res.totals;
  const entry = res.entries && res.entries[0];
  return {
    energy: rangeOf(t.energyWh, 'energy'),
    water: rangeOf(t.totalWaterMl, 'water'),
    co2: rangeOf(t.co2G, 'co2'),
    regions: res.regions ? res.regions.length : 0,
    sources: entry && Array.isArray(entry.sources) ? entry.sources : [],
    sourceRoles: entry && entry.sourceRoles ? entry.sourceRoles : {},
    confidence: CONFIDENCE_LABEL,
  };
}
