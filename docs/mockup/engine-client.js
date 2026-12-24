// Shared loader for the real Kleen engine in the browser (landing demos only).
// Fetches the read-only data files once and returns the same createEngine the app uses.
import { createEngine } from '../src/estimator.js';
import { fmtRange } from '../app/format.js';
import { MODEL_CATALOG, providerForModel } from '../app/models.js';
import { CONFIDENCE_LABEL } from '../src/constants.js';

export const READ_DATE = '2026-12-21';

// The app sends each model with its own provider. Landing demos use the same rule.
export { providerForModel };

export function modelOptionsHtml() {
  return MODEL_CATALOG.map((m) => `<option value="${m.id}">${m.name} (${m.groupLabel})</option>`).join('');
}

let enginePromise = null;

export function loadEngine() {
  if (!enginePromise) {
    enginePromise = (async () => {
      const load = async (path) => {
        const res = await fetch(new URL(path, import.meta.url));
        if (!res.ok) throw new Error(`Could not load ${path}`);
        return res.json();
      };
      const [areaProfile, routingMap, modelEnergy, usStates] = await Promise.all([
        load('../data/area-profile.json'),
        load('../data/routing-map.json'),
        load('../data/model-energy.json'),
        load('../data/us-states.json'),
      ]);
      return createEngine({ areaProfile, routingMap, modelEnergy, usStates });
    })();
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
    confidence: CONFIDENCE_LABEL,
  };
}
