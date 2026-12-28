// Kleen carbon payments mockup. Demo only: no network payment, no credit order, no real card data.
// Estimates come from the real Kleen engine in /src/estimator.js with the data files in /data/.
import { createEngine } from '/kleen/src/estimator.js';

const STORE_KEY = 'kleen.mockup.carbon.v1';
const PERIOD = 'December 2026';
const CHECKED = 'December 23, 2026';

// Sample saved results for the demo workspace. Inputs are demo data; CO2 comes from the engine.
const SAMPLE_ROWS = [
  { id: 'r1', name: 'GPT-5', providerLabel: 'OpenAI', model: 'gpt-5', provider: 'openai', inputTokens: 12000000, outputTokens: 34000000, date: '2026-12-03' },
  { id: 'r2', name: 'Claude Sonnet 4.5', providerLabel: 'Anthropic', model: 'claude-sonnet-4-5', provider: 'anthropic', inputTokens: 9000000, outputTokens: 26000000, date: '2026-12-09' },
  { id: 'r3', name: 'Gemini 2.5 Pro', providerLabel: 'Google', model: 'gemini-2.5-pro', provider: 'google', inputTokens: 15000000, outputTokens: 40000000, date: '2026-12-15' },
  { id: 'r4', name: 'GPT-4o mini', providerLabel: 'OpenRouter', model: 'gpt-4o-mini', provider: 'openrouter', inputTokens: 6000000, outputTokens: 18000000, date: '2026-12-21' },
];

// CNaught portfolios. Source: https://www.cnaught.com/portfolios, checked December 23, 2026.
const PORTFOLIOS = [
  {
    id: 'value', name: 'Value', rate: 12, recommended: false,
    funds: 'Avoided emissions only. Excludes all carbon removals to keep the price low.',
    mix: [['Technology-based reductions', 65], ['Nature-based reductions', 35]],
    quote: 'Maximizes affordability by solely supporting projects that avoid emissions.',
  },
  {
    id: 'impact-lite', name: 'Impact Lite', rate: 16, recommended: false,
    funds: 'Built on the Impact portfolio. Excludes technology-based removals that may not be delivered until the future.',
    mix: [['Technology-based reductions', 60], ['Nature-based reductions', 30], ['Nature-based removals', 10]],
    quote: 'A diversified mix for those who are more budget conscious.',
  },
  {
    id: 'impact', name: 'Impact', rate: 20, recommended: true,
    funds: 'The full mix of project categories, based on Oxford principles for carbon offsetting.',
    mix: [['Technology-based reductions', 60], ['Nature-based reductions', 29], ['Nature-based removals', 10], ['Technology-based removals', 1]],
    quote: 'CNaught\'s recommended portfolio for maximizing climate impact while minimizing risk.',
  },
];

const ENTRIES = [
  { id: 'carbon', label: 'Carbon page', chip: 'From the Carbon page', note: 'The Carbon page opens the ledger home. The Typical basis is preselected.' },
  { id: 'nav', label: 'Nav menu', chip: 'From the Carbon menu', note: 'The Carbon test batches card in the nav opens the same flow with the period estimate.' },
  { id: 'hero', label: 'Hero', chip: 'From the landing hero', note: 'The hero line "See your impact. Then offset it with verified carbon credits." opens the flow.' },
  { id: 'result', label: 'Calculator result', chip: 'From Calculator result r2', note: 'Passes result r2: Claude Sonnet 4.5 via Anthropic. The custom amount starts at 7 kg, rounded up from the 6.4 kg mid estimate.' },
  { id: 'wrapped', label: 'Wrapped 2026', chip: 'From Wrapped 2026', note: 'Passes the 2026 total from your saved results. In this demo the same four sample results make up that total, and the ledger period stays the sample period, December 2026.' },
];

const STEPS = ['Amount', 'Portfolio', 'Review', 'Pay'];
const PROC_BASE = ['Checking the demo card', 'Getting a price for', 'Placing the demo order', 'Writing the offset to the ledger'];
const ICON = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
};

let usage = null;
let state = null;
let timers = [];

/* ---------------------------------------------------------------- helpers */
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pfById = (id) => PORTFOLIOS.find((p) => p.id === id) || PORTFOLIOS[1];
const fmtKg = (v) => `${Number(v).toFixed(1)} kg`;
const fmtTonnes = (kg) => `${(kg / 1000).toFixed(3)} tonnes`;
const priceCents = (kg, pf) => Math.round((kg * pf.rate) / 10);
const usd = (cents) => `$${(cents / 100).toFixed(2)}`;
const exactUsd = (kg, pf) => `$${((kg * pf.rate) / 1000).toFixed(3)}`;

function fmtWhen(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return `${d.toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' })} UTC`;
}
function fmtWhenShort(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' }) + ' UTC';
}
function announce(text) {
  const el = $('live');
  if (!el) return;
  el.textContent = '';
  window.setTimeout(() => { el.textContent = text; }, 30);
}
function clearTimers() {
  for (const t of timers) window.clearTimeout(t);
  timers = [];
}
function addTimer(fn, ms) {
  const t = window.setTimeout(fn, ms);
  timers.push(t);
  return t;
}
function scrollTop() {
  window.scrollTo(0, 0);
}

/* ---------------------------------------------------------------- engine */
async function loadUsage() {
  const get = async (path) => {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Could not load ${path} (${res.status})`);
    return res.json();
  };
  const [areaProfile, routingMap, modelEnergy, usStates] = await Promise.all([
    get('/kleen/data/area-profile.json'),
    get('/kleen/data/routing-map.json'),
    get('/kleen/data/model-energy.json'),
    get('/kleen/data/us-states.json'),
  ]);
  const engine = createEngine({ areaProfile, routingMap, modelEnergy, usStates });
  const rows = SAMPLE_ROWS.map((r) => ({ model: r.model, provider: r.provider, inputTokens: r.inputTokens, outputTokens: r.outputTokens, date: r.date }));
  const month = engine.estimate(rows);
  const gramsToKg = (g) => ({ low: g.low / 1000, mid: g.mid / 1000, high: g.high / 1000 });
  const results = SAMPLE_ROWS.map((r) => {
    const one = engine.estimateOne({ model: r.model, provider: r.provider, inputTokens: r.inputTokens, outputTokens: r.outputTokens, date: r.date });
    return {
      id: r.id, name: r.name, providerLabel: r.providerLabel,
      co2: gramsToKg(one.co2G), confidence: one.confidence,
      inputTokens: r.inputTokens, outputTokens: r.outputTokens, date: r.date,
    };
  });
  const sourceIds = new Set();
  for (const entry of month.entries || []) for (const s of entry.sources || []) sourceIds.add(s);
  return {
    total: gramsToKg(month.totals.co2G),
    results,
    confidence: month.confidence || 'low',
    sourcesCount: sourceIds.size,
    tokens: SAMPLE_ROWS.reduce((n, r) => n + r.inputTokens + r.outputTokens, 0),
  };
}

const snapshotEstimate = () => ({ low: usage.total.low, mid: usage.total.mid, high: usage.total.high, period: PERIOD, source: 'Kleen engine estimate, 4 sample saved results' });

/* ---------------------------------------------------------------- ledgers */
function makeRecord(n, kg, pfId, iso, offsetBefore, newOrder) {
  const pf = pfById(pfId);
  const cents = priceCents(kg, pf);
  return {
    id: `demo-${n}`,
    receipt_no: `DEMO-RCPT-2026-${String(n).padStart(4, '0')}`,
    order_ref: `DEMO-ORD-2026-${String(n).padStart(4, '0')}`,
    created_at: iso,
    period: PERIOD,
    amount_kg: kg,
    portfolio: pf.id,
    price_per_tonne: pf.rate,
    price_cents: cents,
    cnaught_fee_cents: 0,
    kleen_fee_cents: 0,
    total_cents: cents,
    payment_method: 'Demo card ending 4242',
    email: 'demo@kleen.example',
    offset_before_kg: offsetBefore,
    offset_after_kg: offsetBefore + kg,
    cnaught_order_state: newOrder ? 'placed' : 'fulfilled',
    estimate_link: snapshotEstimate(),
  };
}
function presetLedgers() {
  const full = [makeRecord(1, 10, 'value', '2026-12-10T10:15:00Z', 0, false), makeRecord(2, 50, 'impact-lite', '2026-12-18T14:30:00Z', 10, false)];
  return { empty: [], partial: [full[0]], full };
}

/* ---------------------------------------------------------------- state */
function defaultState() {
  return {
    scenario: 'partial',
    screen: 'overview',
    entry: 'carbon',
    basis: 'mid',
    customRaw: '17',
    portfolio: 'impact-lite',
    payment: 'saved',
    outcome: 'approve',
    savedCard: { on: true, last4: '4242', exp: '12/30', name: 'Demo User' },
    saveCard: false,
    payForm: { name: 'Demo User', number: '4242 4242 4242 4242', exp: '12/30', cvc: '123', email: 'demo@kleen.example' },
    ledgers: presetLedgers(),
    receiptId: null,
    refocus: null,
    formError: null,
    procStep: 0,
    lastAttempt: null,
    runToken: 0,
  };
}
function hydrate(saved) {
  const s = defaultState();
  if (!saved || typeof saved !== 'object') return s;
  if (['empty', 'partial', 'full'].includes(saved.scenario)) s.scenario = saved.scenario;
  if (ENTRIES.some((e) => e.id === saved.entry)) s.entry = saved.entry;
  if (PORTFOLIOS.some((p) => p.id === saved.portfolio)) s.portfolio = saved.portfolio;
  if (saved.savedCard && typeof saved.savedCard === 'object' && typeof saved.savedCard.on === 'boolean') {
    s.savedCard = { on: saved.savedCard.on, last4: /^\d{4}$/.test(String(saved.savedCard.last4)) ? String(saved.savedCard.last4) : '4242', exp: '12/30', name: 'Demo User' };
  }
  if (saved.ledgers && typeof saved.ledgers === 'object') {
    for (const key of ['empty', 'partial', 'full']) {
      const list = saved.ledgers[key];
      if (Array.isArray(list) && list.every(validRecord)) s.ledgers[key] = list;
    }
  }
  return s;
}
function validRecord(r) {
  return r && typeof r === 'object' && typeof r.id === 'string' && typeof r.receipt_no === 'string' && Number.isFinite(r.amount_kg) && r.amount_kg >= 1 && PORTFOLIOS.some((p) => p.id === r.portfolio) && Number.isFinite(r.price_cents) && r.estimate_link && Number.isFinite(r.estimate_link.mid);
}
function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ scenario: state.scenario, entry: state.entry, portfolio: state.portfolio, savedCard: state.savedCard, ledgers: state.ledgers }));
  } catch (e) { /* storage blocked: the demo still works in memory */ }
}
function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

/* ---------------------------------------------------------------- ledger math */
const ledger = () => state.ledgers[state.scenario] || [];
const offsetTotal = () => ledger().reduce((n, r) => n + r.amount_kg, 0);
const remainingMid = () => Math.max(0, Math.ceil(usage.total.mid) - offsetTotal());
const remainingHigh = () => Math.max(0, Math.ceil(usage.total.high) - offsetTotal());
function periodStatus(offsetKg) {
  if (offsetKg <= 0) return 'none';
  if (offsetKg >= Math.ceil(usage.total.high)) return 'full-range';
  if (offsetKg >= Math.ceil(usage.total.mid)) return 'full-typical';
  return 'partial';
}
function statusLabel(status) {
  return { none: 'Not offset', partial: 'Partially offset', 'full-typical': 'Fully offset (typical)', 'full-range': 'Full range covered' }[status] || 'Not offset';
}
function statusPill(status, beforeUsage) {
  if (beforeUsage) return '<span class="pill pill-muted">No estimate yet</span>';
  const cls = status === 'partial' ? 'pill-accent' : status === 'none' ? 'pill-muted' : 'pill-mint';
  return `<span class="pill ${cls}">${esc(statusLabel(status))}</span>`;
}
/* ---------------------------------------------------------------- amount info */
function amountInfo() {
  const est = usage.total;
  const offset = offsetTotal();
  const tMid = Math.ceil(est.mid);
  const tHigh = Math.ceil(est.high);
  const remMid = Math.max(0, tMid - offset);
  const remHigh = Math.max(0, tHigh - offset);
  let kg = null;
  let err = null;
  if (state.basis === 'mid') {
    if (remMid <= 0) err = 'The Typical estimate for this period is already covered. Choose Cautious to cover the high estimate, or enter a custom amount.';
    else kg = remMid;
  } else if (state.basis === 'high') {
    if (remHigh <= 0) err = 'This period is fully offset, including the high estimate. Nothing left to offset.';
    else kg = remHigh;
  } else {
    const raw = String(state.customRaw == null ? '' : state.customRaw).trim();
    if (!/^\d+$/.test(raw)) err = 'Enter a whole number of kilograms. Minimum 1 kg.';
    else {
      const n = Number(raw);
      if (n < 1) err = 'The minimum order is 1 kg.';
      else if (remHigh <= 0) err = 'This period is fully offset, including the high estimate. Nothing left to offset.';
      else if (n > remHigh) err = `The most left to offset on this period is ${remHigh} kg.`;
      else kg = n;
    }
  }
  return { kg, err, offset, remMid, remHigh, targetMid: tMid, targetHigh: tHigh, est };
}
const entryById = (id) => ENTRIES.find((e) => e.id === id) || ENTRIES[0];

/* ---------------------------------------------------------------- shared view bits */
function demoBarHtml() {
  const opts = [['empty', 'Before any usage'], ['partial', 'Partial offset'], ['full', 'Fully offset']];
  return `<section class="demo-bar" aria-label="Demo controls">
    <div class="demo-copy"><span class="pill pill-mint">Demo</span><p>No payment is taken, no card is charged and no credit order is placed. Estimates come from the Kleen engine with sample usage. Prices come from CNaught.</p></div>
    <div class="demo-ctl">
      <span class="ctl-label" id="scenario-label">Period state</span>
      <div class="seg" role="group" aria-labelledby="scenario-label">
        ${opts.map(([id, label]) => `<button type="button" data-action="scenario" data-scenario="${id}" aria-pressed="${state.scenario === id}">${label}</button>`).join('')}
      </div>
      <button type="button" class="btn btn-quiet btn-sm" data-action="reset-demo">Reset demo</button>
    </div>
  </section>`;
}

function stepperHtml(current) {
  return `<ol class="stepper" aria-label="Checkout progress">
    ${STEPS.map((label, i) => {
      const n = i + 1;
      const cls = n < current ? 'is-done' : n === current ? 'is-current' : '';
      return `<li class="${cls}"${n === current ? ' aria-current="step"' : ''}><span class="step-k">Step ${n}</span><span class="step-v">${esc(label)}</span></li>`;
    }).join('')}
  </ol>`;
}

function backRowHtml() {
  return `<div class="back-row"><button type="button" class="btn btn-quiet btn-sm" data-action="go-overview">Back to Carbon overview</button></div>`;
}

function ledgerPanelHtml(recs) {
  const rows = recs.map((r) => {
    const when = fmtWhenShort(r.created_at);
    return `<li class="led-row">
      <div class="led-main">
        <div class="led-title">${r.amount_kg} kg · ${esc(pfById(r.portfolio).name)}</div>
        <div class="led-sub">${esc(when)} · ${esc(r.receipt_no)}</div>
      </div>
      <div class="led-sub">${r.cnaught_order_state === 'placed' ? 'Order placed (demo)' : 'Fulfilled (demo)'}</div>
      <div class="led-cost">${usd(r.total_cents)}</div>
      <div class="led-actions"><button type="button" class="btn btn-quiet btn-sm" data-action="view-receipt" data-id="${esc(r.id)}">View receipt</button></div>
    </li>`;
  }).join('');
  return `<section class="panel" aria-labelledby="ledger-title">
    <div class="panel-head"><h2 id="ledger-title">Offset ledger</h2><span class="pill pill-muted">Demo data</span></div>
    <p class="hint">Every offset is tied to the estimate it answers. The footprint estimate is never changed.</p>
    ${recs.length ? `<ul class="led-list mt12">${rows}</ul>` : '<div class="empty-box mt12"><h3>No offsets yet</h3><p>When an offset is recorded, it appears here with its receipt. The row links the offset to the estimate it answers.</p></div>'}
  </section>`;
}

function doorsPanelHtml() {
  const entry = entryById(state.entry);
  return `<section class="panel" aria-labelledby="doors-title">
    <div class="panel-head"><h2 id="doors-title">Start from a door</h2><span class="pill pill-muted">Entry points</span></div>
    <p class="hint">All doors open the same flow with a context. Pick one to see where it starts.</p>
    <div class="doors mt12" role="group" aria-label="Entry point">
      ${ENTRIES.map((e) => `<button type="button" class="door" data-action="door" data-entry="${e.id}" aria-pressed="${state.entry === e.id}">${esc(e.label)}</button>`).join('')}
    </div>
    <p class="hint door-note" id="door-note">${esc(entry.note)}</p>
  </section>`;
}

function nextLinkHtml() {
  return `<section class="panel"><div class="next-link">
    <div><h3>Next in the demo</h3><p>Connect an AI provider or a tool and see the connect, test and security steps in the Integrations mockup.</p></div>
    <a class="btn btn-secondary btn-sm" href="/kleen/mockups/integrations/">Open Integrations demo ${ICON.arrow}</a>
  </div></section>`;
}

/* ---------------------------------------------------------------- overview screen */
function overviewHtml() {
  const head = `<header class="ov-head">
    <p class="eyebrow"><span class="sq"></span>Carbon · Offset ledger</p>
    <h1 id="screen-title" tabindex="-1">Offset your estimated CO2</h1>
    <p class="lead">See what your AI use would take to offset, choose a CNaught portfolio, and follow the payment to a receipt. Offsets are optional and never change your footprint estimate.</p>
  </header>`;

  if (state.scenario === 'empty') {
    return `${head}${overviewEmptyHtml()}`;
  }

  const est = usage.total;
  const status = periodStatus(offsetTotal());
  const offset = offsetTotal();
  const tMid = Math.ceil(est.mid);
  const tHigh = Math.ceil(est.high);
  const remM = Math.max(0, tMid - offset);
  const remH = Math.max(0, tHigh - offset);
  const entry = entryById(state.entry);
  const pct = Math.min(100, Math.round((offset / tMid) * 100));
  const recs = ledger();

  const estPanel = `<section class="panel" aria-labelledby="est-title">
    <div class="panel-head"><div><p class="eyebrow" style="margin-bottom:6px"><span class="sq sq--mint"></span>${esc(PERIOD)}</p><h2 id="est-title">Your estimated CO2</h2></div><span class="pill pill-muted">Estimated</span></div>
    <div class="stat-big" title="Mid estimate">${esc(fmtKg(est.mid))}</div>
    <div class="stat-line"><span class="stat-range">Range ${esc(fmtKg(est.low))} to ${esc(fmtKg(est.high))}</span><span class="hint">mid estimate shown</span></div>
    <p class="stat-src">Source: Kleen engine estimate, summed from ${usage.results.length} sample saved results in ${esc(PERIOD)} (${usage.sourcesCount} sources). Confidence: ${esc(usage.confidence)}. <a href="/kleen/mockup/method/">Method</a></p>
    <div class="est-strip mt12" role="group" aria-label="CO2 estimate range">
      <div class="est-cell"><span class="est-k">Low</span><span class="est-v">${esc(fmtKg(est.low))}</span></div>
      <div class="est-cell is-mid"><span class="est-k">Mid</span><span class="est-v">${esc(fmtKg(est.mid))}</span></div>
      <div class="est-cell"><span class="est-k">High</span><span class="est-v">${esc(fmtKg(est.high))}</span></div>
    </div>
    <hr class="hr">
    <dl class="kv">
      <dt>Typical target</dt><dd class="mono">${tMid} kg (rounds up ${esc(fmtKg(est.mid))})</dd>
      <dt>Cautious target</dt><dd class="mono">${tHigh} kg (rounds up ${esc(fmtKg(est.high))})</dd>
      <dt>Sample usage</dt><dd>${usage.results.length} saved results · ${Number(usage.tokens).toLocaleString('en-US')} tokens</dd>
    </dl>
  </section>`;

  let primary;
  if (status === 'full-range') {
    primary = `<button type="button" class="btn btn-primary btn-lg btn-block" disabled aria-disabled="true">Fully offset for this period</button>
      <p class="cta-note">Nothing left to offset. This period is fully offset, including the high estimate. To offset more, wait for new usage in a new period. <button type="button" class="linkbtn" data-action="go-receipts">View receipts</button></p>`;
  } else if (status === 'full-typical') {
    primary = `<button type="button" class="btn btn-primary btn-lg btn-block" data-action="start-high">Cover the high estimate (${remH} kg)</button>
      <p class="cta-note">The Typical estimate is covered. ${remH} kg more covers the high estimate of ${esc(fmtKg(est.high))}.</p>`;
  } else if (entry.id === 'result') {
    primary = `<button type="button" class="btn btn-primary btn-lg btn-block" data-action="start-flow">Offset result r2</button>
      <p class="cta-note">Starts a custom amount for result r2. The offset is still recorded against ${esc(PERIOD)}.</p>`;
  } else if (status === 'partial') {
    primary = `<button type="button" class="btn btn-primary btn-lg btn-block" data-action="start-flow">${entry.id === 'wrapped' ? 'Offset my 2026 CO2' : `Offset remaining (${remM} kg)`}</button>
      <p class="cta-note">Adds ${remM} kg on the Typical basis. ${remH} kg would cover the high estimate. 1 kg minimum, whole kilograms only.</p>`;
  } else {
    primary = `<button type="button" class="btn btn-primary btn-lg btn-block" data-action="start-flow">${entry.id === 'wrapped' ? 'Offset my 2026 CO2' : 'Offset your CO2'}</button>
      <p class="cta-note">Opens the amount step with the Typical basis. 1 kg minimum, whole kilograms only.</p>`;
  }
  const secondary = status !== 'full-range' && entry.id !== 'result' && status !== 'full-typical'
    ? `<div class="act-row"><button type="button" class="btn btn-secondary btn-block" data-action="start-custom">Enter a custom amount</button></div>` : '';

  const statusPanel = `<section class="panel" aria-labelledby="status-title">
    <div class="panel-head"><h2 id="status-title">Offset status</h2>${statusPill(status, false)}</div>
    <div class="stat-line" style="margin-top:0"><span class="stat-range">${status === 'full-range' ? `${tHigh} kg of ${tHigh} kg cautious target` : `${offset} kg of ${tMid} kg typical target`}</span><span class="hint">${pct}%</span></div>
    <div class="meter" role="img" aria-label="${pct} percent of the typical target offset"><div class="meter-track"><span class="meter-fill${status === 'full-range' ? ' is-mint' : ''}" style="width:${pct}%"></span></div></div>
    <dl class="kv mt12">
      <dt>Offset to date</dt><dd class="mono">${offset} kg</dd>
      <dt>Remaining, Typical</dt><dd class="mono">${remM} kg</dd>
      <dt>Remaining, Cautious</dt><dd class="mono">${remH} kg</dd>
      <dt>Status</dt><dd>${esc(statusLabel(status))}${status === 'full-typical' ? `. High estimate not covered yet: ${remH} kg to go.` : ''}</dd>
    </dl>
    <hr class="hr">
    ${primary}
    ${secondary}
    <p class="cta-note">Offsets are one-off purchases. Buying one never changes your plan. The full range is covered only when offsets reach ${tHigh} kg.</p>
  </section>`;

  return `${head}
  <div class="ov-grid">
    <div class="ov-main">
      ${estPanel}
      ${ledgerPanelHtml(recs)}
    </div>
    <div class="ov-side">
      ${statusPanel}
      ${doorsPanelHtml()}
      ${nextLinkHtml()}
    </div>
  </div>`;
}

function overviewEmptyHtml() {
  const left = `<section class="panel" aria-labelledby="empty-est-title">
    <div class="panel-head"><h2 id="empty-est-title">Before any usage</h2><span class="pill pill-muted">No estimate</span></div>
    <div class="empty-box">
      <h3>No estimated CO2 yet</h3>
      <p>Run a calculation from a provider or enter tokens by hand. Offsets start from an estimate, never from zero. On Free you can estimate in the browser; carbon credits are on Trial and above.</p>
      <div class="act-row">
        <button type="button" class="btn btn-primary" data-action="load-sample">Load sample usage (demo)</button>
        <a class="btn btn-secondary" href="/kleen/">Open the calculator</a>
      </div>
      <p class="hint mt12">In the app, "Run a calculation" opens the calculator. This demo button loads four sample saved results so you can see the flow.</p>
    </div>
  </section>
  <section class="panel" aria-labelledby="empty-ledger-title">
    <div class="panel-head"><h2 id="empty-ledger-title">Offset ledger</h2><span class="pill pill-muted">Empty</span></div>
    <p class="hint">No offsets yet. When you offset, each record is tied to the estimate it answers and to its receipt.</p>
  </section>`;
  const right = `<section class="panel" aria-labelledby="empty-status-title">
    <div class="panel-head"><h2 id="empty-status-title">Offset status</h2><span class="pill pill-muted">Nothing to offset yet</span></div>
    <button type="button" class="btn btn-primary btn-lg btn-block" disabled aria-disabled="true">Offset your CO2</button>
    <p class="cta-note">There is nothing to offset until a calculation is saved. Your footprint starts at zero because nothing has been counted yet, not because your use has no impact.</p>
  </section>
  ${doorsPanelHtml()}
  ${nextLinkHtml()}`;
  return `<div class="ov-grid"><div class="ov-main">${left}</div><div class="ov-side">${right}</div></div>`;
}

/* ---------------------------------------------------------------- flow head */
function flowHeadHtml(step, title, lead) {
  return `${backRowHtml()}
  ${stepperHtml(step)}
  <div class="flow-head"><div>
    <p class="eyebrow"><span class="sq"></span>Step ${step} of 4</p>
    <h2 id="screen-title" tabindex="-1">${esc(title)}</h2>
    <p class="lead">${lead}</p>
  </div></div>`;
}

function basisLine(info) {
  if (state.basis === 'mid') return `Typical (mid): ${info.targetMid} kg target, rounded up from ${fmtKg(usage.total.mid)} mid.`;
  if (state.basis === 'high') return `Cautious (high): ${info.targetHigh} kg target, rounded up from ${fmtKg(usage.total.high)} high.`;
  return `Custom amount: ${info.kg} kg entered by hand.`;
}

/* ---------------------------------------------------------------- step 1: amount */
function amountHtml() {
  const info = amountInfo();
  const entry = entryById(state.entry);
  const est = usage.total;
  const isResult = entry.id === 'result';
  const ctxEst = isResult ? usage.results[1].co2 : est;
  const ctxBase = `Source: Kleen engine estimate, summed from ${usage.results.length} sample saved results in ${esc(PERIOD)}. Confidence: ${esc(usage.confidence)}.`;
  const ctxSource = isResult
    ? `Source: Kleen engine estimate for result r2 (${esc(usage.results[1].name)}, ${esc(usage.results[1].providerLabel)}). Confidence: ${esc(usage.results[1].confidence)}.`
    : entry.id === 'wrapped'
      ? `${ctxBase} The Wrapped door passes the 2026 total; in this demo the ledger keeps the sample period, ${esc(PERIOD)}.`
      : ctxBase;
  const coveredMid = info.remMid <= 0;
  const coveredHigh = info.remHigh <= 0;
  const after = info.kg ? info.offset + info.kg : info.offset;
  const statusAfter = periodStatus(after);

  const opt = (value, title, priceText, desc, disabled, extra = '') => {
    const id = `basis-${value}`;
    const sel = state.basis === value;
    return `<label class="opt ${sel ? 'is-selected' : ''} ${disabled ? 'is-disabled' : ''}" for="${id}" data-opt="basis" data-value="${value}">
      <input type="radio" id="${id}" name="basis" value="${value}" ${sel ? 'checked' : ''} ${disabled ? 'disabled' : ''}>
      <span class="opt-body">
        <span class="opt-top"><span class="opt-title">${esc(title)} ${extra}</span><span class="opt-price">${esc(priceText)}</span></span>
        <span class="opt-desc">${esc(desc)}</span>
      </span>
    </label>`;
  };

  const main = `<section class="panel" aria-label="Amount to offset">
    <div class="ctx-chip">Context <strong>${esc(entry.chip)}</strong></div>
    <div class="est-strip" role="group" aria-label="CO2 estimate for this context">
      <div class="est-cell"><span class="est-k">Low</span><span class="est-v">${esc(fmtKg(ctxEst.low))}</span></div>
      <div class="est-cell is-mid"><span class="est-k">Mid</span><span class="est-v">${esc(fmtKg(ctxEst.mid))}</span></div>
      <div class="est-cell"><span class="est-k">High</span><span class="est-v">${esc(fmtKg(ctxEst.high))}</span></div>
    </div>
    <p class="src mt8">${ctxSource} <a href="/kleen/mockup/method/">Method</a></p>
    ${isResult ? '<p class="hint mt8">Result r2 sets the suggested custom amount: 7 kg, rounded up from its 6.4 kg mid estimate. Offsets are recorded against December 2026.</p>' : ''}

    <div class="field-block field-top">
      <p class="block-title" id="basis-est-label">Offset my estimated CO2 for this period</p>
      <div class="opt-stack" role="radiogroup" aria-labelledby="basis-est-label">
        ${opt('mid', 'Typical (mid)', coveredMid ? 'Covered' : `${info.remMid} kg to add`, coveredMid ? 'Covered by your offsets already. Choose Cautious to cover the high estimate, or enter a custom amount.' : `Rounds up ${fmtKg(est.mid)} to ${info.targetMid} kg. Answers the mid estimate.`, coveredMid, coveredMid ? '' : '<span class="badge-rec">Recommended</span>')}
        ${opt('high', 'Cautious (high)', coveredHigh ? 'Covered' : `${info.remHigh} kg to add`, coveredHigh ? 'Covered by your offsets already.' : `Rounds up ${fmtKg(est.high)} to ${info.targetHigh} kg. Covers the full range.`, coveredHigh)}
      </div>
    </div>

    <div class="field-block">
      <p class="block-title" id="basis-custom-label">Or enter an amount in kg</p>
      <div class="opt-stack" role="radiogroup" aria-labelledby="basis-custom-label">
        ${opt('custom', 'Custom amount', '1 kg minimum', `Whole kilograms only. Up to ${info.remHigh} kg left on this period.`, coveredHigh)}
      </div>
      <div class="qty-row mt12">
        <button type="button" class="btn btn-secondary btn-icon" data-action="qty-minus" aria-label="Decrease by 1 kg" ${coveredHigh ? 'disabled' : ''}>-</button>
        <input class="input mono qty-input" id="custom-kg" type="number" inputmode="numeric" min="1" max="${info.remHigh}" step="1" value="${esc(state.customRaw)}" aria-label="Amount in kilograms" aria-describedby="amount-err custom-hint" ${coveredHigh ? 'disabled' : ''}>
        <button type="button" class="btn btn-secondary btn-icon" data-action="qty-plus" aria-label="Increase by 1 kg" ${coveredHigh ? 'disabled' : ''}>+</button>
        <span class="qty-unit">kg</span>
        <div class="quick-row">
          ${info.remMid > 0 ? `<button type="button" class="btn btn-secondary btn-sm" data-action="quick" data-kg="${info.remMid}">Use remaining Typical (${info.remMid} kg)</button>` : ''}
          ${info.remHigh > 0 ? `<button type="button" class="btn btn-secondary btn-sm" data-action="quick" data-kg="${info.remHigh}">Use remaining Cautious (${info.remHigh} kg)</button>` : ''}
        </div>
      </div>
      <p class="hint" id="custom-hint">Minimum 1 kg. 1 kg = 0.001 tonnes. 1,000 kg = 1 tonne = 1 credit.</p>
      <p class="inline-error" id="amount-err" role="alert" ${info.err ? '' : 'hidden'}>${esc(info.err || '')}</p>
    </div>

    <ul class="rules-list">
      <li>Targets round up the estimate to the next whole kg because CNaught orders use whole kilograms.</li>
      <li>Offsets are optional. They never change your footprint estimate or your plan.</li>
      <li>Already offset: ${info.offset} kg. Remaining: ${info.remMid} kg Typical, ${info.remHigh} kg Cautious.</li>
    </ul>
  </section>`;

  const side = `<aside class="panel sum-panel" aria-label="Your selection">
    <div class="panel-head"><h2>Your selection</h2><span class="pill pill-muted">Demo</span></div>
    <ul class="sum-list">
      <li><span class="k">Amount</span><span class="v" id="sum-amount">${info.kg ? `${info.kg} kg` : 'Not set'}</span></li>
      <li><span class="k">In tonnes</span><span class="v" id="sum-tonnes">${info.kg ? fmtTonnes(info.kg) : 'n/a'}</span></li>
      <li><span class="k">Offset before</span><span class="v">${info.offset} kg</span></li>
      <li><span class="k">Offset after</span><span class="v" id="sum-after">${after} kg</span></li>
      <li><span class="k">Status after</span><span class="v" id="sum-status">${esc(info.kg ? statusLabel(statusAfter) : 'n/a')}</span></li>
    </ul>
    <p class="hint sum-note">The ledger records this offset against ${esc(PERIOD)}. Your footprint estimate stays the same.</p>
    <div class="act-row">
      <button type="button" class="btn btn-primary btn-block" id="amount-continue" data-action="to-portfolio" ${info.kg ? '' : 'disabled'}>Continue to portfolio</button>
    </div>
    <div class="act-row"><button type="button" class="btn btn-quiet btn-block" data-action="go-overview">Back to Carbon overview</button></div>
  </aside>`;

  return `${flowHeadHtml(1, 'Choose how much to offset', 'Use your estimated CO2 for the period, or enter a whole number of kilograms. The minimum order is 1 kg.')}
  <div class="flow-grid"><div class="stack">${main}</div><div class="stack">${side}</div></div>`;
}

function updateAmountUI() {
  if (state.screen !== 'amount') return;
  const info = amountInfo();
  const after = info.kg ? info.offset + info.kg : info.offset;
  const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
  set('sum-amount', info.kg ? `${info.kg} kg` : 'Not set');
  set('sum-tonnes', info.kg ? fmtTonnes(info.kg) : 'n/a');
  set('sum-after', `${after} kg`);
  set('sum-status', info.kg ? statusLabel(periodStatus(after)) : 'n/a');
  const errEl = $('amount-err');
  if (errEl) { errEl.textContent = info.err || ''; errEl.hidden = !info.err; }
  const cont = $('amount-continue');
  if (cont) { cont.disabled = !info.kg; cont.setAttribute('aria-disabled', info.kg ? 'false' : 'true'); }
  document.querySelectorAll('input[name="basis"]').forEach((r) => { if (!r.disabled) r.checked = r.value === state.basis; });
  document.querySelectorAll('[data-opt="basis"]').forEach((el) => el.classList.toggle('is-selected', el.dataset.value === state.basis));
}

/* ---------------------------------------------------------------- step 2: portfolio */
function portfolioHtml() {
  const info = amountInfo();
  const head = flowHeadHtml(2, 'Choose a portfolio', 'Three CNaught portfolios. The price is flat per tonne and CNaught charges no platform fee. The range on an estimate does not apply to the price.');
  if (!info.kg) return `${head}<section class="panel"><h2>Amount not set</h2><p class="hint mt8">Go back to the amount step and choose a valid amount.</p><div class="act-row"><button type="button" class="btn btn-primary" data-action="edit-amount">Back to amount</button></div></section>`;
  const pf = pfById(state.portfolio);
  const cents = priceCents(info.kg, pf);

  const cards = PORTFOLIOS.map((p) => {
    const sel = state.portfolio === p.id;
    const cost = priceCents(info.kg, p);
    return `<label class="opt ${sel ? 'is-selected' : ''}" for="pf-${p.id}" data-opt="portfolio" data-value="${p.id}">
      <input type="radio" id="pf-${p.id}" name="portfolio" value="${p.id}" ${sel ? 'checked' : ''}>
      <span class="opt-body">
        <span class="opt-top"><span class="opt-title">${esc(p.name)} ${p.recommended ? '<span class="badge-rec">Recommended</span>' : ''}</span><span class="opt-price">$${p.rate} per tonne</span></span>
        <span class="opt-desc">${esc(p.funds)}</span>
        <span class="opt-desc">${esc(p.quote)}</span>
        <span class="opt-list" role="list" aria-label="What ${esc(p.name)} funds">${p.mix.map(([label, pct]) => `<span class="opt-row" role="listitem"><span>${esc(label)}</span><span>${pct}%</span></span>`).join('')}</span>
        <span class="opt-foot"><span class="cost">Cost for ${info.kg} kg: ${usd(cost)}</span><span class="src">Flat rate per tonne. No price range. Source: cnaught.com/portfolios, checked ${CHECKED}.</span></span>
      </span>
    </label>`;
  }).join('');

  const main = `<section class="panel" aria-label="CNaught portfolios">
    <div class="panel-head"><h2>Portfolio</h2><span class="pill pill-muted">${info.kg} kg selected</span></div>
    <div class="opt-stack" role="radiogroup" aria-label="Portfolio">${cards}</div>
    <hr class="hr">
    <p class="hint"><strong>Fees:</strong> CNaught charges no platform or transaction fees (cnaught.com/pricing). Kleen adds no fee in this demo (proposal). Payment processing cost and tax are not modeled until a processor is chosen.</p>
    <p class="hint mt8"><strong>Before you pay:</strong> the final price is confirmed by a CNaught quote (POST /quotes). If the quote differs from this estimate, you will see the new price and confirm it before any charge.</p>
    <p class="hint mt8"><strong>Backup provider:</strong> Carbonmark is the planned backup. If CNaught is unavailable, checkout pauses and nothing is charged. Kleen does not switch providers silently.</p>
  </section>`;

  const side = `<aside class="panel sum-panel" aria-label="Your selection">
    <div class="panel-head"><h2>Your selection</h2><span class="pill pill-muted">Demo</span></div>
    <ul class="sum-list">
      <li><span class="k">Amount</span><span class="v">${info.kg} kg</span></li>
      <li><span class="k">Portfolio</span><span class="v">${esc(pf.name)}</span></li>
      <li><span class="k">Price</span><span class="v">$${pf.rate} per tonne</span></li>
      <li><span class="k">Credits subtotal</span><span class="v">${usd(cents)}</span></li>
      <li><span class="k">Fees</span><span class="v">$0.00</span></li>
      <li class="is-total"><span class="k">Estimated total</span><span class="v">${usd(cents)}</span></li>
    </ul>
    <p class="hint sum-note">Estimate from the CNaught rate card. The final price comes from a CNaught quote before payment.</p>
    <div class="act-row"><button type="button" class="btn btn-primary btn-block" data-action="to-review">Continue to review</button></div>
    <div class="act-row"><button type="button" class="btn btn-quiet btn-block" data-action="edit-amount">Back to amount</button></div>
  </aside>`;
  return `${head}<div class="flow-grid"><div class="stack">${main}</div><div class="stack">${side}</div></div>`;
}

/* ---------------------------------------------------------------- step 3: review */
function reviewHtml() {
  const info = amountInfo();
  const head = flowHeadHtml(3, 'Review your offset', 'Check the amount, the portfolio and the fees before you go to the demo checkout. Nothing is charged on this screen.');
  if (!info.kg) return `${head}<section class="panel"><h2>Amount not set</h2><p class="hint mt8">Go back to the amount step and choose a valid amount.</p><div class="act-row"><button type="button" class="btn btn-primary" data-action="edit-amount">Back to amount</button></div></section>`;
  const pf = pfById(state.portfolio);
  const cents = priceCents(info.kg, pf);
  const after = info.offset + info.kg;
  const stAfter = periodStatus(after);
  const highLeft = Math.max(0, Math.ceil(usage.total.high) - after);
  const ledgerPreview = `<p>Offset before: <strong>${info.offset} kg</strong>. Add: <strong>${info.kg} kg</strong>. Offset after: <strong>${after} kg</strong>.</p>
    <p>Mid estimate: <strong>${esc(fmtKg(usage.total.mid))}</strong>. Result: <strong class="mint">${esc(statusLabel(stAfter))}</strong>.</p>
    <p>High estimate: <strong>${esc(fmtKg(usage.total.high))}</strong>. ${stAfter === 'full-range' ? 'The full range is covered.' : `${highLeft} kg not covered yet.`}</p>`;

  const main = `<section class="panel" aria-label="Order summary">
    <div class="panel-head"><h2>Order summary</h2>
      <div class="rowline">
        <button type="button" class="btn btn-quiet btn-sm" data-action="edit-amount">Edit amount</button>
        <button type="button" class="btn btn-quiet btn-sm" data-action="edit-portfolio">Edit portfolio</button>
      </div>
    </div>
    <ul class="review-list">
      <li><span class="k">Offset amount<span class="sub">${esc(fmtTonnes(info.kg))} · ${esc(basisLine(info))} · Period ${esc(PERIOD)}</span></span><span class="v">${info.kg} kg</span></li>
      <li><span class="k">What it answers<span class="sub">Estimated CO2 for ${esc(PERIOD)}. Source: Kleen engine estimate, ${usage.results.length} sample saved results.</span></span><span class="v">${esc(fmtKg(usage.total.mid))} mid</span></li>
      <li><span class="k">Portfolio<span class="sub">${esc(pf.funds)}</span></span><span class="v">${esc(pf.name)} · $${pf.rate}/t</span></li>
      <li><span class="k">Credits subtotal<span class="sub">${info.kg} kg × $${pf.rate} ÷ 1,000 = ${exactUsd(info.kg, pf)}, rounded to the cent. Source: cnaught.com/portfolios, checked ${CHECKED}.</span></span><span class="v">${usd(cents)}</span></li>
      <li><span class="k">CNaught platform fee<span class="sub">No platform or transaction fees. Source: cnaught.com/pricing.</span></span><span class="v">$0.00</span></li>
      <li><span class="k">Kleen fee<span class="sub">Proposal: Kleen adds no fee in this demo.</span></span><span class="v">$0.00</span></li>
      <li class="is-total"><span class="k">Total due today<span class="sub">Processing cost and tax are not modeled until a processor is chosen.</span></span><span class="v">${usd(cents)}</span></li>
    </ul>
  </section>
  <section class="panel" aria-labelledby="preview-title">
    <div class="panel-head"><h2 id="preview-title">Ledger preview</h2><span class="pill pill-muted">Before payment</span></div>
    <div class="ledger-preview">${ledgerPreview}</div>
    <p class="hint mt8">The ledger records the offset against ${esc(PERIOD)} only after a successful demo payment. The footprint estimate is unchanged.</p>
  </section>
  <section class="panel" aria-labelledby="how-title">
    <div class="panel-head"><h2 id="how-title">What happens when you pay</h2><span class="pill pill-muted">Production flow</span></div>
    <ol class="how-list">
      <li>The payment processor authorizes your card. In this demo no real card is charged.</li>
      <li>Kleen's server asks CNaught for a quote for ${info.kg} kg of ${esc(pf.name)}.</li>
      <li>Kleen's server places the order with POST /orders and an Idempotency-Key.</li>
      <li>CNaught moves the order from placed to fulfilled and retires the credits.</li>
      <li>The offset is written to your ledger against ${esc(PERIOD)}.</li>
      <li>Your receipt shows the order number and the certificate links from CNaught.</li>
    </ol>
    <p class="hint mt12">Steps 2 to 6 happen on Kleen's server in production. This demo stops before any server call.</p>
  </section>`;

  const side = `<aside class="panel sum-panel" aria-label="Total">
    <div class="panel-head"><h2>Total due today</h2><span class="pill pill-muted">Demo</span></div>
    <ul class="sum-list">
      <li><span class="k">${info.kg} kg of ${esc(pf.name)}</span><span class="v">${usd(cents)}</span></li>
      <li><span class="k">CNaught platform fee</span><span class="v">$0.00</span></li>
      <li><span class="k">Kleen fee</span><span class="v">$0.00</span></li>
      <li class="is-total"><span class="k">Total</span><span class="v">${usd(cents)}</span></li>
    </ul>
    <p class="hint sum-note">The next step is a demo checkout. Use only the demo card details shown there.</p>
    <div class="act-row"><button type="button" class="btn btn-primary btn-block" data-action="to-pay">Continue to payment</button></div>
    <div class="act-row"><button type="button" class="btn btn-quiet btn-block" data-action="edit-portfolio">Back to portfolio</button></div>
  </aside>`;
  return `${head}<div class="flow-grid"><div class="stack">${main}</div><div class="stack">${side}</div></div>`;
}

/* ---------------------------------------------------------------- step 4: payment */
function payHtml() {
  const info = amountInfo();
  const head = flowHeadHtml(4, 'Payment', 'Demo checkout. Use only the demo card details shown here. No real payment is taken and no card data is sent.');
  if (!info.kg) return `${head}<section class="panel"><h2>Amount not set</h2><p class="hint mt8">Go back to the amount step and choose a valid amount.</p><div class="act-row"><button type="button" class="btn btn-primary" data-action="edit-amount">Back to amount</button></div></section>`;
  const pf = pfById(state.portfolio);
  const cents = priceCents(info.kg, pf);
  const hasSaved = state.savedCard.on;
  const method = hasSaved ? state.payment : 'new';
  if (method !== state.payment) state.payment = method;
  const f = state.payForm;
  const err = state.formError;
  const invalid = (field) => (err && err.field === field ? ' aria-invalid="true"' : '');

  const savedOpt = hasSaved ? `<label class="opt ${method === 'saved' ? 'is-selected' : ''}" for="pay-saved" data-opt="payment" data-value="saved">
      <input type="radio" id="pay-saved" name="payment" value="saved" ${method === 'saved' ? 'checked' : ''}>
      <span class="opt-body">
        <span class="opt-top"><span class="opt-title">Saved card</span><span class="opt-price">Demo card</span></span>
        <span class="opt-desc"><span class="card-face">Visa ending ${esc(state.savedCard.last4)} · expires ${esc(state.savedCard.exp)} · ${esc(state.savedCard.name)}</span> <span class="demo-flag">Demo</span></span>
      </span>
    </label>` : '';
  const newOpt = `<label class="opt ${method === 'new' ? 'is-selected' : ''}" for="pay-new" data-opt="payment" data-value="new">
      <input type="radio" id="pay-new" name="payment" value="new" ${method === 'new' ? 'checked' : ''}>
      <span class="opt-body">
        <span class="opt-top"><span class="opt-title">New card</span><span class="opt-price">Demo card</span></span>
        <span class="opt-desc">Prefilled with clearly fake demo details. Do not enter a real card.</span>
      </span>
    </label>`;

  const formHtml = method === 'new' ? `
    <div class="pay-form">
      <div class="noticebox"><p><strong>Demo checkout.</strong> Do not enter real card details. No card is charged, no card data is sent, and nothing is stored on a server. The demo card number is a public test number, not a real card.</p></div>
      ${err ? `<p class="inline-error" id="pay-form-error" role="alert">${esc(err.msg)}</p>` : ''}
      <div class="pay-grid">
        <label class="field span2"><span class="field-label">Name on card</span><input class="input" id="card-name" type="text" autocomplete="off" spellcheck="false" value="${esc(f.name)}"${invalid('card-name')}></label>
        <label class="field span2"><span class="field-label">Card number (demo)</span><input class="input mono" id="card-number" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" value="${esc(f.number)}" aria-describedby="card-number-hint"${invalid('card-number')}></label>
        <span class="hint span2" id="card-number-hint" style="margin-top:-6px">4242 4242 4242 4242 is a standard test number. Any 16 digits work in this demo. To simulate a decline, choose Decline under Demo payment result (production uses test card 4000 0000 0000 0002).</span>
        <label class="field"><span class="field-label">Expiry (MM/YY)</span><input class="input mono" id="card-exp" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" value="${esc(f.exp)}"${invalid('card-exp')}></label>
        <label class="field"><span class="field-label">CVC</span><input class="input mono" id="card-cvc" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" value="${esc(f.cvc)}"${invalid('card-cvc')}></label>
        <label class="field span2"><span class="field-label">Billing email (demo)</span><input class="input" id="card-email" type="email" autocomplete="off" spellcheck="false" value="${esc(f.email)}"${invalid('card-email')}></label>
      </div>
      <label class="check-line"><input type="checkbox" id="save-card" ${state.saveCard ? 'checked' : ''}><span>Save this card for next time (demo). Stored in this browser only.</span></label>
    </div>`
    : `<div class="pay-form"><div class="noticebox"><p><strong>Saved demo card.</strong> Using Visa ending ${esc(state.savedCard.last4)}, expires ${esc(state.savedCard.exp)}. No new card details are needed. No real card exists and no charge is made.</p></div></div>`;

  const main = `<section class="panel" aria-label="Payment method">
    <div class="panel-head"><h2>Payment method</h2><span class="pill pill-mint">Demo only</span></div>
    <div class="opt-stack" role="radiogroup" aria-label="Payment method">${savedOpt}${newOpt}</div>
    ${formHtml}
    <div class="field-block">
      <p class="block-title" id="outcome-label">Demo payment result</p>
      <div class="demo-result">
        <div class="seg" role="group" aria-labelledby="outcome-label">
          <button type="button" data-action="outcome" data-outcome="approve" aria-pressed="${state.outcome === 'approve'}">Approve</button>
          <button type="button" data-action="outcome" data-outcome="decline" aria-pressed="${state.outcome === 'decline'}">Decline</button>
        </div>
        <span class="hint">Approve: the demo card succeeds. Decline: the demo gateway declines the payment. No real gateway is called.</span>
      </div>
    </div>
  </section>`;

  const side = `<aside class="panel sum-panel" aria-label="Order total">
    <div class="panel-head"><h2>Order total</h2><span class="pill pill-muted">Demo</span></div>
    <ul class="sum-list">
      <li><span class="k">${info.kg} kg of ${esc(pf.name)}</span><span class="v">${usd(cents)}</span></li>
      <li><span class="k">CNaught platform fee</span><span class="v">$0.00</span></li>
      <li><span class="k">Kleen fee</span><span class="v">$0.00</span></li>
      <li class="is-total"><span class="k">Total due</span><span class="v">${usd(cents)}</span></li>
    </ul>
    <p class="hint sum-note">Paying here runs a demo only. No card is charged and no order is placed with CNaught.</p>
    <div class="act-row"><button type="button" class="btn btn-primary btn-lg btn-block" id="pay-btn" data-action="pay">Pay ${usd(cents)} (demo)</button></div>
    <div class="act-row"><button type="button" class="btn btn-quiet btn-block" data-action="edit-review">Back to review</button></div>
  </aside>`;
  return `${head}<div class="flow-grid"><div class="stack">${main}</div><div class="stack">${side}</div></div>`;
}

/* ---------------------------------------------------------------- processing */
function procStepLabel(i) {
  const a = state.lastAttempt || { kg: 0, pfId: state.portfolio };
  if (i === 1) return `${PROC_BASE[1]} ${a.kg} kg of ${pfById(a.pfId).name}`;
  return PROC_BASE[i];
}
function processingHtml() {
  const a = state.lastAttempt || { kg: 0, pfId: state.portfolio, cents: 0 };
  const pf = pfById(a.pfId);
  const head = flowHeadHtml(4, 'Processing your demo payment', 'This is a demo. No card is charged and no order is sent to CNaught.');
  const list = PROC_BASE.map((_, i) => {
    const cls = i < state.procStep ? 'is-done' : i === state.procStep ? 'is-active' : '';
    const stateText = i < state.procStep ? 'Done' : i === state.procStep ? 'In progress' : 'Waiting';
    return `<li class="${cls}"><span class="dot" aria-hidden="true"></span><span>${esc(procStepLabel(i))} <span class="sr-only">(${stateText})</span></span></li>`;
  }).join('');
  const main = `<section class="panel" aria-label="Processing">
    <div class="panel-head"><h2>Demo payment in progress</h2><span class="pill pill-accent">Processing</span></div>
    <ul class="proc-list" aria-label="Demo steps">${list}</ul>
    <p class="hint proc-note">Demo only. No card is charged and no order is sent. This takes about two seconds so you can see the processing state.</p>
  </section>`;
  const side = `<aside class="panel sum-panel" aria-label="Order total">
    <div class="panel-head"><h2>Order total</h2><span class="pill pill-accent">Processing</span></div>
    <ul class="sum-list">
      <li><span class="k">${a.kg} kg of ${esc(pf.name)}</span><span class="v">${usd(a.cents)}</span></li>
      <li><span class="k">Fees</span><span class="v">$0.00</span></li>
      <li class="is-total"><span class="k">Total due</span><span class="v">${usd(a.cents)}</span></li>
    </ul>
    <p class="hint sum-note">The cart is locked while this demo runs. A second click on Pay does nothing.</p>
  </aside>`;
  return `${head}<div class="flow-grid"><div class="stack">${main}</div><div class="stack">${side}</div></div>`;
}

/* ---------------------------------------------------------------- failed */
function failedHtml() {
  const a = state.lastAttempt || { kg: 0, pfId: state.portfolio, cents: 0 };
  const pf = pfById(a.pfId);
  const head = flowHeadHtml(4, 'Payment failed', 'The demo payment was declined. Nothing was charged and nothing was recorded.');
  const main = `<section class="panel" aria-label="Payment failed">
    <div class="panel-head"><h2>Demo payment declined</h2><span class="pill pill-danger">Not charged</span></div>
    <div class="errbox" role="alert">
      <h3>Payment failed</h3>
      <p>The demo gateway declined the payment. No charge was made and no credits were ordered. Your ledger is unchanged.</p>
      <p class="mt8"><strong>What happened:</strong> demo decline (declined by issuer). The Decline control uses test card 4000 0000 0000 0002 in production docs, and this demo simulates that decline.</p>
      <p class="mt8"><strong>How to fix:</strong></p>
      <ol>
        <li>Set Demo payment result to Approve, or use the demo approval card 4242 4242 4242 4242.</li>
        <li>Check that the expiry is 12/30 and the CVC is 123 if you entered a new demo card.</li>
        <li>Try again. The cart and the amount are kept.</li>
      </ol>
    </div>
    <div class="act-row">
      <button type="button" class="btn btn-primary" data-action="pay-retry-approve">Use demo approval card and try again</button>
      <button type="button" class="btn btn-secondary" data-action="pay-retry">Back to payment</button>
    </div>
    <p class="hint mt12">In production a card can be declined by the issuer, for insufficient funds, or by a failed authentication check. Kleen would show the processor's reason and would not place a CNaught order.</p>
  </section>`;
  const side = `<aside class="panel sum-panel" aria-label="Order total">
    <div class="panel-head"><h2>Order total</h2><span class="pill pill-danger">Not charged</span></div>
    <ul class="sum-list">
      <li><span class="k">${a.kg} kg of ${esc(pf.name)}</span><span class="v">${usd(a.cents)}</span></li>
      <li><span class="k">Charged</span><span class="v">$0.00</span></li>
      <li class="is-total"><span class="k">Still due on retry</span><span class="v">${usd(a.cents)}</span></li>
    </ul>
    <p class="hint sum-note">No receipt was created. No ledger entry was added. The cart is intact.</p>
    <div class="act-row"><button type="button" class="btn btn-quiet btn-block" data-action="go-overview">Back to Carbon overview</button></div>
  </aside>`;
  return `${head}<div class="flow-grid"><div class="stack">${main}</div><div class="stack">${side}</div></div>`;
}

/* ---------------------------------------------------------------- success and receipt */
function receiptScreenHtml(isNew) {
  const recs = ledger();
  const rec = recs.find((r) => r.id === state.receiptId) || null;
  if (!rec) return overviewHtml();
  const est = rec.estimate_link || usage.total;
  const pf = pfById(rec.portfolio);
  const after = rec.offset_after_kg;
  const before = rec.offset_before_kg;
  const tMid = Math.ceil(est.mid);
  const tHigh = Math.ceil(est.high);
  const statusAfter = periodStatus(after);
  const remM = Math.max(0, tMid - after);
  const remH = Math.max(0, tHigh - after);
  const isPlaced = rec.cnaught_order_state === 'placed';
  const rangeNote = (() => {
    if (after >= tHigh) return `Mid estimate ${fmtKg(est.mid)} and high estimate ${fmtKg(est.high)} are covered by ${after} kg of offsets.`;
    if (after >= tMid) return `Mid estimate ${fmtKg(est.mid)} is covered by ${after} kg of offsets. High estimate ${fmtKg(est.high)} is ${remH} kg away.`;
    return `${after} kg offset against a mid estimate of ${fmtKg(est.mid)}. ${remM} kg more covers the mid estimate; ${remH} kg more covers the high estimate.`;
  })();

  const header = `<header class="success-head">
    <p class="eyebrow"><span class="sq"></span>${isNew ? 'Confirmation' : 'Carbon · Receipt'}</p>
    <h1 id="screen-title" tabindex="-1">${isNew ? 'Offset recorded' : `Receipt ${esc(rec.receipt_no)}`}</h1>
    <div class="rowline mt8">${statusPill(statusAfter, false)}<span class="hint">${isNew ? 'Demo payment complete. No payment was taken.' : 'Demo receipt from the ledger. No payment was taken.'}</span></div>
    <p class="lead">${esc(rangeNote)}</p>
  </header>`;

  const receiptPanel = `<section class="doc" aria-labelledby="receipt-title">
    <div class="doc-head">
      <div><p class="doc-kicker">Demo receipt</p><h2 id="receipt-title">${isNew ? 'Payment receipt' : 'Offset receipt'}</h2><p class="doc-id">${esc(rec.receipt_no)}</p></div>
      <span class="doc-mark"><span class="mark" aria-hidden="true"></span>Kleen <span class="demo-flag">Demo</span></span>
    </div>
    <ul class="doc-rows">
      <li><span class="k">Date</span><span class="v">${esc(fmtWhen(rec.created_at))}</span></li>
      <li><span class="k">Order reference</span><span class="v">${esc(rec.order_ref)} (demo)</span></li>
      <li><span class="k">Offset</span><span class="v">${rec.amount_kg} kg (${esc(fmtTonnes(rec.amount_kg))})</span></li>
      <li><span class="k">Portfolio</span><span class="v">${esc(pf.name)} at $${rec.price_per_tonne} per tonne</span></li>
      <li><span class="k">Estimate answered</span><span class="v">${esc(fmtKg(est.mid))} mid, ${esc(rec.period || PERIOD)}</span></li>
      <li><span class="k">Credits subtotal</span><span class="v">${usd(rec.price_cents)}</span></li>
      <li><span class="k">CNaught platform fee</span><span class="v">$0.00</span></li>
      <li><span class="k">Kleen fee</span><span class="v">$0.00</span></li>
      <li class="is-total"><span class="k">Total ${isNew ? 'paid' : ''}</span><span class="v">${usd(rec.total_cents)}</span></li>
      <li><span class="k">Payment</span><span class="v">${esc(rec.payment_method)} (demo)</span></li>
      <li><span class="k">Billing email</span><span class="v">${esc(rec.email || 'demo@kleen.example')}</span></li>
    </ul>
    <p class="small-note">${isNew ? 'Demo receipt. No payment was taken. In production this receipt carries the CNaught order number and the payment processor reference.' : 'Demo receipt for sample ledger data. No payment was taken.'}</p>
  </section>`;

  const certPanel = `<section class="cert" aria-labelledby="cert-title">
    <p class="cert-kicker">Demo certificate</p>
    <h2 class="cert-title" id="cert-title">Certificate of offset</h2>
    <p class="cert-amount">${rec.amount_kg} kg CO2e</p>
    <dl class="cert-rows">
      <dt>Tonnes</dt><dd>${esc(fmtTonnes(rec.amount_kg))}</dd>
      <dt>Portfolio</dt><dd>${esc(pf.name)} at $${rec.price_per_tonne} per tonne</dd>
      <dt>Beneficiary</dt><dd>Demo workspace</dd>
      <dt>Period</dt><dd>${esc(rec.period || PERIOD)}</dd>
      <dt>Estimate answered</dt><dd>${esc(fmtKg(est.mid))} mid, range ${esc(fmtKg(est.low))} to ${esc(fmtKg(est.high))}</dd>
      <dt>Recorded</dt><dd>${esc(fmtWhen(rec.created_at))}</dd>
    </dl>
    <p class="cert-status">${isPlaced
      ? '<strong>Certificate status: pending fulfillment.</strong> CNaught order state: placed (demo). CNaught retires the credits and issues the certificate when an order moves from placed to fulfilled. The order response returns certificate_public_url and certificate_download_public_url. This demo links to no certificate page.'
      : '<strong>Sample certificate (demo).</strong> This record is sample ledger data, not a real order. In production, CNaught returns certificate_public_url and certificate_download_public_url for the order.'}</p>
  </section>`;

  const entryPanel = `<section class="panel" aria-labelledby="entry-title">
    <div class="panel-head"><h2 id="entry-title">Ledger entry</h2><span class="pill pill-mint">Recorded</span></div>
    <dl class="kv">
      <dt>Period</dt><dd>${esc(rec.period || PERIOD)}</dd>
      <dt>Estimate answered</dt><dd>${esc(fmtKg(est.mid))} mid, range ${esc(fmtKg(est.low))} to ${esc(fmtKg(est.high))} (Kleen engine estimate)</dd>
      <dt>Offset before</dt><dd class="mono">${before} kg</dd>
      <dt>Offset added</dt><dd class="mono">${rec.amount_kg} kg</dd>
      <dt>Offset after this receipt</dt><dd class="mono">${after} kg</dd>
      <dt>Remaining, Typical</dt><dd class="mono">${remM} kg</dd>
      <dt>Remaining, Cautious</dt><dd class="mono">${remH} kg</dd>
      <dt>Status after</dt><dd>${esc(statusLabel(statusAfter))}</dd>
      <dt>Footprint estimate</dt><dd>Unchanged at ${esc(fmtKg(est.mid))} mid</dd>
    </dl>
    <p class="small-note">Recorded in your offset ledger against ${esc(rec.period || PERIOD)}. The offset answers this estimate; it does not change it.</p>
  </section>`;

  const actionsPanel = `<section class="panel" aria-labelledby="next-title">
    <h2 id="next-title">${isNew ? 'What next' : 'Receipt actions'}</h2>
    <div class="act-row">
      <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${esc(rec.id)}">Download demo receipt</button>
      <button type="button" class="btn btn-secondary" data-action="go-overview">View ledger</button>
    </div>
    <p class="hint mt12">The receipt file is a plain text copy made in your browser. It is clearly marked as a demo.</p>
    <hr class="hr">
    <div class="next-link">
      <div><h3>Next: connect an integration</h3><p>See the Integrations mockup for the connect, test and security steps.</p></div>
      <a class="btn btn-secondary btn-sm" href="/kleen/mockups/integrations/">Open Integrations demo ${ICON.arrow}</a>
    </div>
  </section>`;

  return `${header}
  <div class="rec-grid">${receiptPanel}${certPanel}</div>
  <div class="after-grid mt12">${entryPanel}${actionsPanel}</div>`;
}

/* ---------------------------------------------------------------- render */
function screenHtml() {
  let body;
  switch (state.screen) {
    case 'amount': body = amountHtml(); break;
    case 'portfolio': body = portfolioHtml(); break;
    case 'review': body = reviewHtml(); break;
    case 'pay': body = payHtml(); break;
    case 'processing': body = processingHtml(); break;
    case 'failed': body = failedHtml(); break;
    case 'success': body = receiptScreenHtml(true); break;
    case 'receipt': body = receiptScreenHtml(false); break;
    default: body = overviewHtml(); break;
  }
  return `${demoBarHtml()}${body}`;
}

function renderApp(focusSel) {
  const app = $('app');
  if (!app) return;
  app.setAttribute('aria-busy', 'false');
  const sel = focusSel || state.refocus || null;
  state.refocus = null;
  app.innerHTML = screenHtml();
  if (sel) {
    const el = app.querySelector(sel) || $('screen-title');
    if (el && typeof el.focus === 'function') el.focus();
  }
}

function go(screen, focusSel = '#screen-title') {
  clearTimers();
  state.runToken += 1;
  state.formError = null;
  state.screen = screen;
  scrollTop();
  renderApp(focusSel);
}

/* ---------------------------------------------------------------- flow actions */
function openFlow(kind) {
  if (!usage || state.scenario === 'empty') { announce('Run a calculation first. There is no estimate to offset yet.'); return; }
  const remM = remainingMid();
  const remH = remainingHigh();
  if (remH <= 0) { announce('This period is fully offset, including the high estimate.'); return; }
  const entry = entryById(state.entry);
  if (kind === 'high') { state.basis = 'high'; state.customRaw = String(remH); }
  else if (kind === 'custom') { state.basis = 'custom'; state.customRaw = String(remM > 0 ? remM : remH); }
  else if (entry.id === 'result') {
    const r2 = usage.results[1];
    const suggest = Math.min(Math.max(1, Math.ceil(r2.co2.mid)), remH);
    state.basis = 'custom'; state.customRaw = String(suggest);
  } else if (remM > 0) { state.basis = 'mid'; state.customRaw = String(remM); }
  else { state.basis = 'high'; state.customRaw = String(remH); }
  go('amount');
  announce(`Step 1 of 4: choose how much to offset. ${entry.chip}.`);
}

function stepCustom(delta) {
  const info = amountInfo();
  const max = Math.max(1, info.remHigh);
  const raw = String(state.customRaw == null ? '' : state.customRaw).trim();
  const cur = /^\d+$/.test(raw) ? Number(raw) : (info.kg || 1);
  const next = Math.min(Math.max(1, cur + delta), max);
  state.basis = 'custom';
  state.customRaw = String(next);
  state.formError = null;
  renderApp(`[data-action="qty-${delta < 0 ? 'minus' : 'plus'}"]`);
}

function applyQuick(kg) {
  const info = amountInfo();
  const next = Math.min(Math.max(1, Number(kg) || 1), Math.max(1, info.remHigh));
  state.basis = 'custom';
  state.customRaw = String(next);
  state.formError = null;
  renderApp(`[data-action="quick"][data-kg="${kg}"]`);
  announce(`Custom amount set to ${next} kilograms.`);
}

function setOutcome(outcome) {
  state.outcome = outcome === 'decline' ? 'decline' : 'approve';
  renderApp(`[data-action="outcome"][data-outcome="${state.outcome}"]`);
  announce(state.outcome === 'decline' ? 'Demo payment result set to Decline.' : 'Demo payment result set to Approve.');
}

function readPayForm() {
  const g = (id) => { const el = $(id); return el ? el.value : ''; };
  if (state.payment === 'new') {
    state.payForm = { name: g('card-name'), number: g('card-number'), exp: g('card-exp'), cvc: g('card-cvc'), email: g('card-email') };
  }
  const sc = $('save-card');
  if (sc) state.saveCard = sc.checked;
}

function validatePay() {
  const f = state.payForm;
  if (!String(f.name || '').trim()) return { field: 'card-name', msg: 'Enter the name on the card. Use the demo name Demo User.' };
  const digits = String(f.number || '').replace(/[\s-]/g, '');
  if (!/^\d{16}$/.test(digits)) return { field: 'card-number', msg: 'Enter a 16 digit demo card number. Use 4242 4242 4242 4242.' };
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(String(f.exp || '').trim())) return { field: 'card-exp', msg: 'Enter the expiry as MM/YY. Use 12/30.' };
  if (!/^\d{3,4}$/.test(String(f.cvc || '').trim())) return { field: 'card-cvc', msg: 'Enter a 3 or 4 digit CVC. Use 123.' };
  if (String(f.email || '').trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(f.email).trim())) return { field: 'card-email', msg: 'Enter a billing email in the form name@example.com, or use demo@kleen.example.' };
  return null;
}

function handlePay() {
  readPayForm();
  const info = amountInfo();
  if (!info.kg) { go('amount'); return; }
  const pf = pfById(state.portfolio);
  const usingSaved = state.payment === 'saved' && state.savedCard.on;
  if (!usingSaved && state.payment !== 'new') {
    state.formError = { field: 'pay-new', msg: 'Choose a payment method.' };
    renderApp('#pay-new'); announce(state.formError.msg); return;
  }
  if (state.payment === 'new') {
    const err = validatePay();
    if (err) { state.formError = err; renderApp(`#${err.field}`); announce(err.msg); return; }
  }
  state.formError = null;
  const digits = state.payment === 'new' ? String(state.payForm.number).replace(/[\s-]/g, '') : state.savedCard.last4;
  const email = String((state.payForm && state.payForm.email) || '').trim() || 'demo@kleen.example';
  state.lastAttempt = {
    kg: info.kg, pfId: pf.id, cents: priceCents(info.kg, pf),
    payment: state.payment, last4: digits.slice(-4), email,
    saveCard: state.payment === 'new' && !!state.saveCard,
  };
  startProcessing();
}

function startProcessing() {
  clearTimers();
  const run = ++state.runToken;
  state.screen = 'processing';
  state.procStep = 0;
  state.formError = null;
  scrollTop();
  renderApp('#screen-title');
  announce('Demo payment processing. No card is charged.');
  let acc = 0;
  [420, 420, 420, 420].forEach((d, i) => {
    acc += d;
    addTimer(() => {
      if (state.runToken !== run || state.screen !== 'processing') return;
      state.procStep = i + 1;
      renderApp();
      if (i < 3) announce(`${procStepLabel(i)} done.`);
    }, acc);
  });
  addTimer(() => { if (state.runToken === run && state.screen === 'processing') finishProcessing(run); }, acc + 380);
}

function finishProcessing(run) {
  if (state.runToken !== run) return;
  const a = state.lastAttempt;
  if (!a) { go('overview'); return; }
  clearTimers();
  state.runToken += 1;
  if (state.outcome === 'decline') {
    state.screen = 'failed';
    state.formError = null;
    scrollTop(); renderApp('#screen-title');
    announce('Demo payment declined. No charge was made. Your ledger is unchanged.');
    return;
  }
  const recs = ledger();
  const nextN = recs.reduce((m, r) => {
    const match = String(r.receipt_no).match(/(\d+)$/);
    return Math.max(m, match ? Number(match[1]) : 0);
  }, 0) + 1;
  const rec = makeRecord(nextN, a.kg, a.pfId, new Date().toISOString(), offsetTotal(), true);
  rec.payment_method = `Demo card ending ${a.last4}`;
  rec.email = a.email || 'demo@kleen.example';
  if (a.payment === 'new' && a.saveCard) {
    const form = state.payForm || {};
    state.savedCard = { on: true, last4: a.last4, exp: /^(0[1-9]|1[0-2])\/\d{2}$/.test(String(form.exp || '').trim()) ? String(form.exp).trim() : '12/30', name: String(form.name || '').trim() || 'Demo User' };
  }
  state.ledgers[state.scenario] = [...recs, rec];
  state.receiptId = rec.id;
  state.screen = 'success';
  persist();
  scrollTop(); renderApp('#screen-title');
  announce(`Demo offset recorded. ${a.kg} kilograms added to the ledger. No payment was taken.`);
}

function downloadReceipt(id) {
  const rec = ledger().find((r) => r.id === id);
  if (!rec) return;
  const est = rec.estimate_link || usage.total;
  const pf = pfById(rec.portfolio);
  const lines = [
    'KLEEN DEMO RECEIPT (NOT A REAL RECEIPT)',
    'No payment was taken. This file is generated by the interactive mockup.',
    '',
    `Receipt: ${rec.receipt_no}`,
    `Demo order reference: ${rec.order_ref}`,
    `Date: ${fmtWhen(rec.created_at)}`,
    `Period: ${rec.period || PERIOD}`,
    `Offset: ${rec.amount_kg} kg (${fmtTonnes(rec.amount_kg)})`,
    `Portfolio: ${pf.name} at $${rec.price_per_tonne} per tonne`,
    `Estimate answered: ${fmtKg(est.mid)} mid, range ${fmtKg(est.low)} to ${fmtKg(est.high)}`,
    `Credits subtotal: ${usd(rec.price_cents)}`,
    'CNaught platform fee: $0.00',
    'Kleen fee: $0.00',
    `Total: ${usd(rec.total_cents)}`,
    `Payment: ${rec.payment_method} (demo)`,
    `Billing email: ${rec.email || 'demo@kleen.example'}`,
    '',
    rec.cnaught_order_state === 'placed'
      ? 'Certificate: pending fulfillment (demo order state: placed). In production CNaught returns certificate_public_url and certificate_download_public_url when the order is fulfilled.'
      : 'Certificate: sample certificate (demo). This record is sample ledger data, not a real order.',
    '',
    'Sources: Kleen engine estimate (src/estimator.js, data files). CNaught portfolio prices from cnaught.com/portfolios, checked December 23, 2026. CNaught charges no platform fees (cnaught.com/pricing).',
  ];
  const blob = new Blob([lines.join('\n') + '\n'], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `kleen-${rec.receipt_no}-demo.txt`;
  document.body.appendChild(a); a.click(); a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  announce(`Demo receipt ${rec.receipt_no} downloaded.`);
}

function setScenario(id) {
  if (!['empty', 'partial', 'full'].includes(id)) return;
  clearTimers();
  state.runToken += 1;
  state.scenario = id;
  state.screen = 'overview';
  state.formError = null;
  state.receiptId = null;
  persist();
  scrollTop();
  renderApp(`[data-action="scenario"][data-scenario="${id}"]`);
  announce(`Demo period state: ${{ empty: 'Before any usage', partial: 'Partial offset', full: 'Fully offset' }[id]}.`);
}

function resetDemo() {
  clearTimers();
  try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
  state = defaultState();
  persist();
  scrollTop();
  renderApp('[data-action="scenario"][data-scenario="partial"]');
  announce('Demo reset. Sample usage loaded and the partial offset state restored.');
}

function setEntry(id) {
  if (!ENTRIES.some((e) => e.id === id)) return;
  state.entry = id;
  persist();
  renderApp(`[data-action="door"][data-entry="${id}"]`);
  announce(`Entry point: ${entryById(id).label}.`);
}

/* ---------------------------------------------------------------- events */
function onClick(e) {
  const app = $('app');
  const t = e.target.closest('[data-action]');
  if (!app || !t || !app.contains(t) || t.disabled) return;
  const action = t.dataset.action;
  if (action === 'scenario') { setScenario(t.dataset.scenario); return; }
  if (action === 'reset-demo') { resetDemo(); return; }
  if (action === 'load-sample') { setScenario('partial'); return; }
  if (action === 'door') { setEntry(t.dataset.entry); return; }
  if (action === 'start-flow') { openFlow('flow'); return; }
  if (action === 'start-custom') { openFlow('custom'); return; }
  if (action === 'start-high') { openFlow('high'); return; }
  if (action === 'go-overview') { go('overview'); return; }
  if (action === 'go-receipts') {
    const btn = app.querySelector('[data-action="view-receipt"]');
    if (btn) { btn.focus(); btn.scrollIntoView({ block: 'center' }); }
    announce('Ledger receipts.');
    return;
  }
  if (action === 'to-portfolio') {
    const info = amountInfo();
    if (!info.kg) { updateAmountUI(); announce(info.err || 'Choose a valid amount.'); return; }
    go('portfolio'); return;
  }
  if (action === 'edit-amount') { go('amount'); return; }
  if (action === 'edit-portfolio') { go('portfolio'); return; }
  if (action === 'edit-review') { go('review'); return; }
  if (action === 'to-review') {
    const info = amountInfo();
    if (!info.kg) { go('amount'); return; }
    go('review'); return;
  }
  if (action === 'to-pay') {
    const info = amountInfo();
    if (!info.kg) { go('amount'); return; }
    go('pay'); return;
  }
  if (action === 'qty-minus') { stepCustom(-1); return; }
  if (action === 'qty-plus') { stepCustom(1); return; }
  if (action === 'quick') { applyQuick(t.dataset.kg); return; }
  if (action === 'outcome') { setOutcome(t.dataset.outcome); return; }
  if (action === 'pay') { handlePay(); return; }
  if (action === 'pay-retry') { state.outcome = state.outcome; go('pay'); return; }
  if (action === 'pay-retry-approve') {
    state.outcome = 'approve';
    state.payment = 'new';
    state.payForm = { name: 'Demo User', number: '4242 4242 4242 4242', exp: '12/30', cvc: '123', email: state.payForm.email || 'demo@kleen.example' };
    state.formError = null;
    go('pay');
    announce('Demo payment result set to Approve with the demo approval card 4242. No charge is made.');
    return;
  }
  if (action === 'view-receipt') { state.receiptId = t.dataset.id; go('receipt'); return; }
  if (action === 'download-receipt') { downloadReceipt(t.dataset.id); return; }
}

function onChange(e) {
  const t = e.target;
  if (!t || !t.name && !t.id) return;
  if (t.name === 'basis') {
    state.basis = t.value;
    state.formError = null;
    renderApp(`#basis-${t.value}`);
    return;
  }
  if (t.name === 'portfolio') {
    state.portfolio = t.value;
    persist();
    renderApp(`#pf-${t.value}`);
    return;
  }
  if (t.name === 'payment') {
    state.payment = t.value;
    state.formError = null;
    renderApp(`#pay-${t.value}`);
    return;
  }
  if (t.id === 'save-card') {
    state.saveCard = t.checked;
    return;
  }
}

function onInput(e) {
  const t = e.target;
  if (!t) return;
  if (t.id === 'custom-kg') {
    state.customRaw = t.value;
    if (state.basis !== 'custom') state.basis = 'custom';
    updateAmountUI();
    return;
  }
  if (typeof t.id === 'string' && t.id.startsWith('card-')) {
    const map = { 'card-name': 'name', 'card-number': 'number', 'card-exp': 'exp', 'card-cvc': 'cvc', 'card-email': 'email' };
    const key = map[t.id];
    if (key) state.payForm[key] = t.value;
  }
}

/* ---------------------------------------------------------------- init */
async function init() {
  const app = $('app');
  if (!app) return;
  try {
    usage = await loadUsage();
  } catch (e) {
    app.setAttribute('aria-busy', 'false');
    app.innerHTML = `<section class="panel" role="alert"><p class="eyebrow"><span class="sq"></span>Carbon payments</p><h1 class="load-title">Could not load the sample usage</h1><p class="hint mt8">This mockup loads the Kleen engine at /src/estimator.js and the data files under /data/. Reload the page to try again.</p><p class="hint mt8">Error: ${esc(e.message)}</p></section>`;
    return;
  }
  state = hydrate(loadPersisted());
  app.addEventListener('click', onClick);
  app.addEventListener('change', onChange);
  app.addEventListener('input', onInput);
  renderApp();
}

init();
