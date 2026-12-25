// Page views for the Kleen app shell: Dashboard, Integrations, Carbon, Team,
// Billing and Settings. Pure HTML strings; actions live in main.js.
import { esc, fmtRange, fmtTokens, fmtInt, fmtPct, fmtUSD, todayISO, addDays, isValidISO, sig } from './format.js';
import { providerName, modelDisplayName } from './models.js';
import {
  PLAN_ORDER, PLAN_RULES, planRules, effectivePlanId, rawPlanRules, lockNote,
  visibleResults, trialDaysLeft, trialExpired, trialEndISO, workspaceLabel,
  can, canChangePlan, canInvite, canManageRoles, canEdit, isOwner, roleLabel,
  roleNote, seatsUsed, unlockPlanName, FEATURE_INFO, historyStartISO,
  canExport, exportGraceActive, SIGNIN_HREF,
} from './plans.js';
import { PLAN_PRICES } from './prices.js';
import {
  loadSaved, filterByPeriod, aggregate, trendBuckets, nonOverlappingSaved,
} from './analytics.js';
import { loadInbox, inboxUnread, inboxIcon, inboxTime, INBOX_SENTENCE } from './inbox.js';
import { loadReceipts, findReceipt, fmtReceiptUsd, receiptDateText, TEST_FIELD } from './receipts.js';
import { loadLastExport } from './export.js';
import { withBase, signinHref } from '../src/base.js';

const PLAN_AMOUNT = (p) => (typeof p.maxSavedResults === 'number' ? String(p.maxSavedResults) : 'Unlimited');
const DAY_MS = 86400000;
function fmtDay(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
}
function fmtISODay(value) {
  const raw = String(value || '');
  if (!raw) return '';
  const d = new Date(raw.length === 10 ? raw + 'T00:00:00Z' : raw);
  if (Number.isNaN(d.getTime())) return raw.slice(0, 10);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
function displayField(value, fallback = 'Not published') {
  const raw = String(value == null ? '' : value).trim();
  return !raw || /^Missing:/i.test(raw) ? fallback : raw;
}
function kvLine(label, value) {
  return `<div class="kv"><span class="k">${esc(label)}</span><span class="v">${value}</span></div>`;
}

export function lockPanel(account, feature, title, intro = '') {
  const note = lockNote(account, feature);
  if (!note) return '';
  return `<section class="panel lock-box" aria-label="${esc(title)} locked">
    <div class="lock-head"><h2 class="section-title">${esc(title)}</h2><span class="pill pill-optional">Locked</span></div>
    ${intro ? `<p class="hint mt8">${esc(intro)}</p>` : ''}
    <p class="lock-line mt8">${esc(note.text)}</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${esc(note.ctaLabel || 'See plans')}</a></p>
  </section>`;
}

function roleBanner(account) {
  const note = roleNote(account);
  if (!note) return '';
  return `<section class="panel role-banner" aria-label="Role limits"><p class="hint">${esc(note)}</p></section>`;
}

function sourceLine(html) {
  return `<p class="meta-line">${html}</p>`;
}

function statCard(label, kind, range, sourceHtml) {
  const f = fmtRange(range, kind);
  return `<div class="stat">
    <div class="stat-head"><span class="stat-name">${esc(label)}</span><span class="pill pill-estimated">Estimated</span></div>
    <div class="stat-big">${f.mid}</div>
    <div class="stat-range">Range ${f.range}</div>
    <div class="stat-src">${sourceHtml}</div>
  </div>`;
}

// ------------------------------------------------------------------ Dashboard
export function viewDashboard(state, account) {
  const rules = planRules(account);
  const today = todayISO();
  const allSaved = loadSaved();
  const saved = visibleResults(account, allSaved);
  const dash = state.dash || { preset: '30d', trend: 'day' };
  let from = addDays(today, -29);
  let to = today;
  if (dash.preset === '7d') from = addDays(today, -6);
  else if (dash.preset === 'all') from = '0000-01-01';
  else if (dash.preset === 'custom') {
    from = isValidISO(dash.from) ? dash.from : addDays(today, -29);
    to = isValidISO(dash.to) ? dash.to : today;
    if (from > to) { const x = from; from = to; to = x; }
    if (to > today) to = today;
  }
  let clamped = false;
  if (rules.historyDays) {
    const min = historyStartISO(account);
    if (from < min) { from = min; clamped = true; }
  }
  const inRange = filterByPeriod(saved, from, to);
  // Totals count the newest non-overlapping periods only. Each saved row below
  // still shows its own period totals.
  const countedSaved = nonOverlappingSaved(inRange);
  const skippedOverlap = inRange.length - countedSaved.length;
  const agg = aggregate(countedSaved);
  const trendMode = dash.trend === 'week' ? 'week' : 'day';
  const buckets = trendBuckets(countedSaved, trendMode);
  const hiddenByPlan = allSaved.length - saved.length;
  const showClipped = clamped || hiddenByPlan > 0;

  const periodBar = `<div class="period-row">
    <div class="seg" role="group" aria-label="Dashboard period">
      <button type="button" data-action="dash-period" data-value="7d" aria-pressed="${dash.preset === '7d'}">7 days</button>
      <button type="button" data-action="dash-period" data-value="30d" aria-pressed="${dash.preset === '30d'}">30 days</button>
      <button type="button" data-action="dash-period" data-value="all" aria-pressed="${dash.preset === 'all'}">All</button>
      <button type="button" data-action="dash-period" data-value="custom" aria-pressed="${dash.preset === 'custom'}">Custom</button>
    </div>
    <div class="seg" role="group" aria-label="Trend by">
      <button type="button" data-action="dash-trend" data-value="day" aria-pressed="${trendMode === 'day'}">By day</button>
      <button type="button" data-action="dash-trend" data-value="week" aria-pressed="${trendMode === 'week'}">By week</button>
    </div>
    ${dash.preset === 'custom' ? `<div class="custom-dates">
      <label><span class="field-label">From</span><input class="input" type="date" id="dash-from" data-dash-date="from" value="${esc(dash.from || addDays(today, -29))}" max="${today}"></label>
      <label><span class="field-label">To</span><input class="input" type="date" id="dash-to" data-dash-date="to" value="${esc(dash.to || today)}" max="${today}"></label>
    </div>` : ''}
  </div>`;

  const shownClause = inRange.length === 0
    ? ''
    : ` Showing ${inRange.length} of ${allSaved.length} saved ${allSaved.length === 1 ? 'result' : 'results'}${rules.historyDays ? ` from ${esc(from)} to ${esc(to)}` : ''}.`;
  const clipNote = showClipped
    ? `<section class="panel lock-box" aria-label="Plan history limits">
        <p class="hint">${rules.historyDays ? `Free keeps ${rules.historyDays} days of history and ${rules.maxSavedResults} saved results.` : ''}${shownClause} <a href="#/billing">See plans</a></p>
      </section>`
    : '';

  const head = `<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Dashboard</h1>
    <p class="lead">What you have used and where, from your saved results${inRange.length ? ` (${esc(from)} to ${esc(to)})` : ''}.</p>
  </div>`;

  const wrappedCard = new Date().getMonth() === 11
    ? `<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Your ${new Date().getFullYear()} wrapped</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">A tap-through story from your saved results: totals, tokens, energy, water, CO2, cost, top model, busiest day, streak and top region. Download the share card at the end.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`
    : '';

  if (saved.length === 0) {
    const hiddenAll = allSaved.length > 0;
    const limitLine = hiddenAll
      ? `You have ${allSaved.length} saved ${allSaved.length === 1 ? 'result' : 'results'} outside your plan limits. ${rules.historyDays ? `Free keeps the newest ${rules.maxSavedResults} saved results from the last ${rules.historyDays} days.` : `Your plan keeps ${rules.maxSavedResults} saved results.`}`
      : 'The Dashboard reads the results you save. Run a calculation, then choose Save result on Results.';
    return `<div class="stack">
      ${head}
      ${hiddenAll ? clipNote : ''}
      <section class="panel empty-state" aria-label="${hiddenAll ? 'No saved results in plan limits' : 'No saved results'}">
        <h2 class="panel-title">${hiddenAll ? 'No saved results are visible on your plan.' : 'No saved results yet.'}</h2>
        <p class="hint mt8">${esc(limitLine)}</p>
        ${state.savedNote ? `<p class="hint mt8" role="status">${esc(state.savedNote)}</p>` : ''}
        <p class="mt16 row-actions"><a class="btn btn-primary" href="#/">${hiddenAll ? 'Open the calculator' : 'Run your first calculation'}</a>${hiddenAll ? '<a class="btn btn-secondary" href="#/billing">See plans</a>' : ''}</p>
      </section>
      ${wrappedCard}
    </div>`;
  }

  if (inRange.length === 0) {
    return `<div class="stack">
      ${head}
      <section aria-label="Dashboard period">${periodBar}</section>
      ${clipNote}
      <section class="panel empty-state" aria-label="No saved results in period">
        <h2 class="panel-title">No saved results in this period.</h2>
        <p class="hint mt8">You have ${saved.length} saved ${saved.length === 1 ? 'result' : 'results'} in total. Pick a longer period, or run a new calculation.</p>
        <p class="mt16 row-actions"><button type="button" class="btn btn-secondary" data-action="dash-period" data-value="all">Show all saved results</button><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
      ${wrappedCard}
    </div>`;
  }

  const totals = agg.totals;
  const srcTotals = `Source: Kleen engine estimate, summed from ${totals.count} non-overlapping saved ${totals.count === 1 ? 'period' : 'periods'}.`;
  const overlapNote = skippedOverlap > 0
    ? ` ${skippedOverlap} older saved ${skippedOverlap === 1 ? 'result overlaps' : 'results overlap'} a newer period, so Totals, Trend, Top models and Top regions count each day once.`
    : '';
  const totalsHtml = `<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${totals.count} counted</span></div>
    <div class="stats">
      ${statCard('Energy', 'energy', totals.energy, srcTotals)}
      ${statCard('Water', 'water', totals.water, srcTotals)}
      ${statCard('CO2', 'co2', totals.co2, srcTotals)}
    </div>
    <p class="hint mt12">Counted: ${fmtTokens(totals.tokens.total)} tokens (in ${fmtTokens(totals.tokens.in)}, out ${fmtTokens(totals.tokens.out)})${totals.requests != null ? `, ${fmtInt(totals.requests)} measured requests` : ''}. Every number is the sum of non-overlapping saved periods, low to high.${overlapNote}</p>
  </section>`;

  const maxMid = Math.max(...buckets.map((b) => b.energy.mid), 0);
  const bars = buckets.map((b) => {
    const f = fmtRange(b.energy, 'energy');
    const h = maxMid > 0 ? Math.max(3, Math.round((b.energy.mid / maxMid) * 100)) : 3;
    const label = trendMode === 'week' ? `Week of ${b.key}` : b.key;
    return `<span class="bar" style="height:${h}%" title="${esc(`${label}: ${f.mid}, range ${f.range}, ${b.count} saved`)}"></span>`;
  }).join('');
  const trendRows = buckets.map((b) => {
    const e = fmtRange(b.energy, 'energy');
    const w = fmtRange(b.water, 'water');
    const c = fmtRange(b.co2, 'co2');
    const label = trendMode === 'week' ? `Week of ${b.key}` : b.key;
    return `<tr>
      <td class="num">${esc(label)}</td>
      <td class="r num">${b.count}</td>
      <td class="r num">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></td>
    </tr>`;
  }).join('');
  const trendHtml = `<section class="panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${trendMode}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="bar-scroll" aria-hidden="true"><div class="bars">${bars}</div></div>
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Trend by ${trendMode} table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Saved results trend by ${trendMode}</caption>
        <thead><tr><th scope="col">${trendMode === 'week' ? 'Week starting' : 'Day'}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${trendRows}</tbody>
      </table>
    </div>
    ${sourceLine('Source: Kleen engine estimate grouped by the day each saved result was saved; overlapping snapshots count once.')}
  </section>`;

  const modelRows = agg.models.slice(0, 5).map((m) => {
    const e = fmtRange(m.energy, 'energy');
    const w = fmtRange(m.water, 'water');
    const c = fmtRange(m.co2, 'co2');
    return `<tr>
      <td><span class="model-name">${esc(modelDisplayName(m.model))}</span><span class="sub">${esc(providerName(m.provider))}</span></td>
      <td class="r num">${fmtTokens(m.tokens)}<span class="range">${fmtPct(m.share)} of tokens</span></td>
      <td class="r num">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></td>
    </tr>`;
  }).join('');
  const modelsHtml = `<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${agg.models.length === 0 ? '<p class="hint">No model rows in these saved results.</p>' : `<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top models table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${modelRows}</tbody>
      </table>
    </div>`}
    ${sourceLine('Source: engine model energy table, summed from saved results.')}
  </section>`;

  const regionRows = agg.regions.slice(0, 5).map((c) => {
    const e = fmtRange(c.energy, 'energy');
    const w = fmtRange(c.water, 'water');
    const co = fmtRange(c.co2, 'co2');
    return `<tr>
      <td><span class="model-name">${esc(c.name)}</span><span class="sub">${esc(c.operator)} · ${esc(c.region || c.country)}</span></td>
      <td class="r num">${fmtPct(c.share)}<span class="range">of tokens</span></td>
      <td class="r num">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${co.mid}<span class="range">${co.rangeNum} ${co.unit}</span></td>
    </tr>`;
  }).join('');
  const regionsHtml = `<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${agg.regions.length === 0 ? '<p class="hint">No region rows in these saved results.</p>' : `<div class="table-wrap scroll" tabindex="0" role="region" aria-label="Top regions table, scroll sideways if needed">
      <table class="table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${regionRows}</tbody>
      </table>
    </div>`}
    ${sourceLine('Source: engine routing map. Regions are likely, not reported by the provider. <a href="#/results">Open the full map</a>')}
  </section>`;

  const savedRows = inRange.map((r) => {
    const rm = r.result && r.result.region;
    const regionSub = rm && rm.mode === 'selected' ? ` · Region ${esc(rm.name || rm.code)}` : '';
    const rt = (r.result && r.result.routing) || r.routing || null;
    const routingPair = rt && rt.pair ? rt.pair : '';
    const routingLine = rt && rt.line ? rt.line : '';
    const periodLine = routingPair ? `Period ${esc(r.range.from)} to ${esc(r.range.to)} · ${esc(routingPair)}` : `Period ${esc(r.range.from)} to ${esc(r.range.to)}${regionSub}`;
    const e = fmtRange(r.energy, 'energy');
    const w = fmtRange(r.water, 'water');
    const c = fmtRange(r.co2, 'co2');
    const models = (r.models || []).map((m) => modelDisplayName(m)).join(', ') || 'Unknown model';
    const confirming = state.confirmDeleteId === r.id;
    const confirmRow = confirming ? `<tr class="confirm-row">
      <td colspan="7">
        <div class="confirm-row-in">
          <p class="hint grow">Delete this saved result (${esc(r.range.from)} to ${esc(r.range.to)})? This cannot be undone.</p>
          <div class="row-actions">
            ${can(account, 'exports') ? `<button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="json" data-id="${esc(r.id)}">Export first (JSON)</button><button type="button" class="btn btn-secondary btn-sm" data-action="export-saved" data-kind="csv" data-id="${esc(r.id)}">Export first (CSV)</button>` : ''}
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-saved-confirm" data-id="${esc(r.id)}">Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete-saved-cancel">Cancel</button>
          </div>
        </div>
      </td>
    </tr>` : '';
    return `<tr>
      <td class="num">${esc(r.day || String(r.savedAt).slice(0, 10))}</td>
      <td><span class="model-name">${esc(models)}</span><span class="sub" data-saved-pair="${esc(routingPair)}">${periodLine}</span>${routingLine ? `<span class="sub" data-saved-routing="${esc(routingLine)}">${esc(routingLine)}</span>` : ''}</td>
      <td class="r num">${fmtTokens((r.tokens && r.tokens.total) || 0)}</td>
      <td class="r num">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></td>
      <td class="r"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${esc(r.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${esc(r.id)}">Delete</button></div></td>
    </tr>${confirmRow}`;
  }).join('');
  const savedHtml = `<section class="panel" aria-label="Saved results">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${inRange.length}</span></div>
    <p class="hint">Each row is one saved calculation. Open loads it in the calculator with its map and breakdown. Delete removes one row after you confirm.</p>
    ${state.savedNote ? `<p class="hint mt8" role="status">${esc(state.savedNote)}</p>` : ''}
    <div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Saved results table, scroll sideways if needed">
      <table class="table saved-table">
        <caption class="sr-only">Saved results</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${savedRows}</tbody>
      </table>
    </div>
    ${sourceLine('Source: saved engine estimates in this browser. Every number keeps its low to high range.')}
  </section>`;

  return `<div class="stack">
    ${head}
    <section aria-label="Dashboard period">${periodBar}</section>
    ${clipNote}
    ${totalsHtml}
    ${trendHtml}
    <div class="dash-cols">
      ${modelsHtml}
      ${regionsHtml}
    </div>
    ${savedHtml}
    ${wrappedCard}
  </div>`;
}

// ------------------------------------------------------------------ Integrations
export async function viewIntegrations(state, account) {
  const apps = (state.integrations && state.integrations.apps) || {};
  const f = state.fields || {};
  const defs = [
    { id: 'slack', name: 'Slack', desc: 'Saves a channel and summary setting in this browser.', label: 'Channel', def: '#ai-footprint', opts: [['daily', 'Daily summary'], ['weekly', 'Weekly summary']] },
    { id: 'sheets', name: 'Google Sheets', desc: 'Saves a spreadsheet name in this browser.', label: 'Spreadsheet', def: 'AI footprint', opts: [['save', 'On save'], ['daily', 'Daily']] },
    { id: 'webhook', name: 'Webhook', desc: 'Saves an endpoint URL in this browser.', label: 'Endpoint URL', def: 'https://hooks.myteam.dev/kleen', opts: [['save', 'On save'], ['daily', 'Daily']] },
  ];
  const testSaved = state.intTestSaved || {};
  const cardsHtml = defs.map((d) => {
    const st = apps[d.id];
    const on = !!(st && st.connected);
    const draft = f[`int-${d.id}-target`];
    const val = on ? st.target : (draft !== undefined ? draft : d.def);
    const when = on ? (st.when || d.opts[0][0]) : (f[`int-${d.id}-when`] || d.opts[0][0]);
    const noteHere = state.integrationSaved && state.integrationSaved.app === d.id ? state.integrationsNote : '';
    return `<section class="panel int-card" aria-label="${esc(d.name)}">
        <div class="lock-head"><h2 class="panel-title">${esc(d.name)}</h2><span class="pill ${on ? 'pill-connected' : 'pill-off'}">${on ? 'Saved in this browser' : 'Not saved'}</span></div>
        <p class="hint mt8">${esc(d.desc)}</p>
        <div class="int-form mt12">
          <label><span class="field-label">${esc(d.label)}</span><input class="input" id="int-${d.id}-target" type="${d.id === 'webhook' ? 'url' : 'text'}" inputmode="${d.id === 'webhook' ? 'url' : 'text'}" enterkeyhint="done" value="${esc(val)}" autocomplete="off"${on ? ' disabled' : ''}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${d.id}-when"${on ? ' disabled' : ''}>${d.opts.map(([v, l]) => `<option value="${v}"${when === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
        </div>
        <p class="mt12 row-actions">${on
          ? `<button type="button" class="btn btn-secondary btn-sm${testSaved[d.id] ? ' btn-wrap' : ''}" data-action="int-test" data-id="${d.id}">${testSaved[d.id] ? 'Saved to Inbox' : 'Save test to Inbox'}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${d.id}">Remove</button>`
          : `<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${d.id}">Save in browser</button>`}</p>
        ${noteHere ? `<p class="hint mt8" data-int-result role="status">${esc(noteHere)}</p>` : ''}
      </section>`;
  }).join('');
  return `<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead">Save Slack, Google Sheets and webhook targets in this browser and add a test note to your Inbox. Live delivery is not available in this release.</p>
    </div>
    <div class="card-grid">${cardsHtml}</div>
    <section class="panel" aria-label="Integration rules">
      <h2 class="section-title">Rules</h2>
      <p class="hint mt8">Provider keys stay in this browser. Prompt text is never sent. Every total keeps its range and source ids. Save in browser and Save test to Inbox store settings and Inbox notes here; no app is linked and no message leaves this browser.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${withBase('/mockup/integrations/')}">View integrations</a></p>
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Carbon
export const CARBON_PORTFOLIOS = [
  ['value', 'Value', 12],
  ['impactLite', 'Impact Lite', 16],
  ['impact', 'Impact', 20],
];
export async function viewCarbon(state, account) {
  const { default: ledgerPayments } = await import('../ledger/ledger-payments.js');
  const head = `<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead">Estimate credits from your saved results and try a test order in this browser. Kleen does not sell or retire credits in this release.</p>
  </div>`;
  const allSaved = visibleResults(account, loadSaved());
  const countedSaved = nonOverlappingSaved(allSaved);
  const agg = aggregate(countedSaved);
  const t = agg.totals;
  const co2 = fmtRange(t.co2, 'co2');
  const tonnesMid = t.co2.mid / 1e6;
  const tonnesLow = t.co2.low / 1e6;
  const tonnesHigh = t.co2.high / 1e6;
  const fmtTonnes = (v) => sig(v, 3);
  const savedHtml = t.count === 0
    ? `<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
        <p class="hint mt8">Run a calculation, then choose Save result on Results, and its CO2 shows here.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>`
    : `<section class="panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">CO2 from saved results</span></div>
            <div class="stat-big">${co2.mid}</div>
            <div class="stat-range">Range ${co2.range}</div>
            <div class="stat-src">Source: Kleen engine estimate, summed from ${t.count} non-overlapping saved ${t.count === 1 ? 'period' : 'periods'}.</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${fmtTonnes(tonnesMid)} ${Math.abs(tonnesMid - 1) < 0.0005 ? 'credit' : 'credits'}</div>
            <div class="stat-range">Range ${fmtTonnes(tonnesLow)} – ${fmtTonnes(tonnesHigh)} credits</div>
            <div class="stat-src">One credit stands for one tonne (1,000 kg) of CO2.</div>
          </div>
        </div>
      </section>`;
  const receipts = loadReceipts().filter((r) => r.kind === 'credit');
  const totalTonnes = receipts.reduce((a, r) => a + (Number(r.tonnes) || 0), 0);
  const totalUsd = receipts.reduce((a, r) => a + (Number(r.amountUsd) || 0), 0);
  const f = state.fields || {};
  const port = f['cr-portfolio'] || 'value';
  const tonnesDraft = f['cr-tonnes'] !== undefined ? f['cr-tonnes'] : '1';
  const current = CARBON_PORTFOLIOS.find((x) => x[0] === port) || CARBON_PORTFOLIOS[0];
  const liveUsd = Number(tonnesDraft) > 0 ? Number(tonnesDraft) * current[2] : 0;
  const receiptRows = receipts.map((r) => `<tr>
      <td class="num">${esc(receiptDateText(r))}</td>
      <td><span class="model-name">${esc(r.id)}</span><span class="sub">${esc(r.portfolioName || r.portfolio)}</span></td>
      <td class="r num">${esc(sig(Number(r.tonnes) || 0, 3))} t</td>
      <td class="r num">${esc(fmtUSD(Number(r.amountUsd) || 0))}</td>
      <td>${esc(r.referenceId || TEST_FIELD)}</td>
      <td>${esc(r.projectName || TEST_FIELD)}</td>
      <td>${esc(r.registryName || TEST_FIELD)}</td>
      <td>${esc(r.retirementDate || TEST_FIELD)}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${esc(r.id)}">Download receipt</button></td>
    </tr>`).join('');
  const retiredRows = ledgerPayments.filter((p) => p.status === 'paid').map((p) => `<tr>
      <td class="num">${esc(fmtISODay(p.ts))}</td>
      <td><span class="model-name">${esc(p.id)}</span><span class="sub">${esc(p.portfolioName || p.portfolio)}</span></td>
      <td class="r num">${esc(Number(p.paidOffKg || p.kg || 0).toLocaleString('en-US', { maximumFractionDigits: 4 }))} kg</td>
      <td>${esc(displayField(p.referenceId))}</td>
      <td>${esc(displayField(p.projectName))}</td>
      <td>${esc(displayField(p.registryName))}</td>
      <td>${esc(displayField(p.retirementDate, 'Not published'))}</td>
    </tr>`).join('');
  return `<div class="stack">
    ${head}
    ${savedHtml}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${CARBON_PORTFOLIOS.map(([id, name, price]) => `<option value="${id}"${port === id ? ' selected' : ''}>${name} · $${price} per tonne</option>`).join('')}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${esc(tonnesDraft)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${esc(fmtUSD(liveUsd))}</strong></p>
        <p class="hint mt8">Test checkout only. No card is charged, no credits are retired, and no row is added to the public ledger.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${state.creditsNote ? `<p class="hint mt8" role="status">${esc(state.creditsNote)}</p>` : ''}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${receipts.length}</span></div>
        <p class="hint">Test tonnes: <strong class="mono">${esc(sig(totalTonnes, 3))} t</strong>${receipts.length ? ` · ${esc(fmtUSD(totalUsd))}` : ''}.</p>
        ${receipts.length === 0
          ? '<p class="hint mt8">No test orders yet. Test receipts appear here and under <a href="#/billing">Billing</a> in this browser.</p>'
          : `<p class="hint table-scroll-hint">Scroll sideways to see all columns.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${receiptRows}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${ledgerPayments.filter((p) => p.status === 'paid').length} paid</span></div>
      <p class="hint">Retired batches from the <a href="${withBase('/ledger/')}">public ledger</a>, a separate read-only data set. Test orders never add rows to the public ledger.</p>
      ${retiredRows ? `<p class="hint table-scroll-hint">Scroll sideways to see all columns.</p><div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Public ledger retired batches, scroll sideways if needed"><table class="table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead><tbody>${retiredRows}</tbody></table></div>` : ''}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${withBase('/ledger/')}">View the public ledger</a></p>
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Team
function teamMembers(account, team) {
  const members = (team && Array.isArray(team.members)) ? team.members : [];
  const self = { id: 'self', email: account.email || 'Account', role: account.role, status: 'active', self: true };
  return [self, ...members];
}

export function viewTeam(state, account) {
  const head = `<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;
  if (!can(account, 'teamDashboard')) {
    return `<div class="stack">${head}
      <section class="panel lock-box" aria-label="Team is on Business">
        <div class="lock-head"><h2 class="section-title">Team is on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Business includes a team workspace in this browser: team list, roles and ${PLAN_RULES.business.seats} seats included. Data stays in this browser.</p>
        <p class="hint mt8">You are on ${esc(planRules(account).name)}. Team list, roles and seats are on Business.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;
  }
  const rules = planRules(account);
  const members = teamMembers(account, state.team);
  const used = seatsUsed(account, state.team);
  const seatLimit = rules.seats;
  const full = typeof seatLimit === 'number' && used >= seatLimit;
  const me = members[0];
  const owner = canManageRoles(account);
  const inviter = canInvite(account) && canEdit(account);
  const membersHtml = members.map((m) => {
    const isSelf = !!m.self;
    let roleCell;
    if (isSelf || !owner) roleCell = `<span class="role-tag">${esc(roleLabel(m.role))}</span>`;
    else roleCell = `<select class="input input-sm" data-role-for="${esc(m.id)}" aria-label="Role for ${esc(m.email)}">
        <option value="owner" ${m.role === 'owner' ? 'selected' : ''}>Owner</option>
        <option value="member" ${m.role === 'member' ? 'selected' : ''}>Member</option>
        <option value="viewer" ${m.role === 'viewer' ? 'selected' : ''}>Viewer</option>
      </select>`;
    return `<tr>
      <td><span class="model-name">${esc(m.email)}</span>${isSelf ? '<span class="sub">You</span>' : ''}</td>
      <td>${roleCell}</td>
      <td><span class="pill ${m.status === 'active' ? 'pill-connected' : 'pill-off'}">${m.status === 'active' ? 'Active' : 'In team list'}</span></td>
      <td class="r">${(!isSelf && owner) ? `<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${esc(m.id)}" aria-label="Remove ${esc(m.email)}">Remove</button>` : ''}</td>
    </tr>`;
  }).join('');

  const seatLine = typeof seatLimit === 'number'
    ? `${used} of ${seatLimit} included ${seatLimit === 1 ? 'seat' : 'seats'} used.`
    : `${used} ${used === 1 ? 'seat' : 'seats'} used. Seats for ${esc(rules.name)} are set by custom terms.`;
  const f = state.fields || {};
  const inviteRole = f['team-role-select'] === 'viewer' ? 'viewer' : 'member';
  const inviteHtml = !canEdit(account)
    ? `<p class="hint">${esc(roleNote(account))}</p>`
    : !inviter
      ? `<p class="hint">Only an owner or member can invite people. ${esc(roleNote(account))}</p>`
      : `<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${esc(f['team-email'] || '')}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${inviteRole === 'member' ? 'selected' : ''}>Member</option>
            <option value="viewer" ${inviteRole === 'viewer' ? 'selected' : ''}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${full ? ' disabled aria-disabled="true"' : ''}>Add to team list</button></div>
        </div>
        ${full ? `<p class="hint mt8">All included seats are in use.${typeof rules.seats === 'number' ? ' More seats are available on Enterprise.' : ''}</p>` : ''}`;

  return `<div class="stack">
    ${head}
    ${roleBanner(account)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${esc(rules.name)}</span></div>
      <p class="hint">${seatLine}</p>
      <div class="meter mt12" role="img" aria-label="${used} of ${typeof seatLimit === 'number' ? seatLimit : 'custom'} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof seatLimit === 'number' ? Math.min(100, Math.round(used / seatLimit * 100)) : (used > 0 ? 100 : 0)}%"></span></div>
        <div class="meter-meta"><span>${used} used</span><span>${typeof seatLimit === 'number' ? `${seatLimit} included` : 'Custom terms'}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <p class="hint">Your role sets what you can change. Viewer is read only.</p>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${['owner', 'member', 'viewer'].map((r) => `<button type="button" data-action="set-role" data-role="${r}" aria-pressed="${account.role === r}">${roleLabel(r)}</button>`).join('')}
        </div>
      </div>
      ${roleNote(account) ? `<p class="hint mt8">${esc(roleNote(account))}</p>` : ''}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${members.length}</span></div>
      <div class="table-wrap scroll" tabindex="0" role="region" aria-label="Team members table, scroll sideways if needed">
        <table class="table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${membersHtml}</tbody>
        </table>
      </div>
      ${state.teamMemberNote ? `<p class="hint mt8" role="status">${esc(state.teamMemberNote)}</p>` : ''}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <p class="hint">Add a person by email. They join the team list in this browser and count toward seats. Kleen does not send email.</p>
      <div class="mt12">${inviteHtml}</div>
      ${state.teamInviteNote ? `<p class="hint mt8" role="status">${esc(state.teamInviteNote)}</p>` : ''}
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Billing
export function viewBilling(state, account) {
  const rules = planRules(account);
  const raw = rawPlanRules(account);
  const planId = effectivePlanId(account);
  const allSaved = loadSaved();
  const savedUsed = visibleResults(account, allSaved).length;
  const keysUsed = Object.keys(state.keys || {}).filter((k) => state.keys[k]).length;
  const usedSeats = seatsUsed(account, state.team);
  const owner = canChangePlan(account);
  const expired = trialExpired(account);
  const days = trialDaysLeft(account);
  const trialNote = account.plan === 'trial'
    ? (expired
      ? `<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Your trial ended on ${esc(trialEndISO(account))}. You are on Free and your data stays.</p></section>`
      : `<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${days} ${days === 1 ? 'day' : 'days'} left. Ends ${esc(trialEndISO(account))}. When it ends you move to Free.</p></section>`)
    : '';

  const signinFor = (planName) => signinHref(planName, '/#/billing');
  const isPaid = planId === 'personal' || planId === 'business';
  const canceled = !!account.canceled;
  const renewalMs = account.renewalAt || (account.purchasedAt ? account.purchasedAt + 30 * DAY_MS : null);
  const accessMs = account.accessEnds || renewalMs;
  const accessText = fmtDay(accessMs);
  const renewalText = fmtDay(renewalMs);
  const currentRank = PLAN_ORDER.indexOf(planId);
  const downgradeTarget = planId === 'business' ? 'personal' : ((planId === 'personal' || planId === 'trial') ? 'free' : '');
  const planCards = PLAN_ORDER.map((id) => {
    const p = PLAN_RULES[id];
    const on = planId === id;
    let foot = '';
    if (on) foot = '';
    else if (id === 'trial') foot = planId !== 'free' ? '' : (account.signedIn
      ? `<button type="button" class="btn btn-secondary btn-sm mt8" data-action="start-trial">Start 14 day trial</button>`
      : `<a class="btn btn-secondary btn-sm mt8" href="${signinFor('Trial')}">Start 14 day trial</a>`);
    else if (id === 'personal') foot = planId === 'business'
      ? `<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>`
      : `<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="personal">Choose Personal</button>`;
    else if (id === 'business') foot = `<button type="button" class="btn btn-secondary btn-sm mt8" data-action="checkout-plan" data-plan="business">Choose Business</button>`;
    else if (id === 'free') foot = account.signedIn && currentRank > PLAN_ORDER.indexOf('free')
      ? `<button type="button" class="btn btn-secondary btn-sm mt8" data-action="downgrade-ask" data-plan="free">Switch to Free</button>`
      : '';
    else foot = `<a class="btn btn-secondary btn-sm mt8" href="${withBase('/contact/')}">Contact Kleen</a>`;
    return `<div class="plan-card" role="group" aria-label="${esc(p.name)} plan${on ? ', current plan' : ''}">
      <span class="plan-top"><span class="plan-name">${esc(p.name)}</span>${on ? '<span class="pill pill-measured">Current</span>' : ''}</span>
      <span class="plan-who">${esc(p.who)}</span>
      <span class="plan-price">${esc(p.price)}</span>
      ${foot}
    </div>`;
  }).join('');
  const planNote = account.signedIn && account.role !== 'owner'
    ? (roleNote(account) || 'Only an owner can change the plan.')
    : 'Choose a plan. A paid plan opens a test checkout; the plan changes after you confirm and no card is charged.';

  function meter(label, used, limit, note = '', unlimitedLabel = 'No limit', override = '') {
    const numeric = typeof limit === 'number';
    const pct = numeric ? Math.min(100, Math.round((used / limit) * 100)) : (limit === false || limit === 0 ? 0 : 100);
    const valueText = override || (limit === false ? 'Locked' : `${used} / ${numeric ? limit : unlimitedLabel}`);
    return `<div class="usage-row">
      <div class="usage-top"><span class="usage-name">${esc(label)}</span><span class="usage-val num">${esc(valueText)}</span></div>
      <div class="meter-track" aria-hidden="true"><span class="meter-fill" style="width:${pct}%"></span></div>
      ${note ? `<p class="hint mt8">${note}</p>` : ''}
    </div>`;
  }

  const savedLimit = rules.maxSavedResults;
  const apiNote = rules.apiKeys ? '' : esc(lockNote(account, 'apiKeys').text);
  const grace = exportGraceActive(account);
  const exportNote = rules.exports ? '' : (grace ? `Your last export stays available until ${esc(fmtDay(account.exportGraceUntil))}.` : esc(lockNote(account, 'exports').text));
  const exportMeterVal = rules.exports ? 'On' : (grace ? 'Last export only' : 'Locked');
  const usageHtml = `<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    ${meter('Saved results', savedUsed, savedLimit, savedLimit ? `Free keeps ${rules.maxSavedResults} saved results.${allSaved.length > savedUsed ? ` You have ${allSaved.length} saved results in this browser.` : ''}` : '', 'Unlimited')}
    ${meter('History kept', 1, 1, rules.historyDays ? `${rules.historyDays} days on Free.` : '', 'Full', rules.historyDays ? `${rules.historyDays} days` : 'Full history')}
    ${rules.teamDashboard
      ? meter('Seats in team list', usedSeats, rules.seats, typeof rules.seats === 'number' ? `${esc(rules.seatsNote || `${rules.seats} seats included`)} in this browser.` : 'Seats follow your custom terms in this browser.', 'Custom seats')
      : meter('Seats in team list', 0, false, `No team list on ${esc(rules.name)}. Team workspace is on Business and above.`, '', 'Locked')}
    ${meter('Provider keys kept in this browser', keysUsed, rules.apiKeys ? true : false, apiNote, 'Unlimited', rules.apiKeys ? `${keysUsed} connected` : 'Locked')}
    ${meter('Exports', rules.exports ? 1 : 0, rules.exports ? true : false, exportNote, 'On', exportMeterVal)}
  </section>`;

  const markYes = '<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const markNo = '<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>';
  const yes = (b) => (b ? markYes : markNo);
  const matrixRows = [
    ['Who it is for', (p) => esc(p.who)],
    ['Price', (p) => esc(p.price)],
    ['Account', (p) => esc(p.account)],
    ['Enter tokens by hand', () => yes(true)],
    ['Provider keys in this browser', (p) => yes(p.apiKeys)],
    ['History kept', (p) => esc(p.historyDays ? `${p.historyDays} days` : 'Full')],
    ['Saved results', (p) => esc(p.maxSavedResults ? String(p.maxSavedResults) : 'Unlimited')],
    ['Exports (JSON and CSV)', (p) => yes(p.exports)],
    ['API and SDK', () => markNo],
    ['Integrations', () => markNo],
    ['Carbon credit purchase', () => markNo],
    ['Seats in team list (this browser)', (p) => esc(!p.teamDashboard ? 'No team list' : (typeof p.seats === 'number' ? (p.id === 'business' ? `${p.seats} seats included` : String(p.seats)) : 'Custom seats'))],
    ['Team workspace and dashboard (this browser)', (p) => yes(p.teamDashboard)],
  ];
  const matrixHtml = `<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${PLAN_ORDER.map((id) => `<th scope="col" class="${id === planId ? 'is-current' : ''}">${esc(PLAN_RULES[id].name)}${id === planId ? '<span class="sub">Current</span>' : ''}</th>`).join('')}</tr></thead>
        <tbody>
          ${matrixRows.map(([label, fn]) => `<tr><th scope="row">${esc(label)}</th>${PLAN_ORDER.map((id) => `<td class="${id === planId ? 'is-current' : ''}" data-plan="${esc(PLAN_RULES[id].name)}">${fn(PLAN_RULES[id])}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
    <p class="hint mt12">Prices and limits match the <a href="${withBase('/mockup/analyze/')}">Analyze plans</a>. Green check: included. Red cross: not in this release. Paid plans use a test checkout; no card is charged. Trial is 14 days of Personal.</p>
  </section>`;

  const downgradeRows = (targetId) => {
    const from = rules;
    const to = PLAN_RULES[targetId];
    if (!to) return '';
    const onoff = (b) => (b ? 'On' : 'Locked');
    const rows = [];
    if (from.price !== to.price) rows.push(['Price', `${from.price} -> ${to.price}`]);
    if (from.historyDays !== to.historyDays) rows.push(['History kept', `${from.historyDays ? `${from.historyDays} days` : 'Full'} -> ${to.historyDays ? `${to.historyDays} days` : 'Full'}`]);
    rows.push(['Saved results', `${typeof from.maxSavedResults === 'number' ? from.maxSavedResults : 'Unlimited'} -> ${typeof to.maxSavedResults === 'number' ? to.maxSavedResults : 'Unlimited'}`]);
    if (from.exports !== to.exports) rows.push(['Exports (JSON and CSV)', `${onoff(from.exports)} -> ${onoff(to.exports)}`]);
    if (from.apiKeys !== to.apiKeys) rows.push(['Provider keys in this browser', `${onoff(from.apiKeys)} -> ${onoff(to.apiKeys)}`]);
    if (from.teamDashboard !== to.teamDashboard) rows.push(['Team workspace and dashboard (this browser)', `${onoff(from.teamDashboard)} -> ${onoff(to.teamDashboard)}`]);
    if (from.seats !== to.seats) rows.push(['Seats', `${typeof from.seats === 'number' ? from.seats : 'Custom'} -> ${typeof to.seats === 'number' ? to.seats : 'Custom'}`]);
    if (from.support !== to.support) rows.push(['Support', `${from.support} -> ${to.support}`]);
    return rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
  };
  const targetValid = state.downgrade && PLAN_RULES[state.downgrade] && state.downgrade !== planId && PLAN_ORDER.indexOf(state.downgrade) < currentRank;
  const downgradeHtml = targetValid ? (() => {
    const to = PLAN_RULES[state.downgrade];
    const explainsLock = !to.exports && rules.exports
      ? 'Exports lock on the new plan. If you exported before, your last export stays available to download here for 30 days.'
      : '';
    return `<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${esc(to.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">Your account, email, saved results, receipts and data stay in this browser. This is what changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${downgradeRows(state.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${explainsLock} Data that is older or over the new limits stays in this browser but is hidden by plan limits.</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${esc(state.downgrade)}">Confirm downgrade to ${esc(to.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${esc(rules.name)}</button>
      </div>
    </section>`;
  })() : '';

  const receipts = loadReceipts();
  const receiptRows = receipts.map((r) => `<tr>
      <td class="num">${esc(receiptDateText(r))}</td>
      <td><span class="model-name">${esc(r.id)}</span><span class="sub">${esc(r.title)}</span></td>
      <td class="r num">${esc(fmtReceiptUsd(r.amountUsd))}</td>
      <td class="r"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${esc(r.id)}">Download receipt</button></td>
    </tr>`).join('');
  const receiptsHtml = `<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${receipts.length}</span></div>
    <p class="hint">Test receipts stay in this browser. They are not added to the public ledger.</p>
    ${receipts.length === 0
      ? '<p class="hint mt8">No receipts yet.</p>'
      : `<div class="table-wrap scroll mt12" tabindex="0" role="region" aria-label="Receipts table, scroll sideways if needed"><table class="table"><caption class="sr-only">Plan and credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${receiptRows}</tbody></table></div>`}
  </section>`;
  const lastExp = loadLastExport();
  const lastExportHtml = grace ? `<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Exports are locked on ${esc(rules.name)}. Your last export from the previous plan stays available until ${esc(fmtDay(account.exportGraceUntil))}.</p>
    ${lastExp ? `<p class="hint mt8">${esc(lastExp.name)} · saved ${esc(String(lastExp.at || '').slice(0, 10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>` : '<p class="hint mt8">No export file was saved in this browser before the downgrade.</p>'}
  </section>` : '';

  const accountLine = account.signedIn
    ? `<p class="hint mt8">Signed in as ${esc(account.email || 'Account')}.</p>`
    : (account.email
      ? `<p class="hint mt8">Signed out. Account ${esc(account.email)} and plan stay in this browser. <a href="${SIGNIN_HREF}">Sign in</a></p>`
      : '<p class="hint mt8">No account. Data stays in this browser.</p>');
  const renewalHtml = isPaid ? `<div class="mt12">
    ${canceled
      ? `<p class="hint"><strong class="k-inline">Renewal canceled.</strong> Your ${esc(rules.name)} plan stays active in this browser until ${esc(accessText)}. Then it moves to Free and your data stays. No billing runs.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`
      : `<p class="hint"><strong class="k-inline">Renewal date:</strong> ${renewalText ? `next renewal ${esc(renewalText)}.` : 'not set for this test plan.'} Test plan; no card is charged. Cancel any time; access in this browser ends at the end of the current test month.</p>`}
    <div class="row-actions mt12">
      ${!canceled ? '<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>' : ''}
      ${downgradeTarget ? `<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${esc(downgradeTarget)}">Downgrade to ${esc(PLAN_RULES[downgradeTarget].name)}</button>` : ''}
    </div>
  </div>` : (planId === 'trial' && downgradeTarget ? `<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>` : '');

  const chatSignin = (plan) => withBase(`/signin?plan=${encodeURIComponent(plan)}&return=${encodeURIComponent(withBase('/mockup/chat/'))}`);
  const chatHtml = `<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="hint">Kleen Chat is a preview in this browser. Replies are scripted, connectors and files are simulated, and no Chat subscription is charged.</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${chatSignin('Chat Plus')}">Open Kleen Chat</a></p>
  </section>`;

  const priceText = isPaid ? `${rules.price}. Test checkout; no card is charged.` : `${rules.price}.`;
  return `<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage against plan limits, and how the plans differ.</p>
      <p class="hint mt8">Your account and plan stay in this browser. Test checkout; no card is charged.</p>
    </div>
    ${trialNote}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${esc(rules.name)}</span></div>
      <p class="hint"><strong class="k-inline">${esc(rules.name)}:</strong> ${esc(rules.who)}. ${esc(rules.account)}. Price: ${esc(priceText)}</p>
      ${accountLine}
      ${renewalHtml}
      ${downgradeHtml}
    </section>
    ${lastExportHtml}
    ${receiptsHtml}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2><span class="pill pill-optional">Plans</span></div>
      <p class="hint">${esc(planNote)}</p>
      <div class="plan-grid mt12">${planCards}</div>
    </section>
    ${usageHtml}
    ${chatHtml}
    ${matrixHtml}
  </div>`;
}

// ------------------------------------------------------------------ Checkout
export function viewCheckout(state, account) {
  const co = state.checkout;
  if (!co) {
    return `<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>`;
  }
  if (co.receiptId) {
    const r = findReceipt(co.receiptId);
    if (r) {
      const creditTonnes = Number(r.tonnes) || 0;
      const item = r.kind === 'credit'
        ? `${sig(creditTonnes, 3)} ${Math.abs(creditTonnes - 1) < 0.0005 ? 'tonne' : 'tonnes'} of CO2 test order (not retired)`
        : `${PLAN_RULES[r.plan || 'personal'] ? PLAN_RULES[r.plan || 'personal'].name : 'Kleen'} plan test order (this browser only)`;
      return `<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">Test receipt ${esc(r.id)} is saved in this browser. No card was charged.</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${esc(r.id)}">
          <div class="panel-head"><h2 class="section-title">${esc(r.title)}</h2><span class="pill pill-measured">${esc(r.id)}</span></div>
          <div class="mt12">
            ${kvLine('Order number', esc(r.id))}
            ${kvLine('Test amount', esc(fmtReceiptUsd(r.amountUsd)))}
            ${kvLine('Date', esc(receiptDateText(r)))}
            ${kvLine('Item', esc(item))}
            ${kvLine('Status', 'Test order. No card was charged.')}
            ${r.kind === 'credit' ? `${kvLine('Reference', esc(r.referenceId || TEST_FIELD))}${kvLine('Project', esc(r.projectName || TEST_FIELD))}${kvLine('Registry', esc(r.registryName || TEST_FIELD))}${kvLine('Retirement date', esc(r.retirementDate || TEST_FIELD))}` : ''}
            ${r.cardLast4 ? kvLine('Card', `test card ending ${esc(r.cardLast4)}`) : ''}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${esc(r.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${r.kind === 'credit' ? '<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>' : ''}
          </div>
        </section>
      </div>`;
    }
  }
  const isCredit = co.kind === 'credit';
  const plan = isCredit ? null : (PLAN_RULES[co.plan] || PLAN_RULES.personal);
  const amount = isCredit ? Number(co.amountUsd) || 0 : PLAN_PRICES[co.plan] || 0;
  const title = isCredit ? `${sig(Number(co.tonnes) || 0, 3)} t CO2 test order` : `${plan.name} test order`;
  const orderTonnes = Number(co.tonnes) || 0;
  const detail = isCredit
    ? `Test order · ${co.portfolioName || 'Carbon'} portfolio · ${sig(orderTonnes, 3)} ${Math.abs(orderTonnes - 1) < 0.0005 ? 'tonne' : 'tonnes'} of CO2 at $${co.pricePerTonne} per tonne. Test checkout; no card is charged and no credits are retired.`
    : `Test checkout · $${amount} per month for the ${plan.name} plan. No card is charged.`;
  const f = state.fields || {};
  const err = state.checkoutError ? `<p class="key-status error mt8" role="alert">${esc(state.checkoutError)}${state.checkoutOffline ? ' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>' : ''}</p>` : '';
  const backHref = isCredit ? '#/carbon' : '#/billing';
  return `<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${esc(detail)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${esc(title)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${esc(fmtUSD(amount))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test cards: 4242 4242 4242 4242 succeeds. 4000 0000 0000 0002 is declined. Any future date and any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${esc(f['co-name'] || '')}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${esc(f['co-card'] || '')}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${esc(f['co-exp'] || '')}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${esc(f['co-cvc'] || '')}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${esc(fmtUSD(amount))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${state.checkoutError ? err : `<p class="hint mt8">No card is charged. A test receipt is saved in this browser.</p>`}
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Settings
export function viewSettings(state, account) {
  const rules = planRules(account);
  const owner = isOwner(account);
  const editor = canEdit(account);
  const wsEditable = rules.workspace && owner && editor;
  const wsNote = !rules.workspace
    ? `${esc(lockNote(account, 'workspace').text)} <a href="#/billing">See plans</a>`
    : !owner
      ? 'Only an owner can rename the workspace.'
      : '';
  const wsValue = workspaceLabel(account);
  const f = state.fields || {};
  const wsDraft = f['ws-name'] !== undefined ? f['ws-name'] : wsValue;

  const loc = state.location || {};
  const countries = new Map();
  for (const a of (state.areas || [])) {
    if (a.kind === 'anchor') continue;
    if (a.countryCode && a.country) countries.set(a.countryCode, a.country);
  }
  const countryList = [...countries.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const countryOpts = `<option value="">No country selected</option>` + countryList.map(([code, name]) => `<option value="${esc(code)}" ${loc.country === code ? 'selected' : ''}>${esc(name)}</option>`).join('');
  let areaField = '';
  if (loc.country) {
    const areas = (state.areas || []).filter((a) => a.countryCode === loc.country && a.kind !== 'anchor');
    if (areas.length) {
      areaField = `<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${areas.map((a) => `<option value="${esc(a.id)}" ${loc.area === a.id ? 'selected' : ''}>${esc(a.site)}</option>`).join('')}
      </select></label>`;
    }
  }
  const regionCountryName = loc.country ? (countryList.find(([code]) => code === loc.country)?.[1] || loc.country) : '';
  const regionNow = loc.place || (loc.area && (state.areas || []).find((a) => a.id === loc.area)?.site) || regionCountryName || 'Not set';
  const canExportAll = rules.exports;
  const exportsGrace = exportGraceActive(account);
  const exportNote = canExportAll
    ? 'Downloads saved results, manual rows, usage data, plan state, receipts and settings as JSON. Saved keys are left out.'
    : `${esc(lockNote(account, 'exports').text)}${exportsGrace ? ` Your last export stays available on Billing until ${esc(fmtDay(account.exportGraceUntil))}.` : ''} <a href="#/billing">${exportsGrace ? 'Open Billing' : 'See plans'}</a>`;
  const clearAllowed = isOwner(account) && editor;
  const clearNote = clearAllowed ? '' : 'Only an owner can clear browser data.';
  const hasAccount = !!(account.email || account.name || account.plan !== 'free' || account.chatPlan);
  const deleteAllowed = hasAccount && isOwner(account) && editor;
  const note = (key) => (state.settingsNote && state.noteAt === key ? `<p class="hint mt8" role="status">${esc(state.settingsNote)}</p>` : '');

  return `<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, default region, units and the data kept in this browser.</p>
    </div>
    ${roleBanner(account)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Walk through your name, region, a first estimate and connections. It takes about a minute.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace name</h2><span class="pill pill-optional">${esc(rules.name)}</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${esc(wsDraft)}"${wsEditable ? '' : ' disabled'}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${wsEditable ? '' : ' disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${wsNote ? `<p class="hint mt8">${wsNote}</p>` : '<p class="hint mt8">Shown in the top bar. Stored in this browser only.</p>'}
      ${note('workspace')}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill pill-measured">${esc(regionNow)}</span></div>
      <p class="hint">Sets the estimate region for Results and the Regions explorer. Clear the country to use the default provider routing split. You can also pick a region on the Regions map.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${editor ? '' : ' disabled'}>${countryOpts}</select></label>
        ${areaField}
      </div>
      ${note('region')}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Kleen uses metric units: energy in Wh or kWh, water in mL or L, CO2 in g or kg, picked by size.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${canExportAll ? 'pill-measured' : 'pill-optional'}">${canExportAll ? 'Included' : 'Locked'}</span></div>
      <p class="hint">${exportNote}</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" data-action="export-all"${canExportAll ? '' : ' disabled aria-disabled="true"'}>Export all data (JSON)</button></p>
      ${note('export')}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, provider keys, manual rows, sign-in, plan, receipts, Inbox items and settings from this browser. The app then opens in a clean Free state. To remove one saved result, use Delete on the Dashboard.</p>
      ${clearAllowed && state.confirmClear
        ? `<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${canExportAll ? '<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>' : ''}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`
        : `<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${clearAllowed ? '' : ' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${clearNote ? `<p class="hint mt8">${esc(clearNote)}</p>` : ''}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${hasAccount ? '<span class="pill pill-rejected">Cannot be undone</span>' : '<span class="pill pill-optional">None</span>'}</div>
      ${!hasAccount
        ? '<p class="hint">No account is stored in this browser.</p>'
        : `<p class="hint">Deletes the account for ${esc(account.email || 'this browser')} and every Kleen account key in this browser: plan, saved results, manual rows, provider keys, receipts, Inbox items, team list, onboarding, settings and Kleen Chat preview history. Your light or dark theme choice stays.</p>
          ${deleteAllowed
            ? (state.confirmDelete
              ? `<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>`
              : `<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>`)
            : '<p class="hint mt8">Only an owner can delete the account.</p>'}`}
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Inbox
export function viewInbox(state) {
  const store = loadInbox();
  const items = store.items;
  const unread = inboxUnread(store);
  const head = `<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">Notifications from real events in this app, newest first. Stored in this browser.</p>
  </div>`;
  if (!items.length) {
    return `<div class="stack">
      ${head}
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="hint mt8">Sign in, save a result or change your plan and updates will show here.</p>
        <p class="mt16"><a class="btn btn-primary" href="#/">Open the calculator</a></p>
      </section>
    </div>`;
  }
  const rows = items.map((n) => {
    const unreadItem = !n.read;
    let actionHtml = '';
    if (n.action && n.action.href) {
      actionHtml = `<a class="linkbtn" href="${esc(n.action.href)}" data-action="inbox-open-link" data-id="${esc(n.id)}">${esc(n.action.label)}</a>`;
    } else if (n.action && n.action.action) {
      actionHtml = `<button type="button" class="linkbtn" data-action="${esc(n.action.action)}" data-id="${esc(n.id)}">${esc(n.action.label)}</button>`;
    }
    const readHtml = unreadItem
      ? `<button type="button" class="linkbtn" data-action="inbox-read" data-id="${esc(n.id)}">Mark read</button>`
      : '<span class="inbox-read-state">Read</span>';
    return `<li class="inbox-item${unreadItem ? ' is-unread' : ''}">
      <span class="inbox-ico" aria-hidden="true">${inboxIcon(n.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${esc(n.title)}</h3>
          ${unreadItem ? '<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>' : ''}
        </div>
        <p class="inbox-text">${esc(n.text)}</p>
        <div class="inbox-meta">
          <time datetime="${esc(n.at)}">${esc(inboxTime(n.at))}</time>
          <span class="inbox-actions">${actionHtml}${readHtml}</span>
        </div>
      </div>
    </li>`;
  }).join('');
  return `<div class="stack">
    ${head}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${unread ? 'pill-measured' : 'pill-optional'}">${unread ? `${unread} unread` : 'All read'}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${unread ? '' : ' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${state && state.inboxNote ? `<p class="hint inbox-note" role="status">${esc(state.inboxNote)}</p>` : ''}
      <ul class="inbox-list" role="list">${rows}</ul>
    </section>
  </div>`;
}
