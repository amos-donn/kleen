import { signinHref, withBase } from '../src/base.js';
import { addDays, daysBetween, esc, fmtInt, maxISO, minISO, todayISO } from './format.js';
import { datePairErrors } from './date-rules.js';
import { clearDateFieldErrors, manualDateFields, manualRowStatus, periodDateFields, setDateFieldError } from './date-fields.js';
import { locationControls, pill, wideFetchFrom } from './helpers.js';
import { isoDateInput, lockChips } from './views/shared.js';
import { ICON } from './icons.js';
import { inboxAdd, loadInbox, saveInbox } from './inbox.js';
import { CUSTOM_MODEL, MODEL_GROUPS, MODEL_LIST_NOTE, findModel, modelDisplayName, modelFieldLabel, providerName } from './models.js';
import { PLAN_RULES, can, canChangePlan, canEdit, effectivePlanId, lockNote, planRules, roleNote, saveAccount, savePendingCheckout } from './plans.js';
import { ProviderError, fetchProvider } from './providers.js';
import { render } from './render.js';
import { announce } from './shell.js';
import { account, addManualRowToStore, latestManualRows, planNotice, removeManualRowFromStore, routingSummaryHtml, routingView, saveKeys, saveUsage, setAccount, state, updateModelRoutingSummary } from './store.js';

let pulseTimer = null;
let tokenRules = null;
export function setTokenRules(rules) { tokenRules = rules; }

export const PROVIDER_CFG = {
  openai: {
    name: 'OpenAI',
    prefix: 'sk-admin-',
    hint: 'Admin key (sk-admin...).',
    connected: 'Usage by model and day, and spend.',
    placeholder: 'sk-admin-…',
  },
  anthropic: {
    name: 'Anthropic',
    prefix: 'sk-ant-admin',
    hint: 'Console Admin key (sk-ant-admin...).',
    connected: 'Usage and cost by model and day.',
    placeholder: 'sk-ant-admin…',
  },
  openrouter: {
    name: 'OpenRouter',
    prefix: 'sk-or-v1-',
    hint: 'Management key (sk-or-v1-...).',
    connectedManagement: 'Management key connected. Usage and spend by model and day.',
    placeholder: 'sk-or-v1-…',
  },
};

function keyStatusText(id) {
  const k = state.keys[id];
  if (!k) return null;
  const cfg = PROVIDER_CFG[id];
  if (id === 'openrouter') return cfg.connectedManagement;
  return cfg.connected;
}

// ------------------------------------------------------------------ Connect actions
export function startPulse(id) {
  stopPulse();
  const btn = document.getElementById(`connect-btn-${id}`);
  if (!btn) return;
  let n = 0;
  btn.textContent = 'Checking';
  pulseTimer = setInterval(() => {
    n = (n + 1) % 4;
    const b = document.getElementById(`connect-btn-${id}`);
    if (b) b.textContent = 'Checking' + (n === 0 ? '' : ' ' + '.'.repeat(n));
  }, 350);
}
function stopPulse() {
  if (pulseTimer) { clearInterval(pulseTimer); pulseTimer = null; }
}

export async function doConnect(id) {
  if (state.busy) return;
  if (!can(account, 'apiKeys')) {
    state.keyErrors[id] = { kind: 'bad', message: lockNote(account, 'apiKeys').text, manual: true };
    render();
    return;
  }
  if (!canEdit(account)) {
    state.keyErrors[id] = { kind: 'bad', message: roleNote(account) || 'You can view only.', manual: false };
    render();
    return;
  }
  stopPulse();
  const cfg = PROVIDER_CFG[id];
  const draft = (state.drafts[id] || '').trim();
  const saved = state.keys[id];
  const key = draft || (saved && saved.key) || '';
  state.keyStatus[id] = null;
  if (!key) {
    state.keyErrors[id] = { kind: 'bad', message: 'Enter a key.', manual: false };
    render();
    return;
  }
  if (!key.startsWith(cfg.prefix)) {
    state.keyErrors[id] = {
      kind: 'bad',
      message: 'This does not look like an admin key. Check the key type, or use manual entry.',
      manual: true,
    };
    render();
    return;
  }
  state.keyErrors[id] = null;
  state.busy = id;
  render();
  startPulse(id);
  const from = wideFetchFrom();
  const to = todayISO();
  const type = id === 'openrouter' ? 'management' : 'admin';
  try {
    const data = await fetchProvider(id, key, from, to, type);
    stopPulse();
    state.busy = null;
    state.keys[id] = { key, type: data.type || type, savedAt: new Date().toISOString(), status: 'connected' };
    saveKeys();
    state.usage[id] = {
      rows: data.rows || [],
      extras: data.extras || null,
      from,
      to,
      at: new Date().toISOString(),
    };
    saveUsage(id);
    state.drafts[id] = '';
    delete state.fields[`key-${id}`];
    state.keyStatus[id] = 'ok';
    render();
  } catch (e) {
    stopPulse();
    state.busy = null;
    const kind = e instanceof ProviderError ? e.kind : 'network';
    const message = e instanceof ProviderError
      ? e.message
      : 'Could not reach the provider from this browser. Some providers block browser calls.';
    state.keyErrors[id] = { kind, message, manual: true };
    if (kind === 'auth' && state.keys[id]) {
      state.keys[id].status = 'rejected';
      saveKeys();
    }
    render();
  }
}

export function deleteKey(id) {
  if (!canEdit(account)) { state.flash = roleNote(account) || 'You can view only.'; render(); return; }
  delete state.keys[id];
  delete state.usage[id];
  delete state.keyErrors[id];
  delete state.drafts[id];
  delete state.fields[`key-${id}`];
  saveKeys();
  saveUsage(id, { remove: true });
  state.keyStatus[id] = 'deleted';
  render();
}

export function replaceKey(id) {
  if (!canEdit(account)) { state.flash = roleNote(account) || 'You can view only.'; render(); return; }
  delete state.keyErrors[id];
  const saved = state.keys[id];
  if (saved) state.drafts[id] = '';
  render();
  const input = document.getElementById(`key-input-${id}`);
  if (input) input.focus();
}

// ------------------------------------------------------------------ manual rows
export function addManualRow() {
  const keepAdd = { keepFocus: true, focusSel: '[data-action="add-manual"]' };
  if (!canEdit(account)) { state.manualError = roleNote(account) || 'You can view only.'; render(keepAdd); return; }
  const f = state.fields;
  const provider = f['m-provider'] || 'auto';
  const modelId = (f['m-model'] || '').trim();
  const inputRaw = String(f['m-in'] ?? '').trim();
  const outputRaw = String(f['m-out'] ?? '').trim();
  const today = todayISO();
  const from = f['m-from'] !== undefined ? String(f['m-from']).trim() : addDays(today, -29);
  const to = f['m-to'] !== undefined ? String(f['m-to']).trim() : today;
  state.manualError = '';
  state.manualNote = '';
  const failAt = (msg, sel) => { state.manualError = msg; render({ focusSel: sel }); };
  const failDates = (dp) => {
    setDateFieldError(state, 'm-from', dp.fromErr);
    setDateFieldError(state, 'm-to', dp.toErr);
    render({ focusSel: dp.fromErr ? '#m-from' : '#m-to' });
  };
  if (!modelId) { failAt('Choose a model from the list.', '#m-model'); return; }
  // One set of token rules for the app, the landing demo and the API preview.
  const pair = tokenRules.checkPair(inputRaw, outputRaw);
  if (pair.error) { const afterIn = tokenRules.parseTokens(inputRaw); failAt(pair.error, afterIn.error ? '#m-in' : '#m-out'); return; }
  const inputTokens = pair.input;
  const outputTokens = pair.output;
  const dateCheck = datePairErrors(from, to, today);
  if (!dateCheck.valid) { failDates(dateCheck); return; }
  const isCustom = modelId === CUSTOM_MODEL.id;
  let customRate = null;
  if (isCustom) {
    if (state.rateSplit) {
      const rin = Number(f['m-rate-in']);
      const rout = Number(f['m-rate-out']);
      if (f['m-rate-in'] === undefined || f['m-rate-in'] === '' || f['m-rate-out'] === undefined || f['m-rate-out'] === '' || !Number.isFinite(rin) || !Number.isFinite(rout) || rin < 0 || rout < 0) {
        failAt('Enter input and output rates in Wh per 1k tokens (0 or more).', '#m-rate-in'); return;
      }
      customRate = { inputWhPer1k: rin, outputWhPer1k: rout };
    } else {
      const r = Number(f['m-rate']);
      if (f['m-rate'] === undefined || f['m-rate'] === '' || !Number.isFinite(r) || r < 0) {
        failAt('Enter a rate in Wh per 1k tokens (0 or more).', '#m-rate'); return;
      }
      customRate = { inputWhPer1k: r, outputWhPer1k: r };
    }
  }
  const latest = latestManualRows();
  const seenRows = [...latest, ...state.manual];
  const dupe = seenRows.some((m) => m.provider === provider && m.model === (isCustom ? 'Custom rate' : modelId) && m.inputTokens === inputTokens && m.outputTokens === outputTokens && m.from === from && m.to === to && JSON.stringify(m.customRate || null) === JSON.stringify(customRate || null));
  if (dupe) { failAt('This manual row is already in the list.', '[data-action="add-manual"]'); return; }
  const row = {
    id: `m-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    provider, model: isCustom ? 'Custom rate' : modelId,
    ...(customRate ? { customRate } : {}),
    inputTokens,
    outputTokens,
    from, to,
  };
  if (!addManualRowToStore(row)) {
    state.manualError = 'Kleen could not save this row because browser storage is full or blocked. Nothing was added.';
    render({ focusSel: '[data-action="add-manual"]' });
    return;
  }
  state.manualNote = pair.notes.join(' ');
  clearDateFieldErrors(state, ['m-from', 'm-to']);
  for (const k of ['m-model', 'm-in', 'm-out', 'm-rate', 'm-rate-in', 'm-rate-out']) delete state.fields[k];
  state.rateSplit = false;
  state.modelQuery = '';
  render(keepAdd);
}

export function removeManualRow(id) {
  if (!canEdit(account)) { state.flash = roleNote(account) || 'You can view only.'; render(); return; }
  state.manualNote = '';
  removeManualRowFromStore(id);
  render();
}

function manualRowModel(m) {
  const custom = !!m.customRate || m.model === 'Custom rate';
  if (custom) {
    const cr = m.customRate || {};
    const same = cr.inputWhPer1k === cr.outputWhPer1k;
    const detail = same
      ? `Rate: ${cr.inputWhPer1k} Wh per 1k tokens`
      : `Input: ${cr.inputWhPer1k} Wh per 1k tokens · Output: ${cr.outputWhPer1k} Wh per 1k tokens`;
    return { name: 'Custom rate', detail };
  }
  const known = findModel(m.model);
  return { name: known ? known.name : modelDisplayName(m.model), detail: `Model ID: ${m.model}` };
}

// ------------------------------------------------------------------ model combobox
export const modelPicker = { activeId: null };

export function visibleModelOptions() {
  return [...document.querySelectorAll('#m-model-listbox .combo-opt')].filter((o) => !o.hidden && !o.closest('.combo-group').hidden);
}

export function filterModelOptions(q) {
  const s = String(q || '').trim().toLowerCase();
  document.querySelectorAll('#m-model-listbox .combo-group').forEach((group) => {
    let any = false;
        group.querySelectorAll('.combo-opt').forEach((opt) => {
      const hit = !s || (opt.dataset.search || '').includes(s);
      opt.hidden = !hit;
      if (hit) any = true;
    });
    group.hidden = !any;
  });
}

export function setActiveModelOption(id, scroll) {
  document.querySelectorAll('#m-model-listbox .combo-opt.is-active').forEach((o) => o.classList.remove('is-active'));
  const input = document.getElementById('m-model');
  modelPicker.activeId = id || null;
  if (!id || !input) {
    if (input) input.removeAttribute('aria-activedescendant');
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  input.setAttribute('aria-activedescendant', id);
  el.classList.add('is-active');
  if (scroll) {
    const list = document.getElementById('m-model-listbox');
    if (list) {
      const er = el.getBoundingClientRect();
      const lr = list.getBoundingClientRect();
      if (er.top < lr.top) list.scrollTop -= (lr.top - er.top);
      else if (er.bottom > lr.bottom) list.scrollTop += (er.bottom - lr.bottom);
    }
  }
}

export function openModelList(input, resetQuery) {
  const list = document.getElementById('m-model-listbox');
  if (!list || !input) return;
  if (resetQuery) modelPicker.query = '';
  filterModelOptions(modelPicker.query);
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  const vis = visibleModelOptions();
  const selId = state.fields['m-model'] || '';
  const active = vis.find((o) => o.dataset.modelId === selId) || vis[0] || null;
  setActiveModelOption(active ? active.id : null, true);
}

export function closeModelList(input) {
  const list = document.getElementById('m-model-listbox');
  const el = input || document.getElementById('m-model');
  if (list) list.hidden = true;
  if (el) {
    el.setAttribute('aria-expanded', 'false');
    el.removeAttribute('aria-activedescendant');
  }
  modelPicker.activeId = null;
}

export function pickModel(id) {
  const m = findModel(id);
  if (!m) return;
  const prevFieldId = state.fields['m-model'] || '';
  state.fields['m-model'] = m.id;
  // Keep the provider the user chose. Auto stays auto and the engine reports
  // the provider it actually used on the result.
  state.modelQuery = '';
  modelPicker.query = '';
  const input = document.getElementById('m-model');
  if (input) input.value = modelFieldLabel(m);
  const rateFields = document.getElementById('m-rate-fields');
  if (rateFields) rateFields.hidden = m.id !== CUSTOM_MODEL.id;
  document.querySelectorAll('#m-model-listbox .combo-opt').forEach((o) => o.setAttribute('aria-selected', o.dataset.modelId === m.id ? 'true' : 'false'));
  const prevId = prevFieldId || '';
  const prevView = prevId ? routingView(prevId) : null;
  const view = updateModelRoutingSummary(m.id);
  closeModelList(input);
  if (input) input.focus();
  if (view && (!prevView || prevView.line !== view.line || prevView.pair !== view.pair)) {
    announce(`${view.pair}. ${view.line}`);
  }
}

// ------------------------------------------------------------------ rows for engine
export function buildRows(range) {
  const rows = [];
  if (can(account, 'apiKeys')) {
    for (const id of ['openai', 'anthropic', 'openrouter']) {
      const u = state.usage[id];
      if (!u || !Array.isArray(u.rows)) continue;
      for (const r of u.rows) {
        if (r.day >= range.from && r.day <= range.to) {
          rows.push({ ...r, provider: id, source: 'key' });
        }
      }
    }
  }
  for (const m of state.manual) {
    if (!manualRowStatus(m).valid) continue;
    const s = maxISO(m.from, range.from);
    const e = minISO(m.to, range.to);
    if (!s || !e || s > e) continue;
    const overlapDays = daysBetween(s, e) + 1;
    const totalDays = daysBetween(m.from, m.to) + 1;
    const inTok = Math.round(m.inputTokens * overlapDays / totalDays);
    const outTok = Math.round(m.outputTokens * overlapDays / totalDays);
    if (inTok + outTok <= 0) continue;
    // split by month so the month breakdown is right
    let cur = s;
    let guard = 0;
    while (cur <= e && guard < 240) {
      guard++;
      const month = cur.slice(0, 7);
      const monthEnd = month + '-31' <= e ? month + '-31' : e;
      // find real last day of month inside [s, e]
      let last = cur;
      while (addDays(last, 1) <= e && addDays(last, 1).slice(0, 7) === month) last = addDays(last, 1);
      const segDays = daysBetween(cur, last) + 1;
      const isLast = last === e;
      const segIn = isLast ? inTok - Math.round(inTok * (daysBetween(s, cur)) / overlapDays) : Math.round(inTok * segDays / overlapDays);
      const segOut = isLast ? outTok - Math.round(outTok * (daysBetween(s, cur)) / overlapDays) : Math.round(outTok * segDays / overlapDays);
      if (segIn + segOut > 0) {
        rows.push({
          provider: m.provider, model: m.model, day: cur,
          ...(m.customRate ? { customEnergy: m.customRate } : {}),
          inputTokens: Math.max(0, segIn), outputTokens: Math.max(0, segOut),
          source: 'manual',
        });
      }
      cur = addDays(last, 1);
    }
  }
  return rows;
}

export function countSourceRows(range) {
  let n = 0;
  if (can(account, 'apiKeys')) {
    for (const id of ['openai', 'anthropic', 'openrouter']) {
      const u = state.usage[id];
      if (!u || !Array.isArray(u.rows)) continue;
      for (const r of u.rows) if (r.day >= range.from && r.day <= range.to) n++;
    }
  }
  for (const m of state.manual) {
    if (!manualRowStatus(m).valid) continue;
    const s = maxISO(m.from, range.from);
    const e = minISO(m.to, range.to);
    if (!s || !e || s > e) continue;
    const overlapDays = daysBetween(s, e) + 1;
    const totalDays = daysBetween(m.from, m.to) + 1;
    const inTok = Math.round(m.inputTokens * overlapDays / totalDays);
    const outTok = Math.round(m.outputTokens * overlapDays / totalDays);
    if (inTok + outTok > 0) n++;
  }
  return n;
}

export function hasStoredKeyData() {
  for (const id of Object.keys(state.keys)) if (state.keys[id]) return true;
  for (const id of Object.keys(state.usage)) if (state.usage[id] && state.usage[id].rows && state.usage[id].rows.length) return true;
  return false;
}

export function hasAnySource() {
  if (can(account, 'apiKeys') && hasStoredKeyData()) return true;
  return state.manual.some((m) => manualRowStatus(m).valid);
}

// ------------------------------------------------------------------ views: shared parts
export function periodBar(prefix = '') {
  const p = state.period;
  const opts = [['7d', '7 days'], ['30d', '30 days'], ['90d', '90 days'], ['365d', '1 year'], ['all', 'All'], ['custom', 'Custom']];
  const seg = opts.map(([v, l]) => `<button type="button" data-action="set-period" data-value="${v}" aria-pressed="${p.preset === v}">${l}</button>`).join('');
  let custom = '';
  if (p.preset === 'custom') {
    const pf = periodDateFields(state, prefix, todayISO());
    custom = `<div class="custom-dates">
      <div class="date-field-box"><label class="field-label" for="${pf.fromId}">From</label>${isoDateInput({ id: pf.fromId, label: 'From', error: pf.fromErr, attrs: `data-field="${pf.fromId}" data-period-date="from"`, value: pf.from, enter: 'next' })}</div>
      <div class="date-field-box"><label class="field-label" for="${pf.toId}">To</label>${isoDateInput({ id: pf.toId, label: 'To', error: pf.toErr, attrs: `data-field="${pf.toId}" data-period-date="to"`, value: pf.to, enter: 'done' })}</div>
    </div>`;
  }
  return `<div class="period-row"><div class="seg" role="group" aria-label="Period">${seg}</div>${custom}</div>`;
}

export function locationFields() {
  const countries = new Map();
  for (const a of state.areas) {
    if (a.kind === 'anchor') continue;
    if (a.countryCode && a.country) countries.set(a.countryCode, a.country);
  }
  const list = [...countries.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const country = state.location.country || '';
  const countryOpts = `<option value="">No country selected</option>` + list.map(([code, name]) => `<option value="${esc(code)}" ${country === code ? 'selected' : ''}>${esc(name)}</option>`).join('');
  let areaHtml = '';
  if (country) {
    const areas = state.areas.filter((a) => a.countryCode === country && a.kind !== 'anchor');
    if (areas.length) {
      const opts = `<option value="">Default area for this country</option>` + areas.map((a) => `<option value="${esc(a.id)}" ${state.location.area === a.id ? 'selected' : ''}>${esc(a.site)}</option>`).join('');
      areaHtml = `<label><span class="field-label">Area</span><select class="input" id="loc-area" data-location="area">${opts}</select></label>`;
    }
  }
  return `<div class="location-grid">
    <label><span class="field-label">Country</span><select class="input" id="loc-country" data-location="country">${countryOpts}</select></label>
    ${areaHtml}
  </div>`;
}

// ------------------------------------------------------------------ view: Connect
export function viewConnect() {
  const cfgOrder = ['openai', 'anthropic', 'openrouter'];
  const apiAllowed = can(account, 'apiKeys');
  const editor = canEdit(account);
  const apiLock = apiAllowed ? null : lockNote(account, 'apiKeys');
  const PROV_CARDS = [
    ['openai', 'OpenAI', true], ['anthropic', 'Anthropic', true], ['google', 'Google', false],
    ['xai', 'xAI', false], ['meta', 'Meta', false], ['mistral', 'Mistral', false],
    ['deepseek', 'DeepSeek', false], ['alibaba', 'Alibaba / Qwen', false], ['openrouter', 'OpenRouter', true],
  ];
  const providerCards = PROV_CARDS.map(([pid, pname, keySupport]) => {
    const connected = apiAllowed && !!(state.keys[pid] && state.keys[pid].status !== 'rejected');
    const manual = state.manual.some((m) => m.provider === pid);
    const status = connected ? 'connected' : manual ? 'manual' : 'not connected';
    const pillCls = connected ? 'pill-connected' : manual ? 'pill-medium' : 'pill-off';
    const pillLbl = connected ? 'Connected' : manual ? 'Manual' : 'Not connected';
    const keyPath = keySupport && apiAllowed
      ? `<button type="button" class="btn btn-secondary btn-sm" data-action="goto-key" data-id="${pid}"${editor ? '' : ' disabled aria-disabled="true"'}>Paste a key</button>`
      : '';
    return `<article class="prov-row" aria-label="${esc(pname)}" data-status="${status}">
      <div class="prov-id"><h2 class="prov-name">${esc(pname)}</h2></div>
      <div class="prov-meta">
        <span class="pill ${pillCls}">${pillLbl}</span>
      </div>
      <div class="prov-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-action="manual-for-provider" data-provider="${pid}"${editor ? '' : ' disabled aria-disabled="true"'}>Enter tokens by hand</button>
        ${keyPath}
      </div>
    </article>`;
  }).join('');
  const panels = cfgOrder.map((id) => {
    const cfg = PROVIDER_CFG[id];
    if (!apiAllowed) {
      return `<section class="panel key-band key-panel lock-box" aria-label="${esc(cfg.name)} key locked">
      <div class="title-row"><h2 class="panel-title">${esc(cfg.name)}</h2>${lockChips(apiLock)}</div>
      <p class="hint">${esc(cfg.hint)}</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${esc(apiLock.ctaLabel)}</a></p>
    </section>`;
    }
    const k = state.keys[id];
    const err = state.keyErrors[id];
    const busy = state.busy === id;
    const val = state.drafts[id] || '';
    const show = !!state.reveal[id];
    let statusPill;
    if (k && k.status === 'rejected') statusPill = pill('rejected', 'Rejected', 'fill');
    else if (k) statusPill = pill('connected', 'Connected', 'fill');
    else statusPill = pill('off', 'Off', 'hollow');


    let statusLine = '';
    if (err) {
      statusLine = `<p class="key-status error" role="alert"><span class="msg">${esc(err.message)}</span></p>`;
    } else if (state.keyStatus[id] === 'deleted') {
      statusLine = `<p class="key-status" role="status">Key deleted.</p>`;
    } else if (k && k.status === 'rejected') {
      statusLine = `<p class="key-status error" role="alert"><span class="msg">The provider rejected this key. It may be invalid, or it may need admin access with usage read.</span></p>`;
    } else if (k) {
      statusLine = `<p class="key-status" role="status">${esc(keyStatusText(id))}</p>`;
    }

    let actions = '';
    const needManual = err && err.manual;
    if (needManual) actions += `<button type="button" class="linkbtn" data-action="goto-manual">Use manual entry</button>`;
    if (err && (err.kind === 'auth' || k && k.status === 'rejected')) actions += `<button type="button" class="btn btn-secondary btn-sm" data-action="replace-key" data-id="${id}"${!editor ? ' disabled aria-disabled="true"' : ''}>Replace key</button>`;
    if (k) actions += `<button type="button" class="btn btn-danger btn-sm" data-action="delete-key" data-id="${id}"${!editor ? ' disabled aria-disabled="true"' : ''}>Delete saved key</button>`;

    return `<section class="panel key-band key-panel" aria-label="${esc(cfg.name)} key">
      <div class="title-row"><h2 class="panel-title">${esc(cfg.name)}</h2>${statusPill}</div>
      <p class="hint">${esc(cfg.hint)}</p>
      <div class="key-form">
        <div class="input-wrap">
          <input class="input ${err ? 'invalid' : ''}" id="key-input-${id}" data-draft="${id}" type="${show ? 'text' : 'password'}" value="${esc(show ? val : val)}" placeholder="${esc(cfg.placeholder)}" autocomplete="off" enterkeyhint="done" autocapitalize="off" spellcheck="false" aria-label="${esc(cfg.name)} key" ${busy ? 'disabled' : ''}>
          <button type="button" class="btn btn-quiet btn-icon" data-action="toggle-reveal" data-id="${id}" aria-label="${show ? 'Hide key' : 'Show key'}" aria-pressed="${show}">${show ? ICON.eyeOff : ICON.eye}</button>
        </div>
        <button type="button" class="btn btn-primary" id="connect-btn-${id}" data-action="connect" data-id="${id}" ${busy ? 'aria-busy="true"' : ''}${!editor ? ' disabled aria-disabled="true"' : ''}>${busy ? 'Checking' : 'Connect'}</button>
      </div>
      ${statusLine}
      ${actions ? `<div class="key-actions">${actions}</div>` : ''}
    </section>`;
  }).join('');

  // manual rows
  const f = state.fields;
  const provOpts = [['auto', 'Auto'], ['openai', 'OpenAI'], ['anthropic', 'Anthropic'], ['google', 'Google'], ['xai', 'xAI'], ['meta', 'Meta'], ['mistral', 'Mistral'], ['deepseek', 'DeepSeek'], ['alibaba', 'Alibaba / Qwen'], ['openrouter', 'OpenRouter']]
    .map(([v, l]) => `<option value="${v}" ${(f['m-provider'] || 'auto') === v ? 'selected' : ''}>${l}</option>`).join('');
  const today = todayISO();
  const selModelId = f['m-model'] || '';
  const selModel = findModel(selModelId);
  const modelValue = selModel ? modelFieldLabel(selModel) : (state.modelQuery || '');
  const customRoute = routingView(CUSTOM_MODEL.id);
  const modelOptions = MODEL_GROUPS.map((g) => `<div class="combo-group" data-group="${esc(g.id)}" role="group" aria-labelledby="mg-${esc(g.id)}">
      <div class="combo-group-label" id="mg-${esc(g.id)}" role="presentation">${esc(g.label)}</div>
      ${g.models.map((m, i) => {
        const rv = routingView(m.id);
        const search = `${m.name} ${g.label} ${rv.line} ${rv.pair}`.toLowerCase();
        return `<div class="combo-opt" id="mo-${esc(g.id)}-${i}" role="option" data-action="pick-model" data-model-id="${esc(m.id)}" data-search="${esc(search)}" aria-selected="${selModelId === m.id ? 'true' : 'false'}"><span class="co-name">${esc(m.name)}</span><span class="co-sub co-route">${esc(rv.line)}</span></div>`;
      }).join('')}
    </div>`).join('') + `<div class="combo-group" data-group="custom" role="group" aria-labelledby="mg-custom">
      <div class="combo-group-label" id="mg-custom" role="presentation">Custom</div>
      <div class="combo-opt" id="mo-custom" role="option" data-action="pick-model" data-model-id="${CUSTOM_MODEL.id}" data-search="custom rate ${esc(customRoute.line.toLowerCase())}" aria-selected="${selModelId === CUSTOM_MODEL.id ? 'true' : 'false'}"><span class="co-name">Custom rate</span><span class="co-sub co-route">${esc(customRoute.line)}</span></div>
    </div>`;
  const isCustomSel = selModelId === CUSTOM_MODEL.id;
  const mf = manualDateFields(state, today);
  const manualForm = `<div class="manual-form">
    <label><span class="field-label">Provider</span><select class="input" id="m-provider" data-field="m-provider">${provOpts}</select></label>
    <div class="combo-field">
      <label for="m-model"><span class="field-label">Model</span></label>
      <div class="combo-control">
        <input class="combo-input" id="m-model" type="text" inputmode="search" enterkeyhint="search" role="combobox" aria-expanded="false" aria-controls="m-model-listbox" aria-autocomplete="list" aria-haspopup="listbox" autocomplete="off" spellcheck="false" placeholder="Search models or providers" value="${esc(modelValue)}">
        <span class="combo-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
      </div>
      <div class="combo-list" id="m-model-listbox" role="listbox" aria-label="Models" hidden>${modelOptions}</div>
      <p class="hint">${esc(MODEL_LIST_NOTE.replace('{j}', '.'))}</p>
    </div>
    <span class="hide-sm"></span>
    <div class="combo-route-summary span-3" id="m-model-routing" data-model-routing>${routingSummaryHtml(selModel ? routingView(selModel.id) : null)}</div>
    <div class="rate-fields span-3" id="m-rate-fields"${isCustomSel ? '' : ' hidden'}>
      <div class="rate-grid">
        <div class="rate-single"${state.rateSplit ? ' hidden' : ''}><label><span class="field-label">Wh per 1k tokens</span><input class="input mono" id="m-rate" data-field="m-rate" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 0.6" value="${esc(f['m-rate'] || '')}"></label></div>
        <label class="rate-check"><input type="checkbox" id="m-rate-split" data-focus="m-rate-split"${state.rateSplit ? ' checked' : ''}><span>Use separate input and output rates</span></label>
      </div>
      <div class="rate-split"${state.rateSplit ? '' : ' hidden'}>
        <label><span class="field-label">Input Wh per 1k tokens</span><input class="input mono" id="m-rate-in" data-field="m-rate-in" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 0.06" value="${esc(f['m-rate-in'] || '')}"></label>
        <label><span class="field-label">Output Wh per 1k tokens</span><input class="input mono" id="m-rate-out" data-field="m-rate-out" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 0.62" value="${esc(f['m-rate-out'] || '')}"></label>
      </div>
      <p class="hint">Energy per token for a model the engine does not list. Routing uses the generic fallback.</p>
    </div>
    <label><span class="field-label">Input tokens</span><input class="input mono" id="m-in" data-field="m-in" type="number" min="0" max="1000000000000" step="any" inputmode="numeric" enterkeyhint="next" autocomplete="off" placeholder="5000" value="${esc(f['m-in'] || '')}"></label>
    <label><span class="field-label">Output tokens</span><input class="input mono" id="m-out" data-field="m-out" type="number" min="0" max="1000000000000" step="any" inputmode="numeric" enterkeyhint="next" autocomplete="off" placeholder="40000" value="${esc(f['m-out'] || '')}"></label>
    <span class="hide-sm"></span>
    <div class="date-field-box"><label class="field-label" for="${mf.fromId}">From</label>${isoDateInput({ id: mf.fromId, label: 'From', error: mf.fromErr, attrs: 'data-field="m-from"', value: mf.from, enter: 'next' })}</div>
    <div class="date-field-box"><label class="field-label" for="${mf.toId}">To</label>${isoDateInput({ id: mf.toId, label: 'To', error: mf.toErr, attrs: 'data-field="m-to"', value: mf.to, enter: 'done' })}</div>
    <div class="span-3 row-actions"><button type="button" class="btn btn-secondary" data-action="add-manual"${!editor ? ' disabled aria-disabled="true"' : ''}>Add row</button>
    ${state.manualError ? `<span class="key-status error" role="alert">${esc(state.manualError)}</span>` : ''}${state.manualNote ? `<span class="key-status" role="status">${esc(state.manualNote)}</span>` : ''}</div>
  </div>`;

  const manualTable = state.manual.length === 0
    ? `<p class="hint mt12">No manual rows yet.</p>`
    : `    <div class="table-wrap responsive mt12">
        <table class="table">
          <caption class="sr-only">Manual usage rows</caption>
          <thead><tr><th scope="col">Provider</th><th scope="col">Model</th><th scope="col" class="r">In</th><th scope="col" class="r">Out</th><th scope="col">From</th><th scope="col">To</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${state.manual.map((m) => {
            const mm = manualRowModel(m);
            const st = manualRowStatus(m);
            const msg = st.message ? `<span class="date-msg m-row-msg" role="alert">${esc(st.message)}</span>` : '';
            return `<tr>
            <td>${esc(providerName(m.provider))}</td><td><span class="m-model-name">${esc(mm.name)}</span><details class="m-details"><summary>Details</summary><div class="m-details-body">${esc(mm.detail)}</div></details></td>
            <td class="r num">${fmtInt(m.inputTokens)}</td><td class="r num">${fmtInt(m.outputTokens)}</td>
            <td class="num">${esc(m.from)}</td><td class="num"><span class="m-date-val">${esc(m.to)}</span>${msg}</td>
            <td class="r"><button type="button" class="btn btn-quiet btn-sm" data-action="remove-manual" data-id="${esc(m.id)}" aria-label="Remove ${esc(mm.name)}"${!editor ? ' disabled aria-disabled="true"' : ''}>Remove</button></td>
          </tr>`; }).join('')}</tbody>
        </table>
        <div class="cards-sm">${state.manual.map((m) => {
          const mm = manualRowModel(m);
          const st = manualRowStatus(m);
          const msg = st.message ? `<span class="date-msg m-row-msg" role="alert">${esc(st.message)}</span>` : '';
          return `<div class="card-sm">
          <div class="c-top"><span class="c-name">${esc(mm.name)} <span class="m-provider-inline">${esc(providerName(m.provider))}</span></span><button type="button" class="btn btn-quiet btn-sm" data-action="remove-manual" data-id="${esc(m.id)}" aria-label="Remove ${esc(mm.name)}"${!editor ? ' disabled aria-disabled="true"' : ''}>Remove</button></div>
          <div class="c-pairs">
            <div class="c-pair"><span>Provider</span><span class="v">${esc(providerName(m.provider))}</span></div>
            <div class="c-pair"><span>In</span><span class="v">${fmtInt(m.inputTokens)}</span></div>
            <div class="c-pair"><span>Out</span><span class="v">${fmtInt(m.outputTokens)}</span></div>
            <div class="c-pair"><span>Dates</span><span class="v c-date-val"><span>${esc(m.from.slice(5))} – ${esc(m.to.slice(5))}</span>${msg}</span></div>
          </div>
          <details class="m-details"><summary>Details</summary><div class="m-details-body">${esc(mm.detail)}</div></details>
        </div>`; }).join('')}</div>
      </div>`;

  const hasSource = hasAnySource();
  const see = hasSource
    ? `<div class="row-actions connect-see-inline"><a class="btn btn-primary" href="#/results">See results</a></div>`
    : '';
  const stickySee = hasSource
    ? `<div class="connect-sticky-actions" role="region" aria-label="Next step"><a class="btn btn-primary" href="#/results">See results</a></div>`
    : '';
  const lockedKeys = !apiAllowed
    ? `<section class="panel key-band lock-box" aria-label="Provider keys locked">
        <div class="title-row"><h2 class="panel-title">Provider keys</h2>${lockChips(apiLock)}</div>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${esc(apiLock.ctaLabel)}</a></p>
      </section>`
    : panels;

  return `<div class="stack connect-view${hasSource ? ' has-sticky-actions' : ''}">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Connect your AI use</h1>
      <p class="lead">Energy, water and CO2 for your AI use.</p>
      <p class="page-what"><a class="inline-link" href="${withBase('/mockup/')}">What is Kleen?</a></p>
    </div>
    ${roleNote(account) ? `<section class="panel role-banner" aria-label="Role limits"><p class="hint">${esc(roleNote(account))}</p></section>` : ''}

    <section class="panel" id="manual" aria-label="Manual entry">
      <div class="panel-head"><h2 class="section-title">Manual entry</h2></div>
      <div class="mt12">${manualForm}</div>
      ${manualTable}
    </section>

    ${stickySee}

    <section aria-label="Providers">
      <div class="panel-head prov-head"><h2 class="section-title">Providers</h2><span class="pill pill-optional">${esc(planRules(account).name)}</span></div>
      <div class="prov-list mt12">${providerCards}</div>
    </section>

    <section class="stack" aria-label="Provider keys">
      ${lockedKeys}
    </section>

    <section class="panel" aria-label="Location">
      <div class="panel-head"><h2 class="section-title">Where are you?</h2><span class="pill pill-optional">Optional</span></div>
      <p class="hint">Sets the nearest region.</p>
      <div class="mt12">${locationControls()}</div>
      <div class="mt12">${locationFields()}</div>
    </section>

    ${see}

    <p class="hint">Keys stay on this device, unencrypted.</p>
  </div>`;
}

// ------------------------------------------------------------------ exports
export function download(filename, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function startTrialFlow() {
  if (!canChangePlan(account)) {
    state.flash = roleNote(account) || 'Only an owner can change the plan.';
    return false;
  }
  if (effectivePlanId(account) === 'trial') {
    // Sign-in already applied the Trial; do not flash the Free-only gate.
    state.flash = '';
    return true;
  }
  if (effectivePlanId(account) !== 'free') {
    state.flash = 'Trial is available on Free only. Your current plan stays as it is.';
    return false;
  }
  if (!account.signedIn) {
    savePendingCheckout({ kind: 'trial' });
    location.assign(signinHref('Trial', '/#/billing'));
    return false;
  }
  const now = Date.now();
  const prevAccount = account;
  setAccount({ ...account, plan: 'trial', signedIn: true, canceled: false, renewalAt: null, accessEnds: null, exportGraceUntil: null, trialStart: now, trialEnd: now + (PLAN_RULES.trial.trialDays || 14) * 86400000 });
  if (!saveAccount(account)) { setAccount(prevAccount); state.flash = 'Kleen could not save the Trial because browser storage is full or blocked. Your plan did not change.'; return false; }
  const store = loadInbox();
  inboxAdd(store, planNotice('trial', account));
  saveInbox(store);
  state.flash = 'Trial started. 14 days of Personal features are unlocked.';
  return true;
}

// ------------------------------------------------------------------ render
