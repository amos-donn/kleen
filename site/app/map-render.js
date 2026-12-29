// Kleen map rendering: pins, groups, sections, layout and list state.
import { CONFIDENCE_LABEL } from '../src/constants.js';
import { esc, fmtPct } from './format.js';
import { clamp, clampView, geometry, LAT_BOT, LAT_TOP, MAP_DIMS } from './map-geometry.js';
import { clearRipple } from './map-ripple.js';
import { applyView, buildGrid, loadMapLevel } from './map-grid.js';

export const PIN_PREVIEW = 5

const SVG_PIN = '<svg class="pin-ico" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1.6C6.3 1.6 1.6 6.3 1.6 12c0 7.7 10.4 18.4 10.4 18.4S22.4 19.7 22.4 12C22.4 6.3 17.7 1.6 12 1.6Z"/><circle cx="12" cy="11.8" r="4.3"/></svg>'

function lowerConf(a, b) {
  const rank = { low: 0, medium: 1, high: 2 };
  return rank[a] <= rank[b] ? a : b;
}

const gradeOf = (x) => x && (x.confidenceGrade || (['low', 'medium', 'high'].includes(x.confidence) ? x.confidence : 'medium'))

function buildGroups(centers, dims, wide) {
  const groups = [];
  for (const c of centers) {
    if (c.lat == null || c.lon == null) continue;
    const col = Math.round(((clamp(c.lon, -180, 180) + 180) / 360) * (dims.cols - 1));
    const row = Math.round(((LAT_TOP - clamp(c.lat, LAT_BOT, LAT_TOP)) / (LAT_TOP - LAT_BOT)) * (dims.rows - 1));
    let g = groups.find((x) => (wide ? (x.col === col && x.row === row) : (Math.abs(x.col - col) <= 1 && Math.abs(x.row - row) <= 1)));
    if (!g) {
      g = { id: '', col, row, centers: [], share: 0, confidenceGrade: 'high', lat: c.lat, lon: c.lon };
      groups.push(g);
    }
    g.centers.push(c);
    g.share += c.share;
    g.confidenceGrade = lowerConf(g.confidenceGrade, gradeOf(c));
  }
  for (const g of groups) {
    g.centers.sort((a, b) => b.share - a.share);
    g.id = g.centers.map((c) => c.id).join('+');
    g.lat = g.centers[0].lat;
    g.lon = g.centers[0].lon;
  }
  return groups.sort((a, b) => b.share - a.share);
}

function pinAria(group) {
  const pct = Math.round(group.share * 100);
  if (group.centers.length === 1) {
    const c = group.centers[0];
    return `${c.name}, ${c.operator}, ${pct} percent of tokens, confidence ${CONFIDENCE_LABEL}`;
  }
  const names = group.centers.map((c) => c.name);
  const joined = names.length === 2 ? `${names[0]} and ${names[1]}` : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
  return `${joined}, ${pct} percent of tokens, confidence ${CONFIDENCE_LABEL}`;
}

export function renderMapSection(result, ui) {
  const st = ui.state;
  const wide = st.isWide;
  const dims = wide ? MAP_DIMS.wide : MAP_DIMS.small;
  const groups = buildGroups(result.centers, dims, wide);
  const selCenter = result.centers.find((c) => c.id === st.selectedCenter) || null;
  const selGroup = selCenter ? groups.find((g) => g.centers.some((c) => c.id === selCenter.id)) || null : null;
  const placeMode = st.pinMode;
  const userLat = ui.hasCoords() ? st.location.lat : (selCenter ? selCenter.areaLat : null);
  const userLon = ui.hasCoords() ? st.location.lon : (selCenter ? selCenter.areaLon : null);

  const pinHtml = groups.map((g) => {
    const selected = selGroup && g.id === selGroup.id;
    return `<button type="button" class="map-pin conf-${gradeOf(g)}" id="pin-${esc(g.id)}" data-action="select-pin" data-group="${esc(g.id)}" data-center="${esc(g.centers[0].id)}" data-centers="${esc(g.centers.map((c) => c.id).join(','))}" data-share="${g.share}" data-map-lat="${g.lat}" data-map-lon="${g.lon}" data-focus="pin-${esc(g.id)}" aria-pressed="${selected ? 'true' : 'false'}" aria-label="${esc(pinAria(g))}">${SVG_PIN}</button>`;
  }).join('');

  let marker = '';
  if (placeMode) {
    const draft = st.pinDraft || (userLat != null && userLon != null ? { lat: userLat, lon: userLon } : { lat: 25, lon: 0 });
    st.pinDraft = draft;
    marker = `<button type="button" class="map-me" id="map-me" data-action="place-marker" data-focus="map-me" data-map-lat="${draft.lat}" data-map-lon="${draft.lon}" aria-label="Your position marker at ${draft.lat.toFixed(1)} latitude, ${draft.lon.toFixed(1)} longitude. Arrow keys move it. Enter places it.">${SVG_PIN}</button>`;
  } else if (userLat != null && userLon != null) {
    marker = `<div class="map-you" id="map-you" data-map-lat="${userLat}" data-map-lon="${userLon}" aria-hidden="true"><span class="you-dot"></span><span class="you-label">You</span></div>`;
  }

  const viewport = `<div class="map-viewport${placeMode ? ' is-placing' : ''}" id="map-viewport" tabindex="0" data-focus="map-viewport" role="group" aria-label="World map with data center pins" aria-describedby="map-help">
      <div class="map-layer" id="map-layer"><pre class="map-grid" id="map-grid" aria-hidden="true"></pre></div>
      <svg class="map-screen" id="map-screen" aria-hidden="true"><path id="map-route-path" d=""/><circle id="map-route-dot" r="4" cx="0" cy="0" visibility="hidden"/></svg>
      <div class="map-seams" id="map-seams" aria-hidden="true" hidden><div class="map-seam-v" hidden></div><div class="map-seam-h" hidden></div></div>
      <div class="map-error" id="map-error" role="alert"${st.mapError ? '' : ' hidden'}><span>${esc(st.mapError || 'The map could not load. Check your connection, then press Retry.')}</span> <button type="button" class="btn btn-secondary btn-sm" data-action="map-retry">Retry</button></div>
      <div class="map-overlay" id="map-overlay">
        ${placeMode ? '' : pinHtml}
        ${marker}
        <div class="map-tip" id="map-tip" role="tooltip" hidden></div>
      </div>
    </div>`;

  const toolbar = `<div class="map-tools">
      <div class="seg" role="group" aria-label="Map mode">
        <button type="button" data-action="map-mode" data-value="view" data-focus="map-mode-view" aria-pressed="${!placeMode}">View pins</button>
        <button type="button" data-action="map-mode" data-value="place" data-focus="map-mode-place" aria-pressed="${placeMode}">Place marker</button>
      </div>
      <div class="map-zoom" role="group" aria-label="Map zoom">
        <button type="button" class="btn btn-secondary btn-icon" data-action="map-zoom" data-value="out" aria-label="Zoom out">−</button>
        <button type="button" class="btn btn-secondary btn-icon" data-action="map-zoom" data-value="in" aria-label="Zoom in">+</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="map-reset" aria-label="Reset map view">Reset</button>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-action="use-my-location" data-focus="map-use-my-location" ${st.geoBusy ? 'aria-busy="true"' : ''}>${st.geoBusy ? 'Finding location…' : 'Use my location'}</button>
    </div>
    <p class="hint map-help" id="map-help">Select a pin on the map, or use the place list below. Arrow keys pan the map.</p>
    ${placeMode ? `<p class="hint place-hint" role="status">Click the map or drag the marker. Escape views pins.</p>` : ''}
    ${st.geoMsg ? `<p class="key-status error" role="alert">${esc(st.geoMsg)}</p>` : ''}`;

  const samplePin = (cls) => `<span class="pin-sample ${cls}">${SVG_PIN}</span>`;
  const legend = `<div class="legend" aria-label="Map legend">
    <div class="legend-row conf-key" aria-label="Pin colour shows site data coverage">
      <span class="lg key-name">Pin colour: data quality</span>
      <span class="lg">${samplePin('conf-high')} Site data</span>
      <span class="lg">${samplePin('conf-medium')} Mixed data</span>
      <span class="lg">${samplePin('conf-low')} Fallback data</span>
    </div>
    <div class="legend-row">
      <span class="lg">${samplePin('is-selected')} Selected</span>
      <span class="lg"><span class="you-dot small"></span> you</span>
      <span class="lg"><svg width="18" height="8" viewBox="0 0 18 8" aria-hidden="true"><path d="M1 6 Q9 0 17 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg> route</span>
    </div>
  </div>`;

  const centers = result.centers;
  const selIdx = centers.findIndex((c) => c.id === st.selectedCenter);
  if (selIdx >= PIN_PREVIEW) st.pinListOpen = true;
  const listOpen = !!st.pinListOpen;
  const pinList = centers.length ? `<div class="pin-list-wrap">
    <div class="pin-list${listOpen ? '' : ' is-collapsed'}" id="pin-list-rows" aria-label="Data centers on the map">
    ${centers.map((c) => {
      const selected = st.selectedCenter === c.id;
      return `<button type="button" class="pin-row conf-${gradeOf(c)}" data-action="select-center" data-center="${esc(c.id)}" data-focus="row-c-${esc(c.id)}" aria-pressed="${selected ? 'true' : 'false'}">
        <span class="pr-ico">${SVG_PIN}</span>
        <span class="pc-name">${esc(c.name)}</span>
        <span class="pc-region">${esc(c.region || c.country)} · ${esc(c.operator)}</span>
        <span class="pc-share">${fmtPct(c.share)}</span>
        <span class="pill-cell">${ui.confPill(c.confidence)}</span>
      </button>`;
    }).join('')}
    </div>
    ${centers.length > PIN_PREVIEW ? `<button type="button" class="btn btn-quiet btn-sm pin-list-toggle" id="pin-list-toggle" data-action="pin-list-toggle" data-focus="pin-list-toggle" data-total="${centers.length}" aria-expanded="${listOpen ? 'true' : 'false'}" aria-controls="pin-list-rows"><span class="pin-list-toggle-label">${listOpen ? 'Show fewer' : `Show all ${centers.length} places`}</span><svg class="pin-list-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>` : ''}
  </div>` : '';

  let panel;
  if (selCenter && selGroup) {
    panel = ui.chainPanel(selCenter, selGroup, result);
  } else {
    const near = nearestPanel(ui, result);
    panel = near || `<div class="chain-panel" aria-live="polite" aria-label="Selected data center"><p class="empty">Select a pin.</p></div>`;
  }

  let prompt = '';
  if (result.areaUnknown && !st.locPromptDismissed) {
    prompt = `<div class="loc-prompt">
      <p class="loc-prompt-text">Add your location to sharpen the map.</p>
      ${st.locFormOpen ? `<div class="loc-prompt-fields">${ui.locationFields()}</div>` : ''}
      <div class="loc-prompt-actions">
        ${st.locFormOpen ? `<button type="button" class="btn btn-secondary btn-sm" data-action="close-inline-location">Close</button>` : `<button type="button" class="btn btn-secondary btn-sm" data-action="open-inline-location">Set location</button>`}
        <button type="button" class="btn btn-quiet btn-sm" data-action="dismiss-location">Dismiss</button>
      </div>
    </div>`;
  }

  return `<section aria-label="Routing map">
    <h2 class="section-title">Where it runs</h2>
    <div class="map-layout mt12">
      <div class="map-main">
        ${toolbar}
        ${result.centers.length || placeMode || ui.hasCoords() ? viewport : `<p class="centers-empty">No data center matches these models and location.</p>`}
        ${result.centers.length ? legend : ''}
        ${placeMode ? '' : pinList}
      </div>
      <div class="map-side">
        ${ui.resolvedBlock()}
        ${prompt}
        ${placeMode ? `<div class="chain-panel"><p class="empty">Place your marker.</p></div>` : panel}
      </div>
    </div>
  </section>`;
}

function nearestPanel(ui, result) {
  const st = ui.state;
  const res = st.locResolved;
  const n = res && res.nearest && res.nearest[0];
  if (!n || !ui.hasCoords()) return '';
  const routed = result.centers.find((c) => c.id === n.areaId);
  if (routed) return ui.chainPanel(routed, { centers: [routed] }, result);
  const src = st.location.source === 'gps' ? 'browser location' : 'map pin';
  const sw = ui.siteWaterInfo(n.siteWater);
  const se = ui.siteEnergyInfo(n.siteEnergy);
  const provHtml = ui.providerChainHtml();
  const routeLabels = (n.providers || []).map((p) => p.label || p.provider);
  const routes = routeLabels.length
    ? `<div class="chain-line"><span class="cl">Routes</span><span class="cv" title="${esc(routeLabels.join(', '))}">${esc(routeLabels.slice(0, 3).join(', ') + (routeLabels.length > 3 ? ` +${routeLabels.length - 3} more` : ''))}</span></div>`
    : '';
  const swLine = sw ? `<div class="chain-line"><span class="cl">Site water</span><span class="cv">${esc(sw.label)} (${esc(sw.meta)})</span></div>` : '';
  const seLine = se ? `<div class="chain-line"><span class="cl">Site energy</span><span class="cv">${esc(se.label)} (${esc(se.meta)})</span></div>` : '';
  const provLine = provHtml ? `<div class="chain-line"><span class="cl">Provider</span><span class="cv">${provHtml}</span></div>` : '';
  return `<section class="chain-panel" aria-live="polite" aria-label="Nearest data center">
    <div class="chain-head">
      <div>
        <h3>${esc(n.site)}</h3>
        <span class="sub">${esc(n.operator)} · ${esc(n.region || n.site)} · ${esc(n.country)}</span>
      </div>
      ${ui.confPill(n.confidence)}
    </div>
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${esc(ui.placeText())} <span class="dim">· ${esc(src)}</span></span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${esc(n.region)}, ${esc(n.country)}${n.state ? ` (${esc(n.state)})` : ''}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${esc(n.site)} · ${esc(n.operator)}</span></div>
        <div class="chain-line"><span class="cl">Distance</span><span class="cv">${esc(ui.fmtKm(n.distanceKm))}</span></div>
        ${routes}
        ${provLine}
        ${swLine}
        ${seLine}
      </div>
      <p class="chain-note">Nearest data center. ${ui.pill('estimated', 'Estimated', 'hollow')}</p>
    </div>
  </section>`;
}

export function layoutMap(ui) {
  const st = ui.state;
  const vp = document.getElementById('map-viewport');
  if (!vp) return;
  const dims = st.isWide ? MAP_DIMS.wide : MAP_DIMS.small;
  const vw = vp.clientWidth;
  if (!vw) return;
  const want = vw / (dims.cols * 0.6);
  st.mapFs = Math.round(clamp(Math.min(st.isWide ? 12.5 : 11.5, want), 5, 12.5) * 10) / 10;
  const g = geometry(ui);
  vp.style.height = `${Math.ceil(g.gridH)}px`;
  const layer = document.getElementById('map-layer');
  if (layer) {
    layer.style.fontSize = `${st.mapFs}px`;
    layer.style.lineHeight = '1.18';
    layer.style.width = `${g.gridW}px`;
    layer.style.height = `${g.gridH}px`;
  }
  if (!vp._grid || vp._grid.cols !== dims.cols || vp._grid.rows !== dims.rows) {
    buildGrid(vp, dims);
  }
  st._mapUi = ui;
  const bp = st.isWide ? 'wide' : 'small';
  if (!st.mapData || !st.mapData[bp] || !st.mapData[bp]['110m']) loadMapLevel(st, bp, '110m', ui);
  if (st.mapViewReset) {
    st.mapView = { k: 1, lon: 0, lat: 12 };
    st.mapViewReset = false;
    clearRipple(ui);
  }
  clampView(st, dims);
  applyView(ui);
}

export function setPinListOpen(ui, open) {
  const list = document.getElementById('pin-list-rows');
  const btn = document.getElementById('pin-list-toggle');
  if (!list || !btn) return;
  ui.state.pinListOpen = !!open;
  list.classList.toggle('is-collapsed', !open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  const label = btn.querySelector('.pin-list-toggle-label');
  if (label) label.textContent = open ? 'Show fewer' : `Show all ${btn.dataset.total || 0} places`;
}
