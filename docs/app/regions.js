// Regions route controller (Pass 43). Thin DOM layer over regions-model.js.
// All listeners live on #region-explorer and are aborted when the route
// unmounts or remounts, so nothing is left attached to document.

import { esc } from './format.js';
import { fetchJsonTimeout, withBase } from '../src/base.js';
import { hitRegionAt } from './region-hits.js';
import * as M from './regions-model.js';

function readStored() {
  try { return JSON.parse(localStorage.getItem(M.LS_KEY) || 'null'); } catch (e) { return null; }
}
function storeState(st) {
  try { localStorage.setItem(M.LS_KEY, JSON.stringify({ metric: st.metric, view: st.view })); } catch (e) { /* storage blocked */ }
}

export function createRegions(ctx) {
  const ui = {
    ctx,
    st: M.normalizeState(readStored()),
    curSource: null, curData: null, regions: [],
    geo: null, geoPromise: null, geom: null, geomKey: '',
    cssPromise: null, seq: 0,
    pinned: null, hover: null, ro: null,
    root: null, abort: null, raf: 0, lastMove: null,
  };

  function ensureCss() {
    if (ui.cssPromise) return ui.cssPromise;
    ui.cssPromise = new Promise((resolve) => {
      if (document.querySelector('link[data-rgx-css]')) { resolve(); return; }
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = new URL('../assets/regions.css', import.meta.url).href;
      l.dataset.rgxCss = '1';
      l.onload = l.onerror = () => resolve();
      document.head.appendChild(l);
    });
    return ui.cssPromise;
  }
  function ensureGeo() {
    if (ui.geo) return Promise.resolve(ui.geo);
    if (!ui.geoPromise) {
      ui.geoPromise = fetchJsonTimeout(new URL('../assets/regions-geo.json', import.meta.url), { cache: 'force-cache' }, 8000)
        .then((g) => { ui.geo = g; ui.geom = null; ui.geomKey = ''; return g; })
        .catch((err) => { ui.geoPromise = null; throw err; });
    }
    return ui.geoPromise;
  }
  function geomOut() {
    if (!ui.geo) return null;
    const key = ((ui.geo.view) || [-180, 78, 180, -58]).join(',');
    if (!ui.geom || ui.geomKey !== key) { ui.geom = M.mapGeometry(ui.geo); ui.geomKey = key; }
    return ui.geom;
  }
  function hitAt(svg, x, y) {
    const g = geomOut();
    if (!g || !svg) return null;
    try { return hitRegionAt(g, svg, x, y); } catch (e) { return null; }
  }

  /* ---------- markup ---------- */
  function targetCode() {
    return ui.pinned || (ui.curData && ui.curData.data.length ? ui.curData.data[0].code : null);
  }
  function readoutMarkup(code) {
    const r = M.readoutFor(code, ui.curData);
    if (r.kind === 'empty') return `<span class="rgx-ro-val">${esc(r.value)}</span>`;
    return `<span class="rgx-ro-name">${esc(r.name)}</span><span class="rgx-ro-val${r.kind === 'data' ? ' num' : ''}">${esc(r.value)}</span>`;
  }
  function controlsHtml() {
    const group = (action, items) => `<div class="rgx-set" role="group" aria-label="${action === 'metric' ? 'Metric' : 'Chart type'}">${items.map(([v, l]) => {
      const on = (action === 'metric' ? ui.st.metric : ui.st.view) === v;
      return `<button type="button" class="rgx-opt" data-rgx-action="${action}" data-rgx-value="${v}" aria-pressed="${on}">${l}</button>`;
    }).join('')}</div>`;
    return `<div class="rgx-bar" role="group" aria-label="Region explorer controls">${group('metric', M.METRICS)}<span class="rgx-sep" aria-hidden="true"></span>${group('view', M.VIEWS)}</div>`;
  }
  function legendHtml(d) {
    if (!d) return '';
    const bins = d.bins || [];
    const items = bins.map((b) => `<span class="rgx-leg"><i class="rgx-sw ${b.cls}" aria-hidden="true"></i>${esc(b.label)}</span>`).join('');
    const gap = d.gaps.length ? `<span class="rgx-leg"><i class="rgx-sw rgx-fill-nodata" aria-hidden="true"></i>Region not covered</span>` : '';
    const key = bins.length && d.data.length > 1 ? '<span class="rgx-leg rgx-leg-key">Midpoint</span>' : '';
    if (!items && !gap) return '';
    return `<div class="rgx-legend" role="group" aria-label="Map legend">${key}${items}${gap}</div>`;
  }
  function gapsHtml(d) {
    if (!d.data.length || !d.gaps.length) return '';
    return `<div class="rgx-gaps"><p class="rgx-gaps-label">Region not covered</p><ul class="rgx-gap-list" aria-label="Regions not covered by this estimate">${d.gaps.map((r) => `<li>${esc(r.name)}</li>`).join('')}</ul></div>`;
  }
  function mapHtml(d) {
    const geom = geomOut();
    if (!ui.geo || !geom) {
      return `<div class="rgx-map-missing"><p class="hint">Map outlines could not load.</p><button type="button" class="btn btn-secondary btn-sm" data-rgx-action="retry-geo">Retry</button></div>`;
    }
    const order = M.mapOrder(d, ui.geo);
    const shapes = geom.shapes || {};
    // Micro-regions draw last so their marker dots sit above larger neighbours.
    const isMarker = (code) => !!(shapes[code] && shapes[code].marker);
    const draw = [...order.filter((c) => !isMarker(c)), ...order.filter(isMarker)];
    const roving = ui.pinned && draw.includes(ui.pinned) ? ui.pinned : draw[0];
    const groups = draw.map((code) => {
      const rec = d.byCode.get(code) || { code, name: d.nameByCode.get(code) || code, hasData: false };
      return `<g class="rgx-region ${M.fillClass(rec, d)}" data-rgx-region="${esc(code)}" role="button" tabindex="${code === roving ? '0' : '-1'}" aria-label="${esc(M.mapLabel(rec, d.metric))}">${M.shapeSvg(shapes[code])}</g>`;
    }).join('');
    return `<div class="rgx-map-wrap"><svg class="rgx-map" viewBox="0 0 ${geom.W} ${geom.H}" role="group" aria-label="Map of ${d.total} regions">${groups}</svg></div>`;
  }
  function rowTrack(rec, d, ranked) {
    const p = M.rowGeometry(rec, d);
    const range = `<span class="rgx-row-range" style="left:${p.lo.toFixed(2)}%;width:${p.w.toFixed(2)}%"></span>`;
    if (!ranked) return `<span class="rgx-row-track" aria-hidden="true"><span class="rgx-row-bar" style="width:${p.mid.toFixed(2)}%"></span>${range}</span>`;
    return `<span class="rgx-row-track" aria-hidden="true">${range}<span class="rgx-row-mid" style="left:${p.mid.toFixed(2)}%"></span></span>`;
  }
  function rowHtml(rec, d, ranked, i) {
    const attr = ranked ? `data-rgx-rank="${esc(rec.code)}"` : `data-rgx-bar="${esc(rec.code)}"`;
    const rank = ranked ? `<span class="rgx-rank-no num" aria-hidden="true">${i + 1}</span>` : '';
    return `<button type="button" class="rgx-row ${ranked ? 'rgx-rank-row' : 'rgx-bar-row'}" ${attr} aria-label="${esc(M.mapLabel(rec, d.metric))}"><span class="rgx-row-name">${rank}${esc(rec.name)}</span>${rowTrack(rec, d, ranked)}<span class="rgx-row-val num">${esc(M.rowValue(rec, d.metric))}</span></button>`;
  }
  function barHtml(d) {
    if (!d.data.length) return `<p class="rgx-empty">${esc(d.emptyMsg || M.EMPTY_MSG)}</p>`;
    const t = M.axisTicks(d);
    const axis = `<div class="rgx-axis" aria-hidden="true"><span class="rgx-axis-pad"></span><span class="rgx-axis-ticks"><span>0</span><span>${esc(t.mid)}</span><span>${esc(t.max)}</span></span><span class="rgx-axis-pad"></span></div>`;
    const label = `${M.LABEL.metric[d.metric]} by region, high to low`;
    return `<div class="rgx-bars" role="group" aria-label="${esc(label)}">${axis}${d.data.map((r) => rowHtml(r, d, false, 0)).join('')}</div>${gapsHtml(d)}`;
  }
  function rankedHtml(d) {
    if (!d.data.length) return `<p class="rgx-empty">${esc(d.emptyMsg || M.EMPTY_MSG)}</p>`;
    const label = `${M.LABEL.metric[d.metric]} ranked by region, high to low`;
    return `<div class="rgx-rows" role="group" aria-label="${esc(label)}">${d.data.map((r, i) => rowHtml(r, d, true, i)).join('')}</div>${gapsHtml(d)}`;
  }
  function chartInner() {
    if (!ui.curData) return '';
    if (ui.st.view === 'map') return mapHtml(ui.curData);
    return ui.st.view === 'bar' ? barHtml(ui.curData) : rankedHtml(ui.curData);
  }
  function pageHtml() {
    return `<div class="stack rgx-page">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Regions</h1>
      <p class="lead">Carbon, water and energy by region.</p>
    </div>
    <section class="panel rgx-explorer" id="region-explorer" aria-labelledby="rgx-heading">
      <div class="rgx-head">
        <h2 class="section-title" id="rgx-heading">Estimate by region</h2>
        <p class="hint rgx-context" id="rgx-context">${esc(M.contextText(ui.curSource, ui.curData))}</p>
      </div>
      <div class="rgx-topline">
        ${controlsHtml()}
        <div class="rgx-readout" id="rgx-readout">${readoutMarkup(targetCode())}</div>
      </div>
      <div class="sr-only" id="rgx-live" role="status" aria-live="polite" aria-atomic="true"></div>
      <div class="rgx-chart" id="rgx-chart" data-rgx-view="${ui.st.view}" data-rgx-metric="${ui.st.metric}">${chartInner()}</div>
      <div id="rgx-legend">${ui.st.view === 'map' ? legendHtml(ui.curData) : ''}</div>
      <div class="rgx-foot"><a class="inline-link" href="${withBase('/mockup/method/')}">Method</a></div>
    </section>
  </div>`;
  }
  function errorHtml(msg) {
    return `<div class="stack rgx-page">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Regions</h1></div>
    <section class="panel rgx-explorer"><p class="err" role="alert">${esc(msg)}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Connect</a></p></section>
  </div>`;
  }

  /* ---------- state and paint ---------- */
  function host() { return ui.root || document; }
  function announce(msg) {
    const live = host().querySelector('#rgx-live');
    if (live) live.textContent = msg;
  }
  function syncControls() {
    const root = ui.root || document.getElementById('region-explorer');
    if (!root) return;
    root.querySelectorAll('[data-rgx-action]').forEach((b) => {
      const action = b.dataset.rgxAction;
      if (action !== 'metric' && action !== 'view') return;
      b.setAttribute('aria-pressed', String((action === 'metric' ? ui.st.metric : ui.st.view) === b.dataset.rgxValue));
    });
    const c = root.querySelector('#rgx-context');
    if (c) c.textContent = M.contextText(ui.curSource, ui.curData);
  }
  function setReadout(code) {
    if (!ui.curData) return;
    ui.ro = code || targetCode();
    const el = host().querySelector('#rgx-readout');
    if (el) el.innerHTML = readoutMarkup(ui.ro);
  }
  function updateReadout(code, force) {
    const target = code || targetCode();
    if (!force && target === ui.ro) return;
    setReadout(target);
  }
  function chartRoot() { return host().querySelector('#rgx-chart'); }
  function markHot(code) {
    const root = chartRoot();
    if (!root) return;
    ui.hover = code || null;
    root.querySelectorAll('.rgx-region').forEach((g) => {
      const c = g.dataset.rgxRegion;
      g.classList.toggle('is-pinned', c === ui.pinned);
      g.classList.toggle('is-hot', c === ui.hover);
    });
  }
  function setRoving(code) {
    const root = chartRoot();
    if (!root) return;
    root.querySelectorAll('.rgx-region').forEach((g) => g.setAttribute('tabindex', g.dataset.rgxRegion === code ? '0' : '-1'));
  }
  function focusMapRegion(code) {
    const root = chartRoot();
    if (!root) return;
    let target = null;
    root.querySelectorAll('.rgx-region').forEach((g) => { if (g.dataset.rgxRegion === code) target = g; });
    if (!target) return;
    setRoving(code);
    try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) { /* ignore */ } }
  }
  function renderChart() {
    ui.curData = M.buildViewData({ metric: ui.st.metric, result: ui.curSource && ui.curSource.result, regions: ui.regions, areas: ctx.state.areas, geo: ui.geo });
    ui.pinned = null; ui.hover = null; ui.ro = null;
    syncControls();
    const chart = chartRoot();
    if (chart) {
      chart.dataset.rgxView = ui.st.view;
      chart.dataset.rgxMetric = ui.st.metric;
      chart.innerHTML = chartInner();
    }
    const legend = host().querySelector('#rgx-legend');
    if (legend) legend.innerHTML = ui.st.view === 'map' ? legendHtml(ui.curData) : '';
    updateReadout(null, true);
  }
  function setMetric(v) {
    if (!M.METRICS.some(([k]) => k === v) || ui.st.metric === v) return;
    ui.st.metric = v;
    storeState(ui.st);
    renderChart();
    announce(`${M.LABEL.metric[v]} by region. ${M.LABEL.view[ui.st.view]} view.`);
  }
  async function setView(v) {
    if (!M.VIEWS.some(([k]) => k === v) || ui.st.view === v) return;
    ui.st.view = v;
    storeState(ui.st);
    if (v === 'map' && !ui.geo) { try { await ensureGeo(); } catch (e) { /* mapHtml shows Retry */ } }
    renderChart();
    announce(`${M.LABEL.metric[ui.st.metric]} by region. ${M.LABEL.view[v]} view.`);
  }

  /* ---------- events, scoped to the explorer root ---------- */
  function closestRow(t) {
    return t && t.closest ? t.closest('#rgx-chart [data-rgx-bar], #rgx-chart [data-rgx-rank]') : null;
  }
  const rowCode = (row) => (row ? (row.dataset.rgxBar || row.dataset.rgxRank || '') : '');

  function onClick(e) {
    const t = e.target;
    if (!t || !t.closest) return;
    const act = t.closest('[data-rgx-action]');
    if (act) {
      const a = act.dataset.rgxAction;
      if (a === 'metric') { e.preventDefault(); setMetric(act.dataset.rgxValue); return; }
      if (a === 'view') { e.preventDefault(); setView(act.dataset.rgxValue); return; }
      if (a === 'retry-geo') {
        e.preventDefault();
        ui.geoPromise = null;
        ensureGeo().then(() => {
          ui.regions = M.engineRegions(ctx.state.sourced && ctx.state.sourced.regions, ui.geo);
          renderChart();
        }).catch(() => renderChart());
        return;
      }
    }
    if (ui.st.view === 'map') {
      const svg = t.closest('.rgx-map') || (t.closest('.rgx-map-wrap') && t.closest('.rgx-map-wrap').querySelector('.rgx-map'));
      if (svg) {
        const g = t.closest('[data-rgx-region]');
        const code = g ? g.dataset.rgxRegion : hitAt(svg, e.clientX, e.clientY);
        if (code) {
          ui.pinned = code; ui.hover = null;
          setRoving(code); markHot(null); setReadout(code);
          announce(M.readoutFor(code, ui.curData).plain);
        } else {
          ui.pinned = null; ui.hover = null;
          markHot(null); updateReadout(null, true);
        }
        return;
      }
    }
    const row = closestRow(t);
    if (row) {
      const code = rowCode(row);
      if (code) {
        ui.pinned = code; ui.hover = null;
        markHot(null); setReadout(code);
        announce(M.readoutFor(code, ui.curData).plain);
      }
    }
  }
  function onPointerMove(e) {
    if (e.pointerType === 'touch') return;
    const svg = e.target && e.target.closest ? e.target.closest('.rgx-map') : null;
    if (!svg || ui.st.view !== 'map') return;
    ui.lastMove = { svg, x: e.clientX, y: e.clientY };
    if (ui.raf) return;
    ui.raf = requestAnimationFrame(() => {
      ui.raf = 0;
      const m = ui.lastMove;
      ui.lastMove = null;
      if (!m || !document.contains(m.svg)) return;
      const code = hitAt(m.svg, m.x, m.y) || null;
      if (code === ui.hover) return;
      markHot(code);
      updateReadout(code);
    });
  }
  function onPointerOut(e) {
    const svg = e.target && e.target.closest ? e.target.closest('.rgx-map') : null;
    if (!svg) return;
    if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.rgx-map') === svg) return;
    if (ui.hover) { markHot(null); updateReadout(null); }
  }
  function onMouseOver(e) {
    if (ui.st.view === 'map') return;
    const row = closestRow(e.target);
    if (!row) return;
    const code = rowCode(row);
    if (code && ui.hover !== code) { ui.hover = code; updateReadout(code); }
  }
  function onMouseOut(e) {
    if (ui.st.view === 'map') return;
    const row = closestRow(e.target);
    if (!row) return;
    if (e.relatedTarget && row.contains(e.relatedTarget)) return;
    const code = rowCode(row);
    if (ui.hover === code) { ui.hover = null; updateReadout(null); }
  }
  function onFocusIn(e) {
    const t = e.target;
    if (!t || !t.closest) return;
    const g = t.closest('#rgx-chart .rgx-region');
    if (g) {
      const code = g.dataset.rgxRegion;
      setRoving(code); markHot(code); updateReadout(code, true);
      return;
    }
    const row = closestRow(t);
    if (row) {
      const code = rowCode(row);
      if (code) { ui.hover = code; updateReadout(code, true); }
    }
  }
  function onFocusOut(e) {
    const t = e.target;
    if (!t || !t.closest) return;
    const chart = chartRoot();
    if (!chart || !chart.contains(t)) return;
    const to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('#rgx-chart') : null;
    if (to && chart.contains(to)) return;
    if (ui.hover) { ui.hover = null; markHot(null); updateReadout(null); }
  }
  function onKeyDown(e) {
    const t = e.target;
    if (!t || !t.closest || ui.st.view !== 'map') return;
    const g = t.closest('#rgx-chart .rgx-region');
    if (!g) return;
    const root = chartRoot();
    if (!root) return;
    const order = [];
    root.querySelectorAll('.rgx-region').forEach((el) => order.push(el.dataset.rgxRegion));
    const code = g.dataset.rgxRegion;
    const i = order.indexOf(code);
    if (i < 0) return;
    if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      let next = code;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = order[(i + 1) % order.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = order[(i - 1 + order.length) % order.length];
      else if (e.key === 'Home') next = order[0];
      else if (e.key === 'End') next = order[order.length - 1];
      focusMapRegion(next);
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      ui.pinned = ui.pinned === code ? null : code;
      ui.hover = code;
      markHot(code);
      setReadout(ui.pinned || code);
      announce(M.readoutFor(ui.pinned || code, ui.curData).plain);
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      ui.pinned = null; ui.hover = null;
      markHot(null); updateReadout(null, true);
    }
  }

  function destroy() {
    if (ui.abort) { ui.abort.abort(); ui.abort = null; }
    if (ui.raf) { cancelAnimationFrame(ui.raf); ui.raf = 0; }
    ui.root = null;
    ui.lastMove = null;
  }
  function mount() {
    destroy();
    const root = document.getElementById('region-explorer');
    if (!root) return;
    ui.root = root;
    ui.abort = new AbortController();
    const o = { signal: ui.abort.signal };
    root.addEventListener('click', onClick, o);
    root.addEventListener('pointermove', onPointerMove, { ...o, passive: true });
    root.addEventListener('pointerout', onPointerOut, { ...o, passive: true });
    root.addEventListener('mouseover', onMouseOver, { ...o, passive: true });
    root.addEventListener('mouseout', onMouseOut, { ...o, passive: true });
    root.addEventListener('focusin', onFocusIn, o);
    root.addEventListener('focusout', onFocusOut, o);
    root.addEventListener('keydown', onKeyDown, o);
    ui.ro = targetCode();
  }

  /* ---------- route entry ---------- */
  async function viewRegions(params) {
    const my = ++ui.seq;
    await ensureCss();
    ui.st = M.normalizeState(readStored());
    const queryId = params && typeof params.get === 'function' ? params.get('result') : '';
    let source;
    try {
      source = await M.resolveSource({
        queryId, openResultId: ctx.state.openResultId,
        account: ctx.getAccount(), loadSaved: ctx.loadSaved, visibleResults: ctx.visibleResults,
        periodRange: ctx.periodRange, clampHistoryRange: ctx.clampHistoryRange,
        buildRows: ctx.buildRows, engine: ctx.engine,
        location: ctx.state.location, areas: ctx.state.areas,
      });
    } catch (e) {
      if (my !== ui.seq) return null;
      return errorHtml('Kleen could not build the region explorer from these rows. Check the data and try again.');
    }
    if (my !== ui.seq) return null;
    if (source.openId) ctx.state.openResultId = source.openId;
    ui.curSource = source;
    try { await ensureGeo(); } catch (e) { /* mapHtml shows Retry */ }
    if (my !== ui.seq) return null;
    ui.regions = M.engineRegions(ctx.state.sourced && ctx.state.sourced.regions, ui.geo);
    ui.pinned = null; ui.hover = null; ui.ro = null;
    ui.curData = M.buildViewData({ metric: ui.st.metric, result: source.result, regions: ui.regions, areas: ctx.state.areas, geo: ui.geo });
    return pageHtml();
  }

  return { viewRegions, mount, destroy };
}
