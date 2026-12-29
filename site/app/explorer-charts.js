// Chart HTML builders for the Regions explorer (map legend, bars, ranked table).
import { esc, fmtPair, LABEL } from './explorer-format.js';

export function mapLegendHtml(data, embedded) {
  const hint = embedded ? '' : `<span class="hint rg-legend-hint">${data.list.length === data.totalRegions ? `${data.list.length} countries in this estimate.` : `${data.list.length} of ${data.totalRegions} countries in this estimate.`}</span>`;
  return `<div class="rg-legend-row rg-legend-keys">
    <span class="rg-leg-item"><span class="rg-sw rg-sw-land" aria-hidden="true"></span>Land</span>
    <span class="rg-leg-item"><span class="rg-sw rg-sw-selected" aria-hidden="true"></span>Selected region</span>
    ${hint}
  </div>`;
}

export function barHtml(data, estRegion) {
  if (!data.list.length) return `<p class="hint rg-empty">No region data for this estimate.</p>`;
  const max = data.maxHigh > 0 ? data.maxHigh : 1;
  const rows = data.list.map((r) => {
    const pair = fmtPair(r.low, r.high);
    const lo = Math.max(0, Math.min(100, (r.low / max) * 100));
    const hi = Math.max(0, Math.min(100, (r.high / max) * 100));
    const mid = Math.max(0, Math.min(100, (r.mid / max) * 100));
    const w = Math.max(0, hi - lo);
    const label = `${r.name}, ${pair[0]} to ${pair[1]} ${data.unit}`;
    const on = estRegion === r.code;
    return `<button type="button" class="rg-bar-row${on ? ' is-on' : ''}" data-rg-bar="${esc(r.code)}" aria-pressed="${on}" aria-label="${esc(label)}">
      <span class="rg-bar-name">${esc(r.name)}</span>
      <span class="rg-track" aria-hidden="true"><span class="rg-bar" style="width:${hi.toFixed(2)}%"></span><span class="rg-band" style="left:${lo.toFixed(2)}%;width:${w.toFixed(2)}%"></span><span class="rg-tick" style="left:${mid.toFixed(2)}%"></span></span>
      <span class="rg-bar-val num" aria-hidden="true">${pair[0]} – ${pair[1]} ${esc(data.unit)}</span>
    </button>`;
  }).join('');
  return `<div class="rg-bars" role="group" aria-label="${esc(LABEL.metric[data.metric])} by region, sorted high to low">${rows}</div>`;
}

export function rankedHtml(data, estRegion) {
  if (!data.list.length) return `<p class="hint rg-empty">No region data for this estimate.</p>`;
  const rows = data.list.map((r) => {
    const pair = fmtPair(r.low, r.high);
    const on = estRegion === r.code;
    return `<tr class="${on ? 'is-on' : ''}" data-rg-rank-row="${esc(r.code)}"><th scope="row"><button type="button" class="rg-rank-btn" data-rg-rank="${esc(r.code)}" aria-pressed="${on}">${esc(r.name)}</button></th><td class="num r">${pair[0]}</td><td class="num r">${pair[1]}</td><td class="num r">${esc(data.unit)}</td></tr>`;
  }).join('');
  return `<div class="rg-table-wrap"><table class="rg-rank">
    <caption class="sr-only">Regions sorted by high value, with low and high kept</caption>
    <thead><tr><th scope="col">Region</th><th scope="col" class="r">Low</th><th scope="col" class="r">High</th><th scope="col" class="r">Unit</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}
