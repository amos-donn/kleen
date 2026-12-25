// Kleen first-run onboarding. Full-screen 4-step flow for new accounts.
// Step 1: name and team size. Step 2: region on a pixel map. Step 3: first estimate from the real engine.
// Step 4: connect a provider key or integration, or skip. Completion stays in this browser.
import { esc, fmtRange, fmtInt } from './format.js';
import { MODEL_GROUPS, MODEL_CATALOG } from './models.js';
import { fetchTextTimeout } from '../src/base.js';

export const ONBOARDING_DONE_KEY = 'kleen.onboarding.done.v1';
const PENDING_KEY = 'kleen.onboarding.pending.v1';
const PROFILE_KEY = 'kleen.onboarding.profile.v1';
import { safeSet, safeRemove } from '../src/storage-safe.js';
const MAP_URL = new URL('../assets/map-wide-50m.txt', import.meta.url).href;

const TEAM_OPTIONS = [
  { value: '1', label: 'Just me', hint: 'Estimates cover your own use.' },
  { value: '2-10', label: '2 to 10', hint: 'A small team. You can invite people later on Business.' },
  { value: '11-50', label: '11 to 50', hint: 'A growing team. Team seats are on Business. Billing is a local test checkout.' },
  { value: '51-200', label: '51 to 200', hint: 'A larger team. Use roles and shared views on Business.' },
  { value: '201+', label: '201+', hint: 'A large group. Enterprise and Government add custom seats.' },
];

const REGION_OPTIONS = [
  { id: 'us-east', label: 'US East', areaId: 'aws-us-east-1', site: 'N. Virginia (Ashburn)', operator: 'Amazon Web Services', country: 'United States', countryCode: 'US', cloudRegion: 'us-east-1', lat: 39.04, lon: -77.49 },
  { id: 'us-west', label: 'US West', areaId: 'aws-us-west-2', site: 'Oregon (The Dalles)', operator: 'Amazon Web Services', country: 'United States', countryCode: 'US', cloudRegion: 'us-west-2', lat: 45.59, lon: -121.18 },
  { id: 'canada', label: 'Canada', areaId: 'aws-ca-central-1', site: 'Canada (Central, Montreal)', operator: 'Amazon Web Services', country: 'Canada', countryCode: 'CA', cloudRegion: 'ca-central-1', lat: 45.5, lon: -73.57 },
  { id: 'uk', label: 'United Kingdom', areaId: 'aws-eu-west-2', site: 'London', operator: 'Amazon Web Services', country: 'United Kingdom', countryCode: 'GB', cloudRegion: 'eu-west-2', lat: 51.51, lon: -0.13 },
  { id: 'west-europe', label: 'Western Europe', areaId: 'ms-westeurope', site: 'Hollands Kroon / Amsterdam, NL', operator: 'Microsoft Azure', country: 'Netherlands', countryCode: 'NL', cloudRegion: 'West Europe', lat: 52.87, lon: 4.85 },
  { id: 'central-europe', label: 'Central Europe', areaId: 'aws-eu-central-1', site: 'Frankfurt', operator: 'Amazon Web Services', country: 'Germany', countryCode: 'DE', cloudRegion: 'eu-central-1', lat: 50.11, lon: 8.68 },
  { id: 'nordics', label: 'Nordics', areaId: 'aws-eu-north-1', site: 'Stockholm', operator: 'Amazon Web Services', country: 'Sweden', countryCode: 'SE', cloudRegion: 'eu-north-1', lat: 59.33, lon: 18.07 },
  { id: 'middle-east', label: 'Middle East', areaId: 'aws-me-central-1', site: 'UAE (Dubai)', operator: 'Amazon Web Services', country: 'United Arab Emirates', countryCode: 'AE', cloudRegion: 'me-central-1', lat: 25.2, lon: 55.27 },
  { id: 'india', label: 'India', areaId: 'aws-ap-south-1', site: 'Mumbai', operator: 'Amazon Web Services', country: 'India', countryCode: 'IN', cloudRegion: 'ap-south-1', lat: 19.08, lon: 72.88 },
  { id: 'singapore', label: 'Southeast Asia', areaId: 'aws-ap-southeast-1', site: 'Singapore', operator: 'Amazon Web Services', country: 'Singapore', countryCode: 'SG', cloudRegion: 'ap-southeast-1', lat: 1.35, lon: 103.82 },
  { id: 'japan', label: 'Japan', areaId: 'aws-ap-northeast-1', site: 'Tokyo', operator: 'Amazon Web Services', country: 'Japan', countryCode: 'JP', cloudRegion: 'ap-northeast-1', lat: 35.68, lon: 139.69 },
  { id: 'australia', label: 'Australia', areaId: 'aws-ap-southeast-2', site: 'Sydney', operator: 'Amazon Web Services', country: 'Australia', countryCode: 'AU', cloudRegion: 'ap-southeast-2', lat: -33.87, lon: 151.21 },
  { id: 'south-america', label: 'South America', areaId: 'aws-sa-east-1', site: 'Sao Paulo', operator: 'Amazon Web Services', country: 'Brazil', countryCode: 'BR', cloudRegion: 'sa-east-1', lat: -23.55, lon: -46.63 },
  { id: 'africa', label: 'Africa', areaId: 'aws-af-south-1', site: 'Cape Town', operator: 'Amazon Web Services', country: 'South Africa', countryCode: 'ZA', cloudRegion: 'af-south-1', lat: -33.92, lon: 18.42 },
];

const KEY_META = {
  openai: { label: 'OpenAI admin key', placeholder: 'sk-admin-...' },
  anthropic: { label: 'Anthropic admin key', placeholder: 'sk-ant-admin...' },
  openrouter: { label: 'OpenRouter management key', placeholder: 'sk-or-v1-...' },
};

const INT_META = {
  slack: { label: 'Slack channel', placeholder: '#ai-usage', defaultTarget: '#ai-usage', hint: 'Kleen saves the channel name in this browser. Nothing is sent.' },
  sheets: { label: 'Spreadsheet name', placeholder: 'Kleen usage', defaultTarget: 'Kleen usage', hint: 'Kleen saves the spreadsheet name in this browser. Nothing is sent.' },
  webhook: { label: 'Endpoint URL', placeholder: 'https://example.com/kleen', defaultTarget: '', hint: 'Use a URL that starts with https://. Kleen saves it in this browser. Nothing is sent.' },
};

const MAP_BOUNDS = { lonW: -180, lonE: 180, latN: 84, latS: -60 };
const MAP_COLS = 120;
const MAP_ROWS = 36;
const MAP_W = 360;
const MAP_H = 144;
const STEP_COUNT = 4;

let ctx = null;
let open = false;
let tour = null;
let opener = null;
let mapLines = null;
let mapPromise = null;
let globalKeyHandler = null;
let themeListenerBound = false;

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}
function writeLS(key, value) {
  return safeSet('local', key, JSON.stringify(value));
}
function removeLS(key) {
  return safeRemove('local', key);
}

export function isOnboardingDone() {
  const v = readLS(ONBOARDING_DONE_KEY, null);
  return !!(v && typeof v === 'object' && v.done === true);
}

export function registerSignInEvent(ev) {
  if (!ev || typeof ev !== 'object') return;
  if (ev.restored) return;
  // Chat-only plans use Kleen Chat, not the Analyze app. Skip the Analyze tour for them.
  if (ev.chatPlan && ev.plan === 'free' && !ev.prevSignedIn) return;
  if (isOnboardingDone()) return;
  writeLS(PENDING_KEY, { at: Date.now() });
}

export function clearOnboardingPending() {
  removeLS(PENDING_KEY);
}

function hasPending() {
  const p = readLS(PENDING_KEY, null);
  return !!(p && typeof p === 'object' && !isOnboardingDone());
}

function loadProfile() {
  const p = readLS(PROFILE_KEY, null);
  return p && typeof p === 'object' ? p : {};
}
function saveProfile(patch) {
  writeLS(PROFILE_KEY, { ...loadProfile(), ...patch });
}

function teamHint(value) {
  const hit = TEAM_OPTIONS.find((o) => o.value === value);
  return hit ? hit.hint : TEAM_OPTIONS[0].hint;
}
function teamLabel(value) {
  const hit = TEAM_OPTIONS.find((o) => o.value === value);
  return hit ? hit.label : 'Just me';
}

function regionFromLocation(loc, areas) {
  if (!loc || typeof loc !== 'object') return null;
  const list = Array.isArray(areas) ? areas : [];
  const area = loc.area ? list.find((a) => a.id === loc.area) || null : null;
  const opt = area ? REGION_OPTIONS.find((o) => o.areaId === area.id) || null : null;
  if (area) {
    return {
      key: opt ? opt.id : 'saved',
      label: opt ? opt.label : (loc.place || area.site || 'Saved region'),
      areaId: area.id,
      site: area.site || loc.place || '',
      operator: area.operator || '',
      country: area.country || '',
      countryCode: loc.country || area.countryCode || '',
      cloudRegion: area.cloudRegion || '',
      lat: typeof loc.lat === 'number' ? loc.lat : (opt ? opt.lat : null),
      lon: typeof loc.lon === 'number' ? loc.lon : (opt ? opt.lon : null),
      source: loc.source || 'saved',
    };
  }
  if (typeof loc.lat === 'number' && typeof loc.lon === 'number') {
    let best = null;
    let bestD = Infinity;
    for (const o of REGION_OPTIONS) {
      const dLon = ((((o.lon - loc.lon + 540) % 360) - 180));
      const d = (o.lat - loc.lat) * (o.lat - loc.lat) + dLon * dLon;
      if (d < bestD) { bestD = d; best = o; }
    }
    return {
      key: 'map',
      label: (best && bestD < 9) ? best.label : (loc.place || 'Map point'),
      areaId: best ? best.areaId : '',
      site: loc.place || (best ? best.site : ''),
      operator: best ? best.operator : '',
      country: best ? best.country : '',
      countryCode: loc.country || (best ? best.countryCode : ''),
      cloudRegion: best ? best.cloudRegion : '',
      lat: loc.lat,
      lon: loc.lon,
      source: loc.source || 'pin',
    };
  }
  return null;
}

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

function statusHtml(status) {
  if (!status) return '';
  const cls = status.pending ? 'is-pending' : (status.ok ? 'is-ok' : 'is-err');
  return `<p class="ob-status ${cls}" role="status">${esc(status.message)}</p>`;
}

function step1Html() {
  const choices = TEAM_OPTIONS.map((o) =>
    `<button type="button" class="ob-choice" data-ob="team" data-value="${esc(o.value)}" aria-pressed="${tour.teamSize === o.value}">${esc(o.label)}</button>`
  ).join('');
  return `<div class="ob-step ob-step-narrow">
    ${stepHead('Profile', 'Make Kleen yours', 'Add your name and team size. You can change these later in Settings.')}
    <div class="ob-panel">
      <label class="ob-field" for="ob-name">
        <span class="ob-label">Your name</span>
        <input class="ob-input" id="ob-name" type="text" maxlength="60" autocomplete="name" enterkeyhint="next" spellcheck="false" placeholder="Your name" value="${esc(tour.name)}" aria-describedby="ob-name-hint">
      </label>
      <p class="ob-hint" id="ob-name-hint">Shown on your account chip and in exports.</p>
      <fieldset class="ob-fieldset">
        <legend class="ob-label">Team size</legend>
        <div class="ob-choices" role="group" aria-label="Team size">${choices}</div>
        <p class="ob-hint" id="ob-team-hint">${esc(teamHint(tour.teamSize))}</p>
      </fieldset>
      ${errorHtml(tour.error)}
    </div>
  </div>`;
}

function regionDetailHtml() {
  if (tour.mapError) {
    return `<span class="ob-detail-k">Nearest region</span><span class="ob-detail-v">The map could not load. Pick a region from the list instead.</span>`;
  }
  if (tour.mapBusy) {
    return `<span class="ob-detail-k">Nearest region</span><span class="ob-detail-v">Finding the nearest data center region...</span>`;
  }
  if (!tour.region) {
    return `<span class="ob-detail-k">No region selected</span><span class="ob-detail-v">Pick a region from the list or click the map.</span>`;
  }
  const r = tour.region;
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
    `<button type="button" class="ob-region" data-ob="region" data-value="${esc(o.id)}" aria-pressed="${!!(tour.region && tour.region.key === o.id)}">${esc(o.label)}</button>`
  ).join('');
  return `<div class="ob-step">
    ${stepHead('Region', 'Pick your region', 'Kleen uses this region to pick grid factors for every estimate. Click the map or choose a region.')}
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
          <p class="ob-hint">The pin snaps to the nearest data center region and sets the grid factors for your estimates.</p>
        </section>
        <fieldset class="ob-fieldset ob-region-fieldset">
          <legend class="ob-label">Regions</legend>
          <div class="ob-regions" role="group" aria-label="Regions">${buttons}</div>
        </fieldset>
      </div>
      <div class="ob-region-detail" id="ob-region-detail" role="status" aria-live="polite">${regionDetailHtml()}</div>
      ${errorHtml(tour.error)}
    </div>
  </div>`;
}

function estimateResultHtml() {
  if (!tour.estimate || !tour.estimateMeta) return '';
  const t = tour.estimate.totals;
  const co2 = fmtRange(t.co2, 'co2');
  const en = fmtRange(t.energy, 'energy');
  const wa = fmtRange(t.water.total, 'water');
  const tokens = t.tokens.in + t.tokens.out;
  return `<section class="ob-result" id="ob-result" aria-labelledby="ob-result-title">
    <div class="ob-result-head">
      <span class="ob-kicker">${esc(tour.estimateMeta.modelName)}</span>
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
    <p class="ob-result-note">Model ${esc(tour.estimateMeta.modelName)}. Grid factors from ${esc(tour.estimateMeta.regionLabel)}. The Estimator uses the same engine and region.</p>
  </section>`;
}

function step3Html() {
  const groups = MODEL_GROUPS.map((g) => {
    const opts = g.models.map((m) =>
      `<option value="${esc(m.id)}"${tour.model === m.id ? ' selected' : ''}>${esc(m.name)}</option>`
    ).join('');
    return `<optgroup label="${esc(g.label)}">${opts}</optgroup>`;
  }).join('');
  const regionLabel = tour.region
    ? [tour.region.site, tour.region.country].filter(Boolean).join(', ')
    : 'No region set';
  return `<div class="ob-step ob-step-narrow">
    ${stepHead('First estimate', 'Run your first estimate', 'Pick a model, enter tokens, and see the carbon, energy and water from the real Kleen engine.')}
    <div class="ob-panel">
      <div class="ob-form-grid">
        <label class="ob-field ob-span-2" for="ob-model">
          <span class="ob-label">Model</span>
          <select class="ob-input ob-select" id="ob-model">${groups}</select>
        </label>
        <label class="ob-field" for="ob-tokens-in">
          <span class="ob-label">Input tokens</span>
          <input class="ob-input mono" id="ob-tokens-in" type="number" inputmode="numeric" autocomplete="off" enterkeyhint="next" min="0" step="1" value="${esc(tour.tokensIn)}">
        </label>
        <label class="ob-field" for="ob-tokens-out">
          <span class="ob-label">Output tokens</span>
          <input class="ob-input mono" id="ob-tokens-out" type="number" inputmode="numeric" autocomplete="off" enterkeyhint="done" min="0" step="1" value="${esc(tour.tokensOut)}">
        </label>
      </div>
      <p class="ob-hint ob-est-hint">One request for today. Region: ${esc(regionLabel)}.</p>
      <div id="ob-estimate-result" class="ob-result-wrap">${tour.estimate ? estimateResultHtml() : ''}</div>
      ${errorHtml(tour.error)}
    </div>
  </div>`;
}

function step4Html() {
  const keyLocked = ctx && ctx.canUseKeys ? !ctx.canUseKeys() : false;
  const provOpts = Object.keys(KEY_META).map((id) =>
    `<option value="${esc(id)}"${tour.keyProvider === id ? ' selected' : ''}>${esc(id === 'openai' ? 'OpenAI' : id === 'anthropic' ? 'Anthropic' : 'OpenRouter')}</option>`
  ).join('');
  const intOpts = [['slack', 'Slack'], ['sheets', 'Google Sheets'], ['webhook', 'Webhook']].map(([id, label]) =>
    `<option value="${esc(id)}"${tour.intApp === id ? ' selected' : ''}>${esc(label)}</option>`
  ).join('');
  const keyMeta = KEY_META[tour.keyProvider] || KEY_META.openai;
  const intMeta = INT_META[tour.intApp] || INT_META.slack;
  return `<div class="ob-step">
    ${stepHead('Connect', 'Save your work setup', 'Bring in provider usage, or save an integration target in this browser. You can also skip and set this up later in the app.')}
    <div class="ob-connect-grid">
      <section class="ob-panel ob-connect-card" aria-labelledby="ob-key-title">
        <div class="ob-card-head">
          <h2 class="ob-card-title" id="ob-key-title">Connect a provider key</h2>
          <span class="pill pill-optional">Optional</span>
        </div>
        <p class="ob-hint">Read usage straight from OpenAI, Anthropic or OpenRouter. The key stays in this browser.</p>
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
        <p class="ob-hint">${keyLocked ? 'Provider keys connect on Trial and above. You can save an integration target below or skip for now.' : 'The key goes only to the provider it belongs to, not to Kleen.'}</p>
        <div class="ob-card-actions">
          <button type="button" class="ob-btn ob-btn-soft" id="ob-key-connect">Connect key</button>
        </div>
        <p class="ob-status ${tour.keyStatus ? (tour.keyStatus.pending ? 'is-pending' : (tour.keyStatus.ok ? 'is-ok' : 'is-err')) : ''}" id="ob-key-status" role="status">${tour.keyStatus ? esc(tour.keyStatus.message) : ''}</p>
      </section>
      <section class="ob-panel ob-connect-card" aria-labelledby="ob-int-title">
        <div class="ob-card-head">
          <h2 class="ob-card-title" id="ob-int-title">Save an integration target</h2>
          <span class="pill pill-optional">Optional</span>
        </div>
        <p class="ob-hint">Saves a Slack, Sheets or webhook target in this browser. Kleen sends nothing yet.</p>
        <div class="ob-form-grid ob-form-grid-1">
          <label class="ob-field" for="ob-int-app">
            <span class="ob-label">App</span>
            <select class="ob-input ob-select" id="ob-int-app">${intOpts}</select>
          </label>
          <label class="ob-field" for="ob-int-target">
            <span class="ob-label" id="ob-int-target-label">${esc(intMeta.label)}</span>
            <input class="ob-input" id="ob-int-target" type="text" autocomplete="off" enterkeyhint="done" spellcheck="false" placeholder="${esc(intMeta.placeholder)}" value="${esc(tour.intTarget)}" aria-describedby="ob-int-target-hint">
          </label>
        </div>
        <p class="ob-hint" id="ob-int-target-hint">${esc(intMeta.hint)}</p>
        <div class="ob-card-actions">
          <button type="button" class="ob-btn ob-btn-soft" id="ob-int-connect">Save target in browser</button>
        </div>
        <p class="ob-status ${tour.intStatus ? (tour.intStatus.pending ? 'is-pending' : (tour.intStatus.ok ? 'is-ok' : 'is-err')) : ''}" id="ob-int-status" role="status">${tour.intStatus ? esc(tour.intStatus.message) : ''}</p>
      </section>
    </div>
    ${errorHtml(tour.error)}
    <p class="ob-skip-note">Nothing is sent anywhere. Everything stays in this browser.</p>
  </div>`;
}

function renderStage() {
  const stage = document.getElementById('ob-stage');
  if (!stage || !tour) return;
  stage.innerHTML = tour.step === 0 ? step1Html()
    : tour.step === 1 ? step2Html()
      : tour.step === 2 ? step3Html()
        : step4Html();
  if (tour.step === 1) {
    const canvas = document.getElementById('ob-map-canvas');
    if (canvas) canvas.addEventListener('click', onMapCanvasClick);
    loadMap().then(() => {
      if (!open || !tour || tour.step !== 1) return;
      drawMap();
      const hint = document.getElementById('ob-map-hint');
      if (hint && !mapLines) hint.textContent = 'Map unavailable. Use the list.';
    });
    drawMap();
  }
}

function updateChrome() {
  const root = document.getElementById('onboarding-root');
  if (!root || !tour) return;
  const bars = root.querySelectorAll('.ob-bar');
  bars.forEach((bar, i) => {
    bar.className = 'ob-bar' + (i < tour.step ? ' is-done' : i === tour.step ? ' is-current' : '');
  });
  const progress = document.getElementById('ob-progress');
  if (progress) {
    progress.setAttribute('aria-valuenow', String(tour.step + 1));
    progress.setAttribute('aria-valuetext', `Step ${tour.step + 1} of ${STEP_COUNT}`);
  }
  const stepText = document.getElementById('ob-step-text');
  if (stepText) stepText.textContent = `Step ${tour.step + 1} of ${STEP_COUNT}`;
  const back = document.getElementById('ob-back');
  if (back) back.hidden = tour.step === 0;
  const next = document.getElementById('ob-next');
  if (next) {
    let label = 'Next';
    if (tour.step === 2) label = tour.estimate ? 'Next' : 'Run estimate';
    else if (tour.step === 3) label = 'Finish';
    next.textContent = tour.running ? 'Running...' : label;
    next.disabled = !!tour.running || !!tour.keyBusy;
    if (tour.running) next.setAttribute('aria-busy', 'true');
    else next.removeAttribute('aria-busy');
  }
}

function setStep(index, opts = {}) {
  if (!open || !tour) return;
  const prev = tour.step;
  const next = Math.max(0, Math.min(STEP_COUNT - 1, index));
  tour.step = next;
  tour.error = '';
  if (!tour.replay && next <= 2) saveProfile({ step: next });
  tour.regionError = '';
  renderStage();
  updateChrome();
  const scroller = document.getElementById('ob-scroll');
  if (scroller) scroller.scrollTop = 0;
  const stage = document.getElementById('ob-stage');
  if (stage) {
    stage.classList.remove('ob-in-next', 'ob-in-back', 'ob-in-initial');
    void stage.offsetWidth;
    stage.classList.add(opts.initial ? 'ob-in-initial' : (next >= prev ? 'ob-in-next' : 'ob-in-back'));
  }
  const heading = document.getElementById('ob-step-title');
  if (heading) heading.focus({ preventScroll: true });
  if (ctx && ctx.announce) ctx.announce(`Step ${next + 1} of ${STEP_COUNT}. ${heading ? heading.textContent : ''}`);
}

function showError(text) {
  if (!tour) return;
  tour.error = text || '';
  const el = document.getElementById('ob-error');
  if (!el) return;
  el.textContent = tour.error;
  el.hidden = !tour.error;
}

function setStatus(id, status) {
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

function updateRegionUi() {
  if (!tour || tour.step !== 1) return;
  const root = document.getElementById('onboarding-root');
  if (root) {
    root.querySelectorAll('[data-ob="region"]').forEach((b) => {
      b.setAttribute('aria-pressed', String(!!(tour.region && tour.region.key === b.dataset.value)));
    });
  }
  const detail = document.getElementById('ob-region-detail');
  if (detail) detail.innerHTML = regionDetailHtml();
  const err = document.getElementById('ob-error');
  if (err) {
    err.textContent = tour.error || '';
    err.hidden = !tour.error;
  }
}

function loadMap() {
  if (mapLines) return Promise.resolve(mapLines);
  if (!mapPromise) {
    mapPromise = fetchTextTimeout(MAP_URL, {}, 8000)
      .then((text) => {
        mapLines = text.replace(/\n+$/, '').split('\n').map((line) => line.padEnd(360, ' '));
        if (tour) tour.mapError = false;
        return mapLines;
      })
      .catch(() => {
        mapPromise = null;
        if (tour) { tour.mapError = true; if (tour.step === 1) updateRegionUi(); }
        return null;
      });
  }
  return mapPromise;
}

function projectToMap(lat, lon) {
  const x = ((lon - MAP_BOUNDS.lonW) / (MAP_BOUNDS.lonE - MAP_BOUNDS.lonW)) * MAP_W;
  const y = ((MAP_BOUNDS.latN - lat) / (MAP_BOUNDS.latN - MAP_BOUNDS.latS)) * MAP_H;
  return { x, y };
}

function drawMap() {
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
  if (mapLines) {
    for (let r = 0; r < MAP_ROWS; r++) {
      const lineA = mapLines[r * 2] || '';
      const lineB = mapLines[r * 2 + 1] || '';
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
  const sel = tour && tour.region;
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

function onMapCanvasClick(e) {
  if (!open || !tour || tour.mapBusy) return;
  const canvas = e.currentTarget;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const fx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const fy = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  const lon = MAP_BOUNDS.lonW + fx * (MAP_BOUNDS.lonE - MAP_BOUNDS.lonW);
  const lat = MAP_BOUNDS.latN - fy * (MAP_BOUNDS.latN - MAP_BOUNDS.latS);
  pickMapPoint(lat, lon);
}

async function pickMapPoint(lat, lon) {
  if (!ctx || !tour || tour.mapBusy) return;
  tour.mapBusy = true;
  tour.error = '';
  updateRegionUi();
  const rlat = Math.round(lat * 100) / 100;
  const rlon = Math.round(lon * 100) / 100;
  try {
    const res = await ctx.resolveLocation({ lat: rlat, lon: rlon, limit: 5 });
    const n = res && res.nearest && res.nearest[0];
    if (!n || !n.areaId) throw new Error('No nearest region');
    const areas = ctx.getAreas ? ctx.getAreas() : [];
    const area = areas.find((a) => a.id === n.areaId) || null;
    const opt = REGION_OPTIONS.find((o) => o.areaId === n.areaId) || null;
    const site = (area && area.site) || n.site || '';
    const label = opt ? opt.label : (site || n.country || 'Nearest region');
    tour.region = {
      key: opt ? opt.id : 'map',
      label,
      areaId: n.areaId,
      site,
      operator: (area && area.operator) || n.operator || '',
      country: (area && area.country) || n.country || '',
      countryCode: n.countryCode || (area && area.countryCode) || '',
      cloudRegion: (area && area.cloudRegion) || n.cloudRegion || n.region || '',
      lat: rlat,
      lon: rlon,
      source: 'pin',
    };
    if (ctx.applyLocation) {
      ctx.applyLocation({ country: n.countryCode || '', area: n.areaId, lat: rlat, lon: rlon, source: 'pin', place: site }, res, n.areaId);
    }
    if (ctx.announce) ctx.announce(`${label} selected. Nearest data center ${site}.`);
  } catch (e) {
    tour.error = 'Could not find the nearest region for that point. Try another spot or pick a region from the list.';
  } finally {
    tour.mapBusy = false;
    if (open && tour && tour.step === 1) {
      updateRegionUi();
      drawMap();
    }
  }
}

function selectRegionOption(id) {
  if (!tour) return;
  const opt = REGION_OPTIONS.find((o) => o.id === id);
  if (!opt) return;
  const areas = ctx && ctx.getAreas ? ctx.getAreas() : [];
  const area = areas.find((a) => a.id === opt.areaId) || null;
  const site = area ? area.site : opt.site;
  const operator = area ? area.operator : opt.operator;
  const cloudRegion = area ? (area.cloudRegion || opt.cloudRegion) : opt.cloudRegion;
  const country = area ? area.country : opt.country;
  const countryCode = area ? area.countryCode : opt.countryCode;
  const lat = area && typeof area.lat === 'number' ? area.lat : opt.lat;
  const lon = area && typeof area.lon === 'number' ? area.lon : opt.lon;
  tour.region = {
    key: opt.id,
    label: opt.label,
    areaId: area ? area.id : opt.areaId,
    site,
    operator,
    country,
    countryCode,
    cloudRegion,
    lat,
    lon,
    source: 'area',
  };
  if (ctx && ctx.applyLocation) {
    ctx.applyLocation({ country: countryCode || '', area: area ? area.id : opt.areaId, lat: null, lon: null, source: 'area', place: site }, null, area ? area.id : opt.areaId);
  }
  tour.error = '';
  updateRegionUi();
  drawMap();
  if (ctx && ctx.announce) ctx.announce(`${opt.label} selected. ${site}.`);
}

function validateTokens(inTok, outTok) {
  if (!Number.isFinite(inTok) || !Number.isFinite(outTok)) return 'Enter input and output token counts as numbers.';
  if (inTok < 0 || outTok < 0) return 'Token counts cannot be negative.';
  if (!Number.isInteger(inTok) || !Number.isInteger(outTok)) return 'Use whole numbers for tokens.';
  if (inTok > 1e12 || outTok > 1e12) return 'Keep each token count at or below 1,000,000,000,000.';
  if (inTok + outTok <= 0) return 'Enter at least one token in input or output.';
  return '';
}

async function runEstimate() {
  if (!ctx || !tour || tour.running) return;
  const modelEl = document.getElementById('ob-model');
  const inEl = document.getElementById('ob-tokens-in');
  const outEl = document.getElementById('ob-tokens-out');
  if (modelEl) tour.model = modelEl.value;
  if (inEl) tour.tokensIn = inEl.value;
  if (outEl) tour.tokensOut = outEl.value;
  const inTok = Number(tour.tokensIn);
  const outTok = Number(tour.tokensOut);
  const err = validateTokens(inTok, outTok);
  if (err) {
    showError(err);
    const bad = (!Number.isFinite(inTok) || inTok < 0 || inTok > 1e12) ? inEl : outEl;
    if (bad) bad.focus();
    if (ctx.announce) ctx.announce(err);
    return;
  }
  const model = MODEL_CATALOG.find((m) => m.id === tour.model) || MODEL_CATALOG[0];
  tour.model = model.id;
  tour.error = '';
  tour.running = true;
  showError('');
  updateChrome();
  try {
    const result = await ctx.estimateFirst({ model: model.id, inputTokens: inTok, outputTokens: outTok });
    tour.running = false;
    tour.estimate = result;
    const loc = tour.region || {};
    tour.estimateMeta = {
      model: model.id,
      modelName: model.name,
      tokens: inTok + outTok,
      regionLabel: [loc.site, loc.country].filter(Boolean).join(', ') || 'your selected region',
    };
    const savedPatch = { model: model.id, tokensIn: String(inTok), tokensOut: String(outTok) };
    if (!tour.replay) { savedPatch.step = 2; savedPatch.estimate = result; savedPatch.estimateMeta = tour.estimateMeta; }
    saveProfile(savedPatch);
    if (open && tour && tour.step === 2) {
      renderStage();
      updateChrome();
      const heading = document.getElementById('ob-result-title');
      if (heading) heading.focus({ preventScroll: false });
      if (ctx.announce) {
        const co2 = fmtRange(result.totals.co2, 'co2');
        ctx.announce(`Estimated carbon ${co2.mid} CO2e. Range ${co2.range} CO2e.`);
      }
    }
  } catch (e) {
    tour.running = false;
    tour.estimate = null;
    const msg = (e && /timed out|could not load|Failed|HTTP|fetch/i.test(String(e.message || e))) ? 'Kleen could not load its data files. Check your connection, then press Run estimate again. Your token counts are kept.' : 'Kleen could not run this estimate. Check the token counts and try again.';
    showError(msg);
    updateChrome();
    if (ctx && ctx.announce) ctx.announce(msg);
    const keepBtn = document.getElementById('ob-next');
    if (keepBtn) keepBtn.focus();
  }
}

function invalidateEstimate() {
  if (!tour) return;
  if (tour.estimate) {
    tour.estimate = null;
    tour.estimateMeta = null;
    if (!tour.replay) saveProfile({ estimate: null, estimateMeta: null });
    const wrap = document.getElementById('ob-estimate-result');
    if (wrap) wrap.innerHTML = '';
    updateChrome();
  }
  if (tour.error) showError('');
}

function updateIntForm() {
  if (!tour) return;
  const meta = INT_META[tour.intApp] || INT_META.slack;
  const label = document.getElementById('ob-int-target-label');
  const input = document.getElementById('ob-int-target');
  const hint = document.getElementById('ob-int-target-hint');
  if (label) label.textContent = meta.label;
  if (input) input.placeholder = meta.placeholder;
  if (hint) hint.textContent = meta.hint;
}

async function connectKey() {
  if (!tour || tour.keyBusy) return;
  const provEl = document.getElementById('ob-key-provider');
  const keyEl = document.getElementById('ob-key-input');
  const provider = provEl ? provEl.value : tour.keyProvider;
  tour.keyProvider = provider;
  const key = keyEl ? keyEl.value.trim() : '';
  if (!key) {
    tour.keyStatus = { ok: false, message: 'Enter an admin key, or save an integration target below.' };
    setStatus('ob-key-status', tour.keyStatus);
    if (keyEl) keyEl.focus();
    if (ctx && ctx.announce) ctx.announce(tour.keyStatus.message);
    return;
  }
  tour.keyBusy = true;
  tour.keyStatus = { ok: true, pending: true, message: 'Checking the key with the provider...' };
  setStatus('ob-key-status', tour.keyStatus);
  const btn = document.getElementById('ob-key-connect');
  if (btn) {
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    btn.textContent = 'Checking...';
  }
  updateChrome();
  let res;
  try {
    res = await ctx.connectKey(provider, key);
  } catch (e) {
    res = { ok: false, message: 'Could not check the key. Try again or skip.' };
  }
  tour.keyBusy = false;
  tour.keyStatus = res && typeof res === 'object' ? res : { ok: false, message: 'Could not check the key.' };
  setStatus('ob-key-status', tour.keyStatus);
  if (btn) {
    btn.disabled = false;
    btn.removeAttribute('aria-busy');
    btn.textContent = 'Connect key';
  }
  updateChrome();
  if (tour.keyStatus.ok) {
    tour.connected = { kind: 'key', provider };
    if (keyEl) keyEl.value = '';
  }
  if (ctx && ctx.announce) ctx.announce(tour.keyStatus.message);
}

async function connectIntegration() {
  if (!tour || tour.intBusy) return;
  const appEl = document.getElementById('ob-int-app');
  const targetEl = document.getElementById('ob-int-target');
  const app = appEl ? appEl.value : tour.intApp;
  tour.intApp = app;
  const target = targetEl ? targetEl.value.trim() : '';
  tour.intTarget = target;
  if (!target) {
    const empty = { slack: 'Enter a Slack channel first.', sheets: 'Enter a spreadsheet name first.', webhook: 'Enter an endpoint URL first.' };
    tour.intStatus = { ok: false, message: empty[app] || 'Enter a target first.' };
    setStatus('ob-int-status', tour.intStatus);
    if (targetEl) targetEl.focus();
    if (ctx && ctx.announce) ctx.announce(tour.intStatus.message);
    return;
  }
  tour.intBusy = true;
  let res;
  try {
    res = await Promise.resolve(ctx.connectIntegration(app, target));
  } catch (e) {
    res = { ok: false, message: 'Could not save that integration. Try again or skip.' };
  }
  tour.intBusy = false;
  tour.intStatus = res && typeof res === 'object' ? res : { ok: false, message: 'Could not save that integration.' };
  setStatus('ob-int-status', tour.intStatus);
  if (tour.intStatus.ok) tour.connected = { kind: 'integration', app, target };
  if (ctx && ctx.announce) ctx.announce(tour.intStatus.message);
}

let lastNextAt = 0;
function handleNext() {
  if (!tour || tour.running) return;
  const now = performance.now();
  if (now - lastNextAt < 400) return;
  lastNextAt = now;
  if (tour.step === 0) {
    const nameEl = document.getElementById('ob-name');
    if (nameEl) tour.name = nameEl.value;
    const name = String(tour.name || '').trim();
    if (!name) {
      showError('Enter your name to continue.');
      if (nameEl) nameEl.focus();
      if (ctx && ctx.announce) ctx.announce('Enter your name to continue.');
      return;
    }
    tour.name = name.slice(0, 60);
    saveProfile({ name: tour.name, teamSize: tour.teamSize, step: 1 });
    if (ctx && ctx.patchAccount) ctx.patchAccount({ name: tour.name });
    setStep(1);
  } else if (tour.step === 1) {
    if (!tour.region) {
      tour.error = 'Choose a region on the map or from the list to continue.';
      updateRegionUi();
      const first = document.querySelector('#onboarding-root [data-ob="region"]');
      if (first) first.focus();
      if (ctx && ctx.announce) ctx.announce(tour.error);
      return;
    }
    saveProfile({ region: tour.region, step: 2 });
    setStep(2);
  } else if (tour.step === 2) {
    if (!tour.estimate) {
      runEstimate();
      return;
    }
    saveProfile({ model: tour.model, tokensIn: String(tour.tokensIn), tokensOut: String(tour.tokensOut), step: 3, estimate: tour.estimate, estimateMeta: tour.estimateMeta });
    setStep(3);
  } else if (tour.step === 3) {
    completeTour('finish');
  }
}

function handleBack() {
  if (!tour || tour.step === 0) return;
  setStep(tour.step - 1);
}

function completeTour(reason) {
  if (!tour) return;
  const skipped = reason === 'skip' || reason === 'escape';
  const replay = !!tour.replay;
  const firstEstimate = reason === 'finish' && !replay && tour.estimate ? tour.estimate : null;
  saveProfile({
    name: tour.name,
    teamSize: tour.teamSize,
    model: tour.model,
    tokensIn: String(tour.tokensIn),
    tokensOut: String(tour.tokensOut),
    region: tour.region || null,
    step: 4,
    estimate: null,
    estimateMeta: null,
  });
  writeLS(ONBOARDING_DONE_KEY, {
    v: 1,
    done: true,
    at: new Date().toISOString(),
    via: skipped ? 'skip' : 'finish',
    teamSize: tour.teamSize,
    model: tour.model,
    region: tour.region ? { label: tour.region.label, areaId: tour.region.areaId, site: tour.region.site, cloudRegion: tour.region.cloudRegion } : null,
    connected: tour.connected || null,
  });
  removeLS(PENDING_KEY);
  closeOverlay();
  let savedEstimate = false;
  if (firstEstimate && ctx && ctx.saveFirstEstimate) {
    try { savedEstimate = ctx.saveFirstEstimate(firstEstimate) !== false; } catch (e) { savedEstimate = false; }
  }
  if (ctx && ctx.refreshShell) ctx.refreshShell();
  const msg = skipped
    ? 'Tour skipped. Open Settings and choose Show the tour to see it again.'
    : replay
      ? 'Tour finished. Your region is saved in this browser.'
      : savedEstimate
        ? 'Setup complete. Your region and first estimate are saved in this browser.'
        : 'Setup complete. Your region is saved in this browser. The first estimate was not saved because browser storage is full or blocked.';
  if (ctx && ctx.announce) ctx.announce(msg);
}

function trapFocus(e) {
  const root = document.getElementById('onboarding-root');
  if (!root) return;
  const items = [...root.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex="0"]')]
    .filter((el) => el.offsetParent !== null && !el.hidden);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (e.shiftKey && (active === first || !root.contains(active))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || !root.contains(active))) {
    e.preventDefault();
    first.focus();
  }
}

function onGlobalKeyDown(e) {
  if (!open || !tour) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    completeTour('escape');
    return;
  }
  if (e.key === 'Tab') {
    trapFocus(e);
    return;
  }
  if (e.key !== 'Enter') return;
  const target = e.target;
  if (!target || !target.closest || !target.closest('#onboarding-root')) return;
  const tag = target.tagName;
  if (tag === 'BUTTON' || tag === 'A' || tag === 'SELECT' || tag === 'TEXTAREA') return;
  if (tag === 'INPUT') {
    e.preventDefault();
    if (tour.step === 3 && target.id === 'ob-key-input') { connectKey(); return; }
    if (tour.step === 3 && target.id === 'ob-int-target') { connectIntegration(); return; }
    handleNext();
    return;
  }
  e.preventDefault();
  handleNext();
}

function onOverlayClick(e) {
  if (!open || !tour) return;
  const keyBtn = e.target.closest ? e.target.closest('#ob-key-connect') : null;
  if (keyBtn) { connectKey(); return; }
  const intBtn = e.target.closest ? e.target.closest('#ob-int-connect') : null;
  if (intBtn) { connectIntegration(); return; }
  const el = e.target.closest ? e.target.closest('[data-ob]') : null;
  if (!el) return;
  const act = el.dataset.ob;
  if (act === 'next') handleNext();
  else if (act === 'back') handleBack();
  else if (act === 'skip') completeTour('skip');
  else if (act === 'team') {
    if (tour.step !== 0) return;
    tour.teamSize = el.dataset.value || '1';
    document.querySelectorAll('#onboarding-root [data-ob="team"]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === el));
    });
    const hint = document.getElementById('ob-team-hint');
    if (hint) hint.textContent = teamHint(tour.teamSize);
    if (tour.error) showError('');
    if (ctx && ctx.announce) ctx.announce(`Team size ${teamLabel(tour.teamSize)}.`);
  } else if (act === 'region') {
    if (tour.step === 1) selectRegionOption(el.dataset.value);
  }
}

function onOverlayInput(e) {
  if (!tour || !e.target) return;
  const t = e.target;
  if (t.id === 'ob-name') {
    tour.name = t.value;
    if (tour.error) showError('');
  } else if (t.id === 'ob-tokens-in') {
    tour.tokensIn = t.value;
    invalidateEstimate();
  } else if (t.id === 'ob-tokens-out') {
    tour.tokensOut = t.value;
    invalidateEstimate();
  } else if (t.id === 'ob-int-target') {
    tour.intTarget = t.value;
    tour.intTargetDirty = true;
  }
}

function onOverlayChange(e) {
  if (!tour || !e.target) return;
  const t = e.target;
  if (t.id === 'ob-model') {
    tour.model = t.value;
    if (tour.error) showError('');
    invalidateEstimate();
  } else if (t.id === 'ob-key-provider') {
    tour.keyProvider = t.value;
    const meta = KEY_META[tour.keyProvider] || KEY_META.openai;
    const input = document.getElementById('ob-key-input');
    if (input) input.placeholder = meta.placeholder;
  } else if (t.id === 'ob-int-app') {
    tour.intApp = t.value;
    tour.intTargetDirty = false;
    const meta = INT_META[tour.intApp] || INT_META.slack;
    const input = document.getElementById('ob-int-target');
    if (input) input.value = meta.defaultTarget || '';
    tour.intTarget = input ? input.value : '';
    updateIntForm();
  }
}

function buildOverlay() {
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

export function initOnboarding(nextCtx) {
  ctx = nextCtx;
  if (!themeListenerBound) {
    themeListenerBound = true;
    window.addEventListener('kleentheme', () => {
      if (open && tour && tour.step === 1) drawMap();
    });
  }
}

export function maybeAutoStartOnboarding() {
  if (!ctx || open || !hasPending()) return false;
  const path = ctx.routePath ? ctx.routePath() : '';
  if (path === 'checkout' || path === 'wrapped' || path.startsWith('wrapped/')) return false;
  if (ctx.signedIn && !ctx.signedIn()) return false;
  const areas = ctx.getAreas ? ctx.getAreas() : [];
  if (!areas || !areas.length) return false;
  openOnboarding({ replay: false });
  return true;
}

export function openOnboarding(options = {}) {
  if (!ctx || open) return;
  const profile = loadProfile();
  const acc = ctx.getAccount ? ctx.getAccount() : {};
  const areas = ctx.getAreas ? ctx.getAreas() : [];
  const loc = ctx.getLocation ? ctx.getLocation() : {};
  const savedName = typeof profile.name === 'string' && profile.name ? profile.name : '';
  const accountName = typeof acc.name === 'string' && acc.name ? acc.name : (acc.email ? acc.email.split('@')[0] : '');
  const validTeam = TEAM_OPTIONS.some((o) => o.value === profile.teamSize) ? profile.teamSize : '1';
  const validModel = MODEL_CATALOG.some((m) => m.id === profile.model) ? profile.model : 'claude-sonnet-5.5';
  opener = document.activeElement;
  tour = {
    step: (() => {
      if (options.replay) return 0;
      const savedStep = Number.isInteger(profile.step) ? profile.step : 0;
      const hasEstimate = !!(profile.estimate && profile.estimateMeta && profile.estimate.totals);
      if (savedStep >= 3 && hasEstimate) return 3;
      if (savedStep >= 2) return 2;
      if (savedStep === 1) return 1;
      return 0;
    })(),
    replay: !!options.replay,
    name: savedName || accountName,
    teamSize: validTeam,
    region: regionFromLocation(loc, areas),
    model: validModel,
    tokensIn: profile.tokensIn != null && profile.tokensIn !== '' ? String(profile.tokensIn) : '5000',
    tokensOut: profile.tokensOut != null && profile.tokensOut !== '' ? String(profile.tokensOut) : '1000',
    estimate: (!options.replay && profile.estimate && profile.estimateMeta && profile.estimate.totals) ? profile.estimate : null,
    estimateMeta: (!options.replay && profile.estimate && profile.estimateMeta && profile.estimate.totals) ? profile.estimateMeta : null,
    running: false,
    keyProvider: 'openai',
    keyBusy: false,
    keyStatus: null,
    intApp: 'slack',
    intTarget: INT_META.slack.defaultTarget,
    intTargetDirty: false,
    intBusy: false,
    intStatus: null,
    connected: null,
    error: '',
    regionError: '',
    mapBusy: false,
  };
  open = true;
  buildOverlay();
  document.body.classList.add('ob-open');
  ['topbar', 'shell'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('inert', '');
  });
  const skip = document.querySelector('body > .skip');
  if (skip) skip.setAttribute('inert', '');
  globalKeyHandler = onGlobalKeyDown;
  document.addEventListener('keydown', globalKeyHandler, true);
  setStep(tour.step, { initial: true });
}

function closeOverlay() {
  if (!open) return;
  open = false;
  if (globalKeyHandler) {
    document.removeEventListener('keydown', globalKeyHandler, true);
    globalKeyHandler = null;
  }
  const root = document.getElementById('onboarding-root');
  if (root) root.remove();
  document.body.classList.remove('ob-open');
  ['topbar', 'shell'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.removeAttribute('inert');
  });
  const skip = document.querySelector('body > .skip');
  if (skip) { skip.removeAttribute('inert'); skip.removeAttribute('aria-hidden'); }
  const restore = opener;
  opener = null;
  tour = null;
  const validOpener = restore && restore !== document.body && restore !== document.documentElement && restore.isConnected && restore.focus && !(root && root.contains(restore));
  const target = validOpener ? restore : document.getElementById('main');
  if (target && target.focus) {
    try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
}

export function onboardingDebugState() {
  return tour ? { open, step: tour.step, name: tour.name, teamSize: tour.teamSize, region: tour.region, model: tour.model, hasEstimate: !!tour.estimate, connected: tour.connected } : { open };
}
