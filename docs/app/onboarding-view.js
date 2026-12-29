// Kleen onboarding view: step templates, overlay DOM and map drawing.
import { fetchTextTimeout } from '../src/base.js';
import { esc, fmtInt, fmtRange } from './format.js';
import { MODEL_GROUPS } from './models.js';
import { featureShort } from './plans.js';
import { onMapCanvasClick, onOverlayChange, onOverlayClick, onOverlayInput } from './onboarding-events.js';
import { S, INT_META, KEY_META, MAP_BOUNDS, MAP_COLS, MAP_H, MAP_ROWS, MAP_URL, MAP_W, REGION_OPTIONS, STEP_COUNT } from './onboarding-state.js';

function stepHead(kicker, title, lead) {
  return `<div class="ob-head">
    <p class="ob-kicker">${esc(kicker)}</p>
    <h2 class="ob-title" id="ob-step-title" tabindex="-1">${esc(title)}</h2>
    <p class="ob-lead" id="ob-step-lead">${esc(lead)}</p>
  </div>`;
}

function errorHtml(text) {
  return `<p class="ob-error" id="ob-error" role="alert"${text ? '' : ' hidden'}>${esc(text || '')}</p>`;
}

function step1Html() {
  return `<div class="ob-step ob-step-narrow">
    ${stepHead('Profile', 'Make Kleen yours', 'Add your name.')}
    <div class="ob-panel">
      <label class="ob-field" for="ob-name">
        <span class="ob-label">Your name</span>
        <input class="ob-input" id="ob-name" type="text" maxlength="60" autocomplete="name" enterkeyhint="next" spellcheck="false" placeholder="Your name" value="${esc(S.tour.name)}">
      </label>
      ${errorHtml(S.tour.error)}
    </div>
  </div>`;
}

function regionDetailHtml() {
  if (S.tour.mapError) {
    return `<span class="ob-detail-k">Nearest region</span><span class="ob-detail-v">The map could not load. Pick a region from the list instead.</span>`;
  }
  if (S.tour.mapBusy) {
    return `<span class="ob-detail-k">Nearest region</span><span class="ob-detail-v">Finding the nearest data center region...</span>`;
  }
  if (!S.tour.region) {
    return `<span class="ob-detail-k">No region selected</span><span class="ob-detail-v">Pick a region from the list or click the map.</span>`;
  }
  const r = S.tour.region;
  const siteLine = [r.site, r.country].filter(Boolean).join(', ');
  return `<div class="ob-detail-main">
      <span class="ob-pin-dot" aria-hidden="true"></span>
      <div>
        <strong>${esc(r.label)}</strong>
        <span class="ob-detail-site">${esc(siteLine)}</span>
      </div>
    </div>
    <div class="ob-detail-meta">
      ${r.operator ? `<span>${esc(r.operator)}</span>` : ''}
      ${r.cloudRegion ? `<span>Grid region ${esc(r.cloudRegion)}</span>` : ''}
      <span>Saved for estimates</span>
    </div>`;
}

function step2Html() {
  const buttons = REGION_OPTIONS.map((o) =>
    `<button type="button" class="ob-region" data-ob="region" data-value="${esc(o.id)}" aria-pressed="${!!(S.tour.region && S.tour.region.key === o.id)}">${esc(o.label)}</button>`
  ).join('');
  return `<div class="ob-step">
    ${stepHead('Region', 'Pick your region', 'Sets grid factors for your estimates.')}
    <div class="ob-panel ob-panel-region">
      <div class="ob-region-grid">
        <section class="ob-map-card" aria-label="World pixel map">
          <div class="ob-map-head">
            <span class="ob-label">Click the map</span>
            <span class="ob-map-hint" id="ob-map-hint">Tap a land area</span>
          </div>
          <div class="ob-map-wrap">
            <canvas id="ob-map-canvas" class="ob-map-canvas" width="720" height="288" role="img" aria-label="Pixel world map. Click a land area to snap to the nearest data center region, or choose a region from the list."></canvas>
          </div>
          <p class="ob-hint">Nearest region sets the grid factors.</p>
        </section>
        <fieldset class="ob-fieldset ob-region-fieldset">
          <legend class="ob-label">Regions</legend>
          <div class="ob-regions" role="group" aria-label="Regions">${buttons}</div>
        </fieldset>
      </div>
      <div class="ob-region-detail" id="ob-region-detail" role="status" aria-live="polite">${regionDetailHtml()}</div>
      ${errorHtml(S.tour.error)}
    </div>
  </div>`;
}

function estimateResultHtml() {
  if (!S.tour.estimate || !S.tour.estimateMeta) return '';
  const t = S.tour.estimate.totals;
  const co2 = fmtRange(t.co2, 'co2');
  const en = fmtRange(t.energy, 'energy');
  const wa = fmtRange(t.water.total, 'water');
  const tokens = t.tokens.in + t.tokens.out;
  return `<section class="ob-result" id="ob-result" aria-labelledby="ob-result-title">
    <div class="ob-result-head">
      <span class="ob-kicker">${esc(S.tour.estimateMeta.modelName)}</span>
      <span class="pill pill-measured">From the engine</span>
    </div>
    <h2 class="ob-result-title" id="ob-result-title" tabindex="-1">Estimated carbon</h2>
    <div class="ob-result-big">${esc(co2.mid)} <span class="ob-result-co2">CO2e</span></div>
    <p class="ob-result-range">Range ${esc(co2.range)} CO2e</p>
    <div class="ob-result-grid">
      <div class="ob-result-cell"><span class="ob-result-k">Energy</span><span class="ob-result-v">${esc(en.mid)}</span><span class="ob-result-sub">Range ${esc(en.range)}</span></div>
      <div class="ob-result-cell"><span class="ob-result-k">Water</span><span class="ob-result-v">${esc(wa.mid)}</span><span class="ob-result-sub">Range ${esc(wa.range)}</span></div>
      <div class="ob-result-cell"><span class="ob-result-k">Tokens</span><span class="ob-result-v">${esc(fmtInt(tokens))}</span><span class="ob-result-sub">${esc(fmtInt(t.tokens.in))} in, ${esc(fmtInt(t.tokens.out))} out</span></div>
    </div>
    <p class="ob-result-note">Model ${esc(S.tour.estimateMeta.modelName)}. Grid factors from ${esc(S.tour.estimateMeta.regionLabel)}. The Estimator uses the same engine and region.</p>
  </section>`;
}

function step3Html() {
  const groups = MODEL_GROUPS.map((g) => {
    const opts = g.models.map((m) =>
      `<option value="${esc(m.id)}"${S.tour.model === m.id ? ' selected' : ''}>${esc(m.name)}</option>`
    ).join('');
    return `<optgroup label="${esc(g.label)}">${opts}</optgroup>`;
  }).join('');
  const regionLabel = S.tour.region
    ? [S.tour.region.site, S.tour.region.country].filter(Boolean).join(', ')
    : 'No region set';
  return `<div class="ob-step ob-step-narrow">
    ${stepHead('First estimate', 'Run your first estimate', 'One request.')}
    <div class="ob-panel">
      <div class="ob-form-grid">
        <label class="ob-field ob-span-2" for="ob-model">
          <span class="ob-label">Model</span>
          <select class="ob-input ob-select" id="ob-model">${groups}</select>
        </label>
        <label class="ob-field" for="ob-tokens-in">
          <span class="ob-label">Input tokens</span>
          <input class="ob-input mono" id="ob-tokens-in" type="number" inputmode="numeric" autocomplete="off" enterkeyhint="next" min="0" step="1" value="${esc(S.tour.tokensIn)}">
        </label>
        <label class="ob-field" for="ob-tokens-out">
          <span class="ob-label">Output tokens</span>
          <input class="ob-input mono" id="ob-tokens-out" type="number" inputmode="numeric" autocomplete="off" enterkeyhint="done" min="0" step="1" value="${esc(S.tour.tokensOut)}">
        </label>
      </div>
      <p class="ob-hint ob-est-hint">Region: ${esc(regionLabel)}.</p>
      <div id="ob-estimate-result" class="ob-result-wrap">${S.tour.estimate ? estimateResultHtml() : ''}</div>
      ${errorHtml(S.tour.error)}
    </div>
  </div>`;
}

function step4Html() {
  const keyLocked = S.ctx && S.ctx.canUseKeys ? !S.ctx.canUseKeys() : false;
  const provOpts = Object.keys(KEY_META).map((id) =>
    `<option value="${esc(id)}"${S.tour.keyProvider === id ? ' selected' : ''}>${esc(id === 'openai' ? 'OpenAI' : id === 'anthropic' ? 'Anthropic' : 'OpenRouter')}</option>`
  ).join('');
  const intOpts = [['slack', 'Slack'], ['sheets', 'Google Sheets'], ['webhook', 'Webhook']].map(([id, label]) =>
    `<option value="${esc(id)}"${S.tour.intApp === id ? ' selected' : ''}>${esc(label)}</option>`
  ).join('');
  const keyMeta = KEY_META[S.tour.keyProvider] || KEY_META.openai;
  const intMeta = INT_META[S.tour.intApp] || INT_META.slack;
  return `<div class="ob-step">
    ${stepHead('Connect', 'Save your work setup', 'Optional. Connect a key or save an integration target.')}
    <div class="ob-connect-grid">
      <section class="ob-panel ob-connect-card" aria-labelledby="ob-key-title">
        <div class="ob-card-head">
          <h2 class="ob-card-title" id="ob-key-title">Connect a provider key</h2>
          ${keyLocked ? `<span class="lock-chips"><span class="pill pill-optional">Locked</span><span class="lock-sep" aria-hidden="true">·</span><span class="lock-short">${esc(featureShort('apiKeys'))}</span></span>` : '<span class="pill pill-optional">Optional</span>'}
        </div>
        <p class="ob-hint">OpenAI, Anthropic or OpenRouter. Key stays in this browser.</p>
        <div class="ob-form-grid ob-form-grid-1">
          <label class="ob-field" for="ob-key-provider">
            <span class="ob-label">Provider</span>
            <select class="ob-input ob-select" id="ob-key-provider">${provOpts}</select>
          </label>
          <label class="ob-field" for="ob-key-input">
            <span class="ob-label">${esc(keyMeta.label)}</span>
            <input class="ob-input" id="ob-key-input" type="password" autocomplete="off" enterkeyhint="done" spellcheck="false" autocapitalize="off" placeholder="${esc(keyMeta.placeholder)}">
          </label>
        </div>
        ${keyLocked ? '' : '<p class="ob-hint">Sent only to the provider.</p>'}
        <div class="ob-card-actions">
          <button type="button" class="ob-btn ob-btn-soft" id="ob-key-connect">Connect key</button>
        </div>
        <p class="ob-status ${S.tour.keyStatus ? (S.tour.keyStatus.pending ? 'is-pending' : (S.tour.keyStatus.ok ? 'is-ok' : 'is-err')) : ''}" id="ob-key-status" role="status">${S.tour.keyStatus ? esc(S.tour.keyStatus.message) : ''}</p>
      </section>
      <section class="ob-panel ob-connect-card" aria-labelledby="ob-int-title">
        <div class="ob-card-head">
          <h2 class="ob-card-title" id="ob-int-title">Save an integration target</h2>
          <span class="pill pill-optional">Optional</span>
        </div>
        <div class="ob-form-grid ob-form-grid-1">
          <label class="ob-field" for="ob-int-app">
            <span class="ob-label">App</span>
            <select class="ob-input ob-select" id="ob-int-app">${intOpts}</select>
          </label>
          <label class="ob-field" for="ob-int-target">
            <span class="ob-label" id="ob-int-target-label">${esc(intMeta.label)}</span>
            <input class="ob-input" id="ob-int-target" type="text" autocomplete="off" enterkeyhint="done" spellcheck="false" placeholder="${esc(intMeta.placeholder)}" value="${esc(S.tour.intTarget)}" aria-describedby="ob-int-target-hint">
          </label>
        </div>
        <p class="ob-hint" id="ob-int-target-hint">${esc(intMeta.hint)}</p>
        <div class="ob-card-actions">
          <button type="button" class="ob-btn ob-btn-soft" id="ob-int-connect">Save target</button>
        </div>
        <p class="ob-status ${S.tour.intStatus ? (S.tour.intStatus.pending ? 'is-pending' : (S.tour.intStatus.ok ? 'is-ok' : 'is-err')) : ''}" id="ob-int-status" role="status">${S.tour.intStatus ? esc(S.tour.intStatus.message) : ''}</p>
      </section>
    </div>
    ${errorHtml(S.tour.error)}
  </div>`;
}

export function renderStage() {
  const stage = document.getElementById('ob-stage');
  if (!stage || !S.tour) return;
  stage.innerHTML = S.tour.step === 0 ? step1Html()
    : S.tour.step === 1 ? step2Html()
      : S.tour.step === 2 ? step3Html()
        : step4Html();
  if (S.tour.step === 1) {
    const canvas = document.getElementById('ob-map-canvas');
    if (canvas) canvas.addEventListener('click', onMapCanvasClick);
    loadMap().then(() => {
      if (!S.open || !S.tour || S.tour.step !== 1) return;
      drawMap();
      const hint = document.getElementById('ob-map-hint');
      if (hint && !S.mapLines) hint.textContent = 'Map unavailable. Use the list.';
    });
    drawMap();
  }
}

export function updateChrome() {
  const root = document.getElementById('onboarding-root');
  if (!root || !S.tour) return;
  const bars = root.querySelectorAll('.ob-bar');
  bars.forEach((bar, i) => {
    bar.className = 'ob-bar' + (i < S.tour.step ? ' is-done' : i === S.tour.step ? ' is-current' : '');
  });
  const progress = document.getElementById('ob-progress');
  if (progress) {
    progress.setAttribute('aria-valuenow', String(S.tour.step + 1));
    progress.setAttribute('aria-valuetext', `Step ${S.tour.step + 1} of ${STEP_COUNT}`);
  }
  const stepText = document.getElementById('ob-step-text');
  if (stepText) stepText.textContent = `Step ${S.tour.step + 1} of ${STEP_COUNT}`;
  const back = document.getElementById('ob-back');
  if (back) back.hidden = S.tour.step === 0;
  const next = document.getElementById('ob-next');
  if (next) {
    let label = 'Next';
    if (S.tour.step === 2) label = S.tour.estimate ? 'Next' : 'Run estimate';
    else if (S.tour.step === 3) label = 'Finish';
    next.textContent = S.tour.running ? 'Running...' : label;
    next.disabled = !!S.tour.running || !!S.tour.keyBusy;
    if (S.tour.running) next.setAttribute('aria-busy', 'true');
    else next.removeAttribute('aria-busy');
  }
}

export function showError(text) {
  if (!S.tour) return;
  S.tour.error = text || '';
  const el = document.getElementById('ob-error');
  if (!el) return;
  el.textContent = S.tour.error;
  el.hidden = !S.tour.error;
}

export function setStatus(id, status) {
  const el = document.getElementById(id);
  if (!el) return;
  if (!status || !status.message) {
    el.textContent = '';
    el.className = 'ob-status';
    return;
  }
  const cls = status.pending ? 'is-pending' : (status.ok ? 'is-ok' : 'is-err');
  el.className = `ob-status ${cls}`;
  el.textContent = status.message;
}

export function updateRegionUi() {
  if (!S.tour || S.tour.step !== 1) return;
  const root = document.getElementById('onboarding-root');
  if (root) {
    root.querySelectorAll('[data-ob="region"]').forEach((b) => {
      b.setAttribute('aria-pressed', String(!!(S.tour.region && S.tour.region.key === b.dataset.value)));
    });
  }
  const detail = document.getElementById('ob-region-detail');
  if (detail) detail.innerHTML = regionDetailHtml();
  const err = document.getElementById('ob-error');
  if (err) {
    err.textContent = S.tour.error || '';
    err.hidden = !S.tour.error;
  }
}

function loadMap() {
  if (S.mapLines) return Promise.resolve(S.mapLines);
  if (!S.mapPromise) {
    S.mapPromise = fetchTextTimeout(MAP_URL, {}, 8000)
      .then((text) => {
        S.mapLines = text.replace(/\n+$/, '').split('\n').map((line) => line.padEnd(360, ' '));
        if (S.tour) S.tour.mapError = false;
        return S.mapLines;
      })
      .catch(() => {
        S.mapPromise = null;
        if (S.tour) { S.tour.mapError = true; if (S.tour.step === 1) updateRegionUi(); }
        return null;
      });
  }
  return S.mapPromise;
}

function projectToMap(lat, lon) {
  const x = ((lon - MAP_BOUNDS.lonW) / (MAP_BOUNDS.lonE - MAP_BOUNDS.lonW)) * MAP_W;
  const y = ((MAP_BOUNDS.latN - lat) / (MAP_BOUNDS.latN - MAP_BOUNDS.latS)) * MAP_H;
  return { x, y };
}

export function drawMap() {
  const canvas = document.getElementById('ob-map-canvas');
  if (!canvas) return;
  const c2 = canvas.getContext('2d');
  if (!c2) return;
  const light = document.documentElement.getAttribute('data-theme') === 'light';
  const colors = light
    ? { ocean: '#F5F5F1', dot: '#E4E9E1', edge: '#D5E2D8', land: '#9DBDA9', site: '#6E9A80', pin: '#0E7337', pinInk: '#FFFFFF' }
    : { ocean: '#0B0D0F', dot: '#141A17', edge: '#1C2A22', land: '#355343', site: '#4F735F', pin: '#3AE374', pinInk: '#04140A' };
  c2.setTransform(1, 0, 0, 1, 0, 0);
  c2.clearRect(0, 0, canvas.width, canvas.height);
  c2.setTransform(2, 0, 0, 2, 0, 0);
  c2.fillStyle = colors.ocean;
  c2.fillRect(0, 0, MAP_W, MAP_H);
  c2.fillStyle = colors.dot;
  for (let y = 3; y < MAP_H; y += 8) {
    for (let x = 3; x < MAP_W; x += 8) c2.fillRect(x, y, 1, 1);
  }
  if (S.mapLines) {
    for (let r = 0; r < MAP_ROWS; r++) {
      const lineA = S.mapLines[r * 2] || '';
      const lineB = S.mapLines[r * 2 + 1] || '';
      for (let c = 0; c < MAP_COLS; c++) {
        let score = 0;
        const cols = [c * 3, c * 3 + 1, c * 3 + 2];
        for (const ch of [lineA.charCodeAt(cols[0]), lineA.charCodeAt(cols[1]), lineA.charCodeAt(cols[2]), lineB.charCodeAt(cols[0]), lineB.charCodeAt(cols[1]), lineB.charCodeAt(cols[2])]) {
          if (ch === 35) score += 1;
          else if (ch === 46) score += 0.62;
          else if (ch === 58) score += 0.26;
        }
        const f = score / 6;
        if (f <= 0.04) continue;
        c2.fillStyle = f > 0.44 ? colors.land : colors.edge;
        c2.fillRect(c * 3, r * 4, 2, 3);
      }
    }
  }
  for (const o of REGION_OPTIONS) {
    const p = projectToMap(o.lat, o.lon);
    c2.fillStyle = colors.site;
    c2.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 3, 3);
  }
  const sel = S.tour && S.tour.region;
  if (sel && typeof sel.lat === 'number' && typeof sel.lon === 'number') {
    const p = projectToMap(sel.lat, sel.lon);
    c2.beginPath();
    c2.arc(p.x, p.y, 7, 0, Math.PI * 2);
    c2.fillStyle = colors.pin;
    c2.fill();
    c2.beginPath();
    c2.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
    c2.fillStyle = colors.pinInk;
    c2.fill();
  }
}

export function updateIntForm() {
  if (!S.tour) return;
  const meta = INT_META[S.tour.intApp] || INT_META.slack;
  const label = document.getElementById('ob-int-target-label');
  const input = document.getElementById('ob-int-target');
  const hint = document.getElementById('ob-int-target-hint');
  if (label) label.textContent = meta.label;
  if (input) input.placeholder = meta.placeholder;
  if (hint) hint.textContent = meta.hint;
}

export function buildOverlay() {
  const theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const themeLabel = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
  const root = document.createElement('div');
  root.id = 'onboarding-root';
  root.className = 'ob';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-labelledby', 'ob-step-title');
  root.setAttribute('aria-describedby', 'ob-step-lead');
  root.innerHTML = `<div class="ob-top">
      <div class="ob-brand"><span class="ob-mark" aria-hidden="true"></span><span>Kleen</span><span class="ob-brand-sub">Setup</span></div>
      <div class="ob-progress" id="ob-progress" role="progressbar" aria-label="Setup progress" aria-valuemin="1" aria-valuemax="4" aria-valuenow="1" aria-valuetext="Step 1 of 4">
        <div class="ob-bars" aria-hidden="true"><span class="ob-bar is-current"></span><span class="ob-bar"></span><span class="ob-bar"></span><span class="ob-bar"></span></div>
        <span class="ob-step-text" id="ob-step-text">Step 1 of 4</span>
      </div>
      <div class="ob-top-right">
        <button type="button" class="theme-toggle ob-theme" data-theme-toggle aria-label="${themeLabel}" title="${themeLabel}" aria-pressed="false">
          <svg class="ico-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>
          <svg class="ico-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>
        </button>
      </div>
    </div>
    <div class="ob-scroll" id="ob-scroll"><div class="ob-stage" id="ob-stage"></div></div>
    <footer class="ob-foot">
      <div class="ob-foot-in">
        <button type="button" class="ob-btn ob-btn-quiet" id="ob-back" data-ob="back">Back</button>
        <div class="ob-foot-right">
          <button type="button" class="ob-btn ob-btn-quiet" id="ob-skip" data-ob="skip">Skip</button>
          <button type="button" class="ob-btn ob-btn-primary" id="ob-next" data-ob="next">Next</button>
        </div>
      </div>
    </footer>
    <div class="sr-only" id="ob-live" role="status" aria-live="polite"></div>`;
  document.body.appendChild(root);
  root.addEventListener('click', onOverlayClick);
  root.addEventListener('input', onOverlayInput);
  root.addEventListener('change', onOverlayChange);
}
