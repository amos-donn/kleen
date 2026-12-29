// Shared example estimate for first-run empty states.
// Every number comes from engine.estimate() for the default example model and region.
import { esc, fmtInt, fmtRange, todayISO } from './format.js';
import { bindInspectorAll, factorInspectorItems, inspectorHtml } from './inspector.js';

bindInspectorAll();

export const EXAMPLE_ESTIMATE = Object.freeze({
  modelId: 'gpt-5',
  model: 'GPT-5',
  provider: 'openai',
  region: 'NL',
  regionName: 'Netherlands',
  inputTokens: 1000,
  outputTokens: 2000,
});

function statHtml(label, kind, range) {
  const f = fmtRange(range, kind);
  return `<div class="stat">
    <div class="stat-head"><span class="stat-name">${esc(label)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${esc(f.mid)}</div>
    <div class="stat-range">Range ${esc(f.range)}</div>
  </div>`;
}

function fallbackHtml(title) {
  return `<section class="panel example-panel" aria-label="${esc(title)}">
    <div class="panel-head example-head"><h2 class="section-title">${esc(title)}</h2></div>
    <p class="hint mt8">This example needs the Kleen engine data. Check your connection, then try again.</p>
  </section>`;
}

// opts: { title }
export async function exampleEstimateHtml(engine, opts = {}) {
  const { title = 'Example estimate' } = opts;
  if (!engine || typeof engine.estimate !== 'function') return fallbackHtml(title);
  const x = EXAMPLE_ESTIMATE;
  const day = todayISO();
  let result;
  try {
    result = await engine.estimate({
      rows: [{
        model: x.modelId,
        provider: x.provider,
        inputTokens: x.inputTokens,
        outputTokens: x.outputTokens,
        day,
      }],
      period: { from: day, to: day },
      context: { region: x.region },
    });
  } catch (e) {
    return fallbackHtml(title);
  }
  const t = result && result.totals;
  if (!result || result.unavailable || !t || !t.energy || !t.water || !t.water.total || !t.co2) {
    return fallbackHtml(title);
  }
  const modelName = (result.routing && result.routing.modelName) || x.model;
  const regionName = (result.region && result.region.name) || x.regionName;
  const context = `${modelName} in ${regionName} · ${fmtInt(x.inputTokens)} input · ${fmtInt(x.outputTokens)} output tokens.`;
  return `<section class="panel example-panel" aria-label="${esc(title)}" data-example-estimate>
    <div class="panel-head example-head"><h2 class="section-title">${esc(title)}</h2></div>
    <p class="hint">${esc(context)}</p>
    <div class="stats example-stats">
      ${statHtml('Energy', 'energy', t.energy)}
      ${statHtml('Water', 'water', t.water.total)}
      ${statHtml('CO2', 'co2', t.co2)}
    </div>
    ${inspectorHtml(factorInspectorItems(result.sourceRoles || {}, result.sources || []), { id: 'example-inspector', label: 'Estimate inspector: example factors' })}
  </section>`;
}
