// Kleen homepage and Free page: hero pixel map, scroll text reveal, live calc calculator.
// Shared chrome, panels, reveals, count-ups and walkthrough steppers live in site.js.

import { initPixelMap, WORLD_BOUNDS } from './pixel-map.js';
import { loadEngine, READ_DATE, summarize, providerForModel, modelOptionsHtml } from './engine-client.js';
import { MODEL_CATALOG } from '../app/models.js';
import { checkPair } from '../app/tokens.js';
import { withBase } from '../src/base.js';

const $ = (id) => document.getElementById(id);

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
const dIn = $('d-in');
const dOut = $('d-out');
const dMeta = $('calc-meta');

// The select lists the same 24 models as the app, from the app catalog.
if (dModel) {
  const current = dModel.value || 'gpt-6.3-astra';
  if (dModel.options.length !== MODEL_CATALOG.length) dModel.innerHTML = modelOptionsHtml();
  if (MODEL_CATALOG.some((m) => m.id === current)) dModel.value = current;
}

function setTotal(kind, value, mid) {
  const valEl = document.querySelector(`[data-total="${kind}"]`);
  const midEl = document.querySelector(`[data-mid="${kind}"]`);
  if (valEl) valEl.textContent = value;
  if (midEl) midEl.textContent = mid;
}
function clearTotals() {
  for (const kind of ['energy', 'water', 'co2']) setTotal(kind, '…', 'mid …');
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
async function updateCalc() {
  const seq = ++calcSeq;
  if (!dModel || !dIn || !dOut) return;
  const pair = checkPair(dIn.value, dOut.value);
  if (pair.error) {
    clearTotals();
    setMeta(pair.error);
    return;
  }
  const inputTokens = pair.input;
  const outputTokens = pair.output;
  setMeta('Calculating…');
  try {
    const engine = await loadEngine();
    if (seq !== calcSeq) return;
    const res = engine.estimate([{ model: dModel.value, provider: providerForModel(dModel.value), inputTokens, outputTokens, date: READ_DATE }]);
    if (seq !== calcSeq) return;
    const s = summarize(res);
    setTotal('energy', s.energy.range, s.energy.mid);
    setTotal('water', s.water.range, s.water.mid);
    setTotal('co2', s.co2.range, s.co2.mid);
    const rounded = pair.notes.length ? pair.notes.join(' ') + ' ' : '';
    setMeta(`${rounded}${s.regions} possible regions · ${s.sources.length} sources · confidence ${s.confidence}. Route: automatic for this model's provider.`);
  } catch (err) {
    if (seq !== calcSeq) return;
    clearTotals();
    setMeta('The engine could not load here.', true);
  }
}
function queueCalc(delay = 140) {
  window.clearTimeout(calcTimer);
  calcTimer = window.setTimeout(updateCalc, delay);
}
if (dModel && dIn && dOut) {
  dModel.addEventListener('change', () => updateCalc());
  for (const input of [dIn, dOut]) {
    input.addEventListener('input', () => queueCalc(140));
    input.addEventListener('change', () => updateCalc());
  }
  const calcForm = $('calc-form');
  if (calcForm) calcForm.addEventListener('submit', (e) => { e.preventDefault(); queueCalc(0); });

  // Keep the page light: load engine files only when the calc is well inside the
  // viewport. Input events start it immediately if the user gets there first.
  let calcStarted = false;
  const startCalc = () => { if (calcStarted) return; calcStarted = true; updateCalc(); };
  const calcSection = $('calc');
  if (calcSection && 'IntersectionObserver' in window) {
    const calcIo = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { calcIo.disconnect(); startCalc(); }
    }, { rootMargin: '0px 0px -40% 0px' });
    calcIo.observe(calcSection);
  } else {
    startCalc();
  }
}

/* ============================================================ Pass 18: landing diagrams */
function initDiagrams() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onReduce = (fn) => {
    if (reduce.addEventListener) reduce.addEventListener('change', fn);
    else if (reduce.addListener) reduce.addListener(fn);
  };
  const stopTimer = (state) => { if (state.timer) { window.clearInterval(state.timer); state.timer = 0; } };

  for (const root of document.querySelectorAll('[data-diagram="hub"]')) {
    const cards = [...root.querySelectorAll('[data-hub-card]')];
    if (!cards.length) continue;
    const lines = [...root.querySelectorAll('[data-hub-line]')];
    const titleEl = root.querySelector('[data-hub-readout-title]');
    const detailEl = root.querySelector('[data-hub-readout-detail]');
    const pauseBtn = root.querySelector('[data-diagram-pause]');
    const pauseLabel = pauseBtn ? pauseBtn.querySelector('[data-pause-label]') : null;
    const diagramName = (root.querySelector('h3') || {}).textContent || 'diagram';
    const items = cards.map((c) => ({
      title: c.dataset.title || c.getAttribute('aria-label') || '',
      detail: c.dataset.detail || '',
    }));
    const state = { timer: 0 };
    const CYCLE = 3000;
    let active = 0;
    let paused = false;

    function paint() {
      cards.forEach((c, i) => {
        const on = i === active;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      lines.forEach((l, i) => l.classList.toggle('is-on', i === active));
      if (titleEl) titleEl.textContent = items[active].title;
      if (detailEl) detailEl.textContent = items[active].detail;
    }
    function syncBtn() {
      if (!pauseBtn) return;
      if (pauseLabel) pauseLabel.textContent = paused ? 'Play' : 'Pause';
      pauseBtn.setAttribute('aria-label', (paused ? 'Play' : 'Pause') + ' diagram: ' + diagramName);
    }
    function start() {
      stopTimer(state);
      if (paused || reduce.matches || document.hidden) return;
      state.timer = window.setInterval(() => { active = (active + 1) % cards.length; paint(); }, CYCLE);
    }
    function setPaused(next) {
      paused = !!next;
      root.classList.toggle('is-paused', paused);
      syncBtn();
      if (paused) stopTimer(state); else start();
    }
    function select(i) {
      active = Math.max(0, Math.min(cards.length - 1, i));
      paint();
    }
    if (pauseBtn) pauseBtn.addEventListener('click', () => setPaused(!paused));
    cards.forEach((c, i) => {
      c.addEventListener('click', () => { select(i); setPaused(true); });
      c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; select(i); setPaused(true); });
      c.addEventListener('focus', () => { select(i); setPaused(true); });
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
      setPaused(true);
      cards[next].focus();
    });
    function applyMotion() {
      if (reduce.matches) {
        stopTimer(state);
        paused = true;
        root.classList.add('is-reduced');
        if (pauseBtn) pauseBtn.hidden = true;
        select(0);
        return;
      }
      root.classList.remove('is-reduced');
      if (pauseBtn) pauseBtn.hidden = false;
      setPaused(false);
    }
    applyMotion();
    onReduce(applyMotion);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopTimer(state);
      else if (!paused && !reduce.matches) start();
    });
  }

  for (const root of document.querySelectorAll('[data-diagram="flow"]')) {
    const steps = [...root.querySelectorAll('[data-flow-step]')];
    if (!steps.length) continue;
    const nums = steps.map((s) => s.querySelector('[data-flow-num]'));
    const values = steps.map((s) => Number(s.dataset.value));
    const buttons = steps.map((s) => s.querySelector('[data-flow-btn]'));
    const pauseBtn = root.querySelector('[data-diagram-pause]');
    const pauseLabel = pauseBtn ? pauseBtn.querySelector('[data-pause-label]') : null;
    const diagramName = (root.querySelector('h3') || {}).textContent || 'diagram';
    const fmt = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
    const state = { timer: 0 };
    const CYCLE = 3200;
    const COUNT_MS = 720;
    let active = 0;
    let paused = false;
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
        const t = Math.min(1, (now - start) / COUNT_MS);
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
    function syncBtn() {
      if (!pauseBtn) return;
      if (pauseLabel) pauseLabel.textContent = paused ? 'Play' : 'Pause';
      pauseBtn.setAttribute('aria-label', (paused ? 'Play' : 'Pause') + ' diagram: ' + diagramName);
    }
    function start() {
      stopTimer(state);
      if (paused || reduce.matches || document.hidden) return;
      state.timer = window.setInterval(() => {
        const prev = active;
        cancelCount();
        showFinal(prev);
        active = (active + 1) % steps.length;
        paint();
        countUp(active);
      }, CYCLE);
    }
    function setPaused(next) {
      paused = !!next;
      root.classList.toggle('is-paused', paused);
      syncBtn();
      if (paused) stopTimer(state); else start();
    }
    if (pauseBtn) pauseBtn.addEventListener('click', () => setPaused(!paused));
    steps.forEach((s, i) => {
      const b = buttons[i] || s;
      b.addEventListener('click', () => { select(i); setPaused(true); });
      b.addEventListener('focus', () => { select(i); setPaused(true); });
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
      setPaused(true);
      buttons[next].focus();
    });
    function applyMotion() {
      if (reduce.matches) {
        stopTimer(state);
        cancelCount();
        paused = true;
        root.classList.add('is-reduced');
        if (pauseBtn) pauseBtn.hidden = true;
        nums.forEach((el, i) => { if (el) el.textContent = fmt(values[i]); });
        select(0, false);
        return;
      }
      root.classList.remove('is-reduced');
      if (pauseBtn) pauseBtn.hidden = false;
      paused = false;
      syncBtn();
      select(0, true);
      start();
    }
    applyMotion();
    onReduce(applyMotion);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopTimer(state);
      else if (!paused && !reduce.matches) start();
    });
  }
}

initReveal();
initHeroMap();
initDiagrams();
