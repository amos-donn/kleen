import { cleanRouteMeta, isoDateInput, statCard } from './shared.js';
import { withBase } from '../../src/base.js';
import { aggregate, filterByPeriod, loadSaved, nonOverlappingSaved, trendBuckets, weekStart } from '../analytics.js';
import { exampleEstimateHtml } from '../example.js';
import { addDays, esc, fmtInt, fmtPct, fmtRange, fmtTokens, isValidISO, todayISO } from '../format.js';
import { dashboardDateFields, effectiveCustomRange } from '../date-fields.js';
import { modelDisplayName, providerName } from '../models.js';
import { can, historyStartISO, planRules, visibleResults } from '../plans.js';

// ------------------------------------------------------------------ Dashboard
export async function viewDashboard(state, account, engine) {
  const rules = planRules(account);
  const today = todayISO();
  const allSaved = loadSaved();
  const saved = visibleResults(account, allSaved);
  const dash = state.dash || { preset: '30d', trend: 'day' };
  const dashFields = dashboardDateFields(state, today);
  let from = addDays(today, -29);
  let to = today;
  if (dash.preset === '7d') from = addDays(today, -6);
  else if (dash.preset === 'all') from = '0000-01-01';
  else if (dash.preset === 'custom') {
    const applied = effectiveCustomRange(state, 'dash', '', today);
    from = applied.from;
    to = applied.to;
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
  const countedDays = countedSaved
    .map((r) => r.day || String(r.savedAt || '').slice(0, 10))
    .filter(isValidISO)
    .sort();
  const leadFrom = dash.preset === 'all' && !clamped && countedDays.length ? countedDays[0] : from;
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
      <label><span class="field-label">From</span>${isoDateInput({ id: 'dash-from', label: 'From', error: dashFields.fromErr, attrs: 'data-dash-date="from" data-field="dash-from"', value: dashFields.from, enter: 'next' })}</label>
      <label><span class="field-label">To</span>${isoDateInput({ id: 'dash-to', label: 'To', error: dashFields.toErr, attrs: 'data-dash-date="to" data-field="dash-to"', value: dashFields.to, enter: 'done' })}</label>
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
    <p class="lead">Usage from saved results${inRange.length ? ` (${esc(leadFrom)} to ${esc(to)})` : ''}.</p>
  </div>`;

  const wrappedCard = new Date().getMonth() === 11
    ? `<section class="panel wrapped-card" aria-label="Wrapped">
        <div class="panel-head"><h2 class="section-title">Wrapped ${new Date().getFullYear()}</h2><span class="pill pill-optional">December</span></div>
        <p class="hint">Your year in saved results.</p>
        <p class="mt12"><a class="btn btn-primary" href="#/wrapped/${new Date().getFullYear()}" data-focus="open-wrapped">Open Wrapped ${new Date().getFullYear()}</a></p>
      </section>`
    : '';

  if (saved.length === 0) {
    const hiddenAll = allSaved.length > 0;
    const limitLine = hiddenAll
      ? `${allSaved.length} saved ${allSaved.length === 1 ? 'result' : 'results'} outside your plan limits.${rules.historyDays ? ` Free keeps the newest ${rules.maxSavedResults} from the last ${rules.historyDays} days.` : ''}`
      : '';
    const note = hiddenAll
      ? `${limitLine}${state.savedNote ? ` ${state.savedNote}` : ''}`
      : (state.savedNote || '');
    const empty = hiddenAll
      ? `<section class="panel empty-state" aria-label="Saved results outside plan limits">
          <h2 class="panel-title">No saved results to show.</h2>
          <p class="hint mt8">${esc(note)}</p>
          <p class="mt16"><a class="btn btn-primary" href="#/billing">See plans</a></p>
        </section>`
      : `<section class="panel empty-state" aria-label="No saved results">
          <h2 class="panel-title">No saved results yet.</h2>
          ${note ? `<p class="hint mt8" role="status">${esc(note)}</p>` : ''}
          <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
        </section>`;
    const exampleRaw = await exampleEstimateHtml(engine, { title: 'Example estimate' });
    const example = exampleRaw.replace(/<div class="stat-big">([^<]+)<\/div>/g, (m, text) => {
      const i = text.lastIndexOf(' ');
      if (i < 0) return m;
      return `<div class="stat-big"><span class="example-num">${text.slice(0, i)}</span> <span class="stat-unit">${text.slice(i + 1)}</span></div>`;
    });
    return `<div class="stack">
      ${head}
      ${empty}
      ${example}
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
        <p class="hint mt8">${saved.length} saved ${saved.length === 1 ? 'result' : 'results'} in total.</p>
        <p class="mt16"><button type="button" class="btn btn-primary" data-action="dash-period" data-value="all">Show all saved results</button></p>
      </section>
      ${wrappedCard}
    </div>`;
  }

  const totals = agg.totals;
  const totalsHtml = `<section class="panel" aria-label="Totals for the chosen period">
    <div class="panel-head"><h2 class="section-title">Totals</h2><span class="pill pill-measured">${totals.count} counted</span></div>
    <div class="stats">
      ${statCard('Energy', 'energy', totals.energy, '')}
      ${statCard('Water', 'water', totals.water, '')}
      ${statCard('CO2', 'co2', totals.co2, '')}
    </div>
    <p class="hint mt12">Counted: ${fmtTokens(totals.tokens.total)} tokens (in ${fmtTokens(totals.tokens.in)}, out ${fmtTokens(totals.tokens.out)})${totals.requests != null ? `, ${fmtInt(totals.requests)} measured requests` : ''}.${skippedOverlap > 0 ? ` ${skippedOverlap} overlapping ${skippedOverlap === 1 ? 'result counts' : 'results count'} once.` : ''} <a class="inline-link" href="${withBase('/mockup/method/')}">Method</a></p>
  </section>`;

  const maxMid = Math.max(...buckets.map((b) => b.energy.mid), 0);
  const bucketByKey = new Map(buckets.map((b) => [b.key, b]));
  let axisFrom = from;
  let axisTo = to;
  if (dash.preset === 'all' && !clamped) {
    axisFrom = countedDays[0] || today;
    axisTo = today;
  }
  const slotKeys = [];
  if (trendMode === 'week') {
    let cur = weekStart(axisFrom);
    const end = weekStart(axisTo);
    let guard = 0;
    while (cur <= end && guard < 3000) { slotKeys.push(cur); cur = addDays(cur, 7); guard++; }
  } else {
    let cur = axisFrom;
    let guard = 0;
    while (cur <= axisTo && guard < 4000) { slotKeys.push(cur); cur = addDays(cur, 1); guard++; }
  }
  const rawSlots = slotKeys.map((key) => ({
    key,
    bucket: bucketByKey.get(key) || { key, count: 0, energy: { low: 0, mid: 0, high: 0 } },
  }));
  // Fit the chart to its column at every width: on phones, combine adjacent
  // days into fewer bars so each bar slot stays a full-size control with no
  // inner horizontal scroller. The table below still lists every day or week.
  const viewportW = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const maxChartSlots = viewportW <= 700 ? Math.max(4, Math.floor((viewportW - 100) / 44)) : rawSlots.length;
  let displaySlots = rawSlots;
  if (rawSlots.length > maxChartSlots) {
    const groupSize = rawSlots.length / maxChartSlots;
    displaySlots = [];
    const sumRange = (part, kind) => part.reduce((acc, s) => {
      const x = s.bucket[kind] || {};
      return { low: acc.low + (x.low || 0), mid: acc.mid + (x.mid || 0), high: acc.high + (x.high || 0) };
    }, { low: 0, mid: 0, high: 0 });
    for (let g = 0; g < maxChartSlots; g++) {
      const a = Math.floor(g * groupSize);
      const b = Math.max(a + 1, Math.floor((g + 1) * groupSize));
      const part = rawSlots.slice(a, b);
      displaySlots.push({
        key: part[0].key,
        endKey: part[part.length - 1].key,
        grouped: part.length > 1,
        bucket: {
          key: part[0].key,
          count: part.reduce((n, s) => n + (s.bucket.count || 0), 0),
          energy: sumRange(part, 'energy'),
          water: sumRange(part, 'water'),
          co2: sumRange(part, 'co2'),
        },
      });
    }
  }
  const chartSlots = displaySlots;
  const isoDay = (key) => new Date(key + 'T00:00:00Z');
  const longDay = (key) => {
    const d = isoDay(key);
    return Number.isNaN(d.getTime()) ? key : d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  };
  const longWeek = (key) => {
    const d = isoDay(key);
    return Number.isNaN(d.getTime()) ? key : `Week of ${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}`;
  };
  const shortDay = (key) => {
    const d = isoDay(key);
    return Number.isNaN(d.getTime()) ? key : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  };
  const shortMonth = (key) => {
    const d = isoDay(key);
    return Number.isNaN(d.getTime()) ? key : d.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
  };
  const nSlots = chartSlots.length;
  const dataIndexes = [];
  chartSlots.forEach((s, i) => { if (s.bucket.count > 0) dataIndexes.push(i); });
  const singleData = dataIndexes.length === 1;
  const tickIndexes = new Set();
  const tickTexts = new Map();
  const tickYears = new Map();
  const thinIndexes = new Set();
  const multiYear = new Set(chartSlots.map((s) => s.key.slice(0, 4))).size > 1;
  if (trendMode === 'day' && dash.preset === 'all' && nSlots > 1) {
    const months = [];
    let lastMonth = '';
    chartSlots.forEach((s, i) => {
      const m = s.key.slice(0, 7);
      if (m !== lastMonth) { months.push(i); lastMonth = m; }
    });
    months.forEach((i, idx) => {
      tickIndexes.add(i);
      tickTexts.set(i, shortMonth(chartSlots[i].key));
      if (multiYear && (idx === 0 || chartSlots[i].key.slice(5, 7) === '01')) tickYears.set(i, chartSlots[i].key.slice(0, 4));
      if (months.length > 12 && idx % 2 === 1) thinIndexes.add(i);
    });
  } else if (nSlots <= 8) {
    chartSlots.forEach((s, i) => { tickIndexes.add(i); tickTexts.set(i, shortDay(s.key)); });
  } else {
    const count = Math.min(6, nSlots);
    for (let k = 0; k < count; k++) {
      const i = count > 1 ? Math.round((k * (nSlots - 1)) / (count - 1)) : 0;
      tickIndexes.add(i);
      tickTexts.set(i, shortDay(chartSlots[i].key));
    }
  }
  if (nSlots === 1) { tickIndexes.add(0); tickTexts.set(0, shortDay(chartSlots[0].key)); }
  if (singleData) {
    const si = dataIndexes[0];
    if (nSlots === 1) {
      tickIndexes.add(0); tickTexts.set(0, shortDay(chartSlots[0].key));
    } else if (!tickIndexes.has(si)) {
      let nearest = -1;
      let dist = Infinity;
      tickIndexes.forEach((i) => {
        const d = Math.abs(i - si);
        if (d < dist) { dist = d; nearest = i; }
      });
      if (nearest >= 0 && dist <= Math.max(2, Math.round(nSlots / 12))) {
        tickIndexes.delete(nearest); tickTexts.delete(nearest); tickYears.delete(nearest); thinIndexes.delete(nearest);
      }
      tickIndexes.add(si);
      tickTexts.set(si, shortDay(chartSlots[si].key));
    } else {
      tickTexts.set(si, shortDay(chartSlots[si].key));
    }
    if (multiYear) tickYears.set(si, chartSlots[si].key.slice(0, 4));
  }
  const chartBars = chartSlots.map((s) => {
    const b = s.bucket;
    if (!b || !b.count) return '<div class="trend-slot" aria-hidden="true"></div>';
    const f = fmtRange(b.energy, 'energy');
    const h = maxMid > 0 ? Math.max(2, Math.round((b.energy.mid / maxMid) * 100)) : 2;
    const tooltipDate = s.grouped ? `${shortDay(s.key)} to ${shortDay(s.endKey)}` : (trendMode === 'week' ? longWeek(s.key) : longDay(s.key));
    const fullDate = s.grouped ? `${shortDay(s.key)} to ${shortDay(s.endKey)}` : tooltipDate;
    const aria = `${fullDate}: ${f.mid} energy, range ${f.range}${b.count > 1 ? `, ${b.count} saved results` : ''}`;
    return `<div class="trend-slot"><button type="button" class="trend-bar" aria-label="${esc(aria)}"><span class="trend-tip"><span class="trend-tip-date">${esc(tooltipDate)}</span><span class="trend-tip-value">${esc(f.mid)}</span></span><span class="trend-stack" style="height:${h}%">${singleData ? `<span class="trend-single-val">${esc(f.mid)}</span>` : ''}<span class="trend-fill"></span></span></button></div>`;
  }).join('');
  const chartTicks = chartSlots.map((s, i) => {
    const cls = ['trend-tick', i === 0 ? 'is-first' : '', i === nSlots - 1 ? 'is-last' : '', thinIndexes.has(i) ? 'is-thin' : ''].filter(Boolean).join(' ');
    const hasTick = tickIndexes.has(i);
    const main = hasTick ? `<span class="trend-tick-main">${esc(tickTexts.get(i) || '')}</span>` : '';
    const year = hasTick && tickYears.has(i) ? `<span class="trend-tick-yr">${esc(tickYears.get(i))}</span>` : '';
    return `<span class="${cls}">${main}${year}</span>`;
  }).join('');
  const trendRows = buckets.map((b) => {
    const e = fmtRange(b.energy, 'energy');
    const w = fmtRange(b.water, 'water');
    const c = fmtRange(b.co2, 'co2');
    const label = trendMode === 'week' ? `Week of ${b.key}` : b.key;
    return `<tr>
      <td class="num stack-lead-a" data-label="${trendMode === 'week' ? 'Week starting' : 'Day'}">${esc(label)}</td>
      <td class="r num stack-pair" data-label="Saved"><span class="stack-val">${b.count}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></span></td>
    </tr>`;
  }).join('');
  const trendHtml = `<section class="panel trend-panel" aria-label="Trend">
    <div class="panel-head"><h2 class="section-title">Trend by ${trendMode}</h2><span class="pill pill-estimated">Estimated</span></div>
    <div class="trend-chart" role="group" aria-label="Energy by ${trendMode} chart">
      <span class="trend-hint" aria-hidden="true">Hover or focus a bar for the date and value.</span>
      <div class="trend-scroll" data-trend-scroll>
        <div class="trend-inner" style="--trend-cols:${nSlots}">
          <div class="trend-plot">
            <div class="trend-grid" style="--trend-cols:${nSlots}">${chartBars}</div>
          </div>
          <div class="trend-axis" style="--trend-cols:${nSlots}" aria-hidden="true">${chartTicks}</div>
        </div>
      </div>
    </div>
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table">
        <caption class="sr-only">Energy trend by ${trendMode}</caption>
        <thead><tr><th scope="col">${trendMode === 'week' ? 'Week starting' : 'Day'}</th><th scope="col" class="r">Saved</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${trendRows}</tbody>
      </table>
    </div>
  </section>`;

  const modelRows = agg.models.slice(0, 5).map((m) => {
    const e = fmtRange(m.energy, 'energy');
    const w = fmtRange(m.water, 'water');
    const c = fmtRange(m.co2, 'co2');
    return `<tr>
      <td class="stack-lead-a" data-label="Model"><span class="model-name">${esc(modelDisplayName(m.model))}</span><span class="sub">${esc(providerName(m.provider))}</span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${fmtTokens(m.tokens)}<span class="range">${fmtPct(m.share)} of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></span></td>
    </tr>`;
  }).join('');
  const modelsHtml = `<section class="panel" aria-label="Top models">
    <div class="panel-head"><h2 class="section-title">Top models</h2><span class="pill pill-estimated">Estimated</span></div>
    ${agg.models.length === 0 ? '<p class="hint">No model rows in these saved results.</p>' : `<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top models by energy use</caption>
        <thead><tr><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${modelRows}</tbody>
      </table>
    </div>`}
  </section>`;

  const regionRows = agg.regions.slice(0, 5).map((c) => {
    const e = fmtRange(c.energy, 'energy');
    const w = fmtRange(c.water, 'water');
    const co = fmtRange(c.co2, 'co2');
    return `<tr>
      <td class="stack-lead-a" data-label="Data center"><span class="model-name">${esc(c.name)}</span><span class="sub">${esc(c.operator)} · ${esc(c.region || c.country)}</span></td>
      <td class="r num stack-pair" data-label="Token share"><span class="stack-val">${fmtPct(c.share)}<span class="range">of tokens</span></span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${co.mid}<span class="range">${co.rangeNum} ${co.unit}</span></span></td>
    </tr>`;
  }).join('');
  const regionsHtml = `<section class="panel" aria-label="Top regions">
    <div class="panel-head"><h2 class="section-title">Top regions</h2><span class="pill pill-estimated">Likely</span></div>
    ${agg.regions.length === 0 ? '<p class="hint">No region rows in these saved results.</p>' : `<div class="table-wrap stack-wrap">
      <table class="table stack-table">
        <caption class="sr-only">Top data centers by energy use</caption>
        <thead><tr><th scope="col">Data center</th><th scope="col" class="r">Token share</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th></tr></thead>
        <tbody>${regionRows}</tbody>
      </table>
    </div>`}
  </section>`;

  const savedRows = inRange.map((r) => {
    const rm = r.result && r.result.region;
    const regionSub = rm && rm.mode === 'selected' ? ` · Region ${esc(rm.name || rm.code)}` : '';
    const rt = (r.result && r.result.routing) || r.routing || null;
    const routingPair = rt && rt.pair ? rt.pair : '';
    const routingLine = rt && rt.line ? (cleanRouteMeta(rt).line || '') : '';
    const periodLine = routingPair ? `Period ${esc(r.range.from)} to ${esc(r.range.to)} · ${esc(routingPair)}` : `Period ${esc(r.range.from)} to ${esc(r.range.to)}${regionSub}`;
    const metaLine = routingLine ? `${periodLine} ·\u00a0${esc(routingLine)}` : periodLine;
    const e = fmtRange(r.energy, 'energy');
    const w = fmtRange(r.water, 'water');
    const c = fmtRange(r.co2, 'co2');
    const models = (r.models || []).map((m) => modelDisplayName(m)).join(', ') || 'Unknown model';
    const confirming = state.confirmDeleteId === r.id;
    const confirmRow = confirming ? `<tr class="confirm-row stack-confirm">
      <td colspan="7" class="stack-span">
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
      <td class="num stack-lead-a" data-label="Saved">${esc(r.day || String(r.savedAt).slice(0, 10))}</td>
      <td class="stack-pair" data-label="Model"><span class="stack-val"><span class="model-name">${esc(models)}</span><span class="sub" data-saved-pair="${esc(routingPair)}"${routingLine ? ` data-saved-routing="${esc(routingLine)}"` : ''}>${metaLine}</span></span></td>
      <td class="r num stack-pair" data-label="Tokens"><span class="stack-val">${fmtTokens((r.tokens && r.tokens.total) || 0)}</span></td>
      <td class="r num stack-pair" data-label="Energy"><span class="stack-val">${e.mid}<span class="range">${e.rangeNum} ${e.unit}</span></span></td>
      <td class="r num stack-pair" data-label="Water"><span class="stack-val">${w.mid}<span class="range">${w.rangeNum} ${w.unit}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${c.mid}<span class="range">${c.rangeNum} ${c.unit}</span></span></td>
      <td class="r stack-action"><div class="row-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-saved" data-id="${esc(r.id)}">Open</button><button type="button" class="btn btn-quiet btn-sm" data-action="delete-saved-ask" data-id="${esc(r.id)}">Delete</button></div></td>
    </tr>${confirmRow}`;
  }).join('');
  const savedHtml = `<section class="panel" aria-label="Saved results list">
    <div class="panel-head"><h2 class="section-title">Saved results</h2><span class="pill pill-measured">${inRange.length}</span></div>
    ${state.savedNote ? `<p class="hint mt8" role="status">${esc(state.savedNote)}</p>` : ''}
    <div class="table-wrap stack-wrap mt12">
      <table class="table stack-table saved-table">
        <caption class="sr-only">Saved result rows</caption>
        <thead><tr><th scope="col">Saved</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">Energy</th><th scope="col" class="r">Water</th><th scope="col" class="r">CO2</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${savedRows}</tbody>
      </table>
    </div>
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
