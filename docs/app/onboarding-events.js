// Kleen onboarding events: map, estimate, provider and overlay handlers.
import { fmtRange } from './format.js';
import { MODEL_CATALOG } from './models.js';
import { closeOverlay } from './onboarding.js';
import { S, INT_META, KEY_META, MAP_BOUNDS, ONBOARDING_DONE_KEY, PENDING_KEY, REGION_OPTIONS, STEP_COUNT, removeLS, saveProfile, teamHint, teamLabel, writeLS } from './onboarding-state.js';
import { drawMap, renderStage, setStatus, showError, updateChrome, updateIntForm, updateRegionUi } from './onboarding-view.js';

export function setStep(index, opts = {}) {
  if (!S.open || !S.tour) return;
  const prev = S.tour.step;
  const next = Math.max(0, Math.min(STEP_COUNT - 1, index));
  S.tour.step = next;
  S.tour.error = '';
  if (!S.tour.replay && next <= 2) saveProfile({ step: next });
  S.tour.regionError = '';
  renderStage();
  updateChrome();
  const scroller = document.getElementById('ob-scroll');
  if (scroller) scroller.scrollTop = 0;
  const stage = document.getElementById('ob-stage');
  if (stage) stage.classList.remove('ob-in-next', 'ob-in-back', 'ob-in-initial');
  const heading = document.getElementById('ob-step-title');
  if (heading) heading.focus({ preventScroll: true });
  if (S.ctx && S.ctx.announce) S.ctx.announce(`Step ${next + 1} of ${STEP_COUNT}. ${heading ? heading.textContent : ''}`);
}

export function onMapCanvasClick(e) {
  if (!S.open || !S.tour || S.tour.mapBusy) return;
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
  if (!S.ctx || !S.tour || S.tour.mapBusy) return;
  S.tour.mapBusy = true;
  S.tour.error = '';
  updateRegionUi();
  const rlat = Math.round(lat * 100) / 100;
  const rlon = Math.round(lon * 100) / 100;
  try {
    const res = await S.ctx.resolveLocation({ lat: rlat, lon: rlon, limit: 5 });
    const n = res && res.nearest && res.nearest[0];
    if (!n || !n.areaId) throw new Error('No nearest region');
    const areas = S.ctx.getAreas ? S.ctx.getAreas() : [];
    const area = areas.find((a) => a.id === n.areaId) || null;
    const opt = REGION_OPTIONS.find((o) => o.areaId === n.areaId) || null;
    const site = (area && area.site) || n.site || '';
    const label = opt ? opt.label : (site || n.country || 'Nearest region');
    S.tour.region = {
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
    if (S.ctx.applyLocation) {
      S.ctx.applyLocation({ country: n.countryCode || '', area: n.areaId, lat: rlat, lon: rlon, source: 'pin', place: site }, res, n.areaId);
    }
    if (S.ctx.announce) S.ctx.announce(`${label} selected. Nearest data center ${site}.`);
  } catch (e) {
    S.tour.error = 'Could not find the nearest region for that point. Try another spot or pick a region from the list.';
  } finally {
    S.tour.mapBusy = false;
    if (S.open && S.tour && S.tour.step === 1) {
      updateRegionUi();
      drawMap();
    }
  }
}

function selectRegionOption(id) {
  if (!S.tour) return;
  const opt = REGION_OPTIONS.find((o) => o.id === id);
  if (!opt) return;
  const areas = S.ctx && S.ctx.getAreas ? S.ctx.getAreas() : [];
  const area = areas.find((a) => a.id === opt.areaId) || null;
  const site = area ? area.site : opt.site;
  const operator = area ? area.operator : opt.operator;
  const cloudRegion = area ? (area.cloudRegion || opt.cloudRegion) : opt.cloudRegion;
  const country = area ? area.country : opt.country;
  const countryCode = area ? area.countryCode : opt.countryCode;
  const lat = area && typeof area.lat === 'number' ? area.lat : opt.lat;
  const lon = area && typeof area.lon === 'number' ? area.lon : opt.lon;
  S.tour.region = {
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
  if (S.ctx && S.ctx.applyLocation) {
    S.ctx.applyLocation({ country: countryCode || '', area: area ? area.id : opt.areaId, lat: null, lon: null, source: 'area', place: site }, null, area ? area.id : opt.areaId);
  }
  S.tour.error = '';
  updateRegionUi();
  drawMap();
  if (S.ctx && S.ctx.announce) S.ctx.announce(`${opt.label} selected. ${site}.`);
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
  if (!S.ctx || !S.tour || S.tour.running) return;
  const modelEl = document.getElementById('ob-model');
  const inEl = document.getElementById('ob-tokens-in');
  const outEl = document.getElementById('ob-tokens-out');
  if (modelEl) S.tour.model = modelEl.value;
  if (inEl) S.tour.tokensIn = inEl.value;
  if (outEl) S.tour.tokensOut = outEl.value;
  const inTok = Number(S.tour.tokensIn);
  const outTok = Number(S.tour.tokensOut);
  const err = validateTokens(inTok, outTok);
  if (err) {
    showError(err);
    const bad = (!Number.isFinite(inTok) || inTok < 0 || inTok > 1e12) ? inEl : outEl;
    if (bad) bad.focus();
    if (S.ctx.announce) S.ctx.announce(err);
    return;
  }
  const model = MODEL_CATALOG.find((m) => m.id === S.tour.model) || MODEL_CATALOG[0];
  S.tour.model = model.id;
  S.tour.error = '';
  S.tour.running = true;
  showError('');
  updateChrome();
  try {
    const result = await S.ctx.estimateFirst({ model: model.id, inputTokens: inTok, outputTokens: outTok });
    S.tour.running = false;
    S.tour.estimate = result;
    const loc = S.tour.region || {};
    S.tour.estimateMeta = {
      model: model.id,
      modelName: model.name,
      tokens: inTok + outTok,
      regionLabel: [loc.site, loc.country].filter(Boolean).join(', ') || 'your selected region',
    };
    const savedPatch = { model: model.id, tokensIn: String(inTok), tokensOut: String(outTok) };
    if (!S.tour.replay) { savedPatch.step = 2; savedPatch.estimate = result; savedPatch.estimateMeta = S.tour.estimateMeta; }
    saveProfile(savedPatch);
    if (S.open && S.tour && S.tour.step === 2) {
      renderStage();
      updateChrome();
      const heading = document.getElementById('ob-result-title');
      if (heading) heading.focus({ preventScroll: false });
      if (S.ctx.announce) {
        const co2 = fmtRange(result.totals.co2, 'co2');
        S.ctx.announce(`Estimated carbon ${co2.mid} CO2e. Range ${co2.range} CO2e.`);
      }
    }
  } catch (e) {
    S.tour.running = false;
    S.tour.estimate = null;
    const msg = (e && /timed out|could not load|Failed|HTTP|fetch/i.test(String(e.message || e))) ? 'Kleen could not load its data files. Check your connection, then press Run estimate again. Your token counts are kept.' : 'Kleen could not run this estimate. Check the token counts and try again.';
    showError(msg);
    updateChrome();
    if (S.ctx && S.ctx.announce) S.ctx.announce(msg);
    const keepBtn = document.getElementById('ob-next');
    if (keepBtn) keepBtn.focus();
  }
}

function invalidateEstimate() {
  if (!S.tour) return;
  if (S.tour.estimate) {
    S.tour.estimate = null;
    S.tour.estimateMeta = null;
    if (!S.tour.replay) saveProfile({ estimate: null, estimateMeta: null });
    const wrap = document.getElementById('ob-estimate-result');
    if (wrap) wrap.innerHTML = '';
    updateChrome();
  }
  if (S.tour.error) showError('');
}

async function connectKey() {
  if (!S.tour || S.tour.keyBusy) return;
  const provEl = document.getElementById('ob-key-provider');
  const keyEl = document.getElementById('ob-key-input');
  const provider = provEl ? provEl.value : S.tour.keyProvider;
  S.tour.keyProvider = provider;
  const key = keyEl ? keyEl.value.trim() : '';
  if (!key) {
    S.tour.keyStatus = { ok: false, message: 'Enter an admin key, or save an integration target below.' };
    setStatus('ob-key-status', S.tour.keyStatus);
    if (keyEl) keyEl.focus();
    if (S.ctx && S.ctx.announce) S.ctx.announce(S.tour.keyStatus.message);
    return;
  }
  S.tour.keyBusy = true;
  S.tour.keyStatus = { ok: true, pending: true, message: 'Checking the key with the provider...' };
  setStatus('ob-key-status', S.tour.keyStatus);
  const btn = document.getElementById('ob-key-connect');
  if (btn) {
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    btn.textContent = 'Checking...';
  }
  updateChrome();
  let res;
  try {
    res = await S.ctx.connectKey(provider, key);
  } catch (e) {
    res = { ok: false, message: 'Could not check the key. Try again or skip.' };
  }
  S.tour.keyBusy = false;
  S.tour.keyStatus = res && typeof res === 'object' ? res : { ok: false, message: 'Could not check the key.' };
  setStatus('ob-key-status', S.tour.keyStatus);
  if (btn) {
    btn.disabled = false;
    btn.removeAttribute('aria-busy');
    btn.textContent = 'Connect key';
  }
  updateChrome();
  if (S.tour.keyStatus.ok) {
    S.tour.connected = { kind: 'key', provider };
    if (keyEl) keyEl.value = '';
  }
  if (S.ctx && S.ctx.announce) S.ctx.announce(S.tour.keyStatus.message);
}

async function connectIntegration() {
  if (!S.tour || S.tour.intBusy) return;
  const appEl = document.getElementById('ob-int-app');
  const targetEl = document.getElementById('ob-int-target');
  const app = appEl ? appEl.value : S.tour.intApp;
  S.tour.intApp = app;
  const target = targetEl ? targetEl.value.trim() : '';
  S.tour.intTarget = target;
  if (!target) {
    const empty = { slack: 'Enter a Slack channel first.', sheets: 'Enter a spreadsheet name first.', webhook: 'Enter an endpoint URL first.' };
    S.tour.intStatus = { ok: false, message: empty[app] || 'Enter a target first.' };
    setStatus('ob-int-status', S.tour.intStatus);
    if (targetEl) targetEl.focus();
    if (S.ctx && S.ctx.announce) S.ctx.announce(S.tour.intStatus.message);
    return;
  }
  S.tour.intBusy = true;
  let res;
  try {
    res = await Promise.resolve(S.ctx.connectIntegration(app, target));
  } catch (e) {
    res = { ok: false, message: 'Could not save that integration. Try again or skip.' };
  }
  S.tour.intBusy = false;
  S.tour.intStatus = res && typeof res === 'object' ? res : { ok: false, message: 'Could not save that integration.' };
  setStatus('ob-int-status', S.tour.intStatus);
  if (S.tour.intStatus.ok) S.tour.connected = { kind: 'integration', app, target };
  if (S.ctx && S.ctx.announce) S.ctx.announce(S.tour.intStatus.message);
}

function handleNext() {
  if (!S.tour || S.tour.running) return;
  const now = performance.now();
  if (now - S.lastNextAt < 400) return;
  S.lastNextAt = now;
  if (S.tour.step === 0) {
    const nameEl = document.getElementById('ob-name');
    if (nameEl) S.tour.name = nameEl.value;
    const name = String(S.tour.name || '').trim();
    if (!name) {
      showError('Enter your name to continue.');
      if (nameEl) nameEl.focus();
      if (S.ctx && S.ctx.announce) S.ctx.announce('Enter your name to continue.');
      return;
    }
    S.tour.name = name.slice(0, 60);
    saveProfile({ name: S.tour.name, teamSize: S.tour.teamSize, step: 1 });
    if (S.ctx && S.ctx.patchAccount) S.ctx.patchAccount({ name: S.tour.name });
    setStep(1);
  } else if (S.tour.step === 1) {
    if (!S.tour.region) {
      S.tour.error = 'Choose a region on the map or from the list to continue.';
      updateRegionUi();
      const first = document.querySelector('#onboarding-root [data-ob="region"]');
      if (first) first.focus();
      if (S.ctx && S.ctx.announce) S.ctx.announce(S.tour.error);
      return;
    }
    saveProfile({ region: S.tour.region, step: 2 });
    setStep(2);
  } else if (S.tour.step === 2) {
    if (!S.tour.estimate) {
      runEstimate();
      return;
    }
    saveProfile({ model: S.tour.model, tokensIn: String(S.tour.tokensIn), tokensOut: String(S.tour.tokensOut), step: 3, estimate: S.tour.estimate, estimateMeta: S.tour.estimateMeta });
    setStep(3);
  } else if (S.tour.step === 3) {
    completeTour('finish');
  }
}

function handleBack() {
  if (!S.tour || S.tour.step === 0) return;
  setStep(S.tour.step - 1);
}

function completeTour(reason) {
  if (!S.tour) return;
  const skipped = reason === 'skip' || reason === 'escape';
  const replay = !!S.tour.replay;
  const firstEstimate = reason === 'finish' && !replay && S.tour.estimate ? S.tour.estimate : null;
  saveProfile({
    name: S.tour.name,
    teamSize: S.tour.teamSize,
    model: S.tour.model,
    tokensIn: String(S.tour.tokensIn),
    tokensOut: String(S.tour.tokensOut),
    region: S.tour.region || null,
    step: 4,
    estimate: null,
    estimateMeta: null,
  });
  writeLS(ONBOARDING_DONE_KEY, {
    v: 1,
    done: true,
    at: new Date().toISOString(),
    via: skipped ? 'skip' : 'finish',
    teamSize: S.tour.teamSize,
    model: S.tour.model,
    region: S.tour.region ? { label: S.tour.region.label, areaId: S.tour.region.areaId, site: S.tour.region.site, cloudRegion: S.tour.region.cloudRegion } : null,
    connected: S.tour.connected || null,
  });
  removeLS(PENDING_KEY);
  closeOverlay();
  let savedEstimate = false;
  if (firstEstimate && S.ctx && S.ctx.saveFirstEstimate) {
    try { savedEstimate = S.ctx.saveFirstEstimate(firstEstimate) !== false; } catch (e) { savedEstimate = false; }
  }
  if (S.ctx && S.ctx.refreshShell) S.ctx.refreshShell();
  const msg = skipped
    ? 'Tour skipped.'
    : replay
      ? 'Tour finished.'
      : savedEstimate
        ? 'Setup complete.'
        : 'Setup complete. First estimate not saved: storage full or blocked.';
  if (S.ctx && S.ctx.announce) S.ctx.announce(msg);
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

export function onGlobalKeyDown(e) {
  if (!S.open || !S.tour) return;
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
    if (S.tour.step === 3 && target.id === 'ob-key-input') { connectKey(); return; }
    if (S.tour.step === 3 && target.id === 'ob-int-target') { connectIntegration(); return; }
    handleNext();
    return;
  }
  e.preventDefault();
  handleNext();
}

export function onOverlayClick(e) {
  if (!S.open || !S.tour) return;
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
    if (S.tour.step !== 0) return;
    S.tour.teamSize = el.dataset.value || '1';
    document.querySelectorAll('#onboarding-root [data-ob="team"]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === el));
    });
    const hint = document.getElementById('ob-team-hint');
    if (hint) hint.textContent = teamHint(S.tour.teamSize);
    if (S.tour.error) showError('');
    if (S.ctx && S.ctx.announce) S.ctx.announce(`Team size ${teamLabel(S.tour.teamSize)}.`);
  } else if (act === 'region') {
    if (S.tour.step === 1) selectRegionOption(el.dataset.value);
  }
}

export function onOverlayInput(e) {
  if (!S.tour || !e.target) return;
  const t = e.target;
  if (t.id === 'ob-name') {
    S.tour.name = t.value;
    if (S.tour.error) showError('');
  } else if (t.id === 'ob-tokens-in') {
    S.tour.tokensIn = t.value;
    invalidateEstimate();
  } else if (t.id === 'ob-tokens-out') {
    S.tour.tokensOut = t.value;
    invalidateEstimate();
  } else if (t.id === 'ob-int-target') {
    S.tour.intTarget = t.value;
    S.tour.intTargetDirty = true;
  }
}

export function onOverlayChange(e) {
  if (!S.tour || !e.target) return;
  const t = e.target;
  if (t.id === 'ob-model') {
    S.tour.model = t.value;
    if (S.tour.error) showError('');
    invalidateEstimate();
  } else if (t.id === 'ob-key-provider') {
    S.tour.keyProvider = t.value;
    const meta = KEY_META[S.tour.keyProvider] || KEY_META.openai;
    const input = document.getElementById('ob-key-input');
    if (input) input.placeholder = meta.placeholder;
  } else if (t.id === 'ob-int-app') {
    S.tour.intApp = t.value;
    S.tour.intTargetDirty = false;
    const meta = INT_META[S.tour.intApp] || INT_META.slack;
    const input = document.getElementById('ob-int-target');
    if (input) input.value = meta.defaultTarget || '';
    S.tour.intTarget = input ? input.value : '';
    updateIntForm();
  }
}
