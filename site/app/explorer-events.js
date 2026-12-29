// Regions explorer events: pointer, keyboard, focus and user actions.
import { METRICS, VIEWS, VOL_MAX } from './explorer-format.js';
import { focusPick, pickOptions, tabbableOutsideListbox } from './explorer-picker-dom.js';
import { hitRegionAt, isTabletWidth } from './region-hits.js';
import { buildModel, computeResult, effVolume, loadBase, mapPointToLatLon, regionName, resultRegionCode } from './explorer-data.js';
import { announceChange, announceRegion, focusBarCode, focusMapOption, focusRankCode, focusSelectedControl, mapOptions, renderChart, setPickFilter, setRoving, showDetail, showHomeDetail, syncControls, syncRegionBar } from './explorer-render.js';
import { PIN_FAR_KM, ensureGeo, getHitGeometry, saveState, syncRegionUrl } from './explorer-state.js';
import { S } from './explorer-state.js';

export async function reloadCurrentForRegion(code, hadFocus) {
  try {
    const loaded = await loadBase();
    if (loaded.empty) {
      S.base = null; S.model = null; S.estRegion = '';
      const ch = document.getElementById('rg-chart');
      if (ch) ch.innerHTML = '<p class="hint rg-empty">No usage in this period yet.</p>';
      const lg = document.getElementById('rg-legend');
      if (lg) lg.innerHTML = '';
      syncControls();
      announceRegion();
      return;
    }
    S.base = loaded;
    const res = await computeResult(effVolume(), code);
    S.model = buildModel(res);
    S.estRegion = resultRegionCode(res) || code;
    S.focusCode = S.estRegion || null;
    syncRegionUrl(S.estRegion);
    syncControls();
    renderChart();
    if (hadFocus) focusSelectedControl(S.estRegion);
  } catch (e) { /* keep the last good view */ }
  announceRegion();
}

export async function chooseRegion(code, opts = {}) {
  if (!code) return;
  const keepPin = !!opts.keepPin;
  const active = document.activeElement;
  const inChart = !!(active && active.closest && active.closest('#rg-chart [data-rg-region], #rg-chart [data-rg-bar], #rg-chart [data-rg-rank]'));
  const hadFocus = !!opts.focusAfter || inChart;
  const savedMode = !!(S.base && S.base.saved);
  S.geoAttempt++;
  S.geoBusy = false;
  if (S.ctx.setRegion) S.ctx.setRegion(code, '');
  syncRegionUrl(code);
  S.pinNoData = null;
  if (!keepPin) { S.pin = null; S.pinMsg = ''; S.pinMode = false; }
  S.geoMsg = '';
  S.pinBusy = false;
  if (savedMode) {
    S.ctx.state.openResultId = null;
    S.estRegion = code;
    S.focusCode = code;
    await reloadCurrentForRegion(code, hadFocus);
    return;
  }
  S.estRegion = code;
  S.focusCode = code;
  if (S.st.view === 'map') {
    document.querySelectorAll('#rg-chart [data-rg-region]').forEach((g) => g.classList.toggle('is-est', g.dataset.rgRegion === code));
    const mapEl = document.querySelector('#rg-chart .rg-map');
    if (mapEl) mapEl.classList.add('has-selection');
  }
  const seq = ++S.activeSeq;
  try {
    const res = await computeResult(effVolume(), code);
    if (seq !== S.activeSeq || !document.getElementById('rg-chart')) return;
    S.model = buildModel(res);
    S.estRegion = resultRegionCode(res) || code;
    S.focusCode = S.estRegion;
    syncRegionUrl(S.estRegion);
    syncControls();
    renderChart();
    if (hadFocus) focusSelectedControl(S.estRegion);
    announceRegion();
  } catch (e) {
    syncRegionBar();
  }
}

export async function useDefaultRegion() {
  S.geoAttempt++;
  S.geoBusy = false;
  S.pinNoData = null;
  if (S.ctx.setRegion) S.ctx.setRegion('', '');
  syncRegionUrl('');
  S.estRegion = '';
  S.focusCode = null;
  S.pin = null;
  S.pinMsg = '';
  S.pinMode = false;
  S.geoMsg = '';
  S.pinBusy = false;
  const hadDefFocus = !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('[data-rg-action="default-region"]'));
  if (S.base && S.base.saved) {
    S.ctx.state.openResultId = null;
    await reloadCurrentForRegion('', false);
    if (hadDefFocus) { const btn = document.querySelector('#region-explorer [data-rg-action="pin-mode"]'); if (btn) btn.focus(); }
    return;
  }
  const seq = ++S.activeSeq;
  try {
    const res = await computeResult(effVolume(), '');
    if (seq !== S.activeSeq || !document.getElementById('rg-chart')) return;
    S.model = buildModel(res);
    S.estRegion = resultRegionCode(res);
    S.focusCode = null;
    syncRegionUrl(S.estRegion);
    syncControls();
    renderChart();
    if (hadDefFocus) { const btn = document.querySelector('#region-explorer [data-rg-action="pin-mode"]'); if (btn) btn.focus(); }
    announceRegion();
  } catch (e) {
    syncRegionBar();
  }
}

export function selectMetric(v) {
  if (!METRICS.some((m) => m[0] === v) || S.st.metric === v) return;
  S.st.metric = v;
  saveState();
  syncControls();
  renderChart();
  announceChange();
}

export async function selectView(v) {
  if (!VIEWS.some((x) => x[0] === v) || S.st.view === v) return;
  S.st.view = v;
  saveState();
  syncControls();
  announceChange();
  if (v === 'map' && !S.geo) {
    const ch = document.getElementById('rg-chart');
    if (ch) ch.innerHTML = '<p class="hint rg-empty">Loading map…</p>';
    try { await ensureGeo(); } catch (e) { /* mapHtml shows retry */ }
    if (S.st.view !== v) return;
  }
  renderChart();
  syncControls();
}

export async function placePinAt(lat, lon, source) {
  if (S.pinBusy || !Number.isFinite(lat) || !Number.isFinite(lon)) return;
  S.pinBusy = true;
  const la = Math.round(lat * 1000) / 1000;
  const lo = Math.round(lon * 1000) / 1000;
  let res;
  try {
    res = await S.ctx.engine.resolveLocation({ lat: la, lon: lo, limit: 1 });
  } catch (err) {
    res = null;
  }
  const n = res && res.nearest && res.nearest[0];
  if (!n || !n.countryCode) {
    S.pinBusy = false;
    S.geoBusy = false;
    S.geoMsg = source === 'gps'
      ? 'Location could not be snapped to a covered region. Nothing changed.'
      : 'Could not find the nearest covered region. Nothing changed.';
    syncRegionBar();
    return;
  }
  const code = String(n.countryCode).toUpperCase();
  const name = regionName(code, n.country);
  const distanceKm = Number(n.distanceKm) || 0;
  const far = distanceKm > PIN_FAR_KM;
  const covered = res && res.covered != null ? !!res.covered : true;
  if (!covered) {
    // Outside the covered regions: never fall back silently. No estimate,
    // one explicit control to switch to the nearest region with data.
    const line = `No estimate for this location. Nearest region with data: ${name}.`;
    S.pin = { lat: la, lon: lo, code, name, distanceKm, far, source, outside: true };
    S.pinNoData = { reason: 'region-no-data', noEstimate: true, line, pair: '', nearest: { code, name }, routing: { line } };
    S.pinMsg = line;
    S.pinMode = false;
    S.pinBusy = false;
    S.geoBusy = false;
    S.geoMsg = '';
    syncControls();
    renderChart();
    announceRegion();
    return;
  }
  S.pinNoData = null;
  S.pin = { lat: la, lon: lo, code, name, distanceKm, far, source };
  S.pinMsg = far
    ? `Nearest covered region: ${name} (${Math.round(distanceKm).toLocaleString('en-US')} km). Far.`
    : `Nearest covered region: ${name}`;
  S.pinMode = false;
  S.pinBusy = false;
  S.geoBusy = false;
  S.geoMsg = '';
  await chooseRegion(code, { keepPin: true, focusAfter: false });
  if (S.st.view === 'map') {
    const g = document.querySelector('#rg-chart .rg-pin');
    if (g) g.setAttribute('data-rg-pin', '1');
  }
}

export function useMyLocation() {
  if (S.geoBusy) return;
  S.geoMsg = '';
  if (!navigator.geolocation) {
    S.geoMsg = 'This browser has no location support. Nothing changed.';
    syncRegionBar();
    return;
  }
  S.geoBusy = true;
  const attempt = ++S.geoAttempt;
  syncRegionBar();
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      if (attempt !== S.geoAttempt || !S.geoBusy) return;
      await placePinAt(pos.coords.latitude, pos.coords.longitude, 'gps');
    },
    (err) => {
      if (attempt !== S.geoAttempt) return;
      S.geoBusy = false;
      S.geoMsg = err && err.code === 1
        ? 'Location permission was denied. Nothing changed.'
        : 'Location could not be found. Nothing changed.';
      syncRegionBar();
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
  );
}

export async function togglePinMode() {
  if (S.pinBusy || S.geoBusy) return;
  S.geoMsg = '';
  if (S.pinMode) {
    S.pinMode = false;
    syncRegionBar();
    return;
  }
  if (S.st.view !== 'map') {
    S.st.view = 'map';
    saveState();
    if (!S.geo) {
      try { await ensureGeo(); } catch (e) { /* mapHtml shows retry */ }
    }
    S.pinMode = true;
    syncControls();
    renderChart();
    announceChange();
    return;
  }
  S.pinMode = true;
  syncRegionBar();
}

export function applyVolumeInput() {
  if (!S.base || S.base.empty || !S.model) return;
  const eff = effVolume();
  if (!(eff.in + eff.out > 0)) return;
  const seq = ++S.activeSeq;
  computeResult(eff, S.estRegion).then((res) => {
    if (seq !== S.activeSeq || !document.getElementById('rg-chart')) return;
    S.model = buildModel(res);
    S.estRegion = resultRegionCode(res) || S.estRegion;
    syncControls();
    renderChart();
  }).catch(() => { /* keep the last good chart */ });
}

export function scheduleVolume() {
  clearTimeout(S.volTimer);
  S.volTimer = setTimeout(applyVolumeInput, 180);
}

export function volValue(inp) {
  const raw = String(inp.value == null ? '' : inp.value).trim();
  if (!raw) return null;
  const val = Number(raw);
  return Number.isFinite(val) && val >= 0 && val <= VOL_MAX ? val : null;
}

export function onVolumeInput(inp) {
  const which = inp.dataset.rgVolume;
  const val = volValue(inp);
  if (val === null) {
    if (String(inp.value || '').trim()) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid');
    return;
  }
  inp.removeAttribute('aria-invalid');
  if (which === 'in') S.st.inTok = val; else S.st.outTok = val;
  const eff = effVolume();
  if (!(eff.in + eff.out > 0)) return;
  saveState();
  scheduleVolume();
}

export function onVolumeCommit(inp) {
  const which = inp.dataset.rgVolume;
  const val = volValue(inp);
  if (val === null) {
    inp.value = String(Math.round(effVolume()[which]));
    inp.removeAttribute('aria-invalid');
    return;
  }
  clearTimeout(S.volTimer);
  applyVolumeInput();
}

export function overlayMapActive() {
  return !!(S.embedded && isTabletWidth() && document.querySelector('#rg-chart .rg-map-svg'));
}

export function isTouchDerived(e) {
  const sc = e && e.sourceCapabilities;
  if (sc && typeof sc.firesTouchEvents === 'boolean') return sc.firesTouchEvents;
  return Date.now() - S.lastTouchTapAt < 700;
}

export function regionForTarget(t, x, y) {
  if (!t || !t.closest) return null;
  if (overlayMapActive()) {
    if (!t.closest('#rg-chart .rg-map')) return null;
    const svg = document.querySelector('#rg-chart .rg-map-svg');
    const code = hitRegionAt(getHitGeometry(), svg, Number(x), Number(y));
    return code ? (mapOptions().find((g) => g.dataset.rgRegion === code) || null) : null;
  }
  const hit = t.closest('#rg-chart .rg-hit-target');
  if (hit) return mapOptions().find((g) => g.dataset.rgRegion === hit.dataset.rgHit) || null;
  return t.closest('#rg-chart [data-rg-region]') || null;
}

export function clearHitHover() {
  document.querySelectorAll('#rg-chart .rg-region.is-hover').forEach((g) => g.classList.remove('is-hover'));
}

export function onPointerUp(e) {
  if (!e || e.pointerType !== 'touch' || S.pinMode || !overlayMapActive()) return;
  const t = e.target;
  if (!t || !t.closest || !t.closest('#rg-chart .rg-map')) return;
  S.lastTouchTapAt = Date.now();
  // The tap commits on pointerup. Swallow the trailing synthetic click in
  // onClick so a blocked result that shrinks the chart cannot land that click
  // on a picker row that moved up under the finger.
  S.pendingMapTouchClick = true;
  const g = regionForTarget(t, e.clientX, e.clientY);
  if (!g || !g.closest('#rg-chart')) { showHomeDetail(); return; }
  e.preventDefault();
  chooseRegion(g.dataset.rgRegion, { focusAfter: true });
}

export function onPointerDown() {
  // A new touch or mouse press starts a new gesture; do not let a stale map
  // guard consume its click if the browser did not send a trailing click.
  if (S.pendingMapTouchClick) S.pendingMapTouchClick = false;
}

export function onClick(e) {
  const t = e.target;
  if (!t || !t.closest) return;
  if (S.pendingMapTouchClick) {
    S.pendingMapTouchClick = false;
    if (isTouchDerived(e)) { e.preventDefault(); return; }
  }
  const act = t.closest('[data-rg-action]');
  if (act && act.closest('#region-explorer')) {
    const a = act.dataset.rgAction;
    if (a === 'metric') { selectMetric(act.dataset.rgValue); return; }
    if (a === 'view') { selectView(act.dataset.rgValue); return; }
    if (a === 'pin-mode') { togglePinMode(); return; }
    if (a === 'geo') { useMyLocation(); return; }
    if (a === 'default-region') { useDefaultRegion(); return; }
    if (a === 'use-nearest-region') {
      const code = act.dataset.code || '';
      if (code) chooseRegion(code, { focusAfter: true });
      return;
    }
    if (a === 'retry-map') {
      ensureGeo().then(() => { if (S.model && S.st.view === 'map') { renderChart(); syncControls(); } }).catch(() => {});
      return;
    }
  }
  if (S.pinMode && S.st.view === 'map' && t.closest('.rg-map')) {
    const svg = t.closest('svg.rg-map-svg') || (t.closest('.rg-map') && t.closest('.rg-map').querySelector('svg.rg-map-svg'));
    const ll = mapPointToLatLon(svg, e);
    if (ll) { e.preventDefault(); placePinAt(ll.lat, ll.lon, 'pin'); }
    return;
  }
  const pf = t.closest('[data-rg-pick-filter]');
  if (pf && pf.closest('#rg-pick')) {
    e.preventDefault();
    setPickFilter(pf.dataset.rgPickFilter);
    return;
  }
  const pick = t.closest('[data-rg-pick]');
  if (pick && pick.closest('#rg-pick')) {
    e.preventDefault();
    if (pick.dataset.rgPick !== S.estRegion) chooseRegion(pick.dataset.rgPick, { focusAfter: false });
    return;
  }
  if (overlayMapActive() && isTouchDerived(e) && t.closest('#rg-chart .rg-map')) { e.preventDefault(); return; }
  const g = regionForTarget(t, e.clientX, e.clientY);
  if (g && g.closest('#rg-chart')) { e.preventDefault(); chooseRegion(g.dataset.rgRegion, { focusAfter: true }); return; }
  const bar = t.closest('[data-rg-bar]');
  if (bar && bar.closest('#rg-chart')) {
    e.preventDefault();
    chooseRegion(bar.dataset.rgBar, { focusAfter: true });
    return;
  }
  const rankRow = t.closest('[data-rg-rank-row]');
  if (rankRow && rankRow.closest('#rg-chart')) {
    e.preventDefault();
    chooseRegion(rankRow.dataset.rgRankRow, { focusAfter: true });
    return;
  }
  if (S.st.view === 'map' && t.closest && t.closest('.rg-map')) {
    if (!regionForTarget(t, e.clientX, e.clientY)) showHomeDetail();
  }
}

export function onInput(e) {
  const inp = e.target && e.target.closest && e.target.closest('[data-rg-volume]');
  if (inp && inp.closest('#region-explorer')) onVolumeInput(inp);
}

export function onChange(e) {
  const inp = e.target && e.target.closest && e.target.closest('[data-rg-volume]');
  if (inp && inp.closest('#region-explorer')) onVolumeCommit(inp);
}

export function onKeydown(e) {
  const pick = e.target && e.target.closest && e.target.closest('#rg-pick [data-rg-pick]');
  if (pick) {
    const code = pick.dataset.rgPick;
    if (e.key === 'Tab') {
      const box = pick.closest('.rg-pick-list');
      const target = box ? tabbableOutsideListbox(box, e.shiftKey) : null;
      if (target) { e.preventDefault(); target.focus(); return; }
    }
    if (e.key === 'Escape') {
      if (S.estRegion) { e.preventDefault(); useDefaultRegion(); }
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (code !== S.estRegion) chooseRegion(code, { focusAfter: false });
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
      const opts = pickOptions();
      if (!opts.length) return;
      const idx = opts.findIndex((el) => el.dataset.rgPick === code);
      if (idx < 0) return;
      e.preventDefault();
      let next = idx;
      if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = opts.length - 1;
      else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % opts.length;
      else next = (idx - 1 + opts.length) % opts.length;
      focusPick(opts[next].dataset.rgPick);
    }
    return;
  }
  if (e.key === 'Escape') {
    if (S.pinMode) { S.pinMode = false; syncRegionBar(); return; }
    const root = document.getElementById('region-explorer');
    if (!root) return;
    const t = e.target;
    const tag = t && t.tagName ? String(t.tagName).toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    const inRegion = !!(t && ((t.closest && t.closest('#region-explorer')) || t === document.body));
    const bar = t && t.closest && t.closest('#rg-chart [data-rg-bar]');
    const g = t && t.closest && t.closest('#rg-chart [data-rg-region]');
    const rank = t && t.closest && t.closest('#rg-chart [data-rg-rank], #rg-chart [data-rg-rank-row]');
    if (inRegion && (bar || g || rank || S.estRegion)) {
      e.preventDefault();
      const code = g ? g.dataset.rgRegion : bar ? bar.dataset.rgBar : (rank ? (rank.dataset.rgRank || rank.dataset.rgRankRow) : '');
      const view = S.st.view;
      const focusChart = !!(bar || g || rank);
      Promise.resolve(useDefaultRegion()).then(() => {
        if (!focusChart || !code) return;
        if (view === 'map') focusMapOption(code);
        else if (view === 'bar') focusBarCode(code);
        else if (view === 'ranked') focusRankCode(code);
      });
      return;
    }
  }
  const g = e.target && e.target.closest && e.target.closest('#rg-chart [data-rg-region]');
  if (!g) return;
  const code = g.dataset.rgRegion;
  if (e.key === 'Tab') {
    const box = g.closest('.rg-map-svg') || g.closest('.rg-map');
    const target = box ? tabbableOutsideListbox(box, e.shiftKey) : null;
    if (target) { e.preventDefault(); target.focus(); return; }
  }
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    chooseRegion(code, { focusAfter: true });
    return;
  }
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
    const opts = mapOptions();
    if (!opts.length) return;
    const idx = opts.findIndex((el) => el.dataset.rgRegion === code);
    if (idx < 0) return;
    e.preventDefault();
    let next = idx;
    if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = opts.length - 1;
    else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % opts.length;
    else next = (idx - 1 + opts.length) % opts.length;
    focusMapOption(opts[next].dataset.rgRegion);
  }
}

export function onPointerOver(e) {
  if (overlayMapActive() && isTouchDerived(e)) return;
  const hit = e.target && e.target.closest && e.target.closest('#rg-chart .rg-hit-target');
  const overlay = overlayMapActive() && e.target && e.target.closest && !!e.target.closest('#rg-chart .rg-map');
  const g = regionForTarget(e.target, e.clientX, e.clientY);
  if (!g || !g.closest('#rg-chart')) return;
  clearHitHover();
  if (hit || overlay) g.classList.add('is-hover');
  const code = g.dataset.rgRegion;
  if (S.lastHover === code) return;
  S.lastHover = code;
  showDetail(code, code === S.estRegion);
}

export function onPointerOut(e) {
  if (overlayMapActive() && isTouchDerived(e)) return;
  const hit = e.target && e.target.closest && e.target.closest('#rg-chart .rg-hit-target');
  const overlay = overlayMapActive() && e.target && e.target.closest && !!e.target.closest('#rg-chart .rg-map');
  const g = regionForTarget(e.target, e.clientX, e.clientY);
  if (!g || !g.closest('#rg-chart')) return;
  const to = regionForTarget(e.relatedTarget, e.clientX, e.clientY);
  if (to === g) return;
  if (hit || overlay) g.classList.remove('is-hover');
  S.lastHover = null;
  showHomeDetail();
}

export function onFocusIn(e) {
  const g = e.target && e.target.closest && e.target.closest('#rg-chart [data-rg-region]');
  if (!g) return;
  S.focusCode = g.dataset.rgRegion;
  S.lastHover = S.focusCode;
  setRoving(S.focusCode);
  showDetail(S.focusCode, S.focusCode === S.estRegion);
}

export function onFocusOut(e) {
  const g = e.target && e.target.closest && e.target.closest('[data-rg-region]');
  if (!g || !g.closest('#rg-chart')) return;
  const to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-rg-region]') : null;
  if (to === g) return;
  // The focused region shows a detail panel with a source link after the map.
  // Keep that panel in place while focus is inside it so Tab does not remove
  // the link and drop focus to the page body.
  const inDetail = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('#rg-detail');
  if (inDetail) return;
  S.lastHover = null;
  if (!to) showHomeDetail();
}

export function onResize() {
  if (!document.getElementById('rg-chart') || !S.model) return;
  clearTimeout(S.resizeTimer);
  S.resizeTimer = setTimeout(() => { if (document.getElementById('rg-chart') && S.model) renderChart(); }, 90);
}

export function attach() {
  if (S.listenersAttached) return;
  S.listenersAttached = true;
  document.addEventListener('click', onClick);
  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('mouseover', onPointerOver);
  document.addEventListener('mouseout', onPointerOut);
  document.addEventListener('pointerup', onPointerUp);
  document.addEventListener('focusin', onFocusIn);
  document.addEventListener('focusout', onFocusOut);
  window.addEventListener('resize', onResize);
}
