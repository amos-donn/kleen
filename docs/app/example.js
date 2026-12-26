// Shared example estimate for first-run empty states.
// Every number comes from engine.estimate() for the default example model and region.
import { esc, fmtInt, fmtRange, todayISO } from './format.js';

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

function fallbackHtml(note, actions) {
  return `<section class="panel empty-state example-panel" aria-label="Example estimate">
    <div class="panel-head example-head"><h2 class="section-title">Example estimate</h2><span class="pill pill-optional">Example</span></div>
    <p class="hint mt8">The example estimate needs the Kleen engine data. Check your connection, then try again.</p>
    ${note ? `<p class="hint mt12">${esc(note)}</p>` : ''}
    ${actions ? `<div class="row-actions mt16">${actions}</div>` : ''}
  </section>`;
}

// opts: { note, actions, regionLine }
export async function exampleEstimateHtml(engine, opts = {}) {
  const { note = '', actions = '', regionLine = false } = opts;
  if (!engine || typeof engine.estimate !== 'function') return fallbackHtml(note, actions);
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
    return fallbackHtml(note, actions);
  }
  const t = result && result.totals;
  if (!result || result.unavailable || !t || !t.energy || !t.water || !t.water.total || !t.co2) {
    return fallbackHtml(note, actions);
  }
  const modelName = (result.routing && result.routing.modelName) || x.model;
  const regionName = (result.region && result.region.name) || x.regionName;
  const sourceCount = Array.isArray(result.sources) ? result.sources.length : 0;
  const context = `A real Kleen estimate for ${modelName} in ${regionName}, with ${fmtInt(x.inputTokens)} input and ${fmtInt(x.outputTokens)} output tokens. This is an example, not your usage.`;
  const source = `Source: Kleen engine estimate for ${modelName} in ${regionName} (${fmtInt(x.inputTokens)} input, ${fmtInt(x.outputTokens)} output tokens)${sourceCount ? `, ${sourceCount} sources` : ''}; ranges run low to high.`;
  const rline = regionLine && result.region && result.region.line ? result.region.line : '';
  return `<section class="panel example-panel" aria-label="Example estimate" data-example-estimate>
    <div class="panel-head example-head"><h2 class="section-title">Example estimate</h2><span class="pill pill-optional">Example</span></div>
    <p class="hint">${esc(context)}</p>
    ${rline ? `<p class="hint mt8">${esc(rline)}</p>` : ''}
    <div class="stats example-stats">
      ${statHtml('Energy', 'energy', t.energy)}
      ${statHtml('Water', 'water', t.water.total)}
      ${statHtml('CO2', 'co2', t.co2)}
    </div>
    <p class="meta-line">${esc(source)}</p>
    ${note ? `<p class="hint mt12">${esc(note)}</p>` : ''}
    ${actions ? `<div class="row-actions mt16">${actions}</div>` : ''}
  </section>`;
}
