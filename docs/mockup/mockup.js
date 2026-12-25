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

initReveal();
initHeroMap();
