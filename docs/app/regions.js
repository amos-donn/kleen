// Regions route controller (Pass 43). Thin DOM layer over regions-model.js.
// All listeners live on #region-explorer and are aborted when the route
// unmounts or remounts, so nothing is left attached to document.

import { esc } from './format.js';
import { fetchJsonTimeout, withBase } from '../src/base.js';
import { hitRegionAt, HIT_TARGET_PX } from './region-hits.js';
import * as M from './regions-model.js';
import { emptyWalkthroughHtml } from './empty-walkthrough.js';

const PHONE_MQ = `(max-width: ${M.PHONE_MAP_BREAKPOINT}px)`;
const VISUAL_MARKER_PX = 6;
function isPhoneViewport() {
  return !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia(PHONE_MQ).matches);
}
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
    phone: isPhoneViewport(), layoutRaf: 0,
    kbFocus: false,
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
    if (ui.pinned) return ui.pinned;
    if (!ui.curData || !ui.curData.data.length) return null;
    // Ranked rows carry their own value at rest; the header readout is for
    // hover, focus or click only. Multi-row Bar works the same way.
    if (ui.st.view === 'ranked') return null;
    if (ui.st.view !== 'map' && !ui.curData.single) return null;
    return ui.curData.data[0].code;
  }
  function readoutMarkup(code) {
    if (!code && ui.curData && ui.curData.data.length) return '';
    const r = M.readoutFor(code, ui.curData);
    if (r.kind === 'empty') {
      // The plain empty state shows its line and action in the chart; no duplicate readout.
      if (ui.curData && ui.curData.empty) return '';
      return `<span class="rgx-ro-val">${esc(r.value)}</span>`;
    }
    return `<span class="rgx-ro-name">${esc(r.name)}</span><span class="rgx-ro-val${r.kind === 'data' ? ' num' : ''}">${esc(r.value)}</span>`;
  }
  function controlsHtml() {
    const group = (action, items) => `<div class="rgx-set" role="group" aria-label="${action === 'metric' ? 'Metric' : 'Chart type'}">${items.map(([v, l]) => {
      const on = (action === 'metric' ? ui.st.metric : ui.st.view) === v;
      return `<button type="button" class="rgx-opt" data-rgx-action="${action}" data-rgx-value="${v}" aria-pressed="${on}">${l}</button>`;
    }).join('')}</div>`;
    return `<div class="rgx-bar" role="group" aria-label="Region explorer controls">${group('metric', M.METRICS)}<span class="rgx-sep" aria-hidden="true"></span>${group('view', M.VIEWS)}</div>`;
  }
  function regionPickerHtml() {
    const rows = Array.isArray(ctx.state.areas) ? ctx.state.areas : [];
    const countries = new Map();
    for (const a of rows) {
      if (!a || a.kind === 'anchor') continue;
      if (a.countryCode && a.country) countries.set(a.countryCode, a.country);
    }
    const list = [...countries.entries()].sort((a, b) => a[1].localeCompare(b[1]));
    const loc = ctx.state.location || {};
    const country = loc.country || '';
    const countryOpts = `<option value="">No country selected</option>` + list.map(([code, name]) => `<option value="${esc(code)}" ${country === code ? 'selected' : ''}>${esc(name)}</option>`).join('');
    const areas = country ? rows.filter((a) => a && a.countryCode === country && a.kind !== 'anchor') : [];
    const areaOpts = `<option value="">Default area for this country</option>` + areas.map((a) => `<option value="${esc(a.id)}" ${loc.area === a.id ? 'selected' : ''}>${esc(a.site)}</option>`).join('');
    const areaHtml = country && areas.length ? `<label><span class="field-label">Area</span><select class="input" id="loc-area" data-location="area">${areaOpts}</select></label>` : '';
    return `<div class="rgx-locrow" role="group" aria-label="Region selector"><div class="rgx-loc-grid"><label><span class="field-label">Country</span><select class="input" id="loc-country" data-location="country">${countryOpts}</select></label>${areaHtml}</div></div>`;
  }
  function legendHtml(d) {
    if (!d || d.empty) return '';
    const bins = d.bins || [];
    const head = d.legendHead ? `<span class="rgx-leg rgx-leg-key">${esc(d.legendHead)}</span>` : '';
    const items = bins.map((b) => `<span class="rgx-leg"><i class="rgx-sw ${b.cls}" aria-hidden="true"></i>${esc(b.label)}</span>`).join('');
    const gap = d.gaps.length && !d.single ? `<span class="rgx-leg"><i class="rgx-sw rgx-fill-nodata" aria-hidden="true"></i>Region not covered</span>` : '';
    if (!head && !items && !gap) return '';
    return `<div class="rgx-legend" role="group" aria-label="Map legend">${head}${items}${gap}</div>`;
  }
  function gapsHtml(d) {
    if (!d.data.length || !d.gaps.length) return '';
    const n = d.gaps.length;
    return `<details class="rgx-gaps"><summary class="rgx-gaps-summary">Show regions with no data (${n})</summary><ul class="rgx-gap-list" aria-label="Regions with no data">${d.gaps.map((r) => `<li>${esc(r.name)}</li>`).join('')}</ul></details>`;
  }
  function needsHtml(d) {
    if (!d || ui.st.view === 'map' || !d.gaps.length) return '';
    const api = withBase('/mockup/developers/api/');
    return `<section class="rgx-needs" aria-labelledby="rgx-needs-title">
      <h3 class="rgx-summary-title" id="rgx-needs-title">What a region needs to show data</h3>
      <ul class="rgx-needs-list">
        <li><a class="inline-link" href="#/">Add a usage row</a><span>Use a provider or model that runs in the region.</span></li>
        <li><a class="inline-link" href="#/settings">Set the region</a><span>Choose the country and area in Settings.</span></li>
        <li><a class="inline-link" href="${api}">Call the API</a><span>Send usage rows with a region in the request.</span></li>
      </ul>
    </section>`;
  }
  function summaryHtml(d) {
    const s = d && d.summary;
    if (!s) return '';
    const tokenItem = s.tokenStat
      ? `<div class="rgx-sum-item"><span class="rgx-sum-k">Tokens</span><span class="rgx-sum-v">${esc(s.tokenStat.midText)}</span><span class="rgx-sum-range">${esc(s.tokenStat.detailText)}</span></div>`
      : '';
    const rows = s.totals.map((t) => `<tr><th scope="row">${esc(t.label)}</th><td class="r num">${esc(t.regionText)}</td><td class="r num">${esc(t.midText)} ${esc(t.unit)}</td><td class="r num">${esc(t.shareText)}</td></tr>`).join('');
    return `<section class="rgx-summary" aria-label="Period summary">
      <h3 class="rgx-summary-title">Period totals</h3>
      <div class="rgx-summary-grid">
        ${tokenItem}${s.totals.map((t) => `<div class="rgx-sum-item"><span class="rgx-sum-k">${esc(t.label)}</span><span class="rgx-sum-v">${esc(t.midText)} ${esc(t.unit)}</span><span class="rgx-sum-range">Range ${esc(t.lowText)} – ${esc(t.highText)} ${esc(t.unit)}</span></div>`).join('')}
      </div>
      <table class="rgx-share-table">
        <caption>${esc(s.topName)} share of period totals</caption>
        <thead><tr><th scope="col">Metric</th><th scope="col" class="r">Region</th><th scope="col" class="r">Total</th><th scope="col" class="r">Share</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${s.gapNote ? `<p class="rgx-sum-note">${esc(s.gapNote)}</p>` : ''}
    </section>`;
  }
  function exampleMapHtml() {
    const geom = geomOut();
    if (!geom || !ui.geo) return '';
    const shapes = geom.shapes || {};
    const codes = Object.keys(shapes).filter((code) => shapes[code]);
    if (!codes.length) return '';
    const W = geom.W || 1000;
    const H = geom.H || 378;
    // Tall example crop (complete Americas shapes only) so the outline fills the frame height with no clipped fragments.
    const padX = W * 0.002, padY = H * 0.003;
    const crop = { x: 12, y: -16, w: 424, h: 398 };
    const visible = codes.filter((code) => {
      const s = shapes[code];
      if (s.marker) return s.marker.x >= crop.x && s.marker.x <= crop.x + crop.w && s.marker.y >= crop.y && s.marker.y <= crop.y + crop.h;
      return s.minX >= crop.x + padX && s.maxX <= crop.x + crop.w - padX && s.minY >= crop.y + padY && s.maxY <= crop.y + crop.h - padY;
    });
    const draw = [...visible.filter((code) => !shapes[code].marker), ...visible.filter((code) => shapes[code].marker)];
    if (!draw.length) return '';
    const groups = draw.map((code) => `<g class="rgx-example-region">${M.shapeOutlineSvg(shapes[code])}</g>`).join('');
    return `<figure class="rgx-example">
      <figcaption class="rgx-example-head"><span class="rgx-example-tag">Example map</span><span class="rgx-example-note">Region outlines only · no estimate data yet</span></figcaption>
      <div class="rgx-example-frame"><svg class="rgx-example-svg" viewBox="${crop.x.toFixed(1)} ${crop.y.toFixed(1)} ${crop.w.toFixed(1)} ${crop.h.toFixed(1)}" role="img" aria-label="Example map of region outlines, with no estimate data.">${groups}</svg></div>
    </figure>`;
  }
  function emptyStateHtml(d) {
    const msg = d.emptyMsg || M.EMPTY_MSG;
    if (d.empty) {
      const walk = emptyWalkthroughHtml({
        titleId: 'rgx-empty-title',
        title: msg,
        lede: 'Regions shows where a request runs, with ranges from the estimate.',
        steps: [
          ['Enter use', 'Add input and output tokens, or connect a provider key.'],
          ['Choose region', 'Pick a country, or keep default routing.'],
          ['Compare', 'Read the range by region, then switch metric or view.'],
        ],
        ctaHtml: '<button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button>',
      });
      const example = exampleMapHtml();
      return `<div class="rgx-empty-state rgx-empty-walk">${example ? `<div class="rgx-empty-split">${walk}${example}</div>` : walk}</div>`;
    }
    return `<div class="rgx-empty-state"><p class="rgx-empty">${esc(msg)}</p></div>`;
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
    const plan = M.mapPlan(geom, d, draw, ui.phone);
    const band = plan.bands[0];
    const box = band.box;
    const selectBox = plan.focused && band.crop ? band.crop : box;
    const visible = new Set();
    const inFrame = plan.focused ? M.shapeInsideBox : M.shapeIntersectsBox;
    for (const code of draw) if (inFrame(shapes[code], selectBox)) visible.add(code);
    const preferred = draw[0];
    const roving = ui.pinned && visible.has(ui.pinned) ? ui.pinned : (visible.has(preferred) ? preferred : (draw.find((c) => visible.has(c)) || draw[0]));
    // A focused crop drops outlines that cross the crop frame; the remaining
    // context shapes sit wholly inside the frame with no sliced edge.
    const drawn = plan.focused ? draw.filter((code) => visible.has(code)) : draw;
    const groups = drawn.map((code) => {
      const rec = d.byCode.get(code) || { code, name: d.nameByCode.get(code) || code, hasData: false };
      const clip = visible.has(code) ? '' : ' data-rgx-clipped="1" aria-hidden="true"';
      return `<g class="rgx-region ${M.fillClass(rec, d)}" data-rgx-region="${esc(code)}"${clip} role="button" tabindex="${code === roving ? '0' : '-1'}" aria-label="${esc(M.mapLabel(rec, d.metric, M.unitRefFor(d, d.metric)))}" aria-describedby="rgx-map-help">${M.shapeSvg(shapes[code])}</g>`;
    }).join('');
    const vb = `${box.x.toFixed(2)} ${box.y.toFixed(2)} ${box.w.toFixed(2)} ${box.h.toFixed(2)}`;
    const ar = box.w / box.h;
    const svg = `<svg class="rgx-map" viewBox="${vb}" style="--rgx-map-ar:${ar.toFixed(4)}" role="group" aria-label="${esc(band.label)}" aria-describedby="rgx-map-help">${groups}</svg>`;
    const cls = `rgx-map-wrap${plan.focused ? ' is-focus' : ''}`;
    return `<div class="${cls}">${svg}</div>
    <p class="hint rgx-map-help" id="rgx-map-help">Use the arrow keys to move between regions. Press Enter or Space to select a region.</p>`;
  }
  function rankedTrack(rec, d) {
    const pct = d.maxScale > 0 ? Math.max(0, Math.min(100, (rec.mid / d.maxScale) * 100)) : 0;
    return `<span class="rgx-row-track rgx-rank-track" aria-hidden="true"><span class="rgx-rank-fill" style="width:${pct.toFixed(2)}%"></span></span>`;
  }
  function barTip(rec, d) {
    const unitRef = M.unitRefFor(d, d.metric);
    return `${M.rowMidValue(rec, d.metric, unitRef)} · Range ${M.rowValue(rec, d.metric, unitRef)}`;
  }
  function rankedRowHtml(rec, d, i) {
    const unitRef = M.unitRefFor(d, d.metric);
    const val = `<span class="rgx-row-val"><span class="rgx-val-main num">${esc(M.rowMidValue(rec, d.metric, unitRef))}</span><span class="rgx-val-sub num">${esc(M.rowValue(rec, d.metric, unitRef))}</span></span>`;
    return `<button type="button" class="rgx-row rgx-rank-row" data-rgx-rank="${esc(rec.code)}" aria-label="${esc(M.mapLabel(rec, d.metric, unitRef))}"><span class="rgx-row-name"><span class="rgx-rank-no num" aria-hidden="true">${i + 1}</span>${esc(rec.name)}</span>${rankedTrack(rec, d)}${val}</button>`;
  }
  function barRowHtml(rec, d) {
    const p = M.rowGeometry(rec, d);
    const unitRef = M.unitRefFor(d, d.metric);
    const val = M.rowValue(rec, d.metric, unitRef);
    return `<button type="button" class="rgx-hrow" data-rgx-bar="${esc(rec.code)}" aria-label="${esc(M.mapLabel(rec, d.metric, unitRef))}">
      <span class="rgx-hname">${esc(rec.name)}</span>
      <span class="rgx-hplot" aria-hidden="true"><span class="rgx-hbar" style="width:${p.mid.toFixed(2)}%"></span><span class="rgx-hwhisker" style="left:${p.lo.toFixed(2)}%;width:${p.w.toFixed(2)}%"></span></span>
      <span class="rgx-hval num">${esc(val)}</span>
    </button>`;
  }
  function tickHtml(t) {
    return [
      `<span class="rgx-vtick is-max" style="bottom:${t.highPct.toFixed(2)}%">${esc(t.max)}</span>`,
      t.showMid ? `<span class="rgx-vtick is-mid" style="bottom:${t.midPct.toFixed(2)}%">${esc(t.mid)}</span>` : '',
      `<span class="rgx-vtick is-zero" style="bottom:0%">${esc(t.zero)}</span>`,
    ].join('');
  }
  function lineHtml(t) {
    return [
      `<span class="rgx-grid-line" style="bottom:${t.highPct.toFixed(2)}%"></span>`,
      t.showMid ? `<span class="rgx-grid-line" style="bottom:${t.midPct.toFixed(2)}%"></span>` : '',
    ].join('');
  }
  function barSingleHtml(d) {
    const rec = d.data[0];
    const p = M.rowGeometry(rec, d);
    const t = M.axisTicks(d);
    const label = `${M.LABEL.metric[d.metric]} by region, high to low`;
    return `<div class="rgx-bars is-single" role="group" aria-label="${esc(label)}">
      <div class="rgx-vchart">
        <div class="rgx-vplot">
          <span class="rgx-vaxis" aria-hidden="true">${tickHtml(t)}</span>
          <button type="button" class="rgx-vbar rgx-bar-row" data-rgx-bar="${esc(rec.code)}" aria-label="${esc(M.mapLabel(rec, d.metric, M.unitRefFor(d, d.metric)))}">
            <span class="rgx-vgrid" aria-hidden="true">${lineHtml(t)}</span>
            <span class="rgx-vfill" aria-hidden="true" style="height:${p.mid.toFixed(2)}%"></span>
            <span class="rgx-vwhisker" aria-hidden="true" style="bottom:${p.lo.toFixed(2)}%;height:${p.w.toFixed(2)}%"></span>
            <span class="rgx-vbase" aria-hidden="true"></span>
            <span class="rgx-bar-tip" aria-hidden="true">${esc(barTip(rec, d))}</span>
          </button>
        </div>
      </div>
    </div>${gapsHtml(d)}`;
  }
  function barHtml(d) {
    if (!d.data.length) return emptyStateHtml(d);
    if (d.single) return barSingleHtml(d);
    const t = M.axisTicks(d);
    const axis = `<div class="rgx-haxis" aria-hidden="true"><span class="rgx-haxis-pad"></span><span class="rgx-haxis-ticks"><span>${esc(t.zero)}</span>${t.showMid ? `<span>${esc(t.mid)}</span>` : ''}<span>${esc(t.max)}</span></span><span class="rgx-haxis-pad"></span></div>`;
    const label = `${M.LABEL.metric[d.metric]} by region, high to low`;
    return `<div class="rgx-bars is-multi" role="group" aria-label="${esc(label)}">${axis}${d.data.map((r) => barRowHtml(r, d)).join('')}</div>${gapsHtml(d)}`;
  }
  function topShareHtml(d) {
    const s = d && d.summary;
    if (d.data.length < 2 || !s) return '';
    const parts = s.totals.map((t) => `${esc(t.label)} ${esc(t.shareText)}`).join(' · ');
    return `<p class="rgx-top-share" id="rgx-top-share"><span class="rgx-top-share-k">Top region share of period totals</span><span class="rgx-top-share-v">${esc(s.topName)} · ${parts}</span></p>`;
  }
  function rankedHtml(d) {
    if (!d.data.length) return emptyStateHtml(d);
    const label = `${M.LABEL.metric[d.metric]} ranked by upper estimate, high to low`;
    return `<p class="rgx-sortline" id="rgx-sortline">${esc(M.RANKED_SORT_LINE)}</p><div class="rgx-rows" role="group" aria-label="${esc(label)}">${d.data.map((r, i) => rankedRowHtml(r, d, i)).join('')}</div>${topShareHtml(d)}${gapsHtml(d)}`;
  }
  function chartInner() {
    if (!ui.curData) return '';
    if (ui.curData.empty) return emptyStateHtml(ui.curData);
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
      ${regionPickerHtml()}
      <div class="rgx-topline">
        ${controlsHtml()}
        <div class="rgx-readout" id="rgx-readout">${readoutMarkup(targetCode())}</div>
      </div>
      <div class="sr-only" id="rgx-live" role="status" aria-live="polite" aria-atomic="true"></div>
      <div class="rgx-chart" id="rgx-chart" data-rgx-view="${ui.st.view}" data-rgx-metric="${ui.st.metric}">${chartInner()}</div>
      <div id="rgx-legend">${ui.st.view === 'map' ? legendHtml(ui.curData) : ''}</div>
      <div id="rgx-summary">${summaryHtml(ui.curData)}</div>
      <div class="rgx-foot"><a class="inline-link" href="${withBase('/mockup/method/')}">Method</a></div>
      <div id="rgx-needs">${needsHtml(ui.curData)}</div>
    </section>
  </div>`;
  }
  function errorHtml(msg) {
    return `<div class="stack rgx-page">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Regions</h1></div>
    <section class="panel rgx-explorer"><p class="err" role="alert">${esc(msg)}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Analyze home</a></p></section>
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
    root.querySelectorAll('.rgx-region').forEach((g) => {
      const on = g.dataset.rgxRegion === code && !g.hasAttribute('data-rgx-clipped');
      g.setAttribute('tabindex', on ? '0' : '-1');
    });
  }
  function hideFocusRing() {
    const root = chartRoot();
    if (!root) return;
    root.querySelectorAll('.rgx-focus-ring').forEach((r) => r.remove());
  }
  function drawFocusRing(g) {
    const root = chartRoot();
    if (!root || !g || !g.isConnected) return;
    const svg = g.closest('.rgx-map');
    if (!svg) return;
    const vb = svg.viewBox && svg.viewBox.baseVal;
    const sr = svg.getBoundingClientRect();
    if (!vb || !(vb.width > 0) || !(vb.height > 0) || !(sr.width > 0) || !(sr.height > 0)) return;
    // Use the visible shape (not the transparent 44 px hit circle) so the ring
    // is a clear, larger target around tiny regions at 320.
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    g.querySelectorAll('path, .rgx-marker').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return;
      left = Math.min(left, r.left); right = Math.max(right, r.right);
      top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom);
    });
    if (!Number.isFinite(left) || !Number.isFinite(top)) return;
    const scaleX = vb.width / sr.width;
    const scaleY = vb.height / sr.height;
    const cx = vb.x + ((left + right) / 2 - sr.left) * scaleX;
    const cy = vb.y + ((top + bottom) / 2 - sr.top) * scaleY;
    const rPx = Math.max(Math.max(right - left, bottom - top) / 2 + 4, 11);
    const rUser = rPx * ((scaleX + scaleY) / 2);
    let ring = svg.querySelector('.rgx-focus-ring');
    if (!ring) {
      ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ring.setAttribute('class', 'rgx-focus-ring');
      ring.setAttribute('aria-hidden', 'true');
      ring.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.appendChild(ring);
    }
    ring.setAttribute('cx', cx.toFixed(2));
    ring.setAttribute('cy', cy.toFixed(2));
    ring.setAttribute('r', rUser.toFixed(2));
  }
  function syncFocusRing() {
    const root = chartRoot();
    if (!root) return;
    const a = document.activeElement;
    const g = a && a.closest ? a.closest('#rgx-chart .rgx-region') : null;
    if (g && ui.kbFocus) drawFocusRing(g);
    else hideFocusRing();
  }
  function focusMapRegion(code) {
    const root = chartRoot();
    if (!root) return;
    let target = null;
    root.querySelectorAll('.rgx-region:not([data-rgx-clipped])').forEach((g) => { if (g.dataset.rgxRegion === code) target = g; });
    if (!target) return;
    ui.kbFocus = true;
    setRoving(code);
    try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) { /* ignore */ } }
    drawFocusRing(target);
  }
  // The visible marker stays a small dot; the transparent hit circle is a full
  // 44.1 CSS px across on every map width, including focused single-region crops.
  function sizeMapTargets() {
    const root = chartRoot();
    if (!root) return;
    root.querySelectorAll('.rgx-map').forEach((svg) => {
      const vb = svg.viewBox && svg.viewBox.baseVal;
      const rect = svg.getBoundingClientRect();
      if (!vb || !(vb.width > 0) || !(rect.width > 0)) return;
      const unitsPerPx = vb.width / rect.width;
      const hitR = (HIT_TARGET_PX / 2) * unitsPerPx;
      const markR = VISUAL_MARKER_PX * unitsPerPx;
      svg.querySelectorAll('.rgx-hit').forEach((c) => c.setAttribute('r', hitR.toFixed(2)));
      svg.querySelectorAll('.rgx-marker').forEach((c) => c.setAttribute('r', markR.toFixed(2)));
    });
  }
  function layoutMap() {
    sizeMapTargets();
    syncFocusRing();
  }
  function scheduleLayout() {
    if (ui.layoutRaf) cancelAnimationFrame(ui.layoutRaf);
    ui.layoutRaf = requestAnimationFrame(() => { ui.layoutRaf = 0; sizeMapTargets(); syncFocusRing(); });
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
    const summary = host().querySelector('#rgx-summary');
    if (summary) summary.innerHTML = summaryHtml(ui.curData);
    const needs = host().querySelector('#rgx-needs');
    if (needs) needs.innerHTML = needsHtml(ui.curData);
    updateReadout(null, true);
    if (ui.st.view === 'map' && ui.curData && !ui.curData.empty) layoutMap();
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
        // The transparent marker circle owns its full 44 px target even where
        // a larger neighbour polygon sits underneath it. Other clicks resolve
        // by geometry so overlapping targets pick the nearest shape.
        const markerHit = !!(t.closest('.rgx-hit') || t.closest('.rgx-marker'));
        const code = markerHit && g ? g.dataset.rgxRegion : (hitAt(svg, e.clientX, e.clientY) || (g ? g.dataset.rgxRegion : null));
        if (code) {
          // A click can land before the hover frame queued by pointermove;
          // cancel that frame so stale hover cannot overwrite the pinned readout.
          if (ui.raf) { cancelAnimationFrame(ui.raf); ui.raf = 0; }
          ui.lastMove = null;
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
    ui.lastMove = { svg, x: e.clientX, y: e.clientY, target: e.target };
    if (ui.raf) return;
    ui.raf = requestAnimationFrame(() => {
      ui.raf = 0;
      const m = ui.lastMove;
      ui.lastMove = null;
      if (!m || !document.contains(m.svg)) return;
      const hitEl = m.target && m.target.closest ? m.target.closest('.rgx-hit, .rgx-marker') : null;
      const hitGroup = hitEl && hitEl.closest('[data-rgx-region]');
      const code = hitGroup ? hitGroup.dataset.rgxRegion : (hitAt(m.svg, m.x, m.y) || null);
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
      if (ui.kbFocus) drawFocusRing(g);
      else hideFocusRing();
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
    if (t.closest('.rgx-region')) hideFocusRing();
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
    root.querySelectorAll('.rgx-region:not([data-rgx-clipped])').forEach((el) => order.push(el.dataset.rgxRegion));
    const code = g.dataset.rgxRegion;
    const i = order.indexOf(code);
    if (i < 0) return;
    if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      ui.kbFocus = true;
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

  function onViewportResize() {
    const phone = isPhoneViewport();
    if (phone !== ui.phone) {
      ui.phone = phone;
      if (ui.st.view === 'map' && ui.curData && !ui.curData.empty) { renderChart(); return; }
    }
    scheduleLayout();
  }

  function destroy() {
    if (ui.abort) { ui.abort.abort(); ui.abort = null; }
    if (ui.raf) { cancelAnimationFrame(ui.raf); ui.raf = 0; }
    if (ui.layoutRaf) { cancelAnimationFrame(ui.layoutRaf); ui.layoutRaf = 0; }
    ui.root = null;
    ui.lastMove = null;
    ui.kbFocus = false;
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
    document.addEventListener('keydown', (e) => {
      if (['Tab', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(e.key)) ui.kbFocus = true;
    }, o);
    document.addEventListener('pointerdown', () => { ui.kbFocus = false; hideFocusRing(); }, o);
    window.addEventListener('resize', onViewportResize, { signal: o.signal, passive: true });
    ui.ro = targetCode();
    if (ui.st.view === 'map' && ui.curData && !ui.curData.empty) layoutMap();
  }

  /* ---------- route entry ---------- */
  async function viewRegions(params) {
    const my = ++ui.seq;
    await ensureCss();
    ui.phone = isPhoneViewport();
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
