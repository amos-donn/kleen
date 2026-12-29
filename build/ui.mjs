// Shared UI helpers: icons, plan cards, comparison tables, hero and section pieces.
import { PLAN_ORDER, PLAN_RULES } from '../site/app/plans.js';
import { routing, sourced, sourcedRegions, engine, MODEL_CATALOG, MODEL_LIST_NOTE } from './data.mjs';
import { COUNT, esc, planLink } from './present.mjs';

const ARROW_NE = '<svg class="mark-arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
/* ---------- icons for menu cards and product cards ---------- */
const ICON = {
  analyze: '<path d="M13 2.5 5 13.5h6L10 21.5l8-11h-6l1-8Z"/>',
  chat: '<path d="M4.5 5.5h15v9.5h-7.8L7 19v-4H4.5V5.5Z"/><path d="M8.5 9h7"/><path d="M8.5 12h4.5"/>',
  dev: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  api: '<path d="m8.5 7-5 5 5 5"/><path d="m15.5 7 5 5-5 5"/>',
  sdk: '<path d="M9 4.5 4.5 12 9 19.5"/><path d="m15 4.5 4.5 7.5L15 19.5"/><path d="m13.5 5-3 14"/>',
  integrations: '<path d="M10 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.3 1.3"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.3-1.3"/>',
  contact: '<path d="M4 6h16v11H8.5L4 20V6Z"/><path d="M8 10h8M8 13h5"/>',
  ledger: '<path d="M5 4h14v16H5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  credits: '<path d="M12 4c5 0 8 3.5 8 8s-3 8-8 8-8-3.5-8-8 3-8 8-8Z"/><path d="m8.5 12.2 2.3 2.3 4.7-5.2"/>',
  centers: '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 20.5V16h4v4.5"/>',
  sources: '<path d="M6 4h9l3 3v13H6z"/><path d="M9 12h6M9 16h6"/>',
  changelog: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  free: '<path d="M13 2.5 5 13.5h6L10 21.5l8-11h-6l1-8Z"/>',
  method: '<path d="M5 5h14v14H5z"/><path d="M8.5 9.5h7M8.5 13h7M8.5 16.5h4"/>',
  team: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"/>',
};

/* ---------- plan content (Analyze plans, from the app plan rules) ---------- */
const PLAN_COPY = {
  free: {
    list: ['Manual token entry', `${COUNT.models} models`, 'Sources and stated assumptions'],
    cta: 'Start free', cls: 'btn-primary',
  },
  trial: {
    list: ['14 days of Personal', 'Provider keys', 'Exports and full history'],
    cta: 'Start 14 day trial', cls: 'btn-secondary',
  },
  personal: {
    list: ['Provider keys', 'JSON and CSV exports', 'Unlimited saved results'],
    cta: 'Choose Personal', cls: 'btn-primary',
  },
  business: {
    list: [`${PLAN_RULES.business.seats} seats`, 'Team workspace and dashboard', 'Exports, provider keys and full history'],
    cta: 'Choose Business', cls: 'btn-primary',
  },
  enterprise: {
    list: ['Custom seats', 'Team workspace', 'Keys, exports and full history'],
    cta: 'Contact Kleen', cls: 'btn-secondary',
  },
  government: {
    list: ['Custom seats', 'Team workspace', 'Public method and sourced ranges'],
    cta: 'Contact Kleen', cls: 'btn-secondary',
  },
};

function plansHtml() {
  return `<div class="plans plans-tall plans-six">
${PLAN_ORDER.map((id) => {
  const p = PLAN_RULES[id];
  const c = PLAN_COPY[id];
  const pick = id === 'personal' ? '<span class="plan-pick">Recommended</span>' : '';
  return `        <article data-reveal class="plan${pick ? ' is-pick' : ''}">
          <div class="plan-head">
            <div class="plan-title-row">
              <h3>${esc(p.name)}</h3>
              ${pick}
            </div>
          </div>
          <p class="plan-price">${esc(p.price)}</p>
          <ul class="plan-list">
${c.list.map((li) => `            <li>${esc(li)}</li>`).join('\n')}
          </ul>
          <a class="btn ${c.cls} btn-block btn-arrow" href="${planLink(p.name)}">${esc(c.cta)} ${ARROW_NE}</a>
        </article>`;
}).join('\n')}
      </div>`;
}

function chatPreviewPanel() {
  return `<div class="chat-preview-panel" data-reveal>
        <div class="chat-preview-copy">
          <p class="index-label">Preview</p>
          <h3>Kleen Chat preview</h3>
          <p>24 models. Carbon on every reply.</p>
          <p class="hint">Replies are scripted. Composer works without sign-in.</p>
          <ul class="chat-preview-list">
            <li>24 model choices</li>
            <li>Real engine carbon with a range</li>
            <li>Projects, files and skills</li>
          </ul>
        </div>
        <div class="chat-preview-cta">
          <a class="btn btn-primary" href="/mockup/chat/">Open Kleen Chat preview</a>
        </div>
      </div>`;
}

const MARK_YES = '<svg class="cmp-mark" role="img" aria-label="Yes" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
const MARK_NO = '<svg class="cmp-mark is-no" role="img" aria-label="No" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6l-12 12"/></svg>';
const yesNo = (b) => (b ? MARK_YES : MARK_NO);
// One table definition shared by the landing compare table and the app Billing matrix.
const COMPARE_ROWS = [
  ['Who it is for', (p) => esc(p.who)],
  ['Price', (p) => esc(p.price)],
  ['Account', (p) => esc(p.account)],
  ['Enter tokens by hand', () => MARK_YES],
  ['Provider keys', (p) => yesNo(p.apiKeys)],
  ['History kept', (p) => esc(p.historyDays ? `${p.historyDays} days` : 'Full')],
  ['Saved results', (p) => esc(p.maxSavedResults ? String(p.maxSavedResults) : 'Unlimited')],
  ['Exports (JSON and CSV)', (p) => yesNo(p.exports)],
  ['API and SDK', () => 'Preview'],
  ['Integrations', () => 'Preview'],
  ['Carbon test batch', () => 'Test'],
  ['Seats in team list', (p) => esc(!p.teamDashboard ? 'No team list' : (typeof p.seats === 'number' ? (p.id === 'business' ? `${p.seats} seats included` : String(p.seats)) : 'Custom seats'))],
  ['Team workspace and dashboard', (p) => yesNo(p.teamDashboard)],
];

function compareTableHtml() {
  const head = `<thead><tr><th scope="col">Feature</th>${PLAN_ORDER.map((id) => `<th scope="col">${esc(PLAN_RULES[id].name)}</th>`).join('')}</tr></thead>`;
  const body = COMPARE_ROWS.map(([label, fn]) => {
    const cells = PLAN_ORDER.map((id) => {
      const v = fn(PLAN_RULES[id]);
      if (v === MARK_YES) return `<td class="yes" data-plan="${esc(PLAN_RULES[id].name)}">${MARK_YES}</td>`;
      if (v === MARK_NO) return `<td class="no" data-plan="${esc(PLAN_RULES[id].name)}">${MARK_NO}</td>`;
      return `<td data-plan="${esc(PLAN_RULES[id].name)}">${v}</td>`;
    }).join('');
    return `<tr><th scope="row">${esc(label)}</th>${cells}</tr>`;
  }).join('');
  return `<table class="compare"><caption class="sr-only">Compare Kleen plans</caption>${head}<tbody>${body}</tbody></table>`;
}

function compareCompactHtml() {
  const ids = ['free', 'personal'];
  const pick = (key, id) => `<label class="compare-m-pick"><span class="compare-m-label">Plan ${key.toUpperCase()}</span><select class="compare-m-select" data-compare-select="${key}" aria-label="Plan ${key.toUpperCase()}">${PLAN_ORDER.map((pid) => `<option value="${esc(PLAN_RULES[pid].name)}"${pid === id ? ' selected' : ''}>${esc(PLAN_RULES[pid].name)}</option>`).join('')}</select></label>`;
  const head = `<thead><tr><th scope="col">Feature</th>${ids.map((id, i) => `<th scope="col" data-compare-head="${i === 0 ? 'a' : 'b'}">${esc(PLAN_RULES[id].name)}</th>`).join('')}</tr></thead>`;
  const body = COMPARE_ROWS.map(([label, fn]) => {
    const cells = ids.map((id, i) => {
      const v = fn(PLAN_RULES[id]);
      const cls = v === MARK_YES ? ' class="yes"' : (v === MARK_NO ? ' class="no"' : '');
      return `<td${cls} data-compare-cell="${i === 0 ? 'a' : 'b'}">${v}</td>`;
    }).join('');
    return `<tr><th scope="row">${esc(label)}</th>${cells}</tr>`;
  }).join('');
  return `<div class="compare-m" data-compare-m>
        <div class="compare-m-picks">${pick('a', ids[0])}${pick('b', ids[1])}</div>
        <table class="compare-m-table"><caption class="sr-only">Compare two Kleen plans</caption>${head}<tbody>${body}</tbody></table>
      </div>`;
}


const modelOptions = MODEL_CATALOG.map((m) => `<option value="${esc(m.id)}">${esc(m.name)} (${esc(m.groupLabel)})</option>`).join('\n              ');
const modelListNoteHtml = esc(MODEL_LIST_NOTE);
const regionOptions = sourcedRegions.slice().sort((a, b) => String(a.name).localeCompare(String(b.name))).map((r) => `<option value="${esc(r.code)}">${esc(r.name)}</option>`).join('\n                ');

function estimateSection(opts = {}) {
  return `  <section class="section" id="estimate" aria-labelledby="estimate-title">
    <div class="wrap">
      <div class="sec-head" data-reveal>
        <p class="eyebrow">Estimate one request</p>
        <h2 id="estimate-title">Energy, water and CO2 for one request.</h2>
      </div>
      <div class="calc-grid" id="calc">
        <form class="panel calc-form" id="calc-form" novalidate>
          <div class="field">
            <label class="field-label" for="d-model">Model</label>
            <select class="input select" id="d-model" name="model">
              ${modelOptions}
            </select>
            <p class="hint" id="d-model-note">${modelListNoteHtml}</p>
          </div>
${opts.region ? `          <div class="field" id="d-region-field">
            <label class="field-label" for="d-region">Region</label>
            <select class="input select" id="d-region" name="region">
                <option value="">Default routing</option>
                ${regionOptions}
            </select>
          </div>
` : ''}          <div class="field-row">
            <div class="field">
              <label class="field-label" for="d-in">Input tokens</label>
              <input class="input mono" id="d-in" name="inputTokens" type="number" inputmode="decimal" enterkeyhint="next" min="0" max="1000000000000" step="any" value="1000" autocomplete="off">
            </div>
            <div class="field">
              <label class="field-label" for="d-out">Output tokens</label>
              <input class="input mono" id="d-out" name="outputTokens" type="number" inputmode="decimal" enterkeyhint="done" min="0" max="1000000000000" step="any" value="2000" autocomplete="off">
            </div>
          </div>
        </form>
        <div class="calc-out">
          <div class="totals panel is-empty" id="calc-totals" aria-live="polite">
            <p class="calc-empty" data-calc-empty>Energy, water and CO2 will appear here.</p>
            <div class="total">
              <span class="total-label">Energy</span>
              <span class="total-val" data-total="energy"></span>
              <span class="total-sub" data-mid="energy"></span>
            </div>
            <div class="total">
              <span class="total-label">Water</span>
              <span class="total-val" data-total="water"></span>
              <span class="total-sub" data-mid="water"></span>
            </div>
            <div class="total">
              <span class="total-label">CO2</span>
              <span class="total-val" data-total="co2"></span>
              <span class="total-sub" data-mid="co2"></span>
            </div>
          </div>
          <p class="calc-meta" id="calc-meta">Enter tokens to see a range.</p>
          <div class="calc-inspector" id="calc-inspector" data-calc-inspector data-covered-regions="${COUNT.regionsWithData}"></div>
${opts.region ? '' : '          <p class="hint calc-routing-note" id="calc-routing-note">Uses default routing. To choose a region, open <a class="inline-link" href="/mockup/analyze/">Analyze</a>.</p>\n'}          <p class="calc-offset"><a href="/mockup/carbon/credits/">Estimate a tCO2e test batch for this footprint</a></p>
        </div>
      </div>
    </div>
  </section>`;
}

function regionsPanelSection() {
  return `  <section class="section rg-embed-section" id="regions" aria-labelledby="rg-heading">
    <div class="wrap">
      <h2 class="rg-embed-title" id="rg-heading">Where the request runs.</h2>
      <div id="region-panel" data-region-panel><p class="hint rg-empty">Region map.</p></div>
    </div>
  </section>`;
}

function closing({ title, lede = '', actions }) {
  return `  <section class="closing" aria-label="Get started">
    <div class="wrap closing-in">
      <div data-reveal>
        <p class="eyebrow"><span class="sq" aria-hidden="true"></span>Start now</p>
        <h2 id="closing-title">${title}</h2>${lede ? `\n        <p class="sec-lede">${lede}</p>` : ''}
      </div>
      <div class="actions" data-reveal>
${actions.map((a) => `        <a class="btn ${a.cls} btn-lg" href="${a.href}">${esc(a.label)}</a>`).join('\n')}
      </div>
    </div>
  </section>`;
}

function hero({ eyebrow, title, lede, actions = [], note = '', extra = '', cls = 'page-hero' }) {
  return `  <section class="${cls}" id="hero" aria-labelledby="hero-title">
    <div class="wrap">
      <p class="eyebrow" data-reveal><span class="sq" aria-hidden="true"></span>${eyebrow}</p>
      <h1 id="hero-title" data-reveal>${title}</h1>
      <p class="lede" data-reveal>${lede}</p>
${actions.length ? `      <div class="actions" data-reveal>
${actions.map((a) => `        <a class="btn ${a.cls} btn-lg" href="${a.href}">${esc(a.label)}</a>`).join('\n')}
      </div>` : ''}${note ? `\n      <p class="hero-note" data-reveal>${note}</p>` : ''}${extra}
    </div>
  </section>`;
}

function sectionHead(eyebrow, title, lede = '') {
  return `      <div class="sec-head" data-reveal>
        <p class="eyebrow"><span class="sq" aria-hidden="true"></span>${eyebrow}</p>
        <h2>${title}</h2>${lede ? `\n        <p class="sec-lede">${lede}</p>` : ''}
      </div>`;
}
function cards(list) {
  return `<div class="index-grid">
${list.map(([h, p, link]) => `        <article data-reveal class="index-item"><h3>${h}</h3><p>${p}</p>${link ? `<a class="arrow-link" href="${link[1]}">${link[0]} <span class="arrow" aria-hidden="true">→</span></a>` : ''}</article>`).join('\n')}
      </div>`;
}
function rows(list) {
  return `<dl class="rows">
${list.map(([k, v]) => `        <div class="row"><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
      </dl>`;
}
function stats(list) {
  return `<div class="stat-grid">
${list.map(([n, label]) => `        <div data-reveal class="stat"><span class="stat-num" data-count="${n}">${n}</span><span class="stat-lbl">${label}</span></div>`).join('\n')}
      </div>`;
}


const DC_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dcDate = (iso) => {
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(iso || '');
  return `${Number(m[3])} ${DC_MONTHS[Number(m[2]) - 1]} ${m[1]}`;
};

export { ARROW_NE, ICON, PLAN_COPY, plansHtml, chatPreviewPanel, MARK_YES, MARK_NO, yesNo, COMPARE_ROWS, compareTableHtml, compareCompactHtml, modelOptions, modelListNoteHtml, regionOptions, estimateSection, regionsPanelSection, closing, hero, sectionHead, cards, rows, stats, DC_MONTHS, dcDate };
