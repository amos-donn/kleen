// Kleen homepage and Free page: hero pixel map, scroll text reveal, live calc calculator.
// Shared chrome, panels, reveals, count-ups and walkthrough steppers live in site.js.

import { initPixelMap, WORLD_BOUNDS } from './pixel-map.js';
import { loadEngine, loadEngineFile, READ_DATE, summarize, providerForModel, modelOptionsHtml } from './engine-client.js';
import { MODEL_CATALOG } from '../app/models.js';
import { createModelRouting } from '../app/model-routing.js';
import { checkPair } from '../app/tokens.js';
import { withBase } from '../src/base.js';
import { createExplorer } from '../app/explorer.js';
import { loadAreaProfile, primeAreaData } from '../app/areas.js';
import * as regionEngine from '../app/engine.js';
import { bindInspectorAll, setInspectorActive, inspectorHtml, factorInspectorItems } from '../app/inspector.js';

const $ = (id) => document.getElementById(id);
bindInspectorAll();

/* ============================================================ hero pixel map: same engine, colors and loop as /signin */
function initHeroMap() {
  const canvas = $('hero-map');
  const stage = $('map-stage');
  if (!canvas || !stage) return;
  initPixelMap(canvas, {
    panel: stage,
    bounds: WORLD_BOUNDS,
    fit: 'fit',
    average: true,
    dedupePins: true,
    captureTouch: false,
  });
}

/* ============================================================ scroll text reveal: words turn green as you scroll down, grey on scroll up */
function initReveal() {
  const el = $('reveal-text');
  if (!el) return;
  const sentence = el.textContent.replace(/\s+/g, ' ').trim();
  el.removeAttribute('aria-label');
  el.textContent = '';
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = sentence;
  el.append(sr);
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  el.append(visual);
  const words = [];
  for (const word of sentence.split(' ')) {
    const span = document.createElement('span');
    span.className = 'rw';
    span.textContent = word;
    span.setAttribute('aria-hidden', 'true');
    visual.append(span, document.createTextNode(' '));
    words.push(span);
  }
  let tick = false;
  let lastOn = -1;
  function update() {
    tick = false;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const y = window.scrollY || window.pageYOffset || 0;
    // Zero words at the top of the page, then fill the sentence as the page scrolls down.
    const span = Math.max(1, (r.top + y - vh * 0.34) + r.height * 0.55);
    const t = Math.min(1, Math.max(0, y / span));
    const on = Math.round(t * words.length);
    if (on === lastOn) return;
    lastOn = on;
    for (let i = 0; i < words.length; i++) words[i].classList.toggle('on', i < on);
  }
  function onScroll() {
    if (tick) return;
    tick = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

/* ============================================================ live calc calculator (real engine, loaded near the screen) */
const dModel = $('d-model');
const dRegion = $('d-region');
const dIn = $('d-in');
const dOut = $('d-out');
const dMeta = $('calc-meta');
const regionPanelHost = $('region-panel');
let calcHasParams = false;
let regionExplorer = null;
let regionExplorerPromise = null;
const initialRegionsHash = /^#regions(?:$|-)/.test(location.hash);
let regionsLanded = !initialRegionsHash;
let regionsLandingStyle = false;
if (initialRegionsHash) {
  // Deep link landing: skip smooth scrolling and stale scroll targets while the
  // estimate and map load; the landing is aligned once the panels settle.
  document.documentElement.style.scrollBehavior = 'auto';
  regionsLandingStyle = true;
}
function finishRegionsLanding() {
  if (!regionsLandingStyle) return;
  regionsLandingStyle = false;
  document.documentElement.style.scrollBehavior = '';
}
function alignRegionsLanding(final) {
  if (regionsLanded) return;
  if (!/^#regions(?:$|-)/.test(location.hash)) { regionsLanded = true; finishRegionsLanding(); return; }
  const sec = document.getElementById('regions');
  if (!sec) return;
  const root = document.documentElement;
  if (!regionsLandingStyle) root.style.scrollBehavior = 'auto';
  const top = sec.getBoundingClientRect().top + (window.scrollY || 0) - 96;
  window.scrollTo(0, Math.max(0, top));
  if (!regionsLandingStyle) root.style.scrollBehavior = '';
  if (final) { regionsLanded = true; finishRegionsLanding(); }
}
let regionPanelSeq = 0;
let regionPanelChain = Promise.resolve();
let regionPanelRendering = false;
let hostSelectingRegion = false;
const regionPanelState = { areas: [], sourced: { meta: null, regions: [], providers: [] }, location: { country: '' }, openResultId: null };

function currentPanelRequest() {
  if (!dModel || !dIn || !dOut) return null;
  const pair = checkPair(dIn.value, dOut.value);
  if (pair.error || !(pair.input + pair.output > 0)) return null;
  const model = dModel.value;
  const opt = dModel.options[dModel.selectedIndex];
  const name = (opt ? String(opt.textContent || model) : model).split(' (')[0];
  return {
    model, provider: providerForModel(model), inputTokens: pair.input, outputTokens: pair.output, date: READ_DATE,
    label: `${name} · ${pair.input.toLocaleString('en-US')} input + ${pair.output.toLocaleString('en-US')} output tokens`,
  };
}

function ensureRegionPanel() {
  if (!regionPanelHost || !dModel) return Promise.resolve();
  if (regionExplorer) return Promise.resolve();
  if (!regionExplorerPromise) {
    regionExplorerPromise = (async () => {
      const [areaProfile, routingMap, modelEnergy] = await Promise.all([
        loadEngineFile('area-profile.json'),
        loadEngineFile('routing-map.json'),
        loadEngineFile('model-energy.json'),
      ]);
      primeAreaData({ areaProfile, routingMap });
      regionEngine.primeEngineData({ modelEnergy, usStates: null });
      const profile = await loadAreaProfile();
      regionPanelState.areas = profile && Array.isArray(profile.areas) ? profile.areas : [];
      regionPanelState.sourced = {
        meta: (profile && profile.sourcedMeta) || null,
        regions: (profile && Array.isArray(profile.sourcedRegions)) ? profile.sourcedRegions : [],
        providers: (profile && Array.isArray(profile.sourcedProviders)) ? profile.sourcedProviders : [],
      };
      regionExplorer = createExplorer({
        state: regionPanelState,
        getAccount: () => ({ plan: 'Free', signedIn: true }),
        engine: { estimate: regionEngine.estimate, resolveLocation: regionEngine.resolveLocation },
        rangeMathText: '',
        periodRange: () => ({ from: READ_DATE, to: READ_DATE }),
        buildRows: () => {
          const req = currentPanelRequest();
          return req ? [{ model: req.model, provider: req.provider, inputTokens: req.inputTokens, outputTokens: req.outputTokens, date: READ_DATE }] : [];
        },
        visibleResults: () => [],
        loadSaved: () => [],
        clampHistoryRange: (account, from, to) => ({ from, to }),
        requestLabel: () => { const req = currentPanelRequest(); return req ? req.label : ''; },
        setRegion: (code) => {
          const c = String(code || '').trim().toUpperCase();
          const prev = dRegion ? dRegion.value : '';
          if (dRegion) {
            if (c && [...dRegion.options].some((o) => o.value === c)) dRegion.value = c;
            else if (!c) dRegion.value = '';
          }
          regionPanelState.location.country = c;
          if (hostSelectingRegion) return;
          if (regionPanelRendering && c === prev) return;
          queueCalc(60, { skipPanel: true });
        },
      });
    })().catch((err) => { regionExplorerPromise = null; regionExplorer = null; throw err; });
  }
  return regionExplorerPromise.then(() => {});
}

function refreshRegionPanel() {
  if (!regionPanelHost) return;
  const seq = ++regionPanelSeq;
  regionPanelChain = regionPanelChain.then(async () => {
    if (seq !== regionPanelSeq) return;
    if (regionPanelHost && !regionExplorer) regionPanelHost.innerHTML = '<p class="hint rg-empty">Loading region map…</p>';
    await ensureRegionPanel();
    if (!regionExplorer || seq !== regionPanelSeq) return;
    regionPanelRendering = true;
    let html;
    try { html = await regionExplorer.viewPanel(); } finally { regionPanelRendering = false; }
    if (seq !== regionPanelSeq) return;
    regionPanelHost.innerHTML = html;
    alignRegionsLanding(false);
  }).catch(() => {
    if (seq === regionPanelSeq) regionPanelHost.innerHTML = '<p class="hint rg-empty">The region map could not load here.</p>';
  });
}

// The select lists the same 24 models as the app, from the app catalog.
if (dModel) {
  const current = dModel.value || 'gpt-6.3-astra';
  if (dModel.options.length !== MODEL_CATALOG.length) dModel.innerHTML = modelOptionsHtml();
  if (MODEL_CATALOG.some((m) => m.id === current)) dModel.value = current;
  let params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }
  const wantModel = params ? String(params.get('model') || '').trim().toLowerCase() : '';
  if (wantModel) {
    const match = [...dModel.options].find((o) => o.value.toLowerCase() === wantModel || o.textContent.toLowerCase() === wantModel || o.textContent.toLowerCase().startsWith(wantModel + ' ('));
    if (match) { dModel.value = match.value; calcHasParams = true; }
  }
  if (dRegion) {
    const wantRegion = params ? String(params.get('region') || '').trim().toLowerCase() : '';
    if (wantRegion) {
      const match = [...dRegion.options].find((o) => o.value && (o.value.toLowerCase() === wantRegion || o.textContent.toLowerCase() === wantRegion));
      if (match) {
        dRegion.value = match.value;
        calcHasParams = true;
      }
    }
  }
}

function setTotalsEmpty(empty) {
  const host = $('calc-totals');
  if (host) host.classList.toggle('is-empty', empty);
}
function setTotal(kind, value, mid) {
  const valEl = document.querySelector(`[data-total="${kind}"]`);
  const midEl = document.querySelector(`[data-mid="${kind}"]`);
  if (valEl) valEl.textContent = value;
  if (midEl) midEl.textContent = mid;
}
function clearTotals() {
  for (const kind of ['energy', 'water', 'co2']) setTotal(kind, '', '');
  setTotalsEmpty(true);
  const insp = $('calc-inspector');
  if (insp) insp.innerHTML = '';
}
function setMeta(text, withLink = false) {
  if (!dMeta) return;
  if (withLink) {
    dMeta.textContent = text + ' ';
    const a = document.createElement('a');
    a.href = withBase('/#/');
    a.textContent = 'Open the full calculator';
    dMeta.append(a);
  } else {
    dMeta.textContent = text;
  }
}
let calcSeq = 0;
let calcTimer = 0;
let calcRoutingPromise = null;
function loadCalcRouting() {
  if (!calcRoutingPromise) {
    calcRoutingPromise = Promise.all([loadEngineFile('area-profile.json'), loadEngineFile('routing-map.json')])
      .then(([areaProfile, routingMap]) => createModelRouting({ areaProfile, routingMap }))
      .catch((err) => { calcRoutingPromise = null; throw err; });
  }
  return calcRoutingPromise;
}
async function updateCalc(opts = {}) {
  const seq = ++calcSeq;
  if (!dModel || !dIn || !dOut) return;
  const pair = checkPair(dIn.value, dOut.value);
  if (pair.error) {
    clearTotals();
    setMeta(pair.error);
    if (!opts.skipPanel) refreshRegionPanel();
    alignRegionsLanding(true);
    return;
  }
  const inputTokens = pair.input;
  const outputTokens = pair.output;
  setMeta('Calculating…');
  try {
    const engine = await loadEngine();
    if (seq !== calcSeq) return;
    const row = { model: dModel.value, provider: providerForModel(dModel.value), inputTokens, outputTokens, date: READ_DATE };
    const regionField = dRegion ? dRegion.closest('.field') : null;
    const regionCode = dRegion && regionField && !regionField.hidden ? dRegion.value : '';
    let regionNote = '';
    let includeTraining = false;
    if (regionCode) {
      const routing = await loadCalcRouting();
      if (seq !== calcSeq) return;
      const rec = routing.recordFor(dModel.value);
      const desc = routing.describe(rec, regionCode);
      let host = null;
      let vendorAverage = false;
      if (rec.status === 'public') {
        if (!desc.hosted) {
          clearTotals();
          setMeta(`Not served in ${desc.regionName}: ${rec.modelName}. ${desc.nearest ? `Nearest region with this model: ${desc.nearest.name}.` : 'No nearest region is listed.'}`);
          if (!opts.skipPanel) refreshRegionPanel();
          alignRegionsLanding(true);
          return;
        }
        host = routing.hostingArea(rec, regionCode, null);
      } else if (rec.status === 'custom') {
        host = routing.genericArea(regionCode, null);
      } else {
        vendorAverage = true;
      }
      if (host) row.forceAreas = [host.id];
      regionNote = vendorAverage ? `Region: ${desc.regionName}. Vendor average. ` : `Region: ${desc.regionName}. `;
      includeTraining = true;
    }
    const res = engine.estimate([row], includeTraining ? { includeTraining: true } : undefined);
    if (seq !== calcSeq) return;
    const s = summarize(res);
    setTotal('energy', s.energy.range, s.energy.mid);
    setTotal('water', s.water.range, s.water.mid);
    setTotal('co2', s.co2.range, s.co2.mid);
    setTotalsEmpty(false);
    const insp = $('calc-inspector');
    if (insp) insp.innerHTML = inspectorHtml(factorInspectorItems(s.sourceRoles || {}, s.sources || []), { id: 'calc-inspector-ei', label: 'Estimate inspector: factors' });
    const rounded = pair.notes.length ? pair.notes.join(' ') + ' ' : '';
    const covered = (insp && insp.dataset.coveredRegions) || '';
    const tail = regionCode ? rounded : `${rounded}Default routing uses ${s.regions} provider routing regions. The map covers ${covered} covered regions with grid carbon.`;
    setMeta(regionNote + tail);
    if (!opts.skipPanel) refreshRegionPanel();
    alignRegionsLanding(true);
  } catch (err) {
    if (seq !== calcSeq) return;
    clearTotals();
    setMeta('The engine could not load here.', true);
    if (!opts.skipPanel) refreshRegionPanel();
    alignRegionsLanding(true);
  }
}
function queueCalc(delay = 140, opts = {}) {
  window.clearTimeout(calcTimer);
  calcTimer = window.setTimeout(() => updateCalc(opts), delay);
}
if (dModel && dIn && dOut) {
  dModel.addEventListener('change', () => updateCalc());
  if (dRegion) dRegion.addEventListener('change', () => {
    const code = dRegion.value || '';
    try {
      const u = new URL(location.href);
      if (code) u.searchParams.set('region', code); else u.searchParams.delete('region');
      const next = u.pathname + u.search + u.hash;
      if (next !== location.pathname + location.search + location.hash) history.replaceState(history.state, '', next);
    } catch (e) { /* ignore */ }
    if (regionExplorer) {
      hostSelectingRegion = true;
      Promise.resolve(regionExplorer.selectFromHost(code)).finally(() => { hostSelectingRegion = false; });
    }
    updateCalc({ skipPanel: !!regionExplorer });
  });
  for (const input of [dIn, dOut]) {
    input.addEventListener('input', () => queueCalc(140));
    input.addEventListener('change', () => updateCalc());
  }
  window.addEventListener('load', () => alignRegionsLanding(false));
  window.addEventListener('hashchange', () => {
    if (/^#regions(?:$|-)/.test(location.hash)) { regionsLanded = false; alignRegionsLanding(true); }
  });
  const calcForm = $('calc-form');
  if (calcForm) calcForm.addEventListener('submit', (e) => { e.preventDefault(); queueCalc(0); });

  // Keep the page light: load engine files only when the calc is well inside the
  // viewport. Input events start it immediately if the user gets there first.
  let calcStarted = false;
  const startCalc = () => { if (calcStarted) return; calcStarted = true; updateCalc(); refreshRegionPanel(); };
  const calcSection = $('calc');
  const landedOnRegions = /^#regions(?:$|-)/.test(location.hash);
  if (calcSection && 'IntersectionObserver' in window && !calcHasParams && !landedOnRegions) {
    const calcIo = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { calcIo.disconnect(); startCalc(); }
    }, { rootMargin: '0px 0px -40% 0px' });
    calcIo.observe(calcSection);
  } else {
    // No URL values: load lazily. A URL with a model or region opens ready to read.
    startCalc();
  }
}

/* ============================================================ Pass 18: landing diagrams (manual, no loops) */
function initDiagrams() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onReduce = (fn) => {
    if (reduce.addEventListener) reduce.addEventListener('change', fn);
    else if (reduce.addListener) reduce.addListener(fn);
  };

  for (const root of document.querySelectorAll('[data-diagram="hub"]')) {
    const cards = [...root.querySelectorAll('[data-hub-card]')];
    if (!cards.length) continue;
    const lines = [...root.querySelectorAll('[data-hub-line]')];
    const titleEl = root.querySelector('[data-hub-readout-title]');
    const detailEl = root.querySelector('[data-hub-readout-detail]');
    const connectors = root.querySelector('.hub-connectors');
    const items = cards.map((c) => ({
      title: c.dataset.title || c.getAttribute('aria-label') || '',
      detail: c.dataset.detail || '',
    }));
    let active = 0;
    let connectorIo = null;
    let connectorsStarted = false;
    let connectorAnims = [];

    function paint() {
      cards.forEach((c, i) => {
        const on = i === active;
        c.classList.toggle('is-active', on);
        const cell = c.closest('.hub-card-cell');
        if (cell) cell.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      lines.forEach((l, i) => l.classList.toggle('is-on', i === active));
      if (titleEl) titleEl.textContent = items[active].title;
      if (detailEl) detailEl.textContent = items[active].detail;
    }
    function select(i) {
      active = Math.max(0, Math.min(cards.length - 1, i));
      paint();
      const insp = root.querySelector('[data-ei]');
      if (insp) setInspectorActive(insp, String(active));
    }
    function finishConnectors() {
      connectorsStarted = true;
      if (connectorIo) { connectorIo.disconnect(); connectorIo = null; }
      connectorAnims.forEach(({ anim, mask }) => {
        try { anim.cancel(); } catch (e) { /* ignore */ }
        mask.style.strokeDasharray = '';
        mask.style.strokeDashoffset = '';
      });
      connectorAnims = [];
      root.dataset.hubDraw = 'done';
      if (connectors) connectors.dataset.hubDraw = 'done';
    }
    function drawConnectors() {
      if (!connectors || getComputedStyle(connectors).display === 'none') {
        window.setTimeout(() => { if (root.dataset.hubDraw === 'run') finishConnectors(); }, 400);
        return;
      }
      const masks = [...connectors.querySelectorAll('.hub-mask-path')];
      connectorAnims = masks.map((mask) => {
        const len = mask.getTotalLength();
        if (!len || !Number.isFinite(len) || typeof mask.animate !== 'function') return null;
        mask.style.strokeDasharray = String(len);
        mask.style.strokeDashoffset = String(len);
        const anim = mask.animate(
          [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
          { duration: 380, easing: 'cubic-bezier(.2, .65, .25, 1)', fill: 'both' }
        );
        return { anim, mask };
      }).filter(Boolean);
      if (!connectorAnims.length) { finishConnectors(); return; }
      Promise.all(connectorAnims.map(({ anim }) => anim.finished.catch(() => {}))).then(() => {
        if (connectors.dataset.hubDraw === 'run') finishConnectors();
      });
      window.setTimeout(() => { if (connectors.dataset.hubDraw === 'run') finishConnectors(); }, 500);
    }
    function startConnectors() {
      if (!connectors || connectorsStarted) return;
      connectorsStarted = true;
      if (!('IntersectionObserver' in window)) { finishConnectors(); return; }
      root.dataset.hubDraw = 'pending';
      connectors.dataset.hubDraw = 'pending';
      const stage = root.querySelector('.hub-stage') || connectors;
      connectorIo = new IntersectionObserver((entries) => {
        if (!entries.some((en) => en.isIntersecting)) return;
        if (connectorIo) { connectorIo.disconnect(); connectorIo = null; }
        root.dataset.hubDraw = 'run';
        connectors.dataset.hubDraw = 'run';
        drawConnectors();
      }, { threshold: 0.2 });
      connectorIo.observe(stage);
    }
    cards.forEach((c, i) => {
      const cell = c.closest('.hub-card-cell');
      c.addEventListener('click', () => select(i));
      c.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') select(i); });
      c.addEventListener('focus', () => select(i));
      if (cell) {
        cell.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') select(i); });
        cell.addEventListener('focusin', () => select(i));
      }
    });
    document.addEventListener('kleen:inspector', (e) => {
      if (!e.detail || e.detail.root !== root) return;
      const idx = cards.findIndex((_, i) => String(i) === e.detail.id);
      if (idx >= 0) select(idx);
    });
    root.addEventListener('keydown', (e) => {
      const t = e.target && e.target.closest ? e.target.closest('[data-hub-card]') : null;
      if (!t) return;
      const i = cards.indexOf(t);
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % cards.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + cards.length) % cards.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = cards.length - 1;
      if (next < 0) return;
      e.preventDefault();
      select(next);
      cards[next].focus();
    });
    function applyMotion() {
      if (reduce.matches) {
        root.classList.add('is-reduced');
        finishConnectors();
      } else {
        root.classList.remove('is-reduced');
        startConnectors();
      }
    }
    paint();
    applyMotion();
    onReduce(applyMotion);
  }

  for (const root of document.querySelectorAll('[data-diagram="flow"]')) {
    const steps = [...root.querySelectorAll('[data-flow-step]')];
    if (!steps.length) continue;
    const nums = steps.map((s) => s.querySelector('[data-flow-num]'));
    const values = steps.map((s) => Number(s.dataset.value));
    const buttons = steps.map((s) => s.querySelector('[data-flow-btn]'));
    const fmt = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const COUNT_MS = 720;
    let active = 0;
    let raf = 0;

    function cancelCount() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    function paint() {
      steps.forEach((s, i) => {
        const on = i === active;
        s.classList.toggle('is-active', on);
        s.classList.toggle('is-before', i === (active - 1 + steps.length) % steps.length);
        if (buttons[i]) buttons[i].setAttribute('aria-pressed', String(on));
      });
    }
    function showFinal(i) {
      if (nums[i]) nums[i].textContent = fmt(values[i]);
    }
    function countUp(i) {
      const el = nums[i];
      const target = values[i];
      if (!el || !Number.isFinite(target)) return;
      cancelCount();
      if (reduce.matches) { el.textContent = fmt(target); return; }
      const start = performance.now();
      el.textContent = fmt(0);
      const tick = (now) => {
        const t = Math.max(0, Math.min(1, (now - start) / COUNT_MS));
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = fmt(target * eased);
        if (t < 1) raf = requestAnimationFrame(tick);
        else { raf = 0; el.textContent = fmt(target); }
      };
      raf = requestAnimationFrame(tick);
    }
    function select(i, animate = true) {
      const prev = active;
      cancelCount();
      showFinal(prev);
      active = Math.max(0, Math.min(steps.length - 1, i));
      paint();
      if (animate) countUp(active);
      else showFinal(active);
    }
    steps.forEach((s, i) => {
      const b = buttons[i] || s;
      b.addEventListener('click', () => select(i));
      b.addEventListener('focus', () => select(i));
    });
    root.addEventListener('keydown', (e) => {
      const t = e.target && e.target.closest ? e.target.closest('[data-flow-btn]') : null;
      if (!t) return;
      const i = buttons.indexOf(t);
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % steps.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + steps.length) % steps.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = steps.length - 1;
      if (next < 0) return;
      e.preventDefault();
      select(next);
      if (buttons[next]) buttons[next].focus();
    });
    function applyMotion() {
      cancelCount();
      if (reduce.matches) {
        root.classList.add('is-reduced');
        nums.forEach((el, i) => { if (el) el.textContent = fmt(values[i]); });
        active = 0;
        paint();
        return;
      }
      root.classList.remove('is-reduced');
      active = 0;
      select(0, true);
    }
    applyMotion();
    onReduce(applyMotion);
  }
}

/* ============================================================ Pass 80: hero workload figure */
function initHeroWorkload() {
  const root = document.querySelector('[data-hero-work-root]');
  if (!root) return;
  const btns = [...root.querySelectorAll('[data-hero-work]')];
  const fig = root.querySelector('[data-hero-figure]');
  const co2 = root.querySelector('[data-hero-co2]');
  const range = root.querySelector('[data-hero-range]');
  const energy = root.querySelector('[data-hero-energy]');
  const water = root.querySelector('[data-hero-water]');
  if (!btns.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer = 0;
  function paint(idx, animate = true) {
    const next = Math.max(0, Math.min(btns.length - 1, idx));
    const b = btns[next];
    btns.forEach((btn, i) => {
      const on = i === next;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    if (co2) co2.textContent = b.dataset.co2 || '';
    if (range) range.textContent = b.dataset.co2Range || '';
    if (energy) energy.textContent = b.dataset.energy || '';
    if (water) water.textContent = b.dataset.water || '';
    if (!animate || !fig || reduce.matches) return;
    fig.classList.remove('is-tick');
    void fig.offsetWidth;
    fig.classList.add('is-tick');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { fig.classList.remove('is-tick'); timer = 0; }, 160);
  }
  btns.forEach((btn, i) => {
    btn.addEventListener('click', () => paint(i));
    btn.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % btns.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + btns.length) % btns.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = btns.length - 1;
      if (next < 0) return;
      e.preventDefault();
      paint(next);
      btns[next].focus();
    });
  });
}

/* ============================================================ Pass 36: signature rows */
function initSignature() {
  for (const root of document.querySelectorAll('[data-sig]')) {
    const tabs = [...root.querySelectorAll('[data-sig-tab]')];
    const panels = [...root.querySelectorAll('[data-sig-panel]')];
    if (!tabs.length || !panels.length) continue;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
    function select(idx, focus = false) {
      const next = Math.max(0, Math.min(tabs.length - 1, idx));
      if (next !== active) {
        const prevPanel = panels[active];
        const nextPanel = panels[next];
        tabs.forEach((t, i) => {
          const on = i === next;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', String(on));
          t.setAttribute('aria-pressed', String(on));
          t.tabIndex = on ? 0 : -1;
        });
        if (prevPanel && prevPanel !== nextPanel) {
          window.clearTimeout(prevPanel._sigTimer);
          prevPanel.classList.remove('is-active', 'is-entering');
          prevPanel.setAttribute('aria-hidden', 'true');
          if (reduce.matches) {
            prevPanel.hidden = true;
            prevPanel.classList.remove('is-leaving');
            prevPanel.removeAttribute('aria-hidden');
          } else {
            prevPanel.classList.remove('is-leaving');
            void prevPanel.offsetWidth;
            prevPanel.classList.add('is-leaving');
            prevPanel._sigTimer = window.setTimeout(() => {
              prevPanel.hidden = true;
              prevPanel.classList.remove('is-leaving');
              prevPanel.removeAttribute('aria-hidden');
            }, 140);
          }
        }
        if (nextPanel) {
          window.clearTimeout(nextPanel._sigTimer);
          nextPanel.hidden = false;
          nextPanel.removeAttribute('aria-hidden');
          nextPanel.classList.remove('is-leaving');
          nextPanel.classList.add('is-active');
          if (!reduce.matches) {
            nextPanel.classList.remove('is-entering');
            void nextPanel.offsetWidth;
            nextPanel.classList.add('is-entering');
            nextPanel._sigTimer = window.setTimeout(() => nextPanel.classList.remove('is-entering'), 240);
          }
        }
        active = next;
      }
      if (focus) tabs[next].focus();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') select(i); });
      tab.addEventListener('focus', () => select(i));
      tab.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next < 0) return;
        e.preventDefault();
        select(next, true);
      });
    });

    // Each product panel has its own numbered walkthrough. One step is lit at a time;
    // arrows, Home and End move between steps, and Tab leaves the group normally.
    panels.forEach((panelEl) => {
      const steps = [...panelEl.querySelectorAll('[data-sig-step]')];
      const parts = [...panelEl.querySelectorAll('[data-sig-part]')];
      if (!steps.length) return;
      function paintStep(idx) {
        const next = Math.max(0, Math.min(steps.length - 1, idx));
        const id = steps[next].dataset.sigStep;
        steps.forEach((btn, i) => {
          const on = i === next;
          if (on) btn.setAttribute('aria-current', 'step');
          else btn.removeAttribute('aria-current');
          btn.tabIndex = on ? 0 : -1;
        });
        parts.forEach((part) => part.classList.toggle('is-lit', part.dataset.sigPart === id));
      }
      steps.forEach((btn, i) => {
        btn.addEventListener('click', () => paintStep(i));
        btn.addEventListener('focus', () => paintStep(i));
        btn.addEventListener('keydown', (e) => {
          let next = -1;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % steps.length;
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + steps.length) % steps.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = steps.length - 1;
          if (next < 0) return;
          e.preventDefault();
          paintStep(next);
          steps[next].focus();
        });
      });
      paintStep(0);
    });
  }
}

initReveal();
initHeroWorkload();
initHeroMap();
initDiagrams();
initSignature();

/* Load the region map when its section comes into view, not on Estimate. */
if (regionPanelHost) {
  const regionSection = document.getElementById('regions');
  const startRegionPanel = () => refreshRegionPanel();
  if (regionSection && 'IntersectionObserver' in window) {
    const regionIo = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { regionIo.disconnect(); startRegionPanel(); }
    }, { rootMargin: '200px 0px' });
    regionIo.observe(regionSection);
  } else {
    startRegionPanel();
  }
}
