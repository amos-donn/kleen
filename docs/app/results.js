// Results screen, extracted from the app shell so it loads only on the Results route.
import { fmtRange, fmtMidOnly, fmtNum, fmtTokens, fmtInt, fmtPct, fmtUSD, esc, todayISO, daysBetween } from './format.js';
import { providerName } from './models.js';
import {
  planRules, can, lockNote, visibleResults, clampHistoryRange, historyStartISO, exportGraceActive,
} from './plans.js';
import { signinHref, withBase } from '../src/base.js';
import { loadSaved, daysWithUse } from './analytics.js';
import { buildExportJson, buildExportCsv, exportFileName, saveLastExport } from './export.js';
import { loadInbox, saveInbox, inboxAdd, resultSummaryLine } from './inbox.js';
import { CONFIDENCE_LABEL } from '../src/constants.js';
import { exampleEstimateHtml } from './example.js';
import { cleanRouteMeta, lockChips } from './views/shared.js';
import { manualRowStatus, periodDateFields } from './date-fields.js';

const NOTE_SOURCE_LINKS = ['patterns-2026', 'openai-inference'];
function engineNoteHtml(note) {
  let html = esc(note);
  for (const id of NOTE_SOURCE_LINKS) {
    const href = esc(withBase('/mockup/carbon/sources/#src-' + id));
    html = html.split(id).join(`<a class="inline-link" href="${href}">${id}</a>`);
  }
  return html;
}
const RICON_SVG = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const RICON = {
  download: RICON_SVG('<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>'),
  external: RICON_SVG('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  chevronDown: RICON_SVG('<path d="m6 9 6 6 6-6"/>'),
  chevronUp: RICON_SVG('<path d="m6 15 6-6 6 6"/>'),
};

function regionPartsFor(result) {
  const rm = result && result.region;
  if (rm && rm.mode === 'selected') {
    const name = rm.name || rm.code || 'Region';
    const line = rm.line || '';
    const m = /\((.+)\)\s*\.\s*$/.exec(line);
    let profile = m ? m[1].trim() : '';
    if (!profile && rm.site) profile = `${rm.site}, ${rm.code || ''} profile`.replace(',  profile', ' profile').trim();
    return { name, profile };
  }
  return { name: 'No region selected', profile: 'Kleen uses the default provider routing split.' };
}

function inboxCopyLine(result) {
  return resultSummaryLine(result);
}

export function createResults(ctx) {
  const {
    state, getAccount, engine, mapUi, pill, tokenPill, confPill, estimatedPill, measuredPill, gradeOf,
    hasAnySource, hasStoredKeyData, periodBar, placeText, hasCoords, userRegionLabel,
    siteWaterInfo, siteEnergyInfo, factorValueHtml, providerChainHtml, buildRows, countSourceRows, rangeMathText,
  } = ctx;

// ------------------------------------------------------------------ Results helpers
function kvRow(label, value, extra = '') {
  return `<div class="kv"><span class="k">${label}${extra}</span><span class="v">${value}</span></div>`;
}

function breakdownPanel(result) {
  const mode = state.breakdown;
  let items;
  let nameOf;
  if (mode === 'provider') {
    items = [...result.byProvider].sort((a, b) => b.tokens - a.tokens);
    nameOf = (x) => providerName(x.provider);
  } else if (mode === 'month') {
    items = [...result.byMonth].sort((a, b) => (a.month < b.month ? 1 : -1));
    nameOf = (x) => x.month;
  } else {
    items = [...result.byModel].sort((a, b) => b.tokens - a.tokens);
    nameOf = (x) => x.model;
  }
  const rowsHtml = items.map((x) => {
    const e = fmtRange(x.energy, 'energy');
    const w = fmtRange(x.water, 'water');
    const c = fmtRange(x.co2, 'co2');
    return `<tr>
      <td><span class="model-name">${esc(nameOf(x))}</span>${mode === 'model' ? `<span class="sub hide-mid">${esc(providerName(x.provider))}</span>` : ''}</td>
      <td class="r num">${fmtTokens(x.tokens)}</td>
      <td class="r num">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></td>
    </tr>`;
  }).join('');
  const cards = items.map((x) => {
    const e = fmtRange(x.energy, 'energy');
    const w = fmtRange(x.water, 'water');
    const c = fmtRange(x.co2, 'co2');
    return `<div class="card-sm">
      <div class="c-top"><span class="c-name">${esc(nameOf(x))}</span><span class="num muted">${fmtTokens(x.tokens)} tok</span></div>
      <div class="c-pairs">
        <div class="c-pair"><span>Energy</span><span class="v">${e.mid}</span></div>
        <div class="c-pair"><span>Water</span><span class="v">${w.mid}</span></div>
        <div class="c-pair"><span>CO2</span><span class="v">${c.mid}</span></div>
        <div class="c-pair"><span>Range</span><span class="v">${e.range}</span></div>
      </div>
    </div>`;
  }).join('');

  return `<section class="panel" aria-label="Breakdown">
    <div class="panel-head">
      <h2 class="section-title">Breakdown</h2>
      <div class="seg" role="group" aria-label="Breakdown by">
        <button type="button" data-action="set-breakdown" data-value="model" aria-pressed="${mode === 'model'}">By model</button>
        <button type="button" data-action="set-breakdown" data-value="provider" aria-pressed="${mode === 'provider'}">By provider</button>
        <button type="button" data-action="set-breakdown" data-value="month" aria-pressed="${mode === 'month'}">By month</button>
      </div>
    </div>
    ${items.length === 0 ? `<p class="hint">No breakdown for this period.</p>` : `<div class="table-wrap responsive">
      <table class="table">
        <caption class="sr-only">Usage breakdown by ${esc(mode)}</caption>
        <thead><tr><th scope="col">Name</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="cards-sm">${cards}</div>
    </div>`}
  </section>`;
}

function wueNoteInfo(note) {
  const raw = String(note || '');
  const ym = raw.match(/^(FY\d+|\d{4})/);
  const sm = raw.match(/source:\s*(https?:\/\/[^\s;]+)/);
  return { year: ym ? ym[1] : '', url: sm ? sm[1] : '' };
}

function providerFactorHtml(sp) {
  if (!sp) return 'not published';
  const w = wueNoteInfo(sp.wueNote);
  const pue = sp.pue == null ? 'not published' : `${esc(fmtNum(sp.pue))}${sp.pueYear ? ` (${esc(String(sp.pueYear))})` : ''}`;
  const wue = sp.wue == null ? 'not published' : `${esc(fmtNum(sp.wue))}${w.year ? ` (${esc(w.year)})` : ''}`;
  const pueLink = sp.pue != null && sp.pueSource ? ` · <a class="inline-link" href="${esc(sp.pueSource)}" target="_blank" rel="noopener noreferrer">PUE source</a>` : '';
  const wueLink = sp.wue != null && w.url ? ` · <a class="inline-link" href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">WUE source</a>` : '';
  return `${esc(sp.name)} (facility operator) · PUE ${pue}${pueLink} · WUE ${wue}${wueLink}`;
}

function chainPanel(c, group, result) {
  const sources = state.sources || {};
  const pueHtml = c.profile && c.profile.pue ? factorValueHtml(c.profile.pue) : 'not published';
  const wueHtml = c.profile && c.profile.wue ? factorValueHtml(c.profile.wue) : 'not published';
  const gcHtml = c.profile && c.profile.gridCarbon ? factorValueHtml(c.profile.gridCarbon, 'g/kWh') : 'not published';
  const gwHtml = c.profile && c.profile.gridWater ? factorValueHtml(c.profile.gridWater, 'L/kWh') : 'not published';
  const providerHtml = providerFactorHtml(c.sourcedProvider || null);
  const swInfo = siteWaterInfo(c.siteWater);
  const seInfo = siteEnergyInfo(c.siteEnergy);
  const swHtml = swInfo
    ? `<span title="${esc(swInfo.title)}">${esc(swInfo.label)}</span> (${esc(swInfo.meta)})`
    : '<span class="dim">not published</span>';
  const seHtml = seInfo ? `${esc(seInfo.label)} (${esc(seInfo.meta)})` : '<span class="dim">not published</span>';
  const provHtml = providerChainHtml();
  const areaLabel = (hasCoords() && state.locResolved && (userRegionLabel(state.locResolved) || placeText())) || (c.areaLabel || (c.paths[0] && c.paths[0].area && c.paths[0].area.label) || placeText() || 'Unknown area');
  const locSource = state.location.source === 'gps' ? 'browser location' : state.location.source === 'pin' ? 'map pin' : (state.location.area ? 'area set' : '');

  const e = fmtRange(c.energy, 'energy');
  const w = fmtRange(c.water, 'water');
  const co2 = fmtRange(c.co2, 'co2');

  const pathRows = c.paths.map((p) => `<div class="path-row">
      <span class="pm">${esc(p.model)}</span>
      <span class="pa">${esc(p.area.label)}</span>
      <span class="ps">${fmtPct(p.share)}</span>
      <span class="pc">${fmtRange(p.co2, 'co2').mid}</span>
    </div>`).join('');

  const srcRows = c.sources.map((s) => {
    const info = sources[s.id] || {};
    const url = info.url ? ` href="${esc(info.url)}"` : '';
    return `<div class="src-item">${RICON.external}<a${url} target="_blank" rel="noopener noreferrer">${esc(info.publisher || s.publisher || '')} — ${esc(info.title || s.label)} — ${esc(info.date || s.date || '')}</a></div>`;
  }).join('');

  const groupNote = group.centers.length > 1
    ? `<p class="chain-note">This pin groups ${group.centers.length} centers: ${esc(group.centers.map((x) => x.name).join(', '))}. Showing ${esc(c.name)}.</p>`
    : '';

  const tokensText = `${fmtTokens(c.tokens.mid)} tokens`;

  return `<section class="chain-panel" aria-live="polite" aria-label="Selected data center">
    <div class="chain-head">
      <div>
        <h3>${esc(c.name)}</h3>
        <span class="sub">${esc(c.operator)} · ${esc(c.region || c.country)} · ${esc(c.country)}</span>
      </div>
      ${confPill(c.confidence)}
    </div>
    ${groupNote}
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${esc(areaLabel)}${locSource ? ` <span class="dim">· ${esc(locSource)}</span>` : ''}</span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${esc(c.region ? `${c.region}, ${c.country}` : c.country)}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${esc(c.name)} · ${esc(c.operator)}</span></div>
        ${provHtml ? `<div class="chain-line"><span class="cl">Provider</span><span class="cv">${provHtml}</span></div>` : ''}
        <div class="chain-line"><span class="cl">Site water</span><span class="cv">${swHtml}</span></div>
        <div class="chain-line"><span class="cl">Site energy</span><span class="cv">${seHtml}</span></div>
        <div class="chain-line"><span class="cl">Yearly</span><span class="cv">CO2 not published · PUE ${pueHtml} · WUE ${wueHtml}</span></div>
        <div class="chain-line"><span class="cl">Operator PUE/WUE</span><span class="cv">${providerHtml}</span></div>
        <div class="chain-line"><span class="cl">Grid</span><span class="cv">carbon ${gcHtml} · water ${gwHtml}</span></div>
        <div class="chain-line"><span class="cl">÷</span><span class="cv">requests served per year: not published</span></div>
        <div class="chain-line"><span class="cl">=</span><span class="cv">per request: not published</span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>This period</h4>
      <div class="period-grid">
        <div class="pk"><span class="k">Share of tokens ${estimatedPill()}</span><span class="v"><span class="mid">${fmtPct(c.share)}</span></span></div>
        <div class="pk"><span class="k">Tokens</span><span class="v"><span class="mid">${tokensText}</span></span></div>
        <div class="pk"><span class="k">Energy</span><span class="v"><span class="mid">${e.mid}</span><span class="rng">${e.range}</span></span></div>
        <div class="pk"><span class="k">Water</span><span class="v"><span class="mid">${w.mid}</span><span class="rng">${w.range}</span></span></div>
        <div class="pk"><span class="k">CO2</span><span class="v"><span class="mid">${co2.mid}</span><span class="rng">${co2.range}</span></span></div>
      </div>
    </div>
    <div class="chain-block">
      <h4>Paths in this pin</h4>
      <div class="paths">${pathRows}</div>
    </div>
    <div class="chain-block">
      <h4>Sources</h4>
      <div class="src-list">${srcRows || '<span class="hint">No sources listed.</span>'}</div>
    </div>
  </section>`;
}

// ------------------------------------------------------------------ routing grid
const SORT_GET = {
  model: (g) => `${g.model} ${g.provider}`.toLowerCase(),
  area: (g) => (g.area.label || '').toLowerCase(),
  region: (g) => (g.region.name || '').toLowerCase(),
  center: (g) => (g.center.name || '').toLowerCase(),
  share: (g) => g.share,
  energy: (g) => g.energy.mid,
  water: (g) => g.water.mid,
  co2: (g) => g.co2.mid,
  confidence: (g) => ({ low: 0, medium: 1, high: 2 }[gradeOf(g)] ?? 0),
};

function gridTagsHtml(g) {
  const tags = [];
  if (g.assumedShare) tags.push({ kind: 'assumed', field: 'Share', from: 'OpenRouter host share' });
  for (const t of (g.tags || [])) tags.push(t);
  if (!tags.length) return '';
  const wordOf = (t) => (t.kind === 'proxy' ? 'Proxy' : t.kind === 'fallback' ? 'Fallback' : 'Assumed');
  const textOf = (t) => `${wordOf(t)} ${t.field}: ${t.from}`;
  const each = (t) => {
    const name = t.kind === 'assumed' ? t.from : `${t.field}: ${t.from}`;
    return `<span class="tagline"><span class="pill pill-optional tag-pill">${wordOf(t)}</span><span class="from-name">${esc(name)}</span></span>`;
  };
  const shown = tags.slice(0, 2);
  const rest = tags.slice(2);
  const more = rest.length ? `<span class="tagline dim" title="${esc(rest.map(textOf).join('; '))}">+${rest.length} more</span>` : '';
  return `<span class="row-tags">${shown.map(each).join('')}${more}</span>`;
}

function sortGrid(grid) {
  const { key, dir } = state.sort;
  const get = SORT_GET[key] || SORT_GET.energy;
  const sign = dir === 'asc' ? 1 : -1;
  const groupBy = state.groupBy;
  const groupOf = (g) => (groupBy === 'center' ? `${g.center.name}|${g.center.id}` : `${g.model}|${g.provider}`);
  return [...grid].sort((a, b) => {
    const ga = groupOf(a), gb = groupOf(b);
    if (ga !== gb) return ga < gb ? -1 : 1;
    const va = get(a), vb = get(b);
    if (va < vb) return -sign;
    if (va > vb) return sign;
    return 0;
  });
}

function routingGridSection(result) {
  const sorted = sortGrid(result.grid);
  const wide = state.isWide;
  const groupBy = state.groupBy;
  const isSel = (g) => state.selectedCenter === g.center.id;
  const centerCount = new Set(result.grid.map((g) => g.center.id)).size;

  const sortBtn = (key, label, right = false) => {
    const active = state.sort.key === key;
    const icon = active ? (state.sort.dir === 'asc' ? RICON.chevronUp : RICON.chevronDown) : RICON.chevronDown;
    return `<button type="button" class="sortbtn" data-action="sort" data-key="${key}" aria-pressed="${active}" aria-label="Sort by ${esc(label)}">${esc(label)}${icon}</button>`;
  };

  const head = `<tr>
    <th scope="col">${sortBtn('model', 'Model')}</th>
    <th scope="col">${sortBtn('area', 'Area')}</th>
    <th scope="col">${sortBtn('region', 'Region')}</th>
    <th scope="col">${sortBtn('center', 'Data center')}</th>
    <th scope="col" class="r">${sortBtn('share', 'Share')}</th>
    <th scope="col" class="r">${sortBtn('energy', 'Energy')}</th>
    <th scope="col" class="r">${sortBtn('water', 'Water')}</th>
    <th scope="col" class="r">${sortBtn('co2', 'CO2')}</th>
    <th scope="col">${sortBtn('confidence', 'Confidence')}</th>
  </tr>`;

  let prevGroup = null;
  const bodyRows = [];
  const cards = [];
  for (const g of sorted) {
    const gk = groupBy === 'center' ? `${g.center.name} · ${g.center.operator}` : `${g.model} · ${providerName(g.provider)}`;
    if (gk !== prevGroup) {
      prevGroup = gk;
      bodyRows.push(`<tr class="group-row"><td colspan="9">${esc(gk)}</td></tr>`);
      cards.push(`<div class="group-head">${esc(gk)}</div>`);
    }
    const e = fmtRange(g.energy, 'energy');
    const w = fmtRange(g.water, 'water');
    const c = fmtRange(g.co2, 'co2');
    const focus = `rg-${g.model}-${g.provider}-${g.center.id}`;
    const pressed = isSel(g);
    bodyRows.push(`<tr class="route-row${pressed ? ' is-selected' : ''}" data-action="select-center" data-center="${esc(g.center.id)}">
      <td><button type="button" class="row-btn" data-action="select-center" data-center="${esc(g.center.id)}" data-focus="${esc(focus)}" aria-pressed="${pressed ? 'true' : 'false'}" aria-label="${esc(`${g.model}, ${g.host ? g.host + ' via ' : ''}${g.center.name}, ${fmtPct(g.share)} of tokens, confidence ${CONFIDENCE_LABEL}`)}"><span class="model-name">${esc(g.model)}</span></button><span class="sub hide-mid">${esc(providerName(g.provider))}${g.host ? ` · ${esc(g.host)}` : ''}</span></td>
      <td>${esc(g.area.label)}</td>
      <td>${esc(g.region.name)}</td>
      <td>${esc(g.center.name)}<span class="sub hide-mid">${esc(g.center.operator)}</span></td>
      <td class="r num">${fmtPct(g.share)}</td>
      <td class="r num">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></td>
      <td class="r num">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></td>
      <td class="r num">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></td>
      <td>${confPill(g.confidence)}${gridTagsHtml(g)}</td>
    </tr>`);
    const normPath = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
    const routeParts = [];
    for (const part of [g.area.label, g.region.name, g.center.name]) {
      if (!part || routeParts.some((x) => normPath(x) === normPath(part))) continue;
      routeParts.push(part);
    }
    const routeMeta = [providerName(g.provider), g.host || ''].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).join(' · ');
    cards.push(`<button type="button" class="route-card" data-action="select-center" data-center="${esc(g.center.id)}" data-focus="${esc(focus)}" aria-pressed="${pressed ? 'true' : 'false'}">
      <span class="rc-top"><span class="rc-model">${esc(g.model)}</span>${confPill(g.confidence)}</span>
      <span class="rc-path">${esc(routeParts.join(' → '))}</span>
      ${routeMeta ? `<span class="rc-meta">${esc(routeMeta)}</span>` : ''}
      <span class="rc-nums"><span><span class="lbl">Share </span>${fmtPct(g.share)}</span><span><span class="lbl">CO2 </span>${c.mid}</span><span><span class="lbl">Water </span>${w.mid}</span></span>
      ${gridTagsHtml(g)}
    </button>`);
  }

  return `<section class="panel" aria-label="Every route">
    <div class="panel-head">
      <div>
        <h2 class="section-title">Every route</h2>
        <p class="hint mt8">${result.grid.length} rows · ${centerCount} data centers</p>
      </div>
      <div class="route-tools">
        <div class="seg" role="group" aria-label="Group rows">
          <button type="button" data-action="set-group" data-value="model" aria-pressed="${groupBy === 'model'}">Rows by model</button>
          <button type="button" data-action="set-group" data-value="center" aria-pressed="${groupBy === 'center'}">Rows by center</button>
        </div>
      </div>
    </div>
    <div class="table-wrap rg-wrap">
      <table class="rg-table">
        <caption class="sr-only">Every route</caption>
        <thead>${head}</thead>
        <tbody>${bodyRows.join('')}</tbody>
      </table>
      <div class="rg-cards">${cards.join('')}</div>
    </div>
  </section>`;
}

function doExport(kind) {
  if (!can(getAccount(), 'exports')) {
    state.exportStatus = exportGraceActive(getAccount())
      ? `Exports are locked. Your last export is available on Billing until ${new Date(getAccount().exportGraceUntil).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}.`
      : lockNote(getAccount(), 'exports').text;
    ctx.render({ keepFocus: true });
    return;
  }
  if (!ctx.getCurrentResult()) return;
  // Export the result on screen: its own period, totals, provider and sources.
  const exp = ctx.getCurrentExport() || { result: ctx.getCurrentResult(), range: ctx.periodRange(), daysCovered: null, savedId: state.openResultId || null };
  let name = '';
  let text = '';
  let mime = '';
  if (kind === 'json') {
    name = exportFileName(exp, 'json');
    text = JSON.stringify(buildExportJson(exp), null, 2);
    mime = 'application/json';
  } else {
    name = exportFileName(exp, 'csv');
    text = buildExportCsv(exp);
    mime = 'text/csv;charset=utf-8';
  }
  ctx.download(name, text, mime);
  saveLastExport({ name, text, mime, at: new Date().toISOString() });
  state.exportStatus = `Saved ${name}.`;
  const store = loadInbox();
  inboxAdd(store, { kind: 'export', title: `Export ready · ${name}`, text: `Saved ${name} to your downloads. ${inboxCopyLine(exp.result)}` });
  saveInbox(store);
  ctx.render({ keepFocus: true, focusSel: `[data-action="export"][data-kind="${kind}"]` });
}

// ------------------------------------------------------------------ equivalents
// Sources (looked up 2026-12-21):
// - 2026 Honda Pilot base trim (Sport 2WD): EPA combined 22 mpg (city 19, hwy 27).
//   https://www.fueleconomy.gov/feg/noframes/50113.shtml
// - Gasoline CO2: US EPA 8,887 g CO2 per gallon of gasoline (EPA GHG equivalencies).
// - Philips LED Filament Bulb Clear 60W A19 E26 (046677573478): 8 W.
//   https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications
const EQ = {
  bottleMl: 500,
  bulbName: 'Philips LED Filament Bulb Clear 60W A19 (8 W)',
  bulbW: 8,
  carName: '2026 Honda Pilot Sport 2WD',
  carMpg: 22,
  co2PerGal: 8887,
  // The Odyssey: Samuel Butler translation, Project Gutenberg eBook #1727.
  // Word counts counted for Kleen from the plain text (pg1727.txt):
  // 117,384 = Books I-XXIV only (no book headings, preface or footnotes);
  // 126,689 = Books I-XXIV plus translator's footnotes;
  // 129,435 = whole edition text with front matter and footnotes.
  odysseyEdition: 'The Odyssey, Samuel Butler translation (Project Gutenberg eBook #1727)',
  odysseyWordsLow: 117384,
  odysseyWordsMid: 126689,
  odysseyWordsHigh: 129435,
  // Tokens per word for English prose, modern OpenAI tokenizer: 1.29-1.39 measured,
  // 1.33 OpenAI's 100 tokens = about 75 words rule of thumb.
  odysseyTpwLow: 1.29,
  odysseyTpwMid: 1.33,
  odysseyTpwHigh: 1.39,
};

function eqNum(n) {
  if (!Number.isFinite(n)) return '—';
  if (n >= 100) return Math.round(n).toLocaleString('en-US');
  if (n >= 10) return Number(n.toFixed(1)).toLocaleString('en-US');
  return Number(n.toFixed(2)).toLocaleString('en-US');
}

function odysseyNum(n) {
  if (!Number.isFinite(n)) return '—';
  if (n >= 100) return Math.round(n).toLocaleString('en-US');
  if (n >= 10) return Number(n.toFixed(1)).toLocaleString('en-US');
  if (n >= 0.01) return Number(n.toFixed(2)).toLocaleString('en-US');
  if (n >= 0.001) return Number(n.toFixed(3)).toLocaleString('en-US');
  if (n > 0) return '<0.001';
  return '0';
}

function odysseyRange(low, high) {
  if (high > 0 && high < 0.001) return 'under 0.001';
  const fmt = (n) => (n > 0 && n < 0.1 ? n.toFixed(3) : odysseyNum(n));
  return `${fmt(low)} – ${fmt(high)}`;
}

function bottleSvg(frac) {
  const f = Math.max(0, Math.min(1, frac));
  const top = 26;
  const maxH = 16.5;
  const h = f * maxH;
  const fill = f <= 0 ? '' : `<rect class="b-fill" x="2.7" y="${(top - h).toFixed(2)}" width="6.6" height="${h.toFixed(2)}" rx="1"/>`;
  return `<svg class="bottle" viewBox="0 0 12 28" aria-hidden="true"><path class="b-outline" d="M4 1h4v3.2c0 .8.4 1.3 1 1.9 1 1 1.4 2 1.4 3.4V24a2 2 0 0 1-2 2H3.6a2 2 0 0 1-2-2V9.5c0-1.4.5-2.4 1.4-3.4.6-.6 1-1.1 1-1.9V1Z"/>${fill}</svg>`;
}

// Small accordion toggle used for each inline equivalent. Closed by default;
// the click handler flips aria-expanded/aria-pressed and the hidden panel.
function eqToggleHtml(key, label) {
  const open = !!state.eqOpen[key];
  return `<button type="button" class="eq-toggle" data-action="toggle-eq" data-eq="${esc(key)}" data-focus="eq-toggle-${esc(key)}" aria-expanded="${open ? 'true' : 'false'}" aria-pressed="${open ? 'true' : 'false'}" aria-controls="eq-panel-${esc(key)}" aria-label="${esc(label)}">${RICON.chevronDown}</button>`;
}

function eqPanelHidden(key) { return state.eqOpen[key] ? '' : ' hidden'; }

const EQ_SRC = {
  bulb: 'https://www.usa.lighting.philips.com/consumer/p/led-filament-bulb-clear-60w-a19-e26/046677573478/specifications',
  car: 'https://www.fueleconomy.gov/feg/noframes/50113.shtml',
  bottle: 'https://www.zephyrhillswater.com/products/spring-water/500-ml-bottled-water',
  odyssey: 'https://www.gutenberg.org/ebooks/1727',
  odysseyText: 'https://www.gutenberg.org/cache/epub/1727/pg1727.txt',
  openaiTokenizer: 'https://developers.openai.com/api/docs/tokenizer',
  finxterTokenizer: 'https://blog.finxter.com/openai-tokenizer/',
};

async function resultsEmpty() {
  const has = hasAnySource();
  const apiAllowed = can(getAccount(), 'apiKeys');
  const name = planRules(getAccount()).name;
  const head = `<div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>`;
  if (!has) {
    if (!apiAllowed) {
      const hiddenKeys = hasStoredKeyData();
      const keyNote = hiddenKeys
        ? `<p class="hint mt8">Provider keys are hidden on ${esc(name)}. <a class="inline-link" href="${signinHref('Personal')}">See plans</a></p>`
        : '';
      return `<div class="stack">
        ${head}
        <section class="panel empty-state" aria-label="No results">
          <h2 class="panel-title">No results yet.</h2>
          ${keyNote}
          <p class="mt16"><button type="button" class="btn btn-primary" data-action="goto-manual">Enter tokens by hand</button></p>
        </section>
        ${await exampleEstimateHtml(ctx.engine, { title: 'Example saved result' })}
      </div>`;
    }
    return `<div class="stack">
      ${head}
      <section class="panel empty-state" aria-label="No results">
        <h2 class="panel-title">No results yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Go to Analyze home</a></p>
      </section>
      ${await exampleEstimateHtml(ctx.engine, { title: 'Example saved result' })}
    </div>`;
  }
  return `<div class="stack">
    ${head}
    <section aria-label="Period">${periodBar('r-')}</section>
    <section class="panel empty-state">
      <h2 class="panel-title">No usage found for this period.</h2>
      <p class="hint mt8">Try a longer period.</p>
      <p class="mt16"><button type="button" class="btn btn-secondary" data-action="set-period" data-value="all">Use all dates</button></p>
    </section>
  </div>`;
}

function usageDateBounds() {
  let oldest = null;
  let newest = null;
  for (const id of Object.keys(state.usage)) {
    const u = state.usage[id];
    for (const r of (u && u.rows) || []) {
      if (!r.day) continue;
      if (!oldest || r.day < oldest) oldest = r.day;
      if (!newest || r.day > newest) newest = r.day;
    }
  }
  for (const m of state.manual) {
    if (!manualRowStatus(m).valid) continue;
    if (m.from && (!oldest || m.from < oldest)) oldest = m.from;
    if (m.to && (!newest || m.to > newest)) newest = m.to;
  }
  return { oldest, newest };
}

// Free history dead end: an older row or an older custom period gets a plain
// limit message and one direct path to a paid plan.
function historyEmpty(range) {
  const rules = planRules(getAccount());
  const days = rules.historyDays || 30;
  const b = usageDateBounds();
  const min = historyStartISO(getAccount());
  const today = todayISO();
  const who = rules.name === 'Free' ? `Free keeps ${days} days of history.` : `${rules.name} keeps ${days} days of history.`;
  const selectedOutside = !!(range && range.to && min && range.to < min);
  const explain = selectedOutside
    ? `Selected period ends ${esc(range.to)}.`
    : `Usage is older than the ${days} day window.`;
  return `<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">Usage from your AI requests.</p></div>
    <section aria-label="Period">${periodBar('r-')}</section>
    <section class="panel empty-state" aria-label="Plan history limit">
      <h2 class="panel-title">History on ${esc(rules.name)}</h2>
      <p class="hint mt8">${esc(who)} ${explain}</p>
      <p class="mt16"><a class="btn btn-primary" href="${signinHref('Personal')}">Upgrade to Personal</a></p>
    </section>
  </div>`;
}

function blockedResultHtml(result, range, savedRec) {
  ctx.setCurrentResult(null);
  ctx.setCurrentExport(null);
  const near = result.nearest || (result.routing && result.routing.nearest) || null;
  const pair = result.pair || (result.routing && result.routing.pair) || '';
  const noData = result.reason === 'region-no-data' || result.noEstimate === true;
  const line = result.line || (noData ? 'No estimate for this location.' : 'This model is not served in the selected region.');
  const routeLine = (result.routing && result.routing.line) || line;
  const title = noData ? 'No estimate' : 'Model not served in this region';
  const switchLabel = noData ? `Switch to nearest region with data: ${near ? near.name : ''}` : `Switch region to ${near ? near.name : ''}`;
  return `<div class="stack">
    <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1><p class="lead">${esc(range.from)} to ${esc(range.to)}.</p></div>
    ${savedRec ? `<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${esc(savedRec.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>` : ''}
    <section class="panel route-blocked" aria-label="${esc(title)}" data-model-unavailable data-model-routing="${esc(routeLine)}">
      <div class="panel-head"><h2 class="section-title">${esc(title)}</h2></div>
      <p class="route-blocked-line" role="status" data-route-line data-model-routing-line>${esc(line)}</p>
      <p class="hint" data-route-pair data-model-region-pair>${esc(pair)}</p>
      ${near ? `<div class="row-actions mt12"><button type="button" class="btn btn-primary" data-action="switch-model-region" data-code="${esc(near.code)}" data-name="${esc(near.name)}" data-model-id="${esc(result.modelId || '')}">${esc(switchLabel)}</button></div>` : ''}
    </section>
  </div>`;
}

async function viewResults(seq) {
  state.locProvider = null;
  ctx.setCurrentExport(null);
  let savedRec = null;
  if (state.openResultId) {
    const wanted = state.openResultId;
    const visible = visibleResults(getAccount(), loadSaved());
    savedRec = visible.find((r) => r.id === wanted) || null;
    if (!savedRec) state.openResultId = null;
  }
  let range;
  let rowCount;
  let result;
  let daysCovered = null;
  let clampInfo = { limited: false };
  if (savedRec) {
    result = savedRec.result;
    range = savedRec.range;
    rowCount = savedRec.rowCount || 0;
    daysCovered = savedRec.daysCovered != null ? savedRec.daysCovered : (savedRec.period && savedRec.period.daysCovered != null ? savedRec.period.daysCovered : null);
    if (daysCovered == null) daysCovered = daysBetween(range.from, range.to) + 1;
    ctx.setCurrentResult(result);
  } else {

    const pr = ctx.periodRange();
    range = clampHistoryRange(getAccount(), pr.from, pr.to);
    clampInfo = { limited: range.limited };
    const rules = planRules(getAccount());
    const rows = buildRows(range);
    if (rows.length === 0) {
      if (clampInfo.limited && rules.historyDays) return historyEmpty(range);
      const allRows = buildRows({ from: '0000-01-01', to: '9999-12-31' });
      if (allRows.length > 0 && rules.historyDays) {
        const min = historyStartISO(getAccount());
        const recent = min ? buildRows({ from: min, to: todayISO() }) : [];
        if (recent.length === 0) return historyEmpty(range);
      }
      return await resultsEmpty();
    }
    rowCount = countSourceRows(range);
    // Days with use, not the width of the period.
    const keyDays = can(getAccount(), 'apiKeys') ? Object.values(state.usage).flatMap((u) => (u && u.rows) || []) : [];
    daysCovered = daysWithUse(range, state.manual.filter((m) => manualRowStatus(m).valid), keyDays);

    const areaRow = state.location.area ? state.areas.find((a) => a.id === state.location.area) : null;
    try {
      result = await engine.estimate({
        rows,
        period: { from: range.from, to: range.to },
        context: {
          region: state.location.country || null,
          accountCountry: state.location.country || null,
          area: areaRow ? areaRow.id : null,
          areaLabel: placeText() || (areaRow ? areaRow.site : (state.location.country ? `${state.location.country} (no area set)` : null)),
          lat: hasCoords() ? state.location.lat : null,
          lon: hasCoords() ? state.location.lon : null,
          locationSource: state.location.source || null,
        },
      });
    } catch (e) {
      const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
      return `<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p><h1>Results</h1></div><section class="panel"><p class="err" role="alert">${offline ? 'Kleen could not load the estimate data while this browser is offline. Check your connection, then try again.' : 'Kleen could not build the estimate from these rows. Check the data and try again.'}</p><p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="retry-route">Retry</button><a class="btn btn-secondary" href="#/">Open Analyze home</a></p></section></div>`;
    }
    if (seq !== ctx.getRenderSeq()) return null;
    if (result && result.unavailable) return blockedResultHtml(result, range, savedRec);
    ctx.setCurrentResult(result);
  }
  if (seq !== ctx.getRenderSeq()) return null;
  if (result && result.unavailable) return blockedResultHtml(result, range, savedRec);
  ctx.setCurrentResult(result);
  ctx.setCurrentExport({ result, range: { from: range.from, to: range.to }, rowCount, daysCovered, savedId: savedRec ? savedRec.id : null });
  if (!state.sources || Object.keys(state.sources).length === 0) {
    try { state.sources = await engine.getSources(); } catch (err) { /* sources stay empty if data fails */ }
  }

  // Provider-specific answer (engine.resolveProviderLocation) for the selected center's
  // top route, or the top route overall when no center is selected.
  state.locProvider = null;
  if (hasCoords()) {
    const byEnergy = [...result.grid].sort((a, b) => b.energy.mid - a.energy.mid);
    let target = state.selectedCenter ? byEnergy.find((g) => g.center.id === state.selectedCenter) : null;
    if (!target) target = byEnergy[0] || null;
    const provider = target ? target.provider : 'auto';
    const model = target ? target.model : ((savedRec && savedRec.models && savedRec.models[0]) || (result.byModel[0] && result.byModel[0].model));
    if (model) {
      try {
        state.locProvider = await engine.resolveProviderLocation({
          lat: state.location.lat, lon: state.location.lon, provider, model,
        });
      } catch (err) {
        state.locProvider = null;
      }
    }
  }
  if (seq !== ctx.getRenderSeq()) return null;

  const t = result.totals;
  const rt = cleanRouteMeta(result.routing || null);
  const rangeLabel = rt && rt.vendorAverage ? (rt.rangeLabel || 'Vendor-average range') : '';
  const rangeLead = (txt) => rangeLabel ? `<span class="t-range-label">${esc(rangeLabel)}:</span> ${txt}` : txt;
  const e = fmtRange(t.energy, 'energy');
  const w = fmtRange(t.water.total, 'water');
  const c = fmtRange(t.co2, 'co2');
  const wd = fmtRange(t.water.direct, 'water');
  const wi = fmtRange(t.water.indirect, 'water');

  // Inline equivalents: compute from the same low, mid and high totals.
  const bulbKw = EQ.bulbW / 1000;
  const hLow = t.energy.low / bulbKw;
  const hMid = t.energy.mid / bulbKw;
  const hHigh = t.energy.high / bulbKw;
  const gPerMile = EQ.co2PerGal / EQ.carMpg;
  const mLow = t.co2.low / gPerMile;
  const mMid = t.co2.mid / gPerMile;
  const mHigh = t.co2.high / gPerMile;
  const bLow = (t.water.total.low / EQ.bottleMl) * 1000;
  const bMid = (t.water.total.mid / EQ.bottleMl) * 1000;
  const bHigh = (t.water.total.high / EQ.bottleMl) * 1000;
  // Odyssey copies: total tokens divided by words per copy and tokens per word.
  // Low copies pair high words and high tokens per word; high copies pair low values.
  const tokTotal = t.tokens.in + t.tokens.out;
  const odTpcLow = EQ.odysseyWordsLow * EQ.odysseyTpwLow;
  const odTpcMid = EQ.odysseyWordsMid * EQ.odysseyTpwMid;
  const odTpcHigh = EQ.odysseyWordsHigh * EQ.odysseyTpwHigh;
  const odLow = tokTotal / odTpcHigh;
  const odMid = tokTotal / odTpcMid;
  const odHigh = tokTotal / odTpcLow;
  const bottleShown = Math.min(5, Math.ceil(bMid));
  let bottleIcons = '';
  for (let i = 0; i < bottleShown; i++) bottleIcons += bottleSvg(bMid - i);
  const bottleAllCount = Math.min(2000, Math.ceil(bHigh));
  let bottleAllIcons = '';
  for (let i = 0; i < bottleAllCount; i++) bottleAllIcons += bottleSvg(1);
  const bottlesOpen = !!state.eqOpen.bottles;
  const bottlesMore = bHigh > 5
    ? `<button type="button" class="eq-more-toggle" data-action="toggle-eq" data-eq="bottles" data-focus="eq-toggle-bottles" aria-expanded="${bottlesOpen ? 'true' : 'false'}" aria-pressed="${bottlesOpen ? 'true' : 'false'}" aria-controls="eq-panel-bottles">Show every bottle (${eqNum(bottleAllCount)} at most use)<span class="eq-chev">${RICON.chevronDown}</span></button>
      <div class="eq-more-panel" id="eq-panel-bottles"${bottlesOpen ? '' : ' hidden'}><div class="eq-bottles mt8">${bottleAllIcons}</div>${bHigh > 2000 ? `<p class="hint mt8">Showing the first 2,000 bottles.</p>` : ''}</div>`
    : '';

  const energyPanel = `<div class="eq-panel" id="eq-panel-energy"${eqPanelHidden('energy')}>
      <p class="eq-detail"><strong>≈ ${eqNum(hMid)} hours</strong> of running a ${esc(EQ.bulbName)}.</p>
      <p class="eq-range">Range: ${eqNum(hLow)} – ${eqNum(hHigh)} hours</p>
    </div>`;

  const waterPanel = `<div class="eq-panel" id="eq-panel-water"${eqPanelHidden('water')}>
      <p class="eq-detail"><strong>≈ ${eqNum(bMid)} bottles</strong> of water (${EQ.bottleMl} mL each).</p>
      <p class="eq-range">Range: ${eqNum(bLow)} – ${eqNum(bHigh)} bottles</p>
      <div class="eq-bottles" aria-hidden="true">${bottleIcons}</div>
      ${bottlesMore}
    </div>`;

  const co2Panel = `<div class="eq-panel" id="eq-panel-co2"${eqPanelHidden('co2')}>
      <p class="eq-detail"><strong>≈ ${eqNum(mMid)} miles</strong> in a ${esc(EQ.carName)}.</p>
      <p class="eq-range">Range: ${eqNum(mLow)} – ${eqNum(mHigh)} miles</p>
    </div>`;

  const odysseyPanel = `<div class="eq-panel" id="eq-panel-tokens"${eqPanelHidden('tokens')}>
      <p class="eq-detail"><strong>≈ ${odysseyNum(odMid)} copies</strong> of ${esc(EQ.odysseyEdition)}.</p>
      <p class="eq-range">Range: ${odysseyRange(odLow, odHigh)} copies</p>
      <p class="eq-range">Words per copy: ${EQ.odysseyWordsLow.toLocaleString('en-US')} – ${EQ.odysseyWordsHigh.toLocaleString('en-US')} (mid ${EQ.odysseyWordsMid.toLocaleString('en-US')})</p>
      <p class="eq-range">Tokens per copy: ≈ ${Math.round(odTpcLow).toLocaleString('en-US')} – ${Math.round(odTpcHigh).toLocaleString('en-US')} (mid ≈ ${Math.round(odTpcMid).toLocaleString('en-US')})</p>
    </div>`;

  const totalsHtml = `<section class="panel" aria-label="Totals">
    <h2 class="sr-only">Totals</h2>
    <div class="totals">
      <div class="total">
        <div class="t-label"><span class="t-name">Tokens</span>${tokenPill(t)}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${fmtTokens(tokTotal)}</span></span>${eqToggleHtml('tokens', 'Token comparison details')}</div>
        <span class="t-eq">≈ ${odysseyNum(odMid)} copies of The Odyssey</span>
        <span class="t-range">in ${fmtTokens(t.tokens.in)} · out ${fmtTokens(t.tokens.out)}</span>
        ${odysseyPanel}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Energy</span>${estimatedPill()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${e.midNum}</span> <span class="t-unit">${esc(e.unit)}</span></span>${eqToggleHtml('energy', 'Energy comparison details')}</div>
        <span class="t-eq">≈ ${eqNum(hMid)} h of a Philips 8 W LED bulb</span>
        <span class="t-range" data-range-label="${esc(rangeLabel)}">${rangeLead(e.range)}</span>
        ${energyPanel}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">Water</span>${estimatedPill()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${w.midNum}</span> <span class="t-unit">${esc(w.unit)}</span></span>${eqToggleHtml('water', 'Water comparison details')}</div>
        <span class="t-eq">≈ ${eqNum(bMid)} bottles of water</span>
        <span class="t-detail">direct ${wd.mid} · indirect ${wi.mid}</span>
        <span class="t-range t-range-water" data-range-label="${esc(rangeLabel)}">Range ${rangeLead(w.range)}</span>
        ${waterPanel}
      </div>
      <div class="total">
        <div class="t-label"><span class="t-name">CO2</span>${estimatedPill()}</div>
        <div class="t-value-row"><span class="t-big"><span class="t-num">${c.midNum}</span> <span class="t-unit">${esc(c.unit)}</span></span>${eqToggleHtml('co2', 'CO2 comparison details')}</div>
        <span class="t-eq">≈ ${eqNum(mMid)} mi in a 2026 Honda Pilot</span>
        <span class="t-range" data-range-label="${esc(rangeLabel)}">${rangeLead(c.range)}</span>
        ${co2Panel}
      </div>
    </div>
  </section>`;

  const days = daysCovered == null ? (daysBetween(range.from, range.to) + 1) : daysCovered;
  const regionsHref = savedRec ? `#/regions?result=${encodeURIComponent(savedRec.id)}` : '#/regions';
  const ev = [];
  if (t.trainingShare) ev.push(kvRow('Training share (optional, not added)', fmtMidOnly(t.trainingShare, 'energy'), pill('optional', 'Optional', 'hollow')));
  if (t.embodied) ev.push(kvRow('Embodied CO2 (optional, not added)', fmtMidOnly(t.embodied, 'co2'), pill('optional', 'Optional', 'hollow')));
  ev.push(kvRow('Region split', `Likely, <a class="inline-link" href="${regionsHref}">view by region</a>`, ''));
  ev.push(kvRow('CO2', `<span title="${esc(c.range)}">${c.mid}</span>`));
  ev.push(kvRow('Indirect water', wi.mid));
  ev.push(kvRow('Direct water', wd.mid));
  ev.push(kvRow('Energy', e.mid));

  const mveHtml = `<section class="panel" aria-label="Reported and estimated">
    <div class="panel-head"><h2 class="section-title">Reported or estimated</h2></div>
    <div class="mve">
      <div>
        <h3>Reported or entered</h3>
        ${kvRow('Tokens in', `<span>${fmtInt(t.tokens.in)}</span> ${tokenPill(t)}`)}
        ${kvRow('Tokens out', `<span>${fmtInt(t.tokens.out)}</span> ${tokenPill(t)}`)}
        ${kvRow('Requests', t.requests.value != null ? fmtInt(t.requests.value) + ' ' + measuredPill() : '—')}
        ${kvRow('Spend', t.spend.value != null ? fmtUSD(t.spend.value) + ' ' + measuredPill() : '—')}
        ${kvRow('Days covered', fmtInt(days))}
      </div>
      <div>
        <h3>Estimated</h3>
        ${ev.join('')}
      </div>
    </div>
    ${result.notes && result.notes.length ? `<details class="mt12" ${result.notes.length <= 3 ? 'open' : ''}><summary class="hint" style="cursor:pointer">Engine notes (${result.notes.length})</summary><ul class="notes mt8" aria-label="Engine notes">${result.notes.map((n) => `<li>${engineNoteHtml(n)}</li>`).join('')}</ul></details>` : ''}
  </section>`;

  const regionParts = regionPartsFor(result);
  const regionPanel = `<section class="panel" aria-label="Estimate region">
    <div class="panel-head"><h2 class="section-title">Estimate region</h2><a class="btn btn-secondary btn-sm" href="${regionsHref}">Open Regions</a></div>
    <p class="region-name" data-estimate-region>${esc(regionParts.name)}</p>
    ${regionParts.profile ? `<p class="hint region-profile" data-estimate-region-profile>${esc(regionParts.profile)}</p>` : ''}
  </section>`;
  const routePanel = `<section class="panel" aria-label="Model routing" data-model-routing>
    <div class="panel-head"><h2 class="section-title">Model routing</h2></div>
    ${rt ? `<p class="hint" data-model-region-pair>${esc(rt.pair || '')}</p>
    <p class="route-line" data-route-line data-model-routing-line>${esc(rt.line || '')}</p>
    ${rt.rangeLabel ? `<p class="hint route-range" data-routing-range-label>${esc(rt.rangeLabel)}</p>` : ''}
    ${(rt.items && rt.items.length > 1) ? `<ul class="route-items mt8">${rt.items.map((i) => `<li><span class="route-item-pair">${esc(i.pair || '')}</span> <span class="hint">${esc(i.line || '')}</span></li>`).join('')}</ul>` : ''}` : '<p class="hint" data-model-region-pair>Model routing not recorded for this saved result.</p>'}
  </section>`;

  const regionCallout = `<section class="panel" aria-label="By region">
    <div class="panel-head"><h2 class="section-title">By region</h2><a class="btn btn-secondary btn-sm" href="${regionsHref}">View all regions</a></div>
  </section>`;

  const mapHtml = `<div class="mt16">${ctx.mapMod.renderMapSection(result, mapUi)}</div>`;

  const exportHtml = can(getAccount(), 'exports')
    ? `<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2></div>
    <p class="hint">Current result. No keys.</p>
    <div class="export-row mt12">
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="json">${RICON.download}Export JSON</button>
      <button type="button" class="btn btn-secondary" data-action="export" data-kind="csv">${RICON.download}Export CSV</button>
    </div>
    <p class="export-status" role="status">${esc(state.exportStatus)}</p>
  </section>`
    : `<section class="panel" aria-label="Export">
    <div class="panel-head"><h2 class="section-title">Export</h2>${lockChips(lockNote(getAccount(), 'exports'))}</div>
    <p class="hint">Current result.</p>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${esc(lockNote(getAccount(), 'exports').ctaLabel)}</a></p>
  </section>`;

  const providerIds = [...new Set((result.byModel || []).map((m) => m.provider))];
  const providerText = providerIds.length
    ? ` Provider: ${providerIds.map((p) => providerName(p)).join(', ')}${result.meta && result.meta.providerMode === 'auto' ? ' (auto)' : ''}.`
    : '';
  const leadText = `${savedRec ? `Saved result from ${savedRec.day}. ` : ''}${range.from} to ${range.to} · ${rowCount} usage ${rowCount === 1 ? 'row' : 'rows'}.${providerText}`;
  const sourceHref = (id) => withBase('/mockup/carbon/sources/#src-' + encodeURIComponent(id));
  const sourceLink = (id) => `<a class="inline-link" href="${esc(sourceHref(id))}">${esc(id)}</a>`;
  const sr = result.sourceRoles && typeof result.sourceRoles === 'object' ? result.sourceRoles : null;
  const roleValue = (ids) => (Array.isArray(ids) && ids.length ? ids.map(sourceLink).join(', ') : '<span class="dim">Not listed</span>');
  const fbTags = Array.isArray(result.fallbacks) ? result.fallbacks : [];
  const fallbackValue = fbTags.length
    ? fbTags.map((f) => `${esc(f.field || 'Factor')}${f.kind ? ` (${esc(f.kind)})` : ''}${f.source ? `: ${sourceLink(f.source)}` : ''}`).join('; ')
    : '<span class="dim">None used</span>';
  const sourceRows = sr ? [
    kvRow('Model energy', roleValue(sr.modelEnergy)),
    kvRow('PUE', roleValue(sr.pue)),
    kvRow('WUE', roleValue(sr.wue)),
    kvRow('Grid carbon', roleValue(sr.gridCarbon)),
    kvRow('Grid water', roleValue(sr.gridWater)),
    kvRow('Fallbacks in use', fallbackValue),
  ] : [
    kvRow('All source ids', roleValue(result.sources)),
    kvRow('Fallbacks in use', fallbackValue),
  ];
  const resultSourcesHtml = `<section class="panel result-sources" aria-label="Result sources" data-result-sources>
    <div class="panel-head"><h2 class="section-title">Sources for this result</h2></div>
    <p class="hint mt8">Routing uses a region profile, not a provider routing report.</p>
    <div class="mt8">${sourceRows.join('')}</div>
    <p class="hint mt8"><a class="inline-link" href="${withBase('/mockup/carbon/sources/')}">View all source rows</a></p>
  </section>`;
  const resultNotesHtml = `<div class="result-notes mt12">
    <p class="hint"><a class="inline-link" href="${withBase('/mockup/method/')}">Method</a></p>
  </div>`;
  const keysLock = lockNote(getAccount(), 'apiKeys');
  const keysLockedNote = !savedRec && !can(getAccount(), 'apiKeys') && hasStoredKeyData()
    ? `<section class="panel lock-box" aria-label="Plan provider key limit">
      <div class="title-row"><h2 class="panel-title">Provider keys</h2>${lockChips(keysLock)}</div>
      <p class="hint mt8">Saved keys are hidden on ${esc(planRules(getAccount()).name)}.</p>
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">${keysLock ? esc(keysLock.ctaLabel) : 'See plans'}</a></p>
    </section>`
    : '';
  const periodFields = periodDateFields(state, 'r-', todayISO());
  const applyDisabled = state.period.preset === 'custom' && !periodFields.pair.valid;
  const saveHtml = `<section class="panel" aria-label="Save this estimate">
    <div class="panel-head"><h2 class="section-title">Save this estimate</h2></div>
    <div class="row-actions mt12">
      <button type="button" class="btn btn-primary" data-action="save-result"${applyDisabled ? ' disabled aria-disabled="true"' : ''}>Save result</button>
    </div>
    <p class="hint mt8" role="status" data-save-note>${esc(applyDisabled ? 'Fix the date range before saving.' : (state.saveNote || ''))}</p>
  </section>`;
  return `<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Analyze</p>
      <h1>Results</h1>
      <p class="lead">${esc(leadText)}</p>
    </div>
    ${savedRec ? `<section class="panel saved-banner" aria-label="Saved result"><p class="hint">Viewing a saved result from ${esc(savedRec.day)}. <button type="button" class="linkbtn" data-action="close-saved">Back to current calculation</button></p></section>` : ''}
    ${keysLockedNote}
    <section aria-label="Period">${periodBar('r-')}</section>
    ${clampInfo.limited ? `<section class="panel lock-box" aria-label="Plan history limit"><p class="hint">Free keeps ${planRules(getAccount()).historyDays} days. Showing ${esc(range.from)} to ${esc(range.to)}. <a href="${signinHref('Personal')}">Upgrade to Personal</a> <a href="#/billing">See plans</a></p></section>` : ''}
    ${saveHtml}
    ${regionPanel}
    ${routePanel}
    ${totalsHtml}
    ${resultSourcesHtml}
    ${resultNotesHtml}
    ${regionCallout}
    ${mveHtml}
    ${breakdownPanel(result)}
    ${mapHtml}
    ${routingGridSection(result)}
    ${exportHtml}
  </div>`;
}

  return {
    viewResults,
    chainPanel,
    doExport,
  };
}
