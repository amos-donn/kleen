// Interactive tools on the public pages: API keys, request runner, API and SDK
// samples, integrations, carbon credit checkout and the contact form.
// All state stays in this browser (localStorage). The estimate results come from
// the same engine the app uses.
import { loadEngine, READ_DATE, summarize, providerForModel } from './engine-client.js';
import { checkPair } from '../app/tokens.js';
import { CONFIDENCE_LABEL } from '../src/constants.js';
import { withBase } from '../src/base.js';
import { loadInbox, saveInbox, inboxAdd, INBOX_SENTENCE } from '../app/inbox.js';
import { loadReceipts, addReceipt, downloadReceiptFile, validateCardDetails, cardDigits, fmtReceiptUsd, receiptDateText } from '../app/receipts.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtSig = (n) => Number(n).toLocaleString('en-US', { maximumSignificantDigits: 3 });
const fmtUsd = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtDate = (iso) => new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
const readLS = (key, fallback) => {
  try { const raw = localStorage.getItem(key); const val = raw ? JSON.parse(raw) : null; return val == null ? fallback : val; } catch (e) { return fallback; }
};
const writeLS = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* blocked */ } };
const parseCount = (raw) => {
  const s = String(raw ?? '').trim();
  if (s === '') return { n: 0, bad: true };
  const num = Number(s);
  if (!Number.isFinite(num) || num < 0) return { n: 0, bad: true };
  return { n: Math.floor(num), bad: false };
};
const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;

/* ============================================================ API key panel */
const KEY_STORE = 'kleen.apikey.v1';
function randomKey() {
  const bytes = new Uint8Array(12);
  if (globalThis.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return 'kl_preview_' + [...bytes].map((b) => b.toString(36).padStart(2, '0')).join('').slice(0, 24);
}
function ensureKey() {
  const cur = readLS(KEY_STORE, null);
  if (cur && typeof cur.key === 'string' && (cur.key.startsWith('kl_preview_') || cur.key.startsWith('kl_live_'))) return cur;
  const next = { key: randomKey(), created: new Date().toISOString() };
  writeLS(KEY_STORE, next);
  renderKeyPanels();
  return next;
}
function renderKeyPanels() {
  const cur = readLS(KEY_STORE, null);
  for (const panel of $$('[data-tool="apikey"]')) {
    const status = $('[data-key-status]', panel);
    const box = $('[data-key-box]', panel);
    const value = $('[data-key-value]', panel);
    const create = $('[data-key-action="create"]', panel);
    const copy = $('[data-key-action="copy"]', panel);
    const revoke = $('[data-key-action="revoke"]', panel);
    const result = $('[data-key-result]', panel);
    if (cur) {
      if (status) { status.textContent = 'Preview key saved'; status.classList.add('badge-accent'); }
      if (box) box.hidden = false;
      if (value) value.textContent = cur.key;
      if (create) create.hidden = true;
      if (copy) copy.hidden = false;
      if (revoke) revoke.hidden = false;
      if (result && !result.textContent) result.textContent = `Preview key created ${fmtDate(cur.created)}.`;
    } else {
      if (status) { status.textContent = 'No key yet'; status.classList.remove('badge-accent'); }
      if (box) box.hidden = true;
      if (value) value.textContent = '';
      if (create) create.hidden = false;
      if (copy) copy.hidden = true;
      if (revoke) revoke.hidden = true;
      if (result) result.textContent = '';
    }
  }
}
async function copyText(text, resultEl, okMsg) {
  try {
    await navigator.clipboard.writeText(text);
    if (resultEl) resultEl.textContent = okMsg;
  } catch (e) {
    if (resultEl) resultEl.textContent = 'Select the key and copy it manually.';
  }
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-key-action]');
  if (!btn) return;
  const panel = btn.closest('[data-tool="apikey"]');
  const result = panel && $('[data-key-result]', panel);
  const act = btn.dataset.keyAction;
  if (act === 'create') {
    if (readLS(KEY_STORE, null)) { renderKeyPanels(); return; }
    writeLS(KEY_STORE, { key: randomKey(), created: new Date().toISOString() });
    renderKeyPanels();
    if (result) result.textContent = 'Preview key created. Copy it now and keep it secret.';
  } else if (act === 'copy') {
    const cur = readLS(KEY_STORE, null);
    if (cur) copyText(cur.key, result, 'Key copied.');
  } else if (act === 'revoke') {
    writeLS(KEY_STORE, null);
    renderKeyPanels();
    if (result) result.textContent = 'Preview key revoked.';
  }
});

/* ============================================================ API request runner */
function apiJson(res, model, inputTokens, outputTokens) {
  const t = res.totals;
  const entry = res.entries && res.entries[0];
  const r = (x) => ({ low: round(x.low, 2), mid: round(x.mid, 2), high: round(x.high, 2) });
  const stamp = Date.now().toString(36).toUpperCase();
  return {
    id: `est_${stamp}`,
    object: 'estimate',
    model,
    tokens: { input: inputTokens, output: outputTokens },
    energy: { ...r(t.energyWh), unit: 'Wh' },
    water: { ...r(t.totalWaterMl), unit: 'mL' },
    co2: { ...r(t.co2G), unit: 'g' },
    regions: res.regions ? res.regions.length : 0,
    confidence: CONFIDENCE_LABEL,
    sources: entry && Array.isArray(entry.sources) ? entry.sources : [],
    created: Math.floor(Date.now() / 1000),
  };
}
function syncCopyButton(form) {
  const copy = $('[data-api-copy]', form);
  if (copy) copy.hidden = !$('pre[data-api-out]', form.parentElement || document);
}
const apiForm = $('[data-api-form]');
if (apiForm) {
  const outEl = $('pre[data-api-out]', apiForm.closest('.calc-grid') || document);
  const statusEl = $('[data-api-status]', apiForm.closest('.calc-grid') || document);
  const copyBtn = $('[data-api-copy]', apiForm);
  let lastJson = '';
  apiForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const model = ($('[data-api-model]', apiForm) || {}).value || 'gpt-6.3-astra';
    const inEl = $('input[data-api-in]', apiForm);
    const outField = $('input[data-api-out]', apiForm);
    const pair = checkPair(inEl ? inEl.value : '', outField ? outField.value : '');
    if (pair.error) {
      if (statusEl) statusEl.textContent = pair.error;
      if (outEl) outEl.textContent = 'Build a preview to see the response shape.';
      if (copyBtn) copyBtn.hidden = true;
      return;
    }
    // Show the rounded values the request uses.
    if (pair.notes.length) {
      if (inEl) inEl.value = String(pair.input);
      if (outField) outField.value = String(pair.output);
    }
    const key = ensureKey();
    const roundedNoteText = pair.notes.join(' ');
    if (statusEl) statusEl.textContent = roundedNoteText ? `${roundedNoteText} Building local preview…` : 'Building local preview…';
    const started = performance.now();
    try {
      const engine = await loadEngine();
      const res = engine.estimate([{ model, provider: providerForModel(model), inputTokens: pair.input, outputTokens: pair.output, date: READ_DATE }]);
      lastJson = JSON.stringify(apiJson(res, model, pair.input, pair.output), null, 2);
      void started;
      if (statusEl) statusEl.textContent = `${roundedNoteText ? roundedNoteText + ' · ' : ''}Local preview built in this browser. No request was sent. Key ${key.key.slice(0, 12)}… used locally only.`;
      if (outEl) outEl.textContent = lastJson;
      if (copyBtn) copyBtn.hidden = false;
    } catch (err) {
      if (statusEl) statusEl.textContent = 'The local preview could not run in this browser.';
      if (outEl) outEl.textContent = 'Build a preview to see the response shape.';
      if (copyBtn) copyBtn.hidden = true;
    }
  });
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!lastJson) return;
      copyText(lastJson, statusEl, 'Response copied.');
    });
  }
}

/* ============================================================ SDK panel */
const sdkPanels = $$('[data-sdk]');
for (const panel of sdkPanels) {
  const codeEl = $('[data-sdk-code]', panel);
  const installEl = $('[data-sdk-install]', panel);
  const outEl = $('[data-sdk-out]', panel);
  const statusEl = $('[data-sdk-status]', panel);
  const jsCode = codeEl ? codeEl.textContent : '';
  const pyCode = `import os\nfrom kleen import Kleen\n\nkleen = Kleen(api_key=os.environ["KLEEN_API_KEY"])\n\nestimate = kleen.estimate(\n    model="gpt-6.3-astra",\n    input_tokens=1000,\n    output_tokens=2000,\n)\n\nprint(estimate.co2)`;
  let lang = 'js';
  for (const btn of $$('[data-sdk-lang] button', panel)) {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang === 'py' ? 'py' : 'js';
      for (const b of $$('[data-sdk-lang] button', panel)) b.setAttribute('aria-pressed', String(b === btn));
      if (codeEl) codeEl.textContent = lang === 'py' ? pyCode : jsCode;
      if (installEl) installEl.textContent = lang === 'py' ? 'kleen (preview)' : '@kleen/sdk (preview)';
      if (statusEl) statusEl.textContent = lang === 'py' ? 'Python example ready. Packages are not published in this release.' : 'JavaScript example ready. Packages are not published in this release.';
      if (outEl) outEl.textContent = 'Run the preview to see the result.';
    });
  }
  const copyBtn = $('[data-sdk-copy]', panel);
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (codeEl) copyText(codeEl.textContent, statusEl, 'Code copied.');
    });
  }
  const runBtn = $('[data-sdk-run]', panel);
  if (runBtn) {
    runBtn.addEventListener('click', async () => {
      const key = ensureKey();
      if (statusEl) statusEl.textContent = 'Building local preview…';
      try {
        const engine = await loadEngine();
        const model = 'gpt-6.3-astra';
        const res = engine.estimate([{ model, provider: providerForModel(model), inputTokens: 1000, outputTokens: 2000, date: READ_DATE }]);
        const s = summarize(res);
        const out = {
          status: 'Built in this browser. No request was sent.',
          model,
          energy: `${s.energy.range} (${s.energy.mid})`,
          water: `${s.water.range} (${s.water.mid})`,
          co2: `${s.co2.range} (${s.co2.mid})`,
          regions: s.regions,
          confidence: s.confidence,
          sources: s.sources,
      };
        if (statusEl) statusEl.textContent = `Local preview built in this browser. No request was sent. Key ${key.key.slice(0, 12)}… used locally only.`;
        if (outEl) outEl.textContent = JSON.stringify(out, null, 2);
      } catch (err) {
        if (statusEl) statusEl.textContent = 'The local preview could not run in this browser.';
      }
    });
  }
}

/* ============================================================ Integrations */
const INT_STORE = 'kleen.integrations.v1';
const INT_LABEL = { slack: 'Slack', sheets: 'Google Sheets', webhook: 'Webhook' };
const intTestSaved = {};
const savedResultsCount = () => {
  const raw = readLS('kleen.results.v1', []);
  return Array.isArray(raw) ? raw.length : 0;
};
const intRoot = $('[data-tool="integrations"]');
if (intRoot) {
  const load = () => {
    const raw = readLS(INT_STORE, {});
    if (raw && typeof raw === 'object' && raw.apps && typeof raw.apps === 'object') return raw.apps;
    const migrated = {};
    if (raw && typeof raw === 'object') {
      for (const key of ['slack', 'sheets', 'webhook']) {
        if (raw[key] && raw[key].connected) migrated[key] = raw[key];
      }
    }
    if (Object.keys(migrated).length) writeLS(INT_STORE, { apps: migrated });
    return migrated;
  };
  const render = () => {
    const state = load();
    for (const card of $$('[data-int]', intRoot)) {
      const id = card.dataset.int;
      const st = state[id] || {};
      const status = $('[data-int-status]', card);
      const result = $('[data-int-result]', card);
      const connect = $('[data-int-action="connect"]', card);
      const test = $('[data-int-action="test"]', card);
      const disc = $('[data-int-action="disconnect"]', card);
      const target = $('[data-int-field="target"]', card);
      const when = $('[data-int-field="when"]', card);
      if (st.target && target) target.value = st.target;
      if (st.when && when) when.value = st.when;
      if (status) {
        status.textContent = st.connected ? 'Saved in this browser' : 'Not saved';
        status.classList.toggle('badge-accent', !!st.connected);
      }
      if (connect) connect.hidden = !!st.connected;
      if (test) {
        test.hidden = !st.connected;
        test.textContent = intTestSaved[id] ? 'Saved to Inbox' : 'Save test to Inbox';
        test.classList.toggle('btn-wrap', !!intTestSaved[id]);
      }
      if (disc) disc.hidden = !st.connected;
      if (result && !st.connected) result.textContent = '';
    }
  };
  intRoot.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-int-action]');
    if (!btn) return;
    const card = btn.closest('[data-int]');
    const id = card.dataset.int;
    const state = load();
    const result = $('[data-int-result]', card);
    const target = $('[data-int-field="target"]', card);
    const when = $('[data-int-field="when"]', card);
    const act = btn.dataset.intAction;
    if (act === 'connect') {
      const val = (target ? target.value : '').trim();
      if (!val) {
        if (result) result.textContent = id === 'slack' ? 'Enter a channel first.' : id === 'sheets' ? 'Enter a spreadsheet name first.' : 'Enter an endpoint URL first.';
        if (target) target.focus();
        return;
      }
      if (id === 'webhook' && !/^https?:\/\//i.test(val)) {
        if (result) result.textContent = 'Enter a URL that starts with https://.';
        if (target) target.focus();
        return;
      }
      const whenVal = when ? when.value : '';
      state[id] = { connected: true, target: val, when: whenVal, at: new Date().toISOString() };
      writeLS(INT_STORE, { apps: state });
      delete intTestSaved[id];
      render();
      if (result) result.textContent = 'Saved in this browser and added a test note to your Inbox.';
      const store = loadInbox();
      const count = savedResultsCount();
      inboxAdd(store, { kind: 'integration', title: `${INT_LABEL[id] || 'App'} saved in this browser`, text: `Saved in this browser and added to your Inbox. Live delivery is not available in this release. ${INT_LABEL[id] || 'App'} target: ${val}${whenVal ? ` (${whenVal})` : ''}. ${count} saved ${count === 1 ? 'result' : 'results'} in this browser.` });
      saveInbox(store);
    } else if (act === 'test') {
      const st = state[id] || {};
      intTestSaved[id] = true;
      render();
      if (result) result.textContent = INBOX_SENTENCE;
      const store = loadInbox();
      const count = savedResultsCount();
      inboxAdd(store, { kind: 'integration', title: `${INT_LABEL[id] || 'App'} test saved to Inbox`, text: `${INBOX_SENTENCE} ${INT_LABEL[id] || 'App'} test for ${st.target || 'this browser'}: ${count} saved ${count === 1 ? 'result' : 'results'} in this browser. Nothing was sent.` });
      saveInbox(store);
    } else if (act === 'disconnect') {
      delete state[id];
      delete intTestSaved[id];
      writeLS(INT_STORE, { apps: state });
      render();
      if (result) result.textContent = `${INT_LABEL[id] || 'App'} removed from this browser.`;
    }
  });
  render();
}

/* ============================================================ Carbon credits */
const PORTFOLIOS = {
  value: { name: 'Value', pricePerTonne: 12 },
  impactLite: { name: 'Impact Lite', pricePerTonne: 16 },
  impact: { name: 'Impact', pricePerTonne: 20 },
};
const creditReceipts = () => loadReceipts().filter((r) => r.kind === 'credit');
function renderCreditAccount() {
  const box = $('[data-cr-account]');
  if (!box) return;
  const receipts = creditReceipts();
  const total = receipts.reduce((a, r) => a + (Number(r.tonnes) || 0), 0);
  const balance = $('[data-cr-balance]', box);
  const count = $('[data-cr-count]', box);
  const list = $('[data-cr-receipts]', box);
  if (balance) balance.textContent = `${fmtSig(total)} t`;
  if (count) count.textContent = `${receipts.length} ${receipts.length === 1 ? 'test receipt' : 'test receipts'}`;
  if (!list) return;
  if (!receipts.length) {
    list.innerHTML = '<p class="hint">No test orders yet. Test receipts appear here and under Billing in this browser.</p>';
    return;
  }
  list.innerHTML = receipts.map((r) => `<div class="receipt-row">
      <div><strong>${esc(fmtSig(r.tonnes))} t</strong> <span class="receipt-port">${esc(r.portfolioName || r.portfolio)}</span> <span class="receipt-port">Test order</span></div>
      <div class="receipt-meta mono">${esc(r.id)} · ${esc(fmtDate(r.ts))} · ${esc(fmtUsd(r.amountUsd))} · test order</div>
    </div>`).join('');
}
const crCalc = $('[data-cr-calc]');
if (crCalc) {
  const modelEl = $('[data-cr-model]', crCalc);
  const reqEl = $('[data-cr-req]', crCalc);
  const co2El = $('[data-cr-co2]');
  const co2RangeEl = $('[data-cr-co2-range]');
  const creditsEl = $('[data-cr-credits]');
  const creditsRangeEl = $('[data-cr-credits-range]');
  const metaEl = $('[data-cr-meta]');
  let timer = 0;
  let seq = 0;
  async function updateCalc() {
    const my = ++seq;
    const parsed = parseCount(reqEl ? reqEl.value : '');
    if (parsed.bad) {
      if (co2El) co2El.textContent = '…';
      if (creditsEl) creditsEl.textContent = '…';
      if (co2RangeEl) co2RangeEl.textContent = '';
      if (creditsRangeEl) creditsRangeEl.textContent = '';
      if (metaEl) metaEl.textContent = 'Enter requests as a whole number, 0 or more.';
      return;
    }
    if (metaEl) metaEl.textContent = 'Calculating…';
    try {
      const engine = await loadEngine();
      if (my !== seq) return;
      const model = modelEl ? modelEl.value : 'gpt-6.3-astra';
      const res = engine.estimate([{ model, provider: providerForModel(model), inputTokens: 1000, outputTokens: 2000, date: READ_DATE }]);
      const t = res.totals.co2G;
      const n = parsed.n;
      const mid = (t.mid * n) / 1e6;
      const low = (t.low * n) / 1e6;
      const high = (t.high * n) / 1e6;
      if (co2El) co2El.textContent = `${fmtSig(mid)} t`;
      if (co2RangeEl) co2RangeEl.textContent = `Range ${fmtSig(low)} – ${fmtSig(high)} t CO2`;
      if (creditsEl) creditsEl.textContent = `${fmtSig(mid)} ${Math.abs(mid - 1) < 0.0005 ? 'credit' : 'credits'}`;
      if (creditsRangeEl) creditsRangeEl.textContent = `Range ${fmtSig(low)} – ${fmtSig(high)} credits`;
      if (metaEl) metaEl.textContent = `${n.toLocaleString('en-US')} ${n === 1 ? 'request' : 'requests'} · 1,000 in / 2,000 out tokens each.`;
    } catch (err) {
      if (my !== seq) return;
      if (metaEl) metaEl.textContent = 'The calculator could not load here.';
    }
  }
  const queue = () => { window.clearTimeout(timer); timer = window.setTimeout(updateCalc, 120); };
  if (modelEl) modelEl.addEventListener('change', updateCalc);
  if (reqEl) {
    reqEl.addEventListener('input', queue);
    reqEl.addEventListener('change', () => {
      const parsed = parseCount(reqEl.value);
      if (parsed.bad) reqEl.value = '0';
      updateCalc();
    });
  }
  if (crCalc) crCalc.addEventListener('submit', (e) => { e.preventDefault(); startCrCalc(); updateCalc(); });
  // Wait until the calculator is well inside the viewport; input events still
  // start it immediately. Only the engine files an estimate needs are fetched.
  let crStarted = false;
  const startCrCalc = () => { if (crStarted) return; crStarted = true; updateCalc(); };
  const crSection = crCalc.closest('.calc-grid') || crCalc;
  if ('IntersectionObserver' in window) {
    const crIo = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { crIo.disconnect(); startCrCalc(); }
    }, { rootMargin: '0px 0px -40% 0px' });
    crIo.observe(crSection);
  } else {
    startCrCalc();
  }
}
const crBuy = $('[data-cr-buy]');
if (crBuy) {
  const portEl = $('[data-cr-portfolio]', crBuy);
  const tonnesEl = $('[data-cr-tonnes]', crBuy);
  const totalEl = $('[data-cr-total]', crBuy);
  const resultEl = $('[data-cr-result]', crBuy);
  const checkoutEl = $('[data-cr-checkout]', crBuy);
  const orderEl = $('[data-cr-order]', crBuy);
  const errEl = $('[data-cr-error]', crBuy);
  const receiptEl = $('[data-cr-receipt]', crBuy);
  const receiptLineEl = $('[data-cr-receipt-line]', crBuy);
  const downloadBtn = $('[data-cr-download]', crBuy);
  const doneBtn = $('[data-cr-done]', crBuy);
  let pending = null;
  let lastReceipt = null;
  const cardFields = {
    name: $('#cr-co-name', crBuy),
    number: $('#cr-co-card', crBuy),
    exp: $('#cr-co-exp', crBuy),
    cvc: $('#cr-co-cvc', crBuy),
  };
  if (errEl && !errEl.id) errEl.id = 'cr-card-error';
  if (resultEl && !resultEl.id) resultEl.id = 'cr-result';
  const clearCardErr = () => {
    if (errEl) { errEl.hidden = true; errEl.textContent = ''; }
    for (const el of Object.values(cardFields)) {
      if (!el) continue;
      el.removeAttribute('aria-invalid');
      if (errEl && el.getAttribute('aria-describedby') === errEl.id) el.removeAttribute('aria-describedby');
    }
  };
  for (const el of Object.values(cardFields)) {
    if (el) el.addEventListener('input', clearCardErr);
  }
  if (tonnesEl) tonnesEl.addEventListener('input', () => {
    tonnesEl.removeAttribute('aria-invalid');
    if (tonnesEl.getAttribute('aria-describedby') === 'cr-result') tonnesEl.removeAttribute('aria-describedby');
    if (resultEl && resultEl.textContent === 'Enter a number of tonnes greater than 0.') resultEl.textContent = '';
  });
  const updateTotal = () => {
    const p = PORTFOLIOS[portEl ? portEl.value : 'value'] || PORTFOLIOS.value;
    const t = Number(tonnesEl ? tonnesEl.value : 0);
    if (totalEl) totalEl.textContent = fmtUsd(Number.isFinite(t) && t > 0 ? t * p.pricePerTonne : 0);
  };
  if (portEl) portEl.addEventListener('change', updateTotal);
  if (tonnesEl) tonnesEl.addEventListener('input', updateTotal);
  crBuy.addEventListener('submit', (e) => {
    e.preventDefault();
    const p = PORTFOLIOS[portEl ? portEl.value : 'value'] || PORTFOLIOS.value;
    const tonnes = Number(tonnesEl ? tonnesEl.value : 0);
    if (!Number.isFinite(tonnes) || tonnes <= 0) {
      if (resultEl) resultEl.textContent = 'Enter a number of tonnes greater than 0.';
      if (tonnesEl) {
        tonnesEl.setAttribute('aria-invalid', 'true');
        if (resultEl && resultEl.id) tonnesEl.setAttribute('aria-describedby', resultEl.id);
        tonnesEl.focus();
      }
      return;
    }
    if (tonnesEl) {
      tonnesEl.removeAttribute('aria-invalid');
      if (tonnesEl.getAttribute('aria-describedby') === 'cr-result') tonnesEl.removeAttribute('aria-describedby');
    }
    const amountUsd = round(tonnes * p.pricePerTonne, 2);
    pending = {
      portfolio: portEl ? portEl.value : 'value',
      portfolioName: p.name,
      pricePerTonne: p.pricePerTonne,
      tonnes: round(tonnes, 4),
      amountUsd,
    };
    if (resultEl) resultEl.textContent = '';
    if (receiptEl) receiptEl.hidden = true;
    clearCardErr();
    if (orderEl) orderEl.textContent = `${fmtSig(pending.tonnes)} t CO2 · ${p.name} portfolio · ${fmtUsd(amountUsd)}`;
    if (checkoutEl) checkoutEl.hidden = false;
    const first = cardFields.name;
    if (first) first.focus();
  });
  const cancelBtn = $('[data-cr-cancel]', crBuy);
  if (cancelBtn) cancelBtn.addEventListener('click', () => {
    pending = null;
    if (checkoutEl) checkoutEl.hidden = true;
    clearCardErr();
  });
  const confirmBtn = $('[data-cr-confirm]', crBuy);
  if (confirmBtn) confirmBtn.addEventListener('click', () => {
    if (!pending) return;
    const card = {
      name: (cardFields.name || {}).value || '',
      number: (cardFields.number || {}).value || '',
      exp: (cardFields.exp || {}).value || '',
      cvc: (cardFields.cvc || {}).value || '',
    };
    const check = validateCardDetails(card);
    if (check.error) {
      if (errEl) { errEl.textContent = check.error; errEl.hidden = false; }
      const target = cardFields[check.field];
      if (target) {
        target.setAttribute('aria-invalid', 'true');
        if (errEl && errEl.id) target.setAttribute('aria-describedby', errEl.id);
        target.focus();
      }
      return;
    }
    clearCardErr();
    const receipt = addReceipt({
      kind: 'credit',
      title: `${pending.portfolioName} carbon credits test order`,
      detail: `Test order: ${fmtSig(pending.tonnes)} ${Math.abs(pending.tonnes - 1) < 0.0005 ? 'tonne' : 'tonnes'} of CO2 · $${pending.pricePerTonne} per tonne. No credits retired.`,
      amountUsd: pending.amountUsd,
      tonnes: pending.tonnes,
      portfolio: pending.portfolio,
      portfolioName: pending.portfolioName,
      pricePerTonne: pending.pricePerTonne,
      cardLast4: cardDigits(card.number).slice(-4),
    });
    lastReceipt = receipt;
    pending = null;
    if (checkoutEl) checkoutEl.hidden = true;
    clearCardErr();
    if (receiptEl) receiptEl.hidden = false;
    if (receiptLineEl) receiptLineEl.textContent = `Test receipt ${receipt.id} · ${fmtReceiptUsd(receipt.amountUsd)} · ${receiptDateText(receipt)}. Saved in this browser. No card was charged, no credits were retired, and nothing was added to the public ledger.`;
    if (resultEl) resultEl.textContent = `Test receipt ${receipt.id} saved to your Inbox and Billing in this browser. No card was charged and no credits were retired.`;
    const store = loadInbox();
    inboxAdd(store, { kind: 'receipt', title: 'Credit test receipt saved', text: `Test order ${receipt.id}: ${fmtSig(receipt.tonnes)} t CO2 for ${fmtReceiptUsd(receipt.amountUsd)}. Receipt saved in this browser. No card was charged, no credits were retired, and no row was added to the public ledger.`, action: { label: 'Open Billing', href: withBase('/#/billing') } });
    saveInbox(store);
    renderCreditAccount();
  });
  if (downloadBtn) downloadBtn.addEventListener('click', () => { if (lastReceipt) downloadReceiptFile(lastReceipt); });
  if (doneBtn) doneBtn.addEventListener('click', () => { if (receiptEl) receiptEl.hidden = true; });
  updateTotal();
  renderCreditAccount();
}

/* ============================================================ Contact form */
const contactForm = $('[data-tool="contact"]');
if (contactForm) {
  const result = $('[data-contact-result]', contactForm);
  const submitBtn = $('button[type="submit"]', contactForm);
  const msgEl = $('#c-msg', contactForm);
  const defaultLabel = 'Save message to Inbox';
  // Grow the message box with its text instead of clipping to the shared input height.
  const growMessage = () => {
    if (!msgEl) return;
    msgEl.style.height = 'auto';
    msgEl.style.height = Math.max(132, msgEl.scrollHeight) + 'px';
  };
  if (msgEl) {
    growMessage();
    msgEl.addEventListener('input', growMessage);
    window.addEventListener('resize', growMessage);
  }
  const nameEl = $('#c-name', contactForm);
  const emailEl = $('#c-email', contactForm);
  const topicEl = $('#c-topic', contactForm);
  const fields = [
    { key: 'name', input: nameEl, err: $('#c-name-err', contactForm) },
    { key: 'email', input: emailEl, err: $('#c-email-err', contactForm) },
    { key: 'msg', input: msgEl, err: $('#c-msg-err', contactForm) },
  ];
  const clearFieldError = (item) => {
    if (item.err) { item.err.textContent = ''; item.err.hidden = true; }
    if (item.input) {
      item.input.removeAttribute('aria-invalid');
      if (item.err && item.input.getAttribute('aria-describedby') === item.err.id) item.input.removeAttribute('aria-describedby');
    }
  };
  const clearErrors = () => fields.forEach(clearFieldError);
  const showError = (key, text) => {
    clearErrors();
    if (result) result.textContent = '';
    const item = fields.find((f) => f.key === key);
    if (!item) return;
    if (item.err) { item.err.textContent = text; item.err.hidden = false; }
    if (item.input) {
      item.input.setAttribute('aria-invalid', 'true');
      if (item.err && item.err.id) item.input.setAttribute('aria-describedby', item.err.id);
      item.input.focus();
    }
  };
  contactForm.addEventListener('input', (e) => {
    const item = fields.find((f) => f.input === e.target);
    if (item) clearFieldError(item);
    if (submitBtn && submitBtn.textContent === 'Saved to Inbox') submitBtn.textContent = defaultLabel;
    if (result && result.textContent === INBOX_SENTENCE) result.textContent = '';
  });
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameEl ? nameEl.value.trim() : '';
    const email = emailEl ? emailEl.value.trim() : '';
    const msg = msgEl ? msgEl.value : '';
    if (!name) { showError('name', 'Enter your name.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('email', 'Enter a valid email address.'); return; }
    if (msg.trim().length < 5) { showError('msg', 'Enter a short message.'); return; }
    if (msg.length > 4000) { showError('msg', 'Keep the message under 4,000 characters.'); return; }
    clearErrors();
    const topic = topicEl ? topicEl.selectedOptions[0].textContent.trim() : 'Support';
    const store = loadInbox();
    inboxAdd(store, { kind: 'contact', title: `Contact · ${topic} · ${name} <${email}>`, text: msg });
    saveInbox(store);
    if (result) result.textContent = INBOX_SENTENCE;
    if (submitBtn) submitBtn.textContent = 'Saved to Inbox';
    contactForm.reset();
    growMessage();
  });
}

renderKeyPanels();
