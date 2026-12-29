// Regions explorer rendering: HTML builders, DOM sync and detail panel.
import { withBase } from '../src/base.js';
import { barHtml, mapLegendHtml, rankedHtml } from './explorer-charts.js';
import { LABEL, METRICS, PRIV_NOTE, VIEWS, VOL_MAX, esc, fmtGridCarbon, fmtPair } from './explorer-format.js';
import { scrollPick } from './explorer-picker-dom.js';
import { hitLayerHtml, isTabletWidth, layoutHitLayer } from './region-hits.js';
import { baseTokens, effVolume, pathFor, pickerRegions, regName, regionLineText, regionMeta, regionProfile, regionsWithData, routingLineText, routingMeta, routingPairText, routingRangeText, totalRegions, viewData } from './explorer-data.js';
import { getHitGeometry, mapView } from './explorer-state.js';
import { S } from './explorer-state.js';

export function unavailableHtml(res) {
  const rt = (res && res.routing) || {};
  const near = (res && res.nearest) || rt.nearest || null;
  const pair = (res && res.pair) || rt.pair || '';
  const noData = !!(res && (res.reason === 'region-no-data' || res.noEstimate));
  const line = (res && res.line) || (noData ? 'No estimate for this location.' : 'This model is not served in the selected region.');
  const title = noData ? 'No estimate' : 'No estimate for this model and region pair';
  const btn = near ? (noData ? `Switch to nearest region with data: ${near.name}` : `Switch region to ${near.name}`) : '';
  return `<div class="rg-blocked" data-rg-unavailable data-model-region-pair="${esc(pair)}" data-model-routing="${esc(rt.line || line)}">
    <p class="rg-blocked-title">${esc(title)}</p>
    <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${esc(line)}</p>
    ${pair ? `<p class="hint" data-route-pair data-model-region-pair>${esc(pair)}</p>` : ''}
    ${near ? `<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-rg-action="use-nearest-region" data-code="${esc(near.code)}" data-name="${esc(near.name)}">${esc(btn)}</button></div>` : ''}
  </div>`;
}

export function pinSvg() {
  if (!S.pin || !S.geo) return '';
  const view = mapView();
  const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
  const lx = Math.round((((S.pin.lon - view[0]) / (view[2] - view[0])) * W) * 10) / 10;
  const ly = Math.round((((view[1] - S.pin.lat) / (view[1] - view[3])) * H) * 10) / 10;
  return `<g class="rg-pin" aria-hidden="true" data-rg-pin="1">
        <line class="rg-pin-stem" x1="${lx}" y1="${ly}" x2="${lx}" y2="${Math.max(8, ly - 18)}" vector-effect="non-scaling-stroke"/>
        <circle class="rg-pin-ring" cx="${lx}" cy="${ly}" r="8.5" vector-effect="non-scaling-stroke"/>
        <circle class="rg-pin-dot" cx="${lx}" cy="${ly}" r="3"/>
      </g>`;
}

export function mapHtml(data) {
  if (!S.geo) return `<p class="hint rg-empty">The map outlines could not load. <button type="button" class="btn btn-secondary btn-sm" data-rg-action="retry-map">Retry</button></p>`;
  const view = mapView();
  const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
  const projX = (lon) => Math.round((((lon - view[0]) / (view[2] - view[0])) * W) * 10) / 10;
  const projY = (lat) => Math.round((((view[1] - lat) / (view[1] - view[3])) * H) * 10) / 10;
  const dataBy = new Map(data.list.map((r) => [r.code, r]));
  const noData = Object.keys(S.geo.regions)
    .filter((c) => !dataBy.has(c))
    .sort((a, b) => S.geo.regions[a].n.localeCompare(S.geo.regions[b].n));
  const order = [...data.list.map((r) => r.code), ...noData];
  const hitGeom = getHitGeometry();
  const roving = order.includes(S.focusCode) ? S.focusCode : (order.includes(S.estRegion) ? S.estRegion : order[0]);
  const paths = order.map((code) => {
    const entry = S.geo.regions[code];
    if (!entry) return '';
    const r = dataBy.get(code);
    const name = r ? r.name : entry.n;
    const prof = regionProfile(code);
    const carbonTxt = prof.gridCarbon == null ? 'no data' : fmtGridCarbon(prof.gridCarbon);
    const waterTxt = prof.waterStress || 'no data';
    let label;
    if (r) {
      const pair = fmtPair(r.low, r.high);
      label = `${name}, ${pair[0]} to ${pair[1]} ${data.unit}${S.estRegion === code ? ', selected estimate region' : ''}`;
    } else {
      label = `${name}, no estimate data in this view`;
    }
    label += `, grid carbon ${carbonTxt}, water stress ${waterTxt}`;
    const cls = `rg-region${r ? '' : ' is-nodata'}${S.estRegion === code ? ' is-est' : ''}`;
    // Pass 29: marker dots are visual only; the single hit layer below owns
    // every target, including the three marker regions.
    const dot = entry.d ? `<circle class="rg-micro" cx="${projX(entry.d[0])}" cy="${projY(entry.d[1])}" r="6" vector-effect="non-scaling-stroke"/>` : '';
    return `<g class="${cls}" data-rg-region="${esc(code)}" data-rg-name="${esc(name)}" role="option" aria-selected="${S.estRegion === code}" aria-label="${esc(label)}" tabindex="${code === roving ? '0' : '-1'}"><path d="${pathFor(entry)}" vector-effect="non-scaling-stroke"/>${dot}</g>`;
  }).join('');
  const hasSelection = !!(S.estRegion && S.geo.regions[S.estRegion]);
  // Pass 29: one aria-hidden target layer replaces the old marker circles and
  // the Pass 28 44 px rectangles. Tablet embedded maps emit all 40 targets so
  // any tap inside a target resolves through shape geometry; other widths emit
  // only marker targets, which keeps marker picking on phone and desktop.
  const targets = hitGeom ? hitLayerHtml(hitGeom, order, S.embedded && isTabletWidth()) : '';
  const detail = hasSelection ? detailHtml(S.estRegion) : '';
  return `<div class="rg-map-wrap">
    <div class="rg-map${S.pinMode ? ' is-pinmode' : ''}${hasSelection ? ' has-selection' : ''}">
      <svg class="rg-map-svg" viewBox="0 0 ${W} ${H}" role="listbox" aria-label="Covered countries, ${totalRegions()} regions" aria-describedby="rg-map-help" preserveAspectRatio="xMidYMid meet">
        <g class="rg-regions">${paths}</g>
        ${targets ? `<g class="rg-hits" aria-hidden="true">${targets}</g>` : ''}
        ${pinSvg()}
      </svg>
    </div>
    <p class="sr-only" id="rg-map-help">Map of ${totalRegions()} covered countries. Use arrow keys to move through the list. Press Enter or Space to select the estimate region.</p>
    <div class="rg-detail pos-bl" id="rg-detail" data-rg-detail="${hasSelection ? esc(S.estRegion) : ''}" data-rg-pinned="${hasSelection ? 'true' : 'false'}"${hasSelection ? '' : ' hidden'}>${detail}</div>
  </div>`;
}

export function layoutMapHits() {
  const svg = document.querySelector('#rg-chart .rg-map-svg');
  if (svg) layoutHitLayer(svg);
}

export function finishMapPaint() {
  if (S.st.view !== 'map' || !S.model) return;
  layoutMapHits();
  const el = document.getElementById('rg-detail');
  if (!el) return;
  if (S.estRegion && S.geo && S.geo.regions[S.estRegion]) {
    if (el.hidden || el.dataset.rgDetail !== S.estRegion) showDetail(S.estRegion, true);
    else { el.dataset.rgPinned = 'true'; placeDetail(S.estRegion); }
  } else if (!el.hidden) hideDetail();
}

export function barNoteHtml() {
  return '';
}

export function pickerHtml() {
  if (!S.embedded) return '';
  const p = pickerRegions();
  if (!p) return '';
  const selected = S.estRegion || '';
  const tab = p.list.some((r) => r.code === selected) ? selected : (p.list[0] && p.list[0].code);
  const allOn = S.pickFilter !== 'data';
  const rows = p.list.map((r) => {
    const data = p.codes.has(r.code);
    const on = r.code === selected;
    const hidden = S.pickFilter === 'data' && !data;
    return `<li class="rg-pick-opt${data ? ' is-data' : ''}${on ? ' is-on' : ''}" id="rg-pick-${esc(r.code)}" role="option" data-rg-pick="${esc(r.code)}" aria-selected="${on}" tabindex="${r.code === tab ? '0' : '-1'}"${hidden ? ' hidden' : ''}><span class="rg-pick-name">${esc(r.name)}</span>${data ? '<span class="rg-pick-tag">data</span>' : ''}${on ? '<span class="rg-pick-sel" aria-hidden="true">Selected</span>' : ''}</li>`;
  }).join('');
  return `<div class="rg-pick-head">
    <span class="rg-pick-title" id="rg-pick-label">Pick a region</span>
    <div class="rg-pick-bar"><span class="rg-pick-count" id="rg-pick-count">${p.codes.size} of ${p.total} with data</span><div class="rg-pick-filter" role="group" aria-label="Filter regions"><button type="button" class="rg-pick-f${allOn ? ' is-on' : ''}" data-rg-pick-filter="all" aria-pressed="${allOn}">All ${p.total}</button><button type="button" class="rg-pick-f${allOn ? '' : ' is-on'}" data-rg-pick-filter="data" aria-pressed="${!allOn}">With data ${p.codes.size}</button></div></div>
  </div>
  <ul class="rg-pick-list" id="rg-pick-list" role="listbox" aria-label="Pick a region" aria-describedby="rg-pick-count">${rows}</ul>`;
}

export function syncPicker() {
  const host = document.getElementById('rg-pick');
  if (!host) return;
  if (S.st.view === 'map' && !host.firstChild && S.geo) host.innerHTML = pickerHtml();
  const p = pickerRegions();
  if (!p) return;
  const count = document.getElementById('rg-pick-count');
  if (count) count.textContent = `${p.codes.size} of ${p.total} with data`;
  const allBtn = host.querySelector('[data-rg-pick-filter="all"]');
  const dataBtn = host.querySelector('[data-rg-pick-filter="data"]');
  if (allBtn) allBtn.textContent = `All ${p.total}`;
  if (dataBtn) dataBtn.textContent = `With data ${p.codes.size}`;
  host.querySelectorAll('[data-rg-pick-filter]').forEach((b) => {
    const on = b.dataset.rgPickFilter === S.pickFilter;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const allOpts = [...host.querySelectorAll('[data-rg-pick]')];
  if (!allOpts.length) return;
  const selected = S.estRegion || '';
  allOpts.forEach((el) => {
    const code = el.dataset.rgPick;
    const on = code === selected;
    el.classList.toggle('is-on', on);
    el.setAttribute('aria-selected', String(on));
    el.hidden = S.pickFilter === 'data' && !p.codes.has(code);
    const mark = el.querySelector('.rg-pick-sel');
    if (on && !mark) {
      const s = document.createElement('span');
      s.className = 'rg-pick-sel';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = 'Selected';
      el.appendChild(s);
    } else if (!on && mark) mark.remove();
  });
  const opts = allOpts.filter((el) => !el.hidden);
  if (!opts.length) return;
  const active = document.activeElement;
  const activeOpt = active && active.closest ? active.closest('#rg-pick [data-rg-pick]') : null;
  const activeVis = activeOpt && !activeOpt.hidden ? activeOpt : null;
  const selOpt = opts.find((el) => el.dataset.rgPick === selected);
  const tabOpt = activeVis || selOpt || opts[0];
  allOpts.forEach((el) => el.setAttribute('tabindex', el === tabOpt ? '0' : '-1'));
  const list = document.getElementById('rg-pick-list');
  if (list && selOpt && !activeVis && (S.lastPickCode !== selected || selOpt.offsetTop < list.scrollTop || selOpt.offsetTop + selOpt.offsetHeight > list.scrollTop + list.clientHeight)) scrollPick(selOpt, true);
  else if (list && !activeVis && !selOpt && S.lastPickCode !== selected) list.scrollTop = 0;
  S.lastPickCode = selected;
}

export function setPickFilter(v) {
  const next = v === 'data' ? 'data' : 'all';
  if (next === S.pickFilter) return;
  S.pickFilter = next;
  const list = document.getElementById('rg-pick-list');
  if (list) list.scrollTop = 0;
  S.lastPickCode = null;
  syncPicker();
}

export function sourceFootHtml() {
  return `<div class="rg-foot"><p class="hint"><a class="inline-link" href="${withBase('/mockup/method/')}">Method</a></p></div>`;
}

export function contextHtml() {
  if (!S.base || !S.model) return '';
  const total = Math.max(totalRegions(), S.geo ? Object.keys(S.geo.regions || {}).length : 0);
  const withData = regionsWithData();
      const dataCount = withData.size;
    const countryPhrase = dataCount === total ? `${dataCount} countries with data` : `${dataCount} of ${total} countries with data`;
    const blocked = S.pinNoData || (S.model.result && S.model.result.unavailable ? S.model.result : null);
  if (S.embedded) {
    const parts = [];
    const sep = '<span class="rg-ctx-sep"> · </span>';
    const countPart = (text) => `<span class="rg-ctx-count">${text}</span>`;
    const label = S.ctx.requestLabel ? S.ctx.requestLabel() : '';
    if (label) {
      const bits = label.split(' · ');
      parts.push(`<span class="rg-ctx-model">${esc(bits[0])}</span>`);
      if (bits.length > 1) parts.push(`<span class="rg-ctx-req">${esc(bits.slice(1).join(' · '))}</span>`);
    }
    const rm = regionMeta();
    const selected = S.estRegion || (rm && rm.mode === 'selected' ? rm.code : '');
    if (blocked) {
      parts.push(countPart(blocked.line || 'No estimate'));
    } else if (selected) {
      const name = (rm && rm.name) || regName(selected, selected);
      if (withData.has(String(selected).toUpperCase())) {
        parts.push(countPart(dataCount === total ? `${esc(name)} is 1 of the ${dataCount} countries with data` : `${esc(name)} is 1 of the ${dataCount} countries with data (${total} countries total)`));
      } else {
        parts.push(countPart(dataCount === total ? `${esc(name)} is not among the ${dataCount} countries with data` : `${esc(name)} is not among the ${dataCount} countries with data (${total} countries total)`));
      }
    } else {
      parts.push(countPart(countryPhrase));
    }
    return parts.join(sep);
  }
  const bt = baseTokens();
  const eff = effVolume();
  const changed = eff.in !== bt.in || eff.out !== bt.out;
  const parts = [];
  parts.push(S.base.saved ? `Saved result${S.base.saved.day ? ` from ${esc(S.base.saved.day)}` : ''}` : 'Current estimate');
  if (S.base.range) parts.push(`${esc(S.base.range.from)} to ${esc(S.base.range.to)}`);
  if (blocked) parts.push(blocked.line || 'No estimate');
  else parts.push(countryPhrase);
  if (changed) parts.push('volume adjusted');
  parts.push(S.base.saved ? '<a href="#/results">Back to result</a>' : '<a href="#/results">Open Results</a>');
  return parts.join(' · ');
}

export function controlsHtml() {
  const mBtns = METRICS.map(([v, l]) => `<button type="button" class="rg-opt${S.st.metric === v ? ' is-on' : ''}" data-rg-action="metric" data-rg-value="${v}" aria-pressed="${S.st.metric === v}">${l}</button>`).join('');
  const vBtns = VIEWS.map(([v, l]) => `<button type="button" class="rg-opt${S.st.view === v ? ' is-on' : ''}" data-rg-action="view" data-rg-value="${v}" aria-pressed="${S.st.view === v}">${l}</button>`).join('');
  if (S.embedded) {
    return `<div class="rg-bar-controls" role="group" aria-label="Region explorer controls">
    <div class="rg-set" role="group" aria-label="Metric">${mBtns}</div>
    <div class="rg-set" role="group" aria-label="View">${vBtns}</div>
  </div>`;
  }
  const eff = effVolume();
  return `<div class="rg-bar-controls" role="group" aria-label="Region explorer controls">
    <div class="rg-set" role="group" aria-label="Metric">${mBtns}</div>
    <div class="rg-set" role="group" aria-label="View">${vBtns}</div>
    <div class="rg-vol" role="group" aria-label="Volume">
      <span class="rg-vol-lab" aria-hidden="true">Volume</span>
      <label class="rg-vol-field" for="rg-in"><span>Input</span><input class="rg-input num" id="rg-in" data-rg-volume="in" type="number" inputmode="decimal" min="0" max="${VOL_MAX}" step="any" value="${esc(String(Math.round(eff.in)))}" autocomplete="off"></label>
      <label class="rg-vol-field" for="rg-out"><span>Output</span><input class="rg-input num" id="rg-out" data-rg-volume="out" type="number" inputmode="decimal" min="0" max="${VOL_MAX}" step="any" value="${esc(String(Math.round(eff.out)))}" autocomplete="off"></label>
    </div>
  </div>`;
}

export function pinLineText() {
  if (S.pinMode) return 'Click the map to drop a pin.';
  if (S.pinNoData) return '';
  return S.pinMsg;
}

export function regionBarHtml() {
  const selCls = regionMeta() && regionMeta().mode === 'selected' ? ' is-selected' : '';
  if (S.embedded) {
    return `<div class="rg-regionbar rg-embed-bar" aria-label="Estimate region controls">
    <p class="hint rg-region-line${selCls}" id="rg-region-line" data-estimate-region>${esc(regionLineText())}</p>
    <button type="button" class="rg-opt rg-opt-line" data-rg-action="default-region"${S.estRegion ? '' : ' hidden'}>Use default region</button>
    <p class="hint rg-geo-line" id="rg-geo-msg" role="status">${esc(S.geoMsg)}</p>
  </div>`;
  }
  return `<div class="rg-regionbar" aria-label="Estimate region controls">
    <div class="rg-region-actions" role="group" aria-label="Estimate region">
      <button type="button" class="rg-opt rg-opt-line${S.pinMode ? ' is-on' : ''}" data-rg-action="pin-mode" aria-pressed="${S.pinMode}">Drop a pin</button>
      <span class="rg-geo-wrap">
        <button type="button" class="rg-opt rg-opt-line" data-rg-action="geo"${S.geoBusy ? ' aria-busy="true"' : ''}>${S.geoBusy ? 'Finding location…' : 'Use my location'}</button>
        <span class="hint rg-priv">${esc(PRIV_NOTE)}</span>
      </span>
      <button type="button" class="rg-opt rg-opt-line" data-rg-action="default-region"${S.estRegion ? '' : ' hidden'}>Use default region</button>
    </div>
    <p class="hint rg-region-line${selCls}" id="rg-region-line" data-estimate-region>${esc(regionLineText())}</p>
    <p class="hint rg-routing-line" id="rg-routing-line" data-rg-routing data-model-routing-line>${esc(routingLineText())}</p>
    <p class="hint rg-routing-pair" id="rg-routing-pair" data-model-region-pair>${esc(routingPairText())}</p>
    <p class="hint rg-range-label" id="rg-routing-range" data-routing-range-label${routingRangeText() ? '' : ' hidden'}>${esc(routingRangeText())}</p>
    <p class="hint rg-pin-line" id="rg-pin-line" role="status">${esc(pinLineText())}</p>
    <p class="hint rg-geo-line" id="rg-geo-msg" role="status">${esc(S.geoMsg)}</p>
  </div>`;
}

export function pageHtml() {
  const blocked = S.pinNoData || (S.model && S.model.result && S.model.result.unavailable ? S.model.result : null);
  const unavailable = !!blocked;
  const data = unavailable ? null : viewData(S.st.metric);
  const legend = unavailable ? '' : (S.st.view === 'map' ? mapLegendHtml(data, S.embedded) : S.st.view === 'bar' ? barNoteHtml() : '');
  const chart = unavailable ? unavailableHtml(blocked) : (S.st.view === 'map' ? mapHtml(data) : S.st.view === 'bar' ? barHtml(data, S.estRegion) : rankedHtml(data, S.estRegion));
  return `<div class="stack rg-page">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Regions</h1>
      <p class="lead">CO2, water and energy by region.</p>
    </div>
    <section class="panel rg-explorer" id="region-explorer" data-rg-metric="${S.st.metric}" data-rg-view="${S.st.view}" aria-labelledby="rg-heading">
      <div class="panel-head rg-head">
        <div><h2 class="section-title" id="rg-heading">Estimate by region</h2><p class="hint" id="rg-context">${contextHtml()}</p></div>
      </div>
      ${controlsHtml()}
      ${regionBarHtml()}
      <div class="sr-only" id="rg-live" role="status" aria-live="polite" aria-atomic="true"></div>
      <div class="rg-chart" id="rg-chart" data-rg-view="${S.st.view}" data-rg-metric="${S.st.metric}" data-rg-redraw="0">${chart}</div>
      <div id="rg-legend">${legend}</div>
      ${sourceFootHtml()}
    </section>
  </div>`;
}

export function panelHtml() {
  const blocked = S.pinNoData || (S.model && S.model.result && S.model.result.unavailable ? S.model.result : null);
  const unavailable = !!blocked;
  const data = unavailable ? null : viewData(S.st.metric);
  const legend = unavailable ? '' : (S.st.view === 'map' ? mapLegendHtml(data, S.embedded) : S.st.view === 'bar' ? barNoteHtml() : '');
  const chart = unavailable ? unavailableHtml(blocked) : (S.st.view === 'map' ? mapHtml(data) : S.st.view === 'bar' ? barHtml(data, S.estRegion) : rankedHtml(data, S.estRegion));
  return `<div class="rg-explorer rg-embed" id="region-explorer" data-rg-metric="${S.st.metric}" data-rg-view="${S.st.view}" aria-labelledby="rg-heading">
    <p class="hint rg-embed-context" id="rg-context">${contextHtml()}</p>
    ${controlsHtml()}
    ${regionBarHtml()}
    <div class="sr-only" id="rg-live" role="status" aria-live="polite" aria-atomic="true"></div>
    <div class="rg-chart" id="rg-chart" data-rg-view="${S.st.view}" data-rg-metric="${S.st.metric}" data-rg-redraw="0">${chart}</div>
    <div class="rg-pick" id="rg-pick">${pickerHtml()}</div>
    <div id="rg-legend">${legend}</div>
    ${sourceFootHtml()}
  </div>`;
}

export function embedMessageHtml(msg) {
  return `<div class="rg-explorer rg-embed" id="region-explorer" data-rg-metric="${S.st.metric}" data-rg-view="${S.st.view}" aria-labelledby="rg-heading"><p class="hint rg-empty">${esc(msg)}</p></div>`;
}

export async function emptyHtml(range) {
  const { exampleEstimateHtml } = await import('./example.js');
  return `<div class="stack rg-page">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Regions</h1><p class="lead">CO2, water and energy by region.</p></div>
    <section class="panel empty-state" aria-label="No usage in this period">
      <h2 class="panel-title">No results in this period.</h2>
      <p class="hint mt8">No usage from ${esc(range.from)} to ${esc(range.to)}.</p>
      <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
    </section>
    ${await exampleEstimateHtml(S.ctx.engine, { title: 'Example saved result' })}
  </div>`;
}

export function errorHtml(msg) {
  return `<div class="stack rg-page">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Regions</h1></div>
    <section class="panel rg-explorer"><p class="err" role="alert">${esc(msg)}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Analyze home</a></p></section>
  </div>`;
}

export function syncRegionBar() {
  const root = document.getElementById('region-explorer');
  if (!root) return;
  const pinBtn = root.querySelector('[data-rg-action="pin-mode"]');
  if (pinBtn) {
    pinBtn.classList.toggle('is-on', S.pinMode);
    pinBtn.setAttribute('aria-pressed', String(S.pinMode));
  }
  const geoBtn = root.querySelector('[data-rg-action="geo"]');
  if (geoBtn) {
    geoBtn.textContent = S.geoBusy ? 'Finding location…' : 'Use my location';
    if (S.geoBusy) geoBtn.setAttribute('aria-busy', 'true'); else geoBtn.removeAttribute('aria-busy');
  }
  const defBtn = root.querySelector('[data-rg-action="default-region"]');
  if (defBtn) defBtn.hidden = !S.estRegion;
  const line = document.getElementById('rg-region-line');
  if (line) {
    line.textContent = regionLineText();
    const rm = regionMeta();
    line.classList.toggle('is-selected', !!(rm && rm.mode === 'selected'));
  }
  const rl = document.getElementById('rg-routing-line');
  if (rl) rl.textContent = routingLineText();
  const rp = document.getElementById('rg-routing-pair');
  if (rp) rp.textContent = routingPairText();
  const rr = document.getElementById('rg-routing-range');
  if (rr) { const t = routingRangeText(); rr.textContent = t; rr.hidden = !t; }
  const pl = document.getElementById('rg-pin-line');
  if (pl) pl.textContent = pinLineText();
  const gl = document.getElementById('rg-geo-msg');
  if (gl) gl.textContent = S.geoMsg;
  const mapEl = document.querySelector('#rg-chart .rg-map');
  if (mapEl) mapEl.classList.toggle('is-pinmode', S.pinMode);
}

export function syncControls() {
  const panel = document.getElementById('region-explorer');
  if (panel) { panel.dataset.rgMetric = S.st.metric; panel.dataset.rgView = S.st.view; }
  document.querySelectorAll('#region-explorer [data-rg-action="metric"]').forEach((b) => {
    const on = b.dataset.rgValue === S.st.metric;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  document.querySelectorAll('#region-explorer [data-rg-action="view"]').forEach((b) => {
    const on = b.dataset.rgValue === S.st.view;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const ctxEl = document.getElementById('rg-context');
  if (ctxEl) ctxEl.innerHTML = contextHtml();
  syncRegionBar();
  syncPicker();
}

export function announceChange() {
  const live = document.getElementById('rg-live');
  if (live) live.textContent = `${LABEL.metric[S.st.metric]}, ${LABEL.view[S.st.view]} view.`;
}

export function announceRegion() {
  const live = document.getElementById('rg-live');
  if (!live) return;
  if (S.pinNoData) { live.textContent = S.pinNoData.line; return; }
  const rm = regionMeta();
  const rt = routingMeta();
  const base = rm && rm.mode === 'selected'
    ? `Region selected: ${(rm.line || `Region: ${rm.name}.`).replace(/^Region:\s*/, '')}`
    : 'Default region selected: provider routing split.';
  live.textContent = rt && rt.line ? `${base} Model routing: ${rt.line}` : base;
}

export function mapOptions() {
  return [...document.querySelectorAll('#rg-chart [data-rg-region]')];
}

export function setRoving(code) {
  mapOptions().forEach((g) => g.setAttribute('tabindex', g.dataset.rgRegion === code ? '0' : '-1'));
}

export function focusMapOption(code) {
  const g = mapOptions().find((el) => el.dataset.rgRegion === code);
  if (!g) return;
  S.focusCode = code;
  setRoving(code);
  try { g.focus({ preventScroll: true }); } catch (e) { try { g.focus(); } catch (e2) { /* ignore */ } }
}

export function focusBarCode(code) {
  const el = [...document.querySelectorAll('#rg-chart [data-rg-bar]')].find((b) => b.dataset.rgBar === code);
  if (!el) return;
  try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { /* ignore */ } }
}

export function focusRankCode(code) {
  const el = [...document.querySelectorAll('#rg-chart [data-rg-rank]')].find((b) => b.dataset.rgRank === code);
  if (!el) return;
  try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { /* ignore */ } }
}

export function focusSelectedControl(code) {
  if (!code) return;
  if (S.st.view === 'map') focusMapOption(code);
  else if (S.st.view === 'bar') focusBarCode(code);
  else if (S.st.view === 'ranked') focusRankCode(code);
}

export function detailOverlapsRegion(g) {
  const el = document.getElementById('rg-detail');
  if (!el || el.hidden || !g) return false;
  const d = el.getBoundingClientRect();
  // Pass 24: test each polygon of a multi-part region separately. A single
  // path can hold mainland France plus overseas polygons, and its union bbox
  // would block every corner even when the corner is over open ocean.
  const svg = document.querySelector('#rg-chart .rg-map-svg');
  const entry = S.geo && S.geo.regions && S.geo.regions[g.dataset.rgRegion];
  const ctm = svg && svg.getScreenCTM ? svg.getScreenCTM() : null;
  if (entry && entry.p && ctm && ctm.inverse) {
    const inv = ctm.inverse();
    const a = new DOMPoint(d.left, d.top).matrixTransform(inv);
    const c = new DOMPoint(d.right, d.bottom).matrixTransform(inv);
    const view = mapView();
    const W = 1000, H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
    const px = (lon) => (((lon - view[0]) / (view[2] - view[0])) * W);
    const py = (lat) => (((view[1] - lat) / (view[1] - view[3])) * H);
    const x1 = Math.min(a.x, c.x), x2 = Math.max(a.x, c.x), y1 = Math.min(a.y, c.y), y2 = Math.max(a.y, c.y);
    const pad = 2;
    for (const flat of entry.p) {
      let bx1 = Infinity, bx2 = -Infinity, by1 = Infinity, by2 = -Infinity;
      for (let i = 0; i + 1 < flat.length; i += 2) {
        const x = px(Number(flat[i])), y = py(Number(flat[i + 1]));
        if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
        if (x < bx1) bx1 = x; if (x > bx2) bx2 = x;
        if (y < by1) by1 = y; if (y > by2) by2 = y;
      }
      if (bx2 < bx1 || by2 < by1) continue;
      if (x2 + pad > bx1 && x1 - pad < bx2 && y2 + pad > by1 && y1 - pad < by2) return true;
    }
    if (Array.isArray(entry.d) && entry.d.length >= 2) {
      const mx = px(Number(entry.d[0])), my = py(Number(entry.d[1]));
      if (x2 + pad > mx - 6 && x1 - pad < mx + 6 && y2 + pad > my - 6 && y1 - pad < my + 6) return true;
    }
    return false;
  }
  const r = g.getBoundingClientRect();
  return !(d.right <= r.left || d.left >= r.right || d.bottom <= r.top || d.top >= r.bottom);
}

export function placeDetail(code) {
  const el = document.getElementById('rg-detail');
  if (!el || el.hidden) return;
  el.classList.remove('pos-br', 'pos-tl', 'pos-tr', 'pos-below');
  el.classList.add('pos-bl');
  const g = mapOptions().find((x) => x.dataset.rgRegion === code);
  if (!g) return;
  if (window.matchMedia && window.matchMedia('(max-width: 520px)').matches) return;
  if (!detailOverlapsRegion(g)) return;
  for (const c of ['pos-br', 'pos-tl', 'pos-tr']) {
    el.classList.remove('pos-bl', 'pos-br', 'pos-tl', 'pos-tr', 'pos-below');
    el.classList.add(c);
    if (!detailOverlapsRegion(g)) return;
  }
  el.classList.remove('pos-bl', 'pos-br', 'pos-tl', 'pos-tr');
  el.classList.add('pos-below');
}

export function renderChart() {
  if (!S.model) return;
  const ch = document.getElementById('rg-chart');
  if (!ch) return;
  const blocked = S.pinNoData || (S.model.result && S.model.result.unavailable ? S.model.result : null);
  if (blocked) {
    ch.dataset.rgView = S.st.view;
    ch.dataset.rgMetric = S.st.metric;
    ch.innerHTML = unavailableHtml(blocked);
    const lg = document.getElementById('rg-legend');
    if (lg) lg.innerHTML = '';
    S.lastHover = null;
    S.redrawCount++;
    ch.dataset.rgRedraw = String(S.redrawCount);
    syncRegionBar();
    syncPicker();
    return;
  }
  const active = document.activeElement;
  const activeOpt = active && active.closest ? active.closest('#rg-chart [data-rg-region]') : null;
  const keepCode = activeOpt ? activeOpt.dataset.rgRegion : null;
  const data = viewData(S.st.metric);
  ch.dataset.rgView = S.st.view;
  ch.dataset.rgMetric = S.st.metric;
  ch.innerHTML = S.st.view === 'map' ? mapHtml(data) : S.st.view === 'bar' ? barHtml(data, S.estRegion) : rankedHtml(data, S.estRegion);
  const legend = document.getElementById('rg-legend');
  if (legend) legend.innerHTML = S.st.view === 'map' ? mapLegendHtml(data, S.embedded) : S.st.view === 'bar' ? barNoteHtml() : '';
  S.lastHover = null;
  S.redrawCount++;
  ch.dataset.rgRedraw = String(S.redrawCount);
  if (S.st.view === 'map') {
    if (keepCode) focusMapOption(keepCode);
    else if (S.estRegion && S.geo && S.geo.regions[S.estRegion]) showDetail(S.estRegion, true);
    else hideDetail();
    layoutMapHits();
  }
  syncRegionBar();
  syncPicker();
}

export function detailHtml(code) {
  if (!S.model) return '';
  const data = viewData(S.st.metric);
  const r = data.list.find((x) => x.code === code);
  const entry = S.geo && S.geo.regions && S.geo.regions[code];
  const prof = regionProfile(code);
  const name = r ? r.name : (entry ? entry.n : regName(code, code));
  const carbon = prof.gridCarbon == null ? 'No data' : fmtGridCarbon(prof.gridCarbon);
  const carbonHtml = prof.gridCarbon != null && prof.gridCarbonSourceUrl
    ? `<a class="rg-d-src" href="${esc(prof.gridCarbonSourceUrl)}" target="_blank" rel="noopener noreferrer" title="Grid carbon source${prof.gridCarbonYear ? `, ${esc(String(prof.gridCarbonYear))}` : ''}">${esc(carbon)}</a>`
    : esc(carbon);
  const water = prof.waterStress ? prof.waterStress : 'No data';
  const note = r ? '' : '<span class="rg-d-sub">No estimate data for this region in this view.</span>';
  return `<span class="rg-d-name">${esc(name)}</span>
    <span class="rg-d-row"><span class="rg-d-k">Grid carbon</span><span class="rg-d-v num">${carbonHtml}</span></span>
    <span class="rg-d-row"><span class="rg-d-k">Water stress</span><span class="rg-d-v">${esc(water)}</span></span>${note}`;
}

export function showDetail(code, pinned) {
  const el = document.getElementById('rg-detail');
  if (!el) return;
  const html = detailHtml(code);
  if (!html) { hideDetail(); return; }
  el.innerHTML = html;
  el.hidden = false;
  el.dataset.rgDetail = code;
  el.dataset.rgPinned = pinned ? 'true' : 'false';
  placeDetail(code);
}

export function hideDetail() {
  const el = document.getElementById('rg-detail');
  if (!el) return;
  el.hidden = true;
  el.innerHTML = '';
  delete el.dataset.rgDetail;
  delete el.dataset.rgPinned;
}

export function showHomeDetail() {
  if (S.estRegion && S.geo && S.geo.regions[S.estRegion]) showDetail(S.estRegion, true);
  else hideDetail();
}
