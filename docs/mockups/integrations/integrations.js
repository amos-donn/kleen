/* Kleen integrations mockup. Demo only: no network calls, no popups, no real connections.
   Keys stay in memory. Demo connections are saved in this browser under kleen.mockup.integrations.v1. */

const $ = (sel, root = document) => root.querySelector(sel);
const app = $('#app');
const live = $('#live');

const STORE_KEY = 'kleen.mockup.integrations.v1';

const ICON = {
  arrow: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
  arrowLeft: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>',
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const GROUP_LABEL = { ai: 'AI provider', tool: 'Tool' };
const KIND_LABEL = { key: 'API key', oauth: 'OAuth' };
const PLAN_TEXT = 'Integrations are on Business ($100 per month), Enterprise and Government. This mockup shows a Business workspace.';

const CATALOG = [
  {
    id: 'openai', name: 'OpenAI', group: 'ai', kind: 'key',
    tagline: 'Reads organization usage and cost by model and day, so you do not enter tokens by hand.',
    schedule: 'On connect test, then on refresh.',
    keyLabel: 'Admin key', keyNoun: 'admin key', placeholder: 'sk-admin-...',
    hint: 'Admin key starting with sk-admin-. Needs organization usage read access.',
    keyError: 'Enter the full admin key.',
    consoleUrl: 'https://platform.openai.com/api-keys', consoleLabel: 'OpenAI API keys page',
    reads: 'Reads from OpenAI only: organization usage completions and costs. The key goes only to OpenAI.',
    roleFix: 'Check that it is an admin key, not a normal API key.',
    permFix: 'Create or edit the key so it is an admin key with organization usage read access, not a normal API key.',
    permNote: 'Admin access confirmed',
  },
  {
    id: 'anthropic', name: 'Anthropic', group: 'ai', kind: 'key',
    tagline: 'Reads Console usage and cost by model and day.',
    schedule: 'On connect test, then on refresh.',
    keyLabel: 'Console Admin key', keyNoun: 'Console Admin key', placeholder: 'sk-ant-admin...',
    hint: 'Console Admin key starting with sk-ant-admin. A workspace key does not work.',
    keyError: 'Enter the full Console Admin key.',
    consoleUrl: 'https://console.anthropic.com/settings/keys', consoleLabel: 'Anthropic Console keys page',
    reads: 'Reads from Anthropic only: the organizations usage report (beta). The key goes only to Anthropic.',
    roleFix: 'Check that it is a Console Admin key, not a workspace key.',
    permFix: 'Create or edit the key in the Anthropic Console so it is a Console Admin key with usage read access, not a workspace key.',
    permNote: 'Console Admin access confirmed',
  },
  {
    id: 'google', name: 'Google', group: 'ai', kind: 'key', planned: true,
    tagline: 'Planned. Reads Gemini token usage so Kleen can estimate energy, water and CO2.',
    schedule: 'On connect test, then on refresh.',
    plannedNote: 'Google (Gemini) usage is planned. The credential type and the usage API must be confirmed before this integration is built. No usage call exists in Kleen today. This screen shows the planned paste-key step only.',
    keyLabel: 'Google Cloud credential (planned)', keyNoun: 'Google Cloud credential', placeholder: 'Demo credential',
    hint: 'Planned. The real credential type is not set yet, so no key format is claimed here.',
    keyError: 'Enter a demo credential to continue.',
    consoleUrl: 'https://console.cloud.google.com/apis/credentials', consoleLabel: 'Google Cloud credentials page (placeholder)',
    consoleNote: 'This link is a placeholder and may change.',
    reads: 'Planned. No Google usage call exists in Kleen today. Nothing is read.',
    roleFix: 'Check that the credential can read Gemini usage (the Google credential type is still to be confirmed).',
    permFix: 'Confirm the Google credential type and usage API in discovery, then paste a credential that can read Gemini usage.',
    permNote: 'Planned scope confirmed (demo)',
  },
  {
    id: 'openrouter', name: 'OpenRouter', group: 'ai', kind: 'key',
    tagline: 'Reads tokens and spend by model and day.',
    schedule: 'On connect test, then on refresh.',
    keyLabel: 'Management key', keyNoun: 'management key', placeholder: 'sk-or-v1-...',
    hint: 'Management key only. A normal OpenRouter API key does not work.',
    keyError: 'Enter the full management key.',
    consoleUrl: 'https://openrouter.ai/settings/keys', consoleLabel: 'OpenRouter keys page',
    reads: 'Reads from OpenRouter only: the activity endpoint. The key goes only to OpenRouter.',
    roleFix: 'Check that it is a management key, not a normal API key.',
    permFix: 'Create a management key in OpenRouter, not a normal API key, then paste it again.',
    permNote: 'Management access confirmed',
  },
  {
    id: 'slack', name: 'Slack', group: 'tool', kind: 'oauth',
    tagline: 'Posts the weekly summary to a channel you choose.',
    schedule: 'Weekly, and on Send now once built.',
    workspaceLabel: 'Slack workspace',
    scopes: [
      { label: 'List the channels you choose from', code: 'channels:read' },
      { label: 'Post messages to the channel you choose', code: 'chat:write' },
    ],
    destLabel: 'Channel', destType: 'select', destOptions: ['#ai-usage', '#eng-reports'], destDefault: '#ai-usage',
    destHint: 'Demo channels. Nothing is posted in this demo.',
    sends: 'Totals only: energy, water and CO2 with low to high ranges and source links, plus period and workspace name. Never prompts, never keys.',
  },
  {
    id: 'github', name: 'GitHub', group: 'tool', kind: 'oauth',
    tagline: 'Opens a weekly report issue in a repository you choose.',
    schedule: 'Weekly, and on Send now once built.',
    workspaceLabel: 'GitHub account',
    scopes: [
      { label: 'Read the repositories you choose', code: 'Issues: read' },
      { label: 'Create issues in the repositories you choose', code: 'Issues: write' },
      { label: 'Read basic repository metadata', code: 'metadata: read' },
    ],
    destLabel: 'Repository', destType: 'select', destOptions: ['acme/reports', 'acme/platform'], destDefault: 'acme/reports',
    destHint: 'Demo repositories. No issue is created in this demo.',
    sends: 'The same sourced totals as the Slack summary, as an issue body. Reads the repository list and issue write access only. No access to code contents is requested.',
  },
  {
    id: 'googledrive', name: 'Google Drive', group: 'tool', kind: 'oauth',
    tagline: 'Saves the monthly report (PDF or CSV) to a folder you choose.',
    schedule: 'Monthly, and on Send now once built.',
    workspaceLabel: 'Google Drive',
    scopes: [
      { label: 'Create and open only the report files and folder you choose', code: 'drive.file' },
    ],
    destLabel: 'Folder name', destType: 'text', destDefault: 'Kleen reports',
    destHint: 'Demo value. No file is uploaded in this demo.',
    sends: 'The report file only: totals, ranges, sources and period. No keys, no prompts.',
  },
];

const BY_ID = new Map(CATALOG.map((it) => [it.id, it]));

const DEMO_KEYS = {
  invalid: 'sk-demo-invalid',
  perm: 'sk-demo-perm',
  cors: 'sk-demo-cors',
};

const PRESET_CONNECTIONS = {
  openai: { status: 'connected', dest: 'Organization: Demo workspace', since: '2026-12-20T09:10:00Z', lastSync: '2026-12-23T15:40:00Z' },
  slack: { status: 'connected', dest: '#ai-usage', since: '2026-12-21T11:00:00Z', lastSync: '2026-12-23T09:00:00Z' },
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function fmtWhen(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Unknown time';
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${MONTHS[d.getUTCMonth()]} ${dd}, ${d.getUTCFullYear()} at ${hh}:${mm} UTC`;
}
function fmtWhenShort(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Unknown';
  return `${MONTHS[d.getUTCMonth()].slice(0, 3)} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}
function fmtTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`;
}

const clone = (obj) => JSON.parse(JSON.stringify(obj));

function freshDraft(overrides = {}) {
  return { key: '', showKey: false, dest: '', testState: 'idle', testRows: [], error: null, fixMode: false, ...overrides };
}
function defaultState() {
  return {
    filter: 'all', view: 'list', activeId: null, step: 1, draft: freshDraft(),
    connections: clone(PRESET_CONNECTIONS), confirmId: null, notice: null, syncNote: null,
  };
}

function loadConnections() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return clone(PRESET_CONNECTIONS);
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || !saved.connections || typeof saved.connections !== 'object') return clone(PRESET_CONNECTIONS);
    const out = {};
    for (const it of CATALOG) {
      const c = saved.connections[it.id];
      if (!c || typeof c !== 'object') continue;
      if (c.status === 'connected' && typeof c.dest === 'string' && typeof c.lastSync === 'string' && !Number.isNaN(new Date(c.lastSync).getTime())) {
        out[it.id] = { status: 'connected', dest: c.dest.slice(0, 120), since: typeof c.since === 'string' ? c.since : c.lastSync, lastSync: c.lastSync };
      } else if (c.status === 'error' && c.error && typeof c.error.title === 'string') {
        out[it.id] = {
          status: 'error', dest: typeof c.dest === 'string' ? c.dest.slice(0, 120) : '',
          since: typeof c.since === 'string' ? c.since : null, lastSync: typeof c.lastSync === 'string' ? c.lastSync : null,
          error: {
            title: String(c.error.title).slice(0, 140), line: String(c.error.line || '').slice(0, 240),
            fixLine: String(c.error.fixLine || '').slice(0, 240), detail: String(c.error.detail || '').slice(0, 400),
            fixes: Array.isArray(c.error.fixes) ? c.error.fixes.slice(0, 5).map((f) => String(f).slice(0, 200)) : [],
          },
        };
      }
    }
    return out;
  } catch {
    return clone(PRESET_CONNECTIONS);
  }
}

let state = Object.assign(defaultState(), { connections: loadConnections() });
let testTimer = null;
let liveTimer = null;

function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ v: 1, connections: state.connections })); } catch { /* storage can be blocked */ }
}
function announce(message) {
  if (!live) return;
  live.textContent = '';
  clearTimeout(liveTimer);
  liveTimer = setTimeout(() => { live.textContent = message; }, 40);
}

function counts() {
  const vals = Object.values(state.connections);
  return { connected: vals.filter((c) => c.status === 'connected').length, attention: vals.filter((c) => c.status === 'error').length, total: CATALOG.length };
}
function lastSyncIso() {
  const times = Object.values(state.connections).filter((c) => c.status === 'connected' && c.lastSync).map((c) => c.lastSync).sort();
  return times.length ? times[times.length - 1] : null;
}
function activeIntegration() { return BY_ID.get(state.activeId) || null; }

/* ---------- shared pieces ---------- */

function demoBarHtml(withExample = true) {
  const c = counts();
  const anyError = c.attention > 0;
  const canExample = anyError || c.connected > 0;
  const exampleBtn = withExample
    ? `<button type="button" class="btn btn-secondary btn-sm" data-action="error-example" ${canExample ? '' : 'disabled'}>${anyError ? 'Clear error example' : 'Show error example'}</button>${canExample ? '' : '<span class="hint">Connect an integration first</span>'}`
    : '';
  return `<section class="demo-bar" aria-label="Demo controls">
    <div class="demo-copy"><span class="pill pill-mint">Demo</span><p>No connection is real. No key or consent leaves this browser. Tests and syncs are simulated.</p></div>
    <div class="demo-ctl"><span class="ctl-label">Demo tools</span>${exampleBtn}<button type="button" class="btn btn-quiet btn-sm" data-action="reset-demo">Reset demo</button></div>
  </section>`;
}

function noticeLineHtml(text) {
  return `<p class="notice-line" role="status"><span class="sq" aria-hidden="true"></span><span>${esc(text)}</span></p>`;
}

/* ---------- list view ---------- */

function cardHtml(it) {
  const con = state.connections[it.id];
  const status = con ? con.status : 'idle';
  const pill = status === 'connected'
    ? '<span class="pill pill-mint">Connected</span>'
    : status === 'error'
      ? '<span class="pill pill-danger">Needs attention</span>'
      : '<span class="pill pill-muted">Not connected</span>';
  const kicker = `${GROUP_LABEL[it.group]} · ${KIND_LABEL[it.kind]}${it.planned ? ' · Planned' : ''}`;
  let meta;
  let actions;
  if (status === 'connected') {
    meta = `<dl class="kv">
      <dt>${it.kind === 'key' ? 'Account' : `${it.destLabel}`}</dt><dd>${esc(con.dest)}</dd>
      <dt>Last sync</dt><dd class="mono">${esc(fmtWhen(con.lastSync))} (demo)</dd>
      <dt>Stored</dt><dd>${it.planned ? 'Planned: storage rule to confirm in discovery. In this demo: not saved.' : it.kind === 'key' ? 'In this browser in production. In this demo: not saved.' : 'Encrypted on Kleen servers in production. In this demo: no token.'}</dd>
    </dl>`;
    actions = `<button type="button" class="btn btn-secondary btn-sm" data-action="open" data-id="${it.id}">Manage</button><button type="button" class="btn btn-quiet btn-sm" data-action="ask-disconnect" data-id="${it.id}">Disconnect</button>`;
  } else if (status === 'error') {
    meta = `<div class="err-mini" role="note"><strong>${esc(con.error.title)}</strong><p>${esc(con.error.line)}</p></div>`;
    actions = `<button type="button" class="btn btn-primary btn-sm" data-action="fix" data-id="${it.id}">Fix connection</button><button type="button" class="btn btn-quiet btn-sm" data-action="ask-disconnect" data-id="${it.id}">Disconnect</button>`;
  } else {
    meta = `<dl class="kv">
      <dt>${it.kind === 'key' ? 'Credential' : 'Access'}</dt><dd>${it.kind === 'key' ? (it.planned ? 'Credential. Planned: type and storage rule to confirm in discovery. In this demo: memory only.' : 'API key. In production it stays in this browser. In this demo: memory only.') : 'OAuth consent with least-privilege scopes. In this demo: no token.'}</dd>
      <dt>Runs</dt><dd>${esc(it.schedule)}</dd>
    </dl>`;
    actions = `<button type="button" class="btn btn-secondary btn-sm" data-action="open" data-id="${it.id}">Connect ${ICON.arrow}</button>`;
  }
  return `<article class="panel int-card${status === 'error' ? ' is-error' : ''}" id="int-${it.id}" aria-labelledby="int-title-${it.id}">
    <div class="int-top">
      <div><p class="int-kicker">${esc(kicker)}</p><h2 id="int-title-${it.id}" tabindex="-1">${esc(it.name)}</h2></div>
      ${pill}
    </div>
    <p class="int-desc">${esc(it.tagline)}</p>
    <div class="int-meta">${meta}</div>
    <div class="int-actions">${actions}</div>
  </article>`;
}

function confirmHtml(id) {
  const it = BY_ID.get(id);
  if (!it) return '';
  const stored = it.kind === 'key'
    ? 'In production the key stays in this browser only and sync stops. In this demo the saved entry for this browser is removed.'
    : 'In production the OAuth token is deleted from Kleen servers and sends stop. In this demo the saved entry for this browser is removed.';
  return `<section class="panel confirm-panel" id="confirm-panel" role="region" aria-labelledby="confirm-title">
    <div class="panel-head"><h2 id="confirm-title" tabindex="-1">Disconnect ${esc(it.name)}?</h2><span class="pill pill-danger">Confirm</span></div>
    <p class="hint">The saved credential is removed and sync stops. Past reports and ledger records keep their sources. ${esc(stored)}</p>
    <div class="act-row">
      <button type="button" class="btn btn-danger" data-action="confirm-disconnect" data-id="${it.id}">Disconnect ${esc(it.name)}</button>
      <button type="button" class="btn btn-secondary" data-action="cancel-disconnect" data-id="${it.id}">Keep connected</button>
    </div>
  </section>`;
}

function securityHtml() {
  return `<section class="sec-grid" id="security-notes" aria-label="Security notes">
    <div class="panel">
      <div class="panel-head"><h2>Where credentials are stored</h2><span class="pill pill-muted">Security notes</span></div>
      <dl class="kv sec-kv">
        <dt>AI provider keys</dt>
        <dd>In production the key stays in this browser, as Kleen does today (the live app keeps saved keys in this browser). It goes only to that provider, never to Kleen servers and never to Slack, GitHub or Drive. In this demo the key is kept in memory only and is not saved.</dd>
        <dt>Google credential</dt>
        <dd>Planned. The credential type and scope must be confirmed in discovery. In this demo no key is stored or sent.</dd>
        <dt>Tool OAuth tokens</dt>
        <dd>Scheduled sends run when the browser is closed, so in production the token would be stored encrypted on Kleen servers with only the least-privilege scopes listed at connect. Disconnect deletes the token and stops sends. In this demo no token is stored.</dd>
        <dt>Card data</dt>
        <dd>Not part of this flow. Card payments belong to the carbon checkout mockup and go only to a payment processor. Kleen servers and browser storage never hold full card numbers.</dd>
      </dl>
    </div>
    <div class="panel">
      <div class="panel-head"><h2>What Kleen never sends</h2><span class="pill pill-mint">Rules</span></div>
      <ul class="ticks">
        <li><strong>Provider keys.</strong> A key stays where it was entered. It is never sent to an integration, a log or an export.</li>
        <li><strong>Prompt text.</strong> Kleen counts tokens and shows totals. Prompts are never sent to an integration.</li>
        <li><strong>Totals without a source.</strong> Every total leaves with its low to high range, confidence, period and source links.</li>
        <li><strong>Keys in logs and exports.</strong> Keys are left out of exports and logs, as the live app does today.</li>
      </ul>
      <hr class="hr">
      <p class="hint">Disconnect removes the stored credential and stops sync. Past reports and ledger records keep their sources.</p>
    </div>
  </section>`;
}

function listHtml() {
  const c = counts();
  const last = lastSyncIso();
  const filtered = CATALOG.filter((it) => state.filter === 'all' || it.group === state.filter);
  const fbtn = (key, label) => `<button type="button" data-action="filter" data-filter="${key}" aria-pressed="${state.filter === key}">${label}</button>`;
  const resume = state.notice && state.notice.focusId;
  return `
  <header class="page-head">
    <p class="eyebrow"><span class="sq" aria-hidden="true"></span>Business workspace · Integrations</p>
    <h1 id="screen-title" tabindex="-1">Integrations</h1>
    <p class="lead">Connect AI providers to read usage, and tools to send sourced summaries. Demo only: no connection is made and nothing leaves this browser.</p>
  </header>
  ${demoBarHtml(true)}
  ${resume ? noticeLineHtml(state.notice.text) : ''}
  <section class="panel sum-strip" aria-label="Integration summary">
    <div class="cell">
      <p class="cell-k">Connected</p>
      <p class="cell-v">${c.connected} of ${c.total}</p>
      <p class="cell-sub">${c.attention ? `${c.attention} needs attention` : c.connected ? 'All connected are healthy' : 'Nothing connected yet'}</p>
    </div>
    <div class="cell">
      <p class="cell-k">Plan</p>
      <p class="cell-v">Business+</p>
      <p class="cell-sub">${esc(PLAN_TEXT)} <a href="#security-notes">Security notes</a></p>
    </div>
    <div class="cell">
      <p class="cell-k">Last sync (demo)</p>
      <p class="cell-v">${last ? esc(fmtWhenShort(last)) : 'None yet'}</p>
      <p class="cell-sub">${last ? `Latest sync at ${esc(fmtTime(last))}` : 'Connect an integration to start'}</p>
    </div>
  </section>
  <div class="filters">
    <div class="seg" role="group" aria-label="Filter integrations">
      ${fbtn('all', `All (${CATALOG.length})`)}
      ${fbtn('ai', `AI providers (${CATALOG.filter((i) => i.group === 'ai').length})`)}
      ${fbtn('tool', `Tools (${CATALOG.filter((i) => i.group === 'tool').length})`)}
    </div>
    <p class="hint">Showing ${filtered.length} of ${CATALOG.length}. Each card says what it reads or sends and when it runs. Status, last sync and Disconnect work in this demo.</p>
  </div>
  ${state.confirmId ? confirmHtml(state.confirmId) : ''}
  <div class="int-grid">${filtered.map(cardHtml).join('')}</div>
  ${securityHtml()}
  <section class="panel" aria-labelledby="next-title">
    <div class="panel-head"><h2 id="next-title">Next in the demo</h2><span class="pill pill-accent">Carbon</span></div>
    <p class="hint">See how the footprint estimate becomes a credit order with CNaught prices, checkout, a receipt and a ledger entry tied to the same estimate.</p>
    <div class="act-row"><a class="btn btn-secondary" href="/kleen/mockups/carbon-payments/">Open Carbon payments demo ${ICON.arrow}</a></div>
  </section>`;
}

/* ---------- connect view ---------- */

function stepperHtml(labels) {
  return `<ol class="stepper" aria-label="Connect steps">${labels.map((label, i) => {
    const n = i + 1;
    const cls = n === state.step ? 'is-current' : n < state.step ? 'is-done' : '';
    const sr = n === state.step ? ', current step' : n < state.step ? ', done' : '';
    return `<li class="${cls}"${n === state.step ? ' aria-current="step"' : ''}><span class="st-n">Step ${n} of ${labels.length}<span class="sr-only">${sr}</span></span><span class="st-t">${esc(label)}</span></li>`;
  }).join('')}</ol>`;
}

function keySideHtml(it) {
  return `<aside class="panel" aria-label="Demo shortcuts and data access">
    <div class="panel-head"><h2>Try an error</h2><span class="pill pill-muted">Demo keys</span></div>
    <p class="hint">Pick a demo key to see what each error looks like and how to fix it. The demo fills the field and runs the test. No network call is made.</p>
    <div class="demo-keys">
      <button type="button" class="btn btn-secondary btn-sm btn-block" data-action="demo-key" data-kind="invalid">Use a demo key that fails (401)</button>
      <button type="button" class="btn btn-secondary btn-sm btn-block" data-action="demo-key" data-kind="perm">Missing usage permission (403)</button>
      <button type="button" class="btn btn-secondary btn-sm btn-block" data-action="demo-key" data-kind="cors">Browser call blocked (network)</button>
    </div>
    <hr class="hr">
    <h3>What Kleen reads</h3>
    <p class="hint mt8">${esc(it.reads)}</p>
    <p class="hint mt8">Any key of 8 or more characters passes in the demo. Real keys are checked by the provider, not by Kleen.</p>
  </aside>`;
}

function step1Html(it, con, isFix) {
  const d = state.draft;
  const fix = isFix && con && con.error
    ? `<div class="noticebox fix-note mt12"><p><strong>Fix connection: ${esc(con.error.title)}.</strong> ${esc(con.error.fixLine)}</p></div>`
    : '';
  if (it.kind === 'key') {
    const err = d.error ? `<p class="inline-error" id="key-err" role="alert">${esc(d.error)}</p>` : '';
    const planned = it.planned
      ? `<div class="noticebox mt12"><p><strong>Planned integration.</strong> ${esc(it.plannedNote)}</p></div>`
      : '';
    return `<div class="flow-grid">
      <div class="flow-main">
        <section class="panel">
          ${fix}
          <div class="panel-head"><h2>Paste your ${esc(it.keyNoun)}</h2><span class="pill pill-muted">Memory only</span></div>
          <form id="key-form" novalidate>
            <div class="field">
              <label class="field-label" for="api-key">${esc(it.keyLabel)}</label>
              <div class="key-row">
                <input class="input mono" id="api-key" name="api-key" type="${d.showKey ? 'text' : 'password'}" value="${esc(d.key)}" placeholder="${esc(it.placeholder)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="key-hint${d.error ? ' key-err' : ''}"${d.error ? ' aria-invalid="true"' : ''}>
                <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-key" aria-pressed="${d.showKey}" aria-label="${d.showKey ? 'Hide key' : 'Show key'}">${d.showKey ? 'Hide' : 'Show'}</button>
              </div>
              <p class="hint" id="key-hint">${esc(it.hint)} <a href="${esc(it.consoleUrl)}" target="_blank" rel="noopener noreferrer">Open the ${esc(it.consoleLabel)}</a> (new tab). ${it.consoleNote ? esc(it.consoleNote) : ''}</p>
              ${err}
            </div>
            <div class="noticebox mt12"><p>${it.planned ? '<strong>Where the credential is stored:</strong> Planned. The real credential type and storage rule (this browser or an encrypted server credential) must be confirmed in discovery before this integration is built. In this demo the value is kept in memory only, is never sent anywhere, and is cleared on reload or when you leave this screen.' : '<strong>Where the key is stored:</strong> In production this key stays in this browser, as Kleen does today. Kleen does not send it to its own servers. In this demo it is kept in memory only, is never sent anywhere, and is cleared on reload or when you leave this screen.'}</p></div>
            ${planned}
            <div class="act-row">
              <button type="submit" class="btn btn-primary">Test connection</button>
              <button type="button" class="btn btn-quiet" data-action="back-list">Cancel</button>
            </div>
          </form>
        </section>
      </div>
      <div class="flow-side">${keySideHtml(it)}</div>
    </div>`;
  }
  const scopeRows = it.scopes.map((s) => `<div class="scope-row"><span class="tick-sq" aria-hidden="true"></span><div><strong>${esc(s.label)}</strong><span class="scope-code">${esc(s.code)}</span></div></div>`).join('');
  return `<div class="flow-grid">
    <div class="flow-main">
      <section class="panel">
        ${fix}
        <div class="panel-head"><h2>Consent screen (demo)</h2><span class="pill pill-mint">No real popup</span></div>
        <div class="consent">
          <p class="consent-kicker">${esc(it.name)} · Demo authorization</p>
          <h3>Kleen wants to access your ${esc(it.workspaceLabel)}</h3>
          <p class="hint mt8">Signed in as demo@kleen.example (demo). No ${esc(it.name)} page opens and nothing is shared.</p>
          <div class="scope-list">${scopeRows}</div>
          <p class="hint"><strong>What Kleen sends:</strong> ${esc(it.sends)}</p>
        </div>
        <div class="noticebox mt12"><p><strong>Where the token is stored:</strong> Demo consent. No real provider page opens, no token is stored and nothing is shared. In production the encrypted OAuth token would sit on Kleen servers with only these scopes, because scheduled sends run when your browser is closed.</p></div>
        <div class="act-row">
          <button type="button" class="btn btn-primary" data-action="allow">Allow (demo)</button>
          <button type="button" class="btn btn-secondary" data-action="cancel-consent">Cancel</button>
        </div>
      </section>
    </div>
    <div class="flow-side">
      <aside class="panel" aria-label="What this access allows">
        <div class="panel-head"><h2>What this access allows</h2><span class="pill pill-muted">${it.scopes.length} scope${it.scopes.length > 1 ? 's' : ''}</span></div>
        <p class="hint">${esc(it.sends)}</p>
        <hr class="hr">
        <h3>Runs</h3>
        <p class="hint mt8">${esc(it.schedule)}</p>
        <p class="hint mt8">Never sent: provider keys, prompt text, or totals without a range and source.</p>
      </aside>
    </div>
  </div>`;
}

function destFieldHtml(it, d) {
  if (it.destType === 'select') {
    const val = d.dest || it.destDefault;
    return `<div class="field" id="dest-field">
      <label class="field-label" for="dest-input">${esc(it.destLabel)} (demo)</label>
      <select class="input" id="dest-input" data-draft="dest">${it.destOptions.map((o) => `<option value="${esc(o)}"${o === val ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>
      <p class="hint">${esc(it.destHint)}</p>
    </div>`;
  }
  return `<div class="field" id="dest-field">
    <label class="field-label" for="dest-input">${esc(it.destLabel)} (demo)</label>
    <input class="input" id="dest-input" data-draft="dest" type="text" value="${esc(d.dest)}" placeholder="${esc(it.destDefault)}" autocomplete="off">
    <p class="hint">${esc(it.destHint)}</p>
  </div>`;
}

function maskKey(key) {
  if (!key) return 'Not set';
  if (key.length <= 10) return `${key.slice(0, 2)}...${key.slice(-2)} (${key.length} characters)`;
  return `${key.slice(0, 6)}...${key.slice(-4)} (${key.length} characters)`;
}

const ROW_LABEL = { pass: 'Pass', fail: 'Fail', skip: 'Not checked' };
function testRowHtml(r) {
  return `<li class="test-row is-${r.state}"><span class="test-dot" aria-hidden="true"></span><div><span class="test-label">${esc(r.label)}</span><span class="test-note">${esc(r.note)}</span></div><span class="test-state">${ROW_LABEL[r.state] || 'Waiting'}</span></li>`;
}

function testHtml(it) {
  const d = state.draft;
  const rows = d.testRows.length ? `<ul class="test-list" aria-label="Test results">${d.testRows.map(testRowHtml).join('')}</ul>` : '';
  const pill = d.testState === 'ok' ? '<span class="pill pill-mint">Passed</span>'
    : d.testState === 'error' ? '<span class="pill pill-danger">Failed</span>'
      : d.testState === 'testing' ? '<span class="pill pill-muted">Running</span>'
        : '<span class="pill pill-muted">Not run</span>';
  let body;
  if (d.testState === 'testing') {
    body = `<p class="status-line" role="status">Testing the demo connection. No network call is made.</p>
      <div class="act-row"><button type="button" class="btn btn-primary" disabled>Testing</button></div>`;
  } else if (d.testState === 'ok') {
    body = `${rows}
      <div class="okbox" role="status" tabindex="-1" id="test-ok"><p><strong>Connection works.</strong> Nothing was sent to a provider in this demo. All checks passed.</p></div>
      <div class="act-row">
        <button type="button" class="btn btn-primary" id="finish-btn" data-action="finish">Finish</button>
        <button type="button" class="btn btn-secondary" data-action="replace-key">Back</button>
      </div>`;
  } else if (d.testState === 'error' && d.error) {
    body = `${rows}
      <div class="errbox" id="test-alert" role="alert" tabindex="-1">
        <h3>${esc(d.error.title)}</h3>
        <p>${esc(d.error.detail)}</p>
        <p class="mt8"><strong>How to fix:</strong></p>
        <ol>${d.error.fixes.map((f) => `<li>${esc(f)}</li>`).join('')}</ol>
      </div>
      <div class="act-row">
        <button type="button" class="btn btn-primary" data-action="test">Test again</button>
        <button type="button" class="btn btn-secondary" data-action="replace-key">Back</button>
      </div>`;
  } else {
    body = `<p class="hint">No test run yet. The test checks the credential or consent, the permissions and one sample ${it.kind === 'key' ? 'read' : 'write'}. It is simulated in this demo.</p>
      <div class="act-row"><button type="button" class="btn btn-primary" data-action="test">Test connection</button></div>`;
  }
  return `<div class="panel-head"><h2>Connection test</h2>${pill}</div>${body}`;
}

function step2Html(it) {
  const d = state.draft;
  const isKey = it.kind === 'key';
  let credBlock;
  if (isKey) {
    credBlock = `<dl class="kv">
      <dt>${esc(it.keyLabel)}</dt><dd class="mono">${esc(maskKey(d.key))}</dd>
      <dt>${it.id === 'google' ? 'Access (planned)' : 'Access'}</dt><dd>${esc(it.permNote)}</dd>
      <dt>Stored</dt><dd>In memory only. Not saved. Cleared when you leave this screen.</dd>
    </dl>`;
  } else {
    credBlock = `<dl class="kv">
      <dt>Consent</dt><dd>Allowed in the demo (demo@kleen.example)</dd>
      <dt>Scopes</dt><dd>${it.scopes.map((s) => `<span class="mono">${esc(s.code)}</span>`).join(', ')}</dd>
      <dt>Stored</dt><dd>No token is stored. Nothing was shared.</dd>
    </dl>`;
  }
  return `<div class="flow-grid">
    <div class="flow-main">
      <section class="panel">
        <div class="panel-head"><h2>${isKey ? 'Credential' : 'Authorization'}</h2><span class="pill ${isKey ? 'pill-muted' : 'pill-mint'}">${isKey ? 'In memory' : 'Allowed (demo)'}</span></div>
        ${credBlock}
        <hr class="hr">
        ${!isKey ? `<div class="mt8">${destFieldHtml(it, d)}</div><hr class="hr">` : ''}
        ${testHtml(it)}
      </section>
    </div>
    <div class="flow-side">
      <aside class="panel" aria-label="Data access and storage">
        <div class="panel-head"><h2>${isKey ? 'What Kleen reads' : 'What Kleen sends'}</h2><span class="pill pill-muted">${KIND_LABEL[it.kind]}</span></div>
        <p class="hint">${esc(isKey ? it.reads : it.sends)}</p>
        <hr class="hr">
        <h3>Where it is stored</h3>
        <p class="hint mt8">${it.planned ? 'Planned. In this demo the credential is in memory only and cleared when you leave. The production storage rule must be confirmed in discovery before this integration is built.' : isKey ? `In this demo the key is in memory only and cleared when you leave. In production it stays in this browser and goes only to ${esc(it.name)}.` : 'In this demo no token is stored. In production the encrypted OAuth token sits on Kleen servers with only the scopes you allowed.'}</p>
      </aside>
      <aside class="panel" aria-label="What Kleen never sends">
        <div class="panel-head"><h2>Never sent</h2><span class="pill pill-mint">Rules</span></div>
        <ul class="ticks">
          <li><strong>Provider keys.</strong> Never sent to an integration or to Kleen servers.</li>
          <li><strong>Prompt text.</strong> Kleen counts tokens. Prompts stay where they are.</li>
          <li><strong>Totals without a source.</strong> Every total leaves with its range and source links.</li>
        </ul>
      </aside>
    </div>
  </div>`;
}

function step3Html(it, con) {
  if (!con || con.status !== 'connected') return step1Html(it, null, false);
  const isKey = it.kind === 'key';
  const nextLine = it.planned
    ? 'Planned. The credential type and usage API must be confirmed before this integration is built. This connection is simulated in the demo only.'
    : isKey
      ? `Usage will be read from ${it.name} on refresh. The key stays in this browser.`
      : `${it.schedule} In production the OAuth token stays encrypted on Kleen servers and never reaches the browser.`;
  const stored = it.planned
    ? 'In this demo the credential is in memory only. In production the storage rule must be confirmed in discovery before this integration is built.'
    : isKey
      ? `In this demo the key is in memory only. In production it stays in this browser and goes only to ${it.name}.`
      : 'In this demo no token is stored. In production the encrypted OAuth token sits on Kleen servers with only the scopes you allowed. Disconnect deletes it.';
  return `<div class="flow-grid">
    <div class="flow-main">
      <section class="panel">
        <div class="panel-head"><h2>Connection summary</h2><span class="pill pill-mint">Connected</span></div>
        <dl class="kv">
          <dt>Status</dt><dd>Connected (demo)</dd>
          <dt>${isKey ? 'Account' : esc(it.destLabel)}</dt><dd>${esc(con.dest)}</dd>
          <dt>Last sync</dt><dd class="mono">${esc(fmtWhen(con.lastSync))} (demo)</dd>
          <dt>What runs</dt><dd>${esc(it.schedule)}</dd>
          <dt>Stored</dt><dd>${esc(stored)}</dd>
        </dl>
        <div class="noticebox mt12"><p><strong>What happens next:</strong> ${esc(nextLine)}</p></div>
        ${state.syncNote ? `<div class="mt12">${noticeLineHtml(state.syncNote)}</div>` : ''}
        <div class="act-row">
          <button type="button" class="btn btn-primary" data-action="done">Done</button>
          <button type="button" class="btn btn-secondary" data-action="sync-now" data-id="${it.id}">Sync now (demo)</button>
          <button type="button" class="btn btn-quiet" data-action="ask-disconnect" data-id="${it.id}">Disconnect</button>
        </div>
      </section>
    </div>
    <div class="flow-side">
      <aside class="panel" aria-label="Data access">
        <div class="panel-head"><h2>${isKey ? 'What Kleen reads' : 'What Kleen sends'}</h2><span class="pill pill-muted">${KIND_LABEL[it.kind]}</span></div>
        <p class="hint">${esc(isKey ? it.reads : it.sends)}</p>
        <hr class="hr">
        <p class="hint">${esc(nextLine)}</p>
      </aside>
      <aside class="panel" aria-labelledby="next-title">
        <div class="panel-head"><h2 id="next-title">Next in the demo</h2><span class="pill pill-accent">Carbon</span></div>
        <p class="hint">See how the footprint estimate becomes a credit order with a receipt tied to the same estimate.</p>
        <div class="act-row"><a class="btn btn-secondary btn-sm" href="/kleen/mockups/carbon-payments/">Open Carbon payments demo ${ICON.arrow}</a></div>
      </aside>
    </div>
  </div>`;
}

function connectHtml() {
  const it = activeIntegration();
  if (!it) return listHtml();
  const con = state.connections[it.id] || null;
  const isFix = state.draft.fixMode && con && con.status === 'error';
  const labels = ['Authorize', 'Test connection', 'Connected'];
  const titles = {
    1: `Connect ${it.name}`,
    2: `Test the ${it.name} connection`,
    3: `${it.name} is connected`,
  };
  const leads = {
    1: it.kind === 'key'
      ? `Paste the right key so Kleen can read your usage. The form is tested in this demo only: no network call is made.`
      : `Review the access Kleen asks for. This is a demo consent screen: no ${it.name} page opens and no access is granted.`,
    2: `Kleen checks the ${it.kind === 'key' ? 'credential' : 'consent'}, the permissions and one sample ${it.kind === 'key' ? 'read' : 'write'}. Each check is simulated in this demo.`,
    3: 'The connection is saved in this browser only. Nothing left this browser.',
  };
  let body;
  if (state.step === 2) body = step2Html(it);
  else if (state.step === 3 && con && con.status === 'connected') body = step3Html(it, con);
  else body = step1Html(it, con, isFix);
  return `
  <div class="back-row"><button type="button" class="btn btn-quiet btn-sm" data-action="back-list">${ICON.arrowLeft}Back to Integrations</button></div>
  ${stepperHtml(labels)}
  <header class="page-head connect-head">
    <p class="eyebrow"><span class="sq" aria-hidden="true"></span>${GROUP_LABEL[it.group]} · ${KIND_LABEL[it.kind]}${it.planned ? ' · Planned' : ''}</p>
    <h1 id="screen-title" tabindex="-1">${esc(titles[state.step] || titles[1])}</h1>
    <p class="lead">${esc(leads[state.step] || leads[1])}</p>
  </header>
  ${demoBarHtml(false)}
  ${state.notice && !state.notice.focusId ? noticeLineHtml(state.notice.text) : ''}
  ${state.confirmId ? confirmHtml(state.confirmId) : ''}
  ${body}`;
}

/* ---------- render ---------- */

function screenHtml() {
  if (state.view === 'connect' && BY_ID.has(state.activeId)) return connectHtml();
  return listHtml();
}

let lastViewKey = '';

function renderApp(focusSel) {
  const it = activeIntegration();
  const onConnect = state.view === 'connect' && !!it;
  document.title = onConnect ? `${it.name} · Integrations mockup · Kleen` : 'Integrations mockup · Kleen';
  app.setAttribute('aria-busy', 'false');
  app.innerHTML = screenHtml();
  if (focusSel) {
    const el = $(focusSel, app) || $('#screen-title', app);
    if (el) {
      el.focus({ preventScroll: false });
      if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'center' });
    }
  }
  const viewKey = `${state.view}:${state.activeId || ''}:${state.step}:${state.confirmId || ''}`;
  if (viewKey !== lastViewKey) {
    lastViewKey = viewKey;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
}

/* ---------- test logic ---------- */

function computeTest(it, key, dest) {
  const rows = [];
  if (it.group === 'tool') {
    rows.push({ label: 'Consent and scopes', state: 'pass', note: `${it.scopes.map((s) => s.code).join(', ')} allowed in the demo` });
    if (!dest) {
      rows.push({ label: 'Permissions', state: 'fail', note: `${it.destLabel} is missing` });
      rows.push({ label: 'Sample write', state: 'skip', note: 'Not run' });
      return {
        rows,
        error: {
          title: `No ${it.destLabel.toLowerCase()} chosen`,
          detail: `Choose a ${it.destLabel.toLowerCase()} so Kleen knows where to send the report. Nothing was sent.`,
          fixes: [`Enter a ${it.destLabel.toLowerCase()}, for example ${it.destDefault}.`, 'Then test the connection again.'],
        },
      };
    }
    rows.push({ label: 'Permissions', state: 'pass', note: `${dest} can receive the report in the demo` });
    rows.push({ label: 'Sample write', state: 'pass', note: `A demo report was prepared for ${dest}. Nothing was sent.` });
    return { rows, error: null };
  }
  const lower = key.toLowerCase();
  if (key.length < 8) {
    rows.push({ label: 'Credential format', state: 'fail', note: 'Too short' });
    return {
      rows,
      error: {
        title: 'The key is too short',
        detail: 'A provider key is longer than 8 characters. Check for missing characters or extra spaces.',
        fixes: ['Paste the full key from the provider console.', 'Then test the connection again.'],
      },
    };
  }
  rows.push({ label: 'Credential format', state: 'pass', note: 'Looks like a key. The demo shows it masked and keeps it in memory.' });
  if (lower.includes('cors')) {
    rows.push({ label: 'Permissions', state: 'skip', note: 'Not checked: the request did not reach the provider' });
    rows.push({ label: 'Sample read', state: 'fail', note: 'Blocked in the browser (demo)' });
    return {
      rows,
      error: {
        title: 'Could not reach the provider from this browser',
        detail: `${it.name} did not accept a call from the browser (demo). No usage was read and no key was sent.`,
        fixes: [
          'Check your connection and try again.',
          'If the provider blocks browser calls (CORS), use manual token entry instead.',
          'In production Kleen would say this before you save a key. Some providers need a server-side call.',
        ],
      },
    };
  }
  if (lower.includes('invalid')) {
    rows.push({ label: 'Permissions', state: 'skip', note: 'Not checked: the key was rejected' });
    rows.push({ label: 'Sample read', state: 'fail', note: '401 Unauthorized (demo)' });
    return {
      rows,
      error: {
        title: 'The provider rejected this key (401)',
        detail: `${it.name} did not accept this key (demo). No usage was read.`,
        fixes: [
          'Check that you copied the full key, including the prefix.',
          it.roleFix,
          'Check that the key has not been revoked.',
          'Then test again.',
        ],
      },
    };
  }
  if (lower.includes('perm')) {
    rows.push({ label: 'Permissions', state: 'fail', note: 'The key can read some data but not usage' });
    rows.push({ label: 'Sample read', state: 'skip', note: 'Not run: permission check failed' });
    return {
      rows,
      error: {
        title: 'The key does not have usage read access (403)',
        detail: `${it.name} accepted the key but refused the usage read (demo). No usage was read.`,
        fixes: [it.permFix, 'Then test the connection again.'],
      },
    };
  }
  rows.push({ label: 'Permissions', state: 'pass', note: it.permNote });
  rows.push({ label: 'Sample read', state: 'pass', note: `Read one demo day of ${it.name} usage. No network call was made.` });
  return { rows, error: null };
}

function submitKey() {
  const it = activeIntegration();
  if (!it || it.kind !== 'key' || state.step !== 1) return;
  const input = $('#api-key', app);
  const key = (input ? input.value : state.draft.key).trim();
  state.draft.key = key;
  if (key.length < 8) {
    state.draft.error = `${it.keyError} Demo keys are at least 8 characters, for example sk-demo-invalid.`;
    renderApp('#api-key');
    announce(state.draft.error);
    return;
  }
  state.draft.error = null;
  state.step = 2;
  runTest();
}

function runTest() {
  const it = activeIntegration();
  if (!it || state.step !== 2) return;
  const destEl = $('#dest-input', app);
  if (destEl && it.kind === 'oauth') state.draft.dest = destEl.value.trim();
  const d = state.draft;
  d.testState = 'testing';
  d.testRows = [];
  d.error = null;
  clearTimeout(testTimer);
  renderApp('#screen-title');
  announce(`Testing the demo ${it.name} connection. No network call is made.`);
  const id = it.id;
  testTimer = setTimeout(() => {
    if (state.view !== 'connect' || state.activeId !== id || state.step !== 2) return;
    const result = computeTest(it, state.draft.key.trim(), state.draft.dest);
    state.draft.testRows = result.rows;
    if (result.error) {
      state.draft.testState = 'error';
      state.draft.error = result.error;
      renderApp('#test-alert');
      announce(`${result.error.title} ${result.error.fixes[0]}`);
    } else {
      state.draft.testState = 'ok';
      state.draft.error = null;
      renderApp('#finish-btn');
      announce('Connection works. Nothing was sent to a provider in this demo. Choose Finish.');
    }
  }, 700);
}

/* ---------- state changes ---------- */

function openConnect(id) {
  const it = BY_ID.get(id);
  if (!it) return;
  clearTimeout(testTimer);
  const con = state.connections[id];
  const connected = con && con.status === 'connected';
  state.activeId = id;
  state.view = 'connect';
  state.notice = null;
  state.confirmId = null;
  state.syncNote = null;
  state.draft = freshDraft({ dest: it.kind === 'oauth' ? ((con && con.dest) || it.destDefault || '') : '' });
  state.step = connected ? 3 : 1;
  renderApp('#screen-title');
  announce(connected ? `Manage ${it.name}. Connected.` : `Connect ${it.name}. Step 1 of 3: Authorize.`);
}

function fixConnect(id) {
  const it = BY_ID.get(id);
  const con = state.connections[id];
  if (!it || !con) return;
  clearTimeout(testTimer);
  state.activeId = id;
  state.view = 'connect';
  state.notice = null;
  state.confirmId = null;
  state.syncNote = null;
  state.draft = freshDraft({ dest: it.kind === 'oauth' ? (con.dest || it.destDefault || '') : '', fixMode: true });
  state.step = 1;
  renderApp('#screen-title');
  announce(`Fix ${it.name}. Step 1 of 3: ${con.error ? con.error.fixLine : 'Reconnect to start sync again.'}`);
}

function backToList() {
  clearTimeout(testTimer);
  state.view = 'list';
  state.activeId = null;
  state.step = 1;
  state.draft = freshDraft();
  state.confirmId = null;
  state.syncNote = null;
  state.notice = null;
  renderApp('#screen-title');
  announce('Back to Integrations. The key was cleared from memory.');
}

function finishConnect() {
  const it = activeIntegration();
  if (!it) return;
  const d = state.draft;
  const now = new Date().toISOString();
  const prev = state.connections[it.id];
  const dest = it.kind === 'key' ? 'Organization: Demo workspace' : (d.dest || it.destDefault);
  state.connections[it.id] = { status: 'connected', dest, since: prev && prev.since ? prev.since : now, lastSync: now };
  state.step = 3;
  state.draft.testState = 'idle';
  state.draft.testRows = [];
  state.draft.error = null;
  state.draft.key = '';
  state.syncNote = null;
  state.notice = null;
  state.confirmId = null;
  persist();
  renderApp('#screen-title');
  announce(`${it.name} is connected in the demo. Step 3 of 3: Connected.`);
}

function doneConnect() {
  const it = activeIntegration();
  const name = it ? it.name : 'Integration';
  state.view = 'list';
  state.activeId = null;
  state.step = 1;
  state.draft = freshDraft();
  state.confirmId = null;
  state.syncNote = null;
  state.notice = { text: `${name} is connected (demo). Status and last sync are on this page.`, focusId: it ? `int-title-${it.id}` : 'screen-title' };
  persist();
  renderApp(it ? `#int-title-${it.id}` : '#screen-title');
  announce(`${name} is connected in the demo.`);
}

function syncNow(id) {
  const it = BY_ID.get(id);
  const con = state.connections[id];
  if (!it || !con || con.status !== 'connected') return;
  const now = new Date().toISOString();
  const result = computeTest(it, 'sk-demo-valid-key', con.dest);
  if (result.error) {
    state.syncNote = '';
    renderApp(`[data-action="sync-now"][data-id="${id}"]`);
    return;
  }
  con.lastSync = now;
  state.syncNote = `Synced (demo). Last sync updated to ${fmtWhen(now)}. The demo test passed. No network call was made.`;
  persist();
  renderApp(`[data-action="sync-now"][data-id="${id}"]`);
  announce('Synced in the demo. Last sync updated. No network call was made.');
}

function errorTemplate(it, con) {
  const when = fmtWhenShort(new Date().toISOString());
  if (it.kind === 'oauth') {
    return {
      title: `${it.name} token expired`,
      line: `Sync stopped on ${when} (demo). No reports were sent while the connection was down.`,
      fixLine: `Reconnect ${it.name} to grant access again. No reports were sent while the connection was down.`,
      detail: `The ${it.name} access token is no longer valid (demo). Scheduled sends are paused, so nothing was sent to ${con.dest || it.destDefault} while the connection is down.`,
      fixes: [
        `Reconnect ${it.name} to grant access again.`,
        `Check that ${con.dest || it.destDefault} still exists and Kleen still has access.`,
        'Test the connection, then Finish.',
      ],
    };
  }
  return {
    title: `${it.name} key rejected`,
    line: `Sync stopped on ${when} (demo). No usage was read while the connection was down.`,
    fixLine: `Replace the saved key with an active ${it.keyNoun}.`,
    detail: `${it.name} rejected the saved key (demo), most often because it was revoked or rotated. No usage is read while the key is rejected.`,
    fixes: [
      `Replace the saved key with an active ${it.keyNoun}.`,
      'Check that the key belongs to the workspace you want to read.',
      'Test the connection, then Finish.',
    ],
  };
}

function toggleErrorExample() {
  const errorId = Object.keys(state.connections).find((id) => state.connections[id].status === 'error');
  state.confirmId = null;
  state.filter = 'all';
  if (errorId) {
    const it = BY_ID.get(errorId);
    const con = state.connections[errorId];
    con.status = 'connected';
    if (!con.lastSync) con.lastSync = new Date().toISOString();
    delete con.error;
    state.notice = null;
    persist();
    renderApp(`#int-title-${errorId}`);
    announce(`Demo error cleared. ${it.name} is connected again.`);
    return;
  }
  const targetId = ['slack', 'openai'].find((id) => state.connections[id] && state.connections[id].status === 'connected')
    || Object.keys(state.connections).find((id) => state.connections[id].status === 'connected');
  if (!targetId) return;
  const it = BY_ID.get(targetId);
  const con = state.connections[targetId];
  con.status = 'error';
  con.error = errorTemplate(it, con);
  state.notice = null;
  state.view = 'list';
  state.activeId = null;
  state.step = 1;
  state.draft = freshDraft();
  state.syncNote = null;
  persist();
  renderApp(`#int-${targetId} .int-actions .btn-primary`);
  announce(`Demo error on ${it.name}: ${con.error.title}. Choose Fix connection.`);
}

function resetDemo() {
  clearTimeout(testTimer);
  try { localStorage.removeItem(STORE_KEY); } catch { /* storage can be blocked */ }
  state = defaultState();
  renderApp('#screen-title');
  announce('Demo reset. OpenAI and Slack are connected again.');
}

/* ---------- events ---------- */

app.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn || !app.contains(btn) || btn.disabled) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id || state.activeId;
  const it = id ? BY_ID.get(id) : null;

  if (action === 'filter') {
    state.filter = btn.dataset.filter === 'ai' || btn.dataset.filter === 'tool' ? btn.dataset.filter : 'all';
    state.confirmId = null;
    const shown = CATALOG.filter((x) => state.filter === 'all' || x.group === state.filter).length;
    renderApp(`[data-action="filter"][data-filter="${state.filter}"]`);
    announce(`Showing ${shown} of ${CATALOG.length} integrations.`);
    return;
  }
  if (action === 'error-example') { toggleErrorExample(); return; }
  if (action === 'reset-demo') { resetDemo(); return; }
  if (action === 'open' && it) { openConnect(id); return; }
  if (action === 'fix' && it) { fixConnect(id); return; }
  if (action === 'ask-disconnect' && it) {
    state.confirmId = id;
    state.notice = null;
    renderApp('#confirm-title');
    announce(`Disconnect ${it.name}? Choose Disconnect to confirm, or Keep connected to cancel.`);
    return;
  }
  if (action === 'cancel-disconnect') {
    state.confirmId = null;
    renderApp(`[data-action="ask-disconnect"][data-id="${id}"]`);
    announce('Disconnect cancelled. Nothing changed.');
    return;
  }
  if (action === 'confirm-disconnect' && it) {
    delete state.connections[id];
    state.confirmId = null;
    if (state.view === 'connect' && state.activeId === id) {
      state.view = 'list';
      state.activeId = null;
      state.step = 1;
      state.draft = freshDraft();
    }
    state.syncNote = null;
    state.notice = { text: `${it.name} disconnected. The saved credential was removed (demo).`, focusId: `int-title-${id}` };
    persist();
    renderApp(`#int-title-${id}`);
    announce(`${it.name} disconnected. The saved credential was removed in the demo.`);
    return;
  }
  if (action === 'back-list') { backToList(); return; }
  if (action === 'toggle-key') {
    const input = $('#api-key', app);
    if (input) state.draft.key = input.value;
    state.draft.showKey = !state.draft.showKey;
    renderApp('[data-action="toggle-key"]');
    announce(state.draft.showKey ? 'Key is visible.' : 'Key is hidden.');
    return;
  }
  if (action === 'demo-key') {
    const kind = btn.dataset.kind;
    state.draft.key = DEMO_KEYS[kind] || DEMO_KEYS.invalid;
    state.draft.error = null;
    state.draft.showKey = false;
    state.step = 2;
    runTest();
    return;
  }
  if (action === 'allow' && it) {
    state.draft.dest = state.draft.dest || it.destDefault || '';
    state.step = 2;
    state.draft.testState = 'idle';
    state.draft.testRows = [];
    state.draft.error = null;
    state.notice = { text: `Returned from ${it.name} (demo). Access allowed for ${it.scopes.map((s) => s.code).join(', ')}. No real provider page opened.` };
    renderApp('#screen-title');
    announce(`Returned from provider in the demo. Step 2 of 3: Test connection.`);
    return;
  }
  if (action === 'cancel-consent' && it) {
    state.view = 'list';
    state.activeId = null;
    state.step = 1;
    state.draft = freshDraft();
    state.notice = { text: `Not connected. Nothing was shared with ${it.name}.`, focusId: `int-title-${it.id}` };
    renderApp(`#int-title-${it.id}`);
    announce(`Not connected. Nothing was shared with ${it.name}.`);
    return;
  }
  if (action === 'test') { runTest(); return; }
  if (action === 'replace-key') {
    state.draft.testState = 'idle';
    state.draft.testRows = [];
    state.draft.error = null;
    state.draft.showKey = false;
    state.notice = null;
    state.step = 1;
    const focus = activeIntegration() && activeIntegration().kind === 'key' ? '#api-key' : '#screen-title';
    renderApp(focus);
    return;
  }
  if (action === 'finish') { finishConnect(); return; }
  if (action === 'done') { doneConnect(); return; }
  if (action === 'sync-now' && it) { syncNow(id); return; }
});

app.addEventListener('input', (event) => {
  const t = event.target;
  if (!t || !t.getAttribute) return;
  if (t.id === 'api-key') {
    state.draft.key = t.value;
    if (state.draft.error) {
      state.draft.error = null;
      const err = $('#key-err', app);
      if (err) err.remove();
      t.setAttribute('aria-invalid', 'false');
      const hint = $('#key-hint', app);
      if (hint) hint.id = 'key-hint';
      const described = (t.getAttribute('aria-describedby') || '').replace(/\s*key-err/, '').trim();
      t.setAttribute('aria-describedby', described || 'key-hint');
    }
  }
  if (t.getAttribute('data-draft') === 'dest') state.draft.dest = t.value.trim();
});

app.addEventListener('change', (event) => {
  const t = event.target;
  if (t && t.getAttribute && t.getAttribute('data-draft') === 'dest') state.draft.dest = t.value.trim();
});

app.addEventListener('submit', (event) => {
  if (event.target && event.target.id === 'key-form') {
    event.preventDefault();
    submitKey();
  }
});

/* ---------- start ---------- */

renderApp(null);
