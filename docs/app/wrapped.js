// Kleen Wrapped: full-screen animated story view plus its plain JS runtime.
// The view builds slides from real saved results only; the runtime plays them.
import { esc, fmtRange, fmtTokens, fmtInt, fmtPct, sig, fmtUSD } from './format.js';
import { providerName, modelDisplayName } from './models.js';
import { planRules, visibleResults } from './plans.js';
import { loadSaved, aggregate, yearResults, equivalents, EQ, nonOverlappingSaved } from './analytics.js';
import { withBase } from '../src/base.js';
import { unlockPage } from '../src/page-lock.js';

const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MAP_ROWS = [
  '..##...####...###...',
  '.####.######.#####..',
  '..################..',
  '...##############...',
  '....############....',
  '.....##########.....',
  '......########......',
  '.......######.......',
  '........####........',
  '.........##.........',
];

function fmtEq(n) {
  if (!Number.isFinite(n)) return 'n/a';
  if (n >= 100) return Math.round(n).toLocaleString('en-US');
  if (n >= 10) return Number(n.toFixed(1)).toLocaleString('en-US');
  return Number(n.toFixed(2)).toLocaleString('en-US');
}

function fmtWh(n) {
  return sig(n, 3);
}

function dayOf(r) {
  const d = r && (r.day || (r.savedAt ? String(r.savedAt).slice(0, 10) : ''));
  return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : '';
}

function fmtDay(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return 'n/a';
  return `${Number(m[3])} ${MONTHS_LONG[Number(m[2]) - 1] || m[2]}`;
}

function fmtDayYear(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return 'n/a';
  return `${Number(m[3])} ${MONTHS_LONG[Number(m[2]) - 1] || m[2]} ${m[1]}`;
}

function dayDiff(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

function mapSvg() {
  let racks = '';
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 8; c++) {
      const x = 32 + c * 56;
      const y = 26 + r * 68;
      racks += `<rect class="wr-dc-rack" x="${x}" y="${y}" width="36" height="48" rx="4"></rect>`;
      racks += `<rect class="wr-dc-led" x="${x + 8}" y="${y + 12}" width="20" height="3" rx="1.5"></rect>`;
      racks += `<rect class="wr-dc-led" x="${x + 8}" y="${y + 23}" width="20" height="3" rx="1.5"></rect>`;
    }
  }
  return `<svg class="wr-map-svg" viewBox="0 0 500 250" aria-hidden="true" focusable="false">
    <g>${racks}</g>
    <circle class="wr-dc-cut" cx="250" cy="112" r="64"></circle>
    <circle class="wr-dc-ring" cx="250" cy="112" r="62"></circle>
    <circle class="wr-dc-ring wr-dc-ring2" cx="250" cy="112" r="82"></circle>
    <path class="wr-dc-pin" d="M250 68c-17 0-31 13-31 30 0 23 31 50 31 50s31-27 31-50c0-17-14-30-31-30z"></path>
    <circle class="wr-dc-pin-dot" cx="250" cy="98" r="9"></circle>
  </svg>`;
}

function bottleSvg(frac) {
  const f = Math.max(0, Math.min(1, frac));
  const top = 16 - f * 12;
  const h = f * 12;
  return `<svg class="wr-bottle" viewBox="0 0 12 34" aria-hidden="true" focusable="false">
    <rect class="wr-bottle-fill" x="3" y="${top.toFixed(2)}" width="6" height="${Math.max(0, h).toFixed(2)}" rx="1.5"></rect>
    <rect class="wr-bottle-outline" x="4.5" y="1.5" width="3" height="3" rx="0.8"></rect>
    <path class="wr-bottle-outline" d="M4.5 4.5h3c.6 0 1 .4 1 1v1.2c1.4.9 2 2.4 2 4.3v17c0 1.5-.8 2.5-2.2 2.5H3.7c-1.4 0-2.2-1-2.2-2.5v-17c0-1.9.6-3.4 2-4.3V5.5c0-.6.4-1 1-1Z"></path>
  </svg>`;
}

function slideAttrs(extra = '') {
  return extra;
}

export function viewWrapped(_state, account, year) {
  const rules = planRules(account);
  const y = String(year || new Date().getFullYear());
  const allSaved = loadSaved();
  const visible = visibleResults(account, allSaved);
  const inYear = yearResults(visible, y);
  const countedYear = nonOverlappingSaved(inYear);

  const SVG = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
  const BACK_ICON = `<svg ${SVG}><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>`;
  const PAUSE_ICON = `<svg ${SVG}><path d="M8 5v14"/><path d="M16 5v14"/></svg>`;
  const PLAY_ICON = `<svg ${SVG}><path d="M7 5l12 7-12 7V5Z"/></svg>`;
  const CHEV_UP = `<svg ${SVG}><path d="m6 15 6-6 6 6"/></svg>`;
  const CHEV_DOWN = `<svg ${SVG}><path d="m6 9 6 6 6-6"/></svg>`;
  const DOWNLOAD_ICON = `<svg ${SVG}><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>`;
  const REPLAY_ICON = `<svg ${SVG}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>`;

  if (inYear.length === 0) {
    return `<div class="wr-deck wr-deck-empty" role="dialog" aria-modal="true" aria-label="Kleen Wrapped ${esc(y)}" tabindex="-1">
      <header class="wr-top">
        <nav class="wr-back-nav" aria-label="Wrapped">
          <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${BACK_ICON}<span>Back</span></a>
        </nav>
      </header>
      <div class="wr-slide-inner wr-empty">
        <div class="wr-open-grid">
          <div class="wr-open-lead">
            <p class="wr-kicker">Kleen Wrapped</p>
            <h1 class="wr-title"><span class="wr-empty-year">${esc(y)}</span></h1>
          </div>
          <div class="wr-open-aside">
            <p class="wr-lead">No saved results in ${esc(y)} yet.</p>
            <div class="wr-hair" aria-hidden="true"></div>
            <a class="wr-btn wr-btn-primary" href="#/">Run your first calculation</a>
          </div>
        </div>
      </div>
    </div>`;
  }

  const agg = aggregate(countedYear);
  const t = agg.totals;
  const eq = equivalents(t);
  const resultWord = t.count === 1 ? 'result' : 'results';
  const topModel = agg.models[0] || null;
  const topRegion = agg.regions[0] || null;
  const tokTotal = t.tokens.total;
  const tokIn = t.tokens.in;
  const tokOut = t.tokens.out;
  const inShare = tokTotal > 0 ? tokIn / tokTotal : 0;
  const outShare = tokTotal > 0 ? tokOut / tokTotal : 0;
  const wh = { low: t.energy.low * 1000, mid: t.energy.mid * 1000, high: t.energy.high * 1000 };

  const dayMap = new Map();
  for (const r of countedYear) {
    const d = dayOf(r);
    if (!d) continue;
    let cur = dayMap.get(d);
    if (!cur) { cur = { key: d, count: 0, energy: 0 }; dayMap.set(d, cur); }
    cur.count += 1;
    cur.energy += r.energy && typeof r.energy.mid === 'number' && Number.isFinite(r.energy.mid) ? r.energy.mid : 0;
  }
  const dayList = [...dayMap.values()];
  const daysSorted = dayList.map((x) => x.key).sort();
  const activeDays = daysSorted.length;
  const firstDay = daysSorted[0] || '';
  const lastDay = daysSorted[daysSorted.length - 1] || '';
  const busiest = dayList.slice().sort((a, b) => b.energy - a.energy || b.count - a.count || b.key.localeCompare(a.key))[0] || null;
  const topDays = dayList.slice().sort((a, b) => b.energy - a.energy || b.count - a.count || b.key.localeCompare(a.key)).slice(0, 5);
  const maxDayEnergy = Math.max(...topDays.map((b) => b.energy), 0);

  let streak = { len: 0, start: '', end: '' };
  if (daysSorted.length) {
    let runStart = daysSorted[0];
    let runLen = 1;
    let best = { len: 1, start: daysSorted[0], end: daysSorted[0] };
    for (let i = 1; i < daysSorted.length; i++) {
      if (dayDiff(daysSorted[i - 1], daysSorted[i]) === 1) {
        runLen += 1;
      } else {
        if (runLen > best.len) best = { len: runLen, start: runStart, end: daysSorted[i - 1] };
        runStart = daysSorted[i];
        runLen = 1;
      }
    }
    if (runLen > best.len) best = { len: runLen, start: runStart, end: daysSorted[daysSorted.length - 1] };
    streak = best;
  }

  let spend = 0;
  let spendCount = 0;
  for (const r of countedYear) {
    const sp = r.result && r.result.totals && r.result.totals.spend;
    if (sp && typeof sp.value === 'number' && Number.isFinite(sp.value)) {
      spend += sp.value;
      spendCount += 1;
    }
  }
  const hasSpend = spendCount > 0;

  const shareStats = [
    { k: 'Saved results', v: fmtInt(t.count) },
    { k: 'Tokens', v: fmtTokens(tokTotal) },
    { k: 'Energy', v: `${fmtWh(wh.mid)} Wh` },
    { k: 'Water', v: `${fmtEq(eq.bottles.mid)} bottles` },
    { k: 'CO2', v: `${fmtEq(eq.miles.mid)} miles` },
  ];
  if (topModel) shareStats.push({ k: 'Top model', v: modelDisplayName(topModel.model) });
  else if (busiest) shareStats.push({ k: 'Busiest day', v: fmtDay(busiest.key) });
  const shareData = { year: y, plan: rules.name, stats: shareStats };
  const wrJson = JSON.stringify(shareData).replace(/</g, '\\u003c');

  const singleResult = countedYear.length === 1;
  const slides = [];
  const add = (kind, title, inner, opts = {}) => {
    slides.push({
      kind,
      title,
      wait: !!opts.wait,
      extra: slideAttrs(opts.extra || ''),
      inner,
    });
  };

  // 1. Opening title with the year
  add('open', `Kleen Wrapped ${y}`, `
    <div class="wr-open-grid">
      <div class="wr-open-lead">
        <p class="wr-kicker wr-anim" style="--d:.05s">Kleen Wrapped</p>
        <h1 class="wr-title wr-anim" style="--d:.12s"><span class="wr-year">${esc(y)}</span></h1>
      </div>
      <div class="wr-open-aside">
        <p class="wr-lead wr-anim" style="--d:.2s">${singleResult ? `One saved result in ${esc(y)}.` : `Your year in AI use, from ${fmtInt(t.count)} saved ${resultWord}.`}</p>
        <div class="wr-hair" aria-hidden="true" style="--d:.28s"></div>
        <button type="button" class="wr-btn wr-btn-primary wr-start wr-anim" style="--d:.42s" data-wr-next>Start</button>
      </div>
    </div>
  `);

  if (singleResult) {
    // One saved result: one honest summary, no padding slides.
    add('summary', 'One saved result', `
      <div class="wr-head">
        <p class="wr-kicker">Saved result</p>
        <h2 class="wr-h2">One saved result.</h2>
      </div>
      <div class="wr-body wr-model-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green">${fmtTokens(tokTotal)}</span><span class="wr-unit">tokens</span></div>
          <p class="wr-range">${firstDay ? `Saved ${esc(fmtDayYear(firstDay))}` : 'Saved in ' + esc(y)}${topModel ? ` · ${esc(modelDisplayName(topModel.model))}` : ''}${topRegion ? ` · ${esc(topRegion.name)}` : ''}</p>
          <p class="wr-lead">${fmtWh(wh.mid)} Wh · ${fmtEq(eq.bottles.mid)} bottles · ${fmtEq(eq.miles.mid)} miles.</p>
        </div>
        <div class="wr-model-side wr-anim" style="--d:.16s">
          <div class="wr-mini"><span class="wr-mini-label">Energy</span><span class="wr-mini-val">${fmtWh(wh.mid)} Wh</span><span class="wr-mini-note">Range ${fmtWh(wh.low)} to ${fmtWh(wh.high)} Wh</span></div>
          <div class="wr-hair" aria-hidden="true"></div>
          <div class="wr-mini"><span class="wr-mini-label">Water</span><span class="wr-mini-val">${fmtEq(eq.bottles.mid)} bottles</span></div>
          <div class="wr-hair" aria-hidden="true"></div>
          <div class="wr-mini"><span class="wr-mini-label">CO2</span><span class="wr-mini-val">${fmtEq(eq.miles.mid)} miles</span></div>
        </div>
      </div>
    `);
  } else {

  // 2. Total calculations and requests
  add('count', 'Saved calculations and requests', `
    <div class="wr-head">
      <p class="wr-kicker">Calculations</p>
      <h2 class="wr-h2">The year in saved results.</h2>
    </div>
    <div class="wr-body wr-count-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${t.count}" data-fmt="int">${fmtInt(t.count)}</span><span class="wr-unit">${resultWord}</span></div>
        <p class="wr-range">${firstDay ? `Saved between ${esc(fmtDayYear(firstDay))} and ${esc(fmtDayYear(lastDay))}` : 'No dated results'}</p>
        <p class="wr-lead wr-anim" style="--d:.12s">Each saved period counts once.</p>
      </div>
      <div class="wr-count-side wr-anim" style="--d:.18s">
        <div class="wr-mini">
          <span class="wr-mini-label">Measured requests</span>
          ${t.requests != null ? `<span class="wr-mini-val" data-count="${t.requests}" data-fmt="int">${fmtInt(t.requests)}</span>` : `<span class="wr-mini-val wr-muted">Not recorded</span>`}
        </div>
        <div class="wr-hair" aria-hidden="true"></div>
        <div class="wr-mini">
          <span class="wr-mini-label">Active days</span>
          <span class="wr-mini-val">${activeDays}</span>
          <span class="wr-mini-note">${activeDays === 1 ? 'One day with a saved result.' : 'Days with at least one saved result.'}</span>
        </div>
      </div>
    </div>
  `);

  // 3. Tokens
  add('tokens', 'Tokens', `
    <div class="wr-head">
      <p class="wr-kicker">Tokens</p>
      <h2 class="wr-h2">Tokens you counted.</h2>
    </div>
    <div class="wr-body wr-tokens-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${tokTotal}" data-fmt="tokens">${fmtTokens(tokTotal)}</span><span class="wr-unit">tokens</span></div>
        <p class="wr-lead wr-anim" style="--d:.12s">Input and output tokens across ${fmtInt(t.count)} saved ${resultWord}.</p>
      </div>
      <div class="wr-support wr-split">
        <div class="wr-split-row"><span class="wr-split-label">Input <strong>${fmtTokens(tokIn)}</strong></span><span>${fmtPct(inShare, 0)}</span></div>
        <div class="wr-bar-track"><span class="wr-split-fill" style="--p:${(inShare * 100).toFixed(2)};--d:.15s"></span></div>
        <div class="wr-split-row"><span class="wr-split-label">Output <strong>${fmtTokens(tokOut)}</strong></span><span>${fmtPct(outShare, 0)}</span></div>
        <div class="wr-bar-track"><span class="wr-split-fill is-out" style="--p:${(outShare * 100).toFixed(2)};--d:.25s"></span></div>
      </div>
    </div>
  `);

  // 4. Energy in Wh and bulb hours
  add('energy', 'Energy in Wh and bulb hours', `
    <div class="wr-head">
      <p class="wr-kicker">Energy</p>
      <h2 class="wr-h2">Energy, in watt hours.</h2>
    </div>
    <div class="wr-body wr-energy-grid">
      <div class="wr-anchor wr-energy-main">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${wh.mid}" data-fmt="sig">${fmtWh(wh.mid)}</span><span class="wr-unit">Wh</span></div>
        <p class="wr-range">Range ${fmtWh(wh.low)} to ${fmtWh(wh.high)} Wh</p>
        <p class="wr-lead">About <strong>${fmtEq(eq.bulb.mid)} hours</strong> of an 8 W LED bulb. Bulb range ${fmtEq(eq.bulb.low)} to ${fmtEq(eq.bulb.high)} hours.</p>
      </div>
      <div class="wr-ring-wrap wr-anim" style="--d:.16s">
        <svg class="wr-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle class="wr-ring-track" cx="60" cy="60" r="50"></circle>
          <circle class="wr-ring-fill" cx="60" cy="60" r="50"></circle>
        </svg>
        <div class="wr-ring-center"><span data-count="${eq.bulb.mid}" data-fmt="eq">${fmtEq(eq.bulb.mid)}</span><span>bulb hours</span></div>
      </div>
    </div>
  `);

  function co2Pct(value, high) {
    if (!(high > 0) || !Number.isFinite(value)) return 0;
    return Math.max(0, Math.min(100, (value / high) * 100)).toFixed(2) * 1;
  }

  // 5. Water in 500 mL bottles, with tap to flip
  const bottleCount = Math.min(14, Math.max(0, Math.ceil(eq.bottles.mid)));
  let bottleIcons = '';
  for (let i = 0; i < bottleCount; i++) {
    let frac = 1;
    if (i === bottleCount - 1 && eq.bottles.mid <= 14) frac = Math.max(0.08, Math.min(1, eq.bottles.mid - i));
    bottleIcons += `<span class="wr-bottle-pop" style="--i:${i}">${bottleSvg(frac)}</span>`;
  }
  const bottleCaption = eq.bottles.mid <= 0
    ? 'No water recorded in these results.'
    : eq.bottles.mid > 14
      ? `Showing 14 of ${fmtEq(eq.bottles.mid)} bottles.`
      : 'Each icon is one 500 mL bottle.';
  const waterFrontLabel = 'Water use in 500 mL bottles. Flip for range.';
  const waterBackLabel = 'Water range. Flip for bottles.';
  add('water', 'Water in 500 mL bottles', `
    <div class="wr-head">
      <p class="wr-kicker">Water</p>
      <h2 class="wr-h2">Water, in 500 mL bottles.</h2>
    </div>
    <div class="wr-body wr-water-body">
      <div class="wr-flip-wrap">
        <button type="button" class="wr-flip" data-wr-flip aria-pressed="false" aria-label="${esc(waterFrontLabel)}" data-wr-label-front="${esc(waterFrontLabel)}" data-wr-label-back="${esc(waterBackLabel)}">
          <span class="wr-flip-inner">
            <span class="wr-flip-face wr-flip-front">
              <span class="wr-flip-kicker">500 mL bottles</span>
              <span class="wr-flip-big" data-count="${eq.bottles.mid}" data-fmt="eq">${fmtEq(eq.bottles.mid)}</span>
              <span class="wr-bottles" aria-hidden="true">${bottleIcons}</span>
              <span class="wr-flip-caption">${esc(bottleCaption)}</span>
              <span class="wr-flip-cue">Tap to flip</span>
            </span>
            <span class="wr-flip-face wr-flip-back" aria-hidden="true">
              <span class="wr-flip-kicker">Range</span>
              <span class="wr-flip-range">${fmtEq(eq.bottles.low)} to ${fmtEq(eq.bottles.high)} bottles</span>
              <span class="wr-flip-detail">Water total: ${sig(t.water.mid, 3)} L. Range ${esc(fmtRange(t.water, 'water').range)}.</span>
              <span class="wr-flip-detail">Bottle size: ${EQ.bottleMl} mL.</span>
              <span class="wr-flip-cue">Tap to flip back</span>
            </span>
          </span>
        </button>
      </div>
      <div class="wr-water-side">
        <p class="wr-range">Range ${fmtEq(eq.bottles.low)} to ${fmtEq(eq.bottles.high)} bottles</p>
        <p class="wr-lead">Water total: ${sig(t.water.mid, 3)} L. Range ${esc(fmtRange(t.water, 'water').range)}.</p>
        <p class="wr-sub">Bottle size: ${EQ.bottleMl} mL. Flip between bottles and range.</p>
      </div>
    </div>
  `, { wait: true });

  // 6. CO2 in 2026 Honda Pilot miles
  add('co2', 'CO2 in 2026 Honda Pilot miles', `
    <div class="wr-head">
      <p class="wr-kicker">CO2</p>
      <h2 class="wr-h2">The same CO2 as driving miles.</h2>
    </div>
    <div class="wr-body wr-co2-body">
      <div class="wr-anchor">
        <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big" data-count="${eq.miles.mid}" data-fmt="eq">${fmtEq(eq.miles.mid)}</span><span class="wr-unit">miles</span></div>
        <p class="wr-range">Range ${fmtEq(eq.miles.low)} to ${fmtEq(eq.miles.high)} miles</p>
        <p class="wr-lead wr-anim" style="--d:.12s">In a 2026 Honda Pilot.</p>
      </div>
      <div class="wr-co2-side wr-anim" style="--d:.18s">
        <div class="wr-trip-head">
          <span class="wr-mini-label">One car trip</span>
          <span class="wr-trip-car">2026 Honda Pilot</span>
        </div>
        <div class="wr-trip-read" aria-hidden="true"><span class="wr-trip-num">${fmtEq(eq.miles.mid)}</span><span class="wr-trip-unit">miles</span></div>
        <div class="wr-trip-road" role="img" aria-label="Road distance scale from 0 to ${fmtEq(eq.miles.high)} miles. ${fmtEq(eq.miles.mid)} miles marked, range ${fmtEq(eq.miles.low)} to ${fmtEq(eq.miles.high)} miles.">
          <span class="wr-trip-lane is-top" aria-hidden="true"></span>
          <span class="wr-trip-lane is-mid" aria-hidden="true"></span>
          <span class="wr-trip-lane is-bot" aria-hidden="true"></span>
          <span class="wr-trip-run" style="--p:${co2Pct(eq.miles.mid, eq.miles.high)}%" aria-hidden="true"></span>
          <span class="wr-trip-tick is-low" style="--p:${co2Pct(eq.miles.low, eq.miles.high)}%" aria-hidden="true"></span>
          <span class="wr-trip-tick is-high" style="--p:100%" aria-hidden="true"></span>
          <span class="wr-trip-pin" style="--p:${co2Pct(eq.miles.mid, eq.miles.high)}%" aria-hidden="true"><span class="wr-trip-pin-head"></span><span class="wr-trip-pin-stem"></span></span>
        </div>
        <div class="wr-trip-foot">
          <span>0</span>
          <span>${fmtEq(eq.miles.high)} mi</span>
        </div>
      </div>
    </div>
  `);

  // 7. Cost (honest empty state when no spend is recorded)
  add('cost', 'Cost', `
    <div class="wr-head">
      <p class="wr-kicker">Spend</p>
      <h2 class="wr-h2">What it cost.</h2>
    </div>
    ${hasSpend
      ? `<div class="wr-body wr-cost-body">
           <div class="wr-anchor">
             <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${spend}" data-fmt="usd">${fmtUSD(spend)}</span></div>
             <p class="wr-lead wr-anim" style="--d:.12s">Measured spend across ${fmtInt(spendCount)} saved ${spendCount === 1 ? 'result' : 'results'}.</p>
           </div>
         </div>`
      : `<div class="wr-body wr-cost-body">
           <div class="wr-anchor wr-cost-empty wr-anim" style="--d:.06s">
             <p class="wr-empty-big">No spend recorded in these saved results.</p>
             <div class="wr-hair" aria-hidden="true"></div>
             <p class="wr-lead">Spend appears here when a saved result includes measured spend.</p>
             <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
           </div>
         </div>`}
  `);

  // 8. Guess before the reveal
  let guessQuestion = '';
  let guessOptions = [];
  let guessCorrectId = '';
  let guessTie = false;
  if (agg.models.length >= 2) {
    const opts = agg.models.slice(0, 3).map((m, i) => ({
      id: `m${i}`,
      label: modelDisplayName(m.model),
      sub: providerName(m.provider),
      correct: i === 0,
    }));
    guessOptions = opts;
    guessCorrectId = 'm0';
    guessQuestion = 'Which model used the most energy?';
  } else {
    let firstHalf = 0;
    let secondHalf = 0;
    for (const r of countedYear) {
      const d = dayOf(r);
      const month = d ? Number(d.slice(5, 7)) : 0;
      const e = r.energy && typeof r.energy.mid === 'number' && Number.isFinite(r.energy.mid) ? r.energy.mid : 0;
      if (month >= 1 && month <= 6) firstHalf += e;
      else if (month >= 7) secondHalf += e;
    }
    guessTie = firstHalf === secondHalf;
    guessCorrectId = guessTie ? '' : firstHalf > secondHalf ? 'h1' : 'h2';
    guessOptions = [
      { id: 'h1', label: `Jan to Jun (${fmtWh(firstHalf * 1000)} Wh)`, sub: 'First half of the year', correct: guessCorrectId === 'h1' },
      { id: 'h2', label: `Jul to Dec (${fmtWh(secondHalf * 1000)} Wh)`, sub: 'Second half of the year', correct: guessCorrectId === 'h2' },
    ];
    guessQuestion = `Which half of ${y} used more energy?`;
    guessOptions._detail = `Jan to Jun: ${fmtWh(firstHalf * 1000)} Wh. Jul to Dec: ${fmtWh(secondHalf * 1000)} Wh.`;
  }
  let guessAnswerLabel = '';
  let guessAnswerDetail = '';
  if (agg.models.length >= 2) {
    const correct = guessOptions[0];
    guessAnswerLabel = correct.label;
    guessAnswerDetail = `${correct.sub} · ${fmtTokens(topModel.tokens)} tokens · ${fmtPct(topModel.share, 0)} of tokens · ${fmtWh(topModel.energy.mid * 1000)} Wh estimated`;
  } else if (guessTie) {
    guessAnswerLabel = 'Both halves tied';
    guessAnswerDetail = guessOptions._detail;
  } else {
    const correct = guessOptions.find((o) => o.correct);
    guessAnswerLabel = correct.label.replace(/\s*\([^)]*\)\s*$/, '');
    guessAnswerDetail = guessOptions._detail;
  }
  const guessButtons = guessOptions.map((o) => `<button type="button" class="wr-guess-btn" data-wr-guess data-guess-id="${esc(o.id)}"${o.correct ? ' data-wr-correct="true"' : ''}><span class="wr-guess-name">${esc(o.label)}</span><span class="wr-guess-sub">${esc(o.sub)}</span></button>`).join('');
  add('guess', 'Guess before the reveal', `
    <div class="wr-head">
      <p class="wr-kicker">Guess first</p>
      <h2 class="wr-h2">${esc(guessQuestion)}</h2>
    </div>
    <div class="wr-body wr-guess-body">
      <div class="wr-guess-options wr-anim" style="--d:.08s" role="group" aria-label="Pick one answer">${guessButtons}</div>
      <div class="wr-guess-reveal" data-wr-reveal hidden>
        <p class="wr-guess-result" data-wr-guess-result role="status"></p>
        <p class="wr-guess-detail" data-wr-guess-detail></p>
      </div>
      <p class="wr-guess-hint wr-anim" style="--d:.16s">Pick an answer.</p>
    </div>
  `, {
    wait: true,
    extra: ` data-wr-answer-label="${esc(guessAnswerLabel)}" data-wr-answer-detail="${esc(guessAnswerDetail)}"${guessTie ? ' data-wr-tie="true"' : ''}`,
  });

  // 9. Top model
  if (topModel) {
    const modelName = modelDisplayName(topModel.model);
    const modelShare = topModel.share || 0;
    add('model', 'Top model', `
      <div class="wr-head">
        <p class="wr-kicker">Top model</p>
        <h2 class="wr-h2 wr-model-title">${esc(modelName)}</h2>
      </div>
      <div class="wr-body wr-model-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green">${fmtPct(modelShare, 0)}</span><span class="wr-unit">of tokens</span></div>
          <p class="wr-range">Energy range ${fmtWh(topModel.energy.low * 1000)} to ${fmtWh(topModel.energy.high * 1000)} Wh.</p>
          <p class="wr-lead">${esc(providerName(topModel.provider))} used the most estimated energy in your year.</p>
        </div>
        <div class="wr-model-side wr-anim" style="--d:.16s">
          <div class="wr-mini-label">Share of tokens</div>
          <div class="wr-bar-track wr-model-bar"><span class="wr-split-fill" style="--p:${(modelShare * 100).toFixed(2)};--d:.16s"></span></div>
          <div class="wr-chips">
            <span class="wr-chip"><strong data-count="${topModel.tokens}" data-fmt="tokens">${fmtTokens(topModel.tokens)}</strong> tokens</span>
            <span class="wr-chip"><strong>${fmtWh(topModel.energy.mid * 1000)} Wh</strong> estimated</span>
          </div>
        </div>
      </div>
    `);
  }

  // 10. Busiest day with bars
  if (busiest) {
    const barAria = topDays.map((b) => `${fmtDay(b.key)}: ${fmtWh(b.energy * 1000)} Wh`).join('; ');
    const bars = topDays.map((b, i) => {
      const pct = maxDayEnergy > 0 ? Math.max(6, Math.round((b.energy / maxDayEnergy) * 100)) : 6;
      return `<div class="wr-bar-col" aria-hidden="true">
        <span class="wr-bar-val">${fmtWh(b.energy * 1000)} Wh</span>
        <span class="wr-bar-fill${i === 0 ? ' is-top' : ''}" style="--h:${pct}%;--d:${(0.12 + i * 0.07).toFixed(2)}s"></span>
        <span class="wr-bar-label">${esc(fmtDay(b.key))}</span>
      </div>`;
    }).join('');
    add('day', 'Busiest day', `
      <div class="wr-head">
        <p class="wr-kicker">Busiest day</p>
        <h2 class="wr-h2 wr-day-title">${esc(fmtDayYear(busiest.key))}</h2>
      </div>
      <div class="wr-body wr-day-body">
        <span class="wr-mini-label">${topDays.length === 1 ? 'Top day' : `Top ${topDays.length} days`} by estimated energy</span>
        <div class="wr-bars" role="img" aria-label="Top ${topDays.length} days by estimated energy: ${esc(barAria)}">${bars}</div>
        <p class="wr-lead">${fmtWh(busiest.energy * 1000)} Wh across ${fmtInt(busiest.count)} saved ${busiest.count === 1 ? 'result' : 'results'}.</p>
      </div>
    `);
  }

  // 11. Streak
  if (activeDays > 0) {
    const dotCount = Math.min(streak.len, 14);
    let dots = '';
    for (let i = 0; i < dotCount; i++) dots += `<span class="wr-streak-dot" style="--i:${i}" aria-hidden="true"></span>`;
    const more = streak.len > 14 ? `<span class="wr-streak-more">+${streak.len - 14} more</span>` : '';
    add('streak', 'Streak', `
      <div class="wr-head">
        <p class="wr-kicker">Streak</p>
        <h2 class="wr-h2">Your longest streak.</h2>
      </div>
      <div class="wr-body wr-streak-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${streak.len}" data-fmt="int">${fmtInt(streak.len)}</span><span class="wr-unit">${streak.len === 1 ? 'day' : 'days'}</span></div>
          <p class="wr-range">${streak.len === 1 ? `One saved result on ${esc(fmtDayYear(streak.start))}.` : `Saved results on ${fmtInt(streak.len)} days in a row, ${esc(fmtDayYear(streak.start))} to ${esc(fmtDayYear(streak.end))}.`}</p>
          <p class="wr-lead">Saved on ${fmtInt(activeDays)} ${activeDays === 1 ? 'day' : 'days'} in ${esc(y)}.</p>
        </div>
        <div class="wr-streak-side wr-anim" style="--d:.16s">
          <span class="wr-mini-label">Days in a row</span>
          <div class="wr-streak-dots" aria-hidden="true">${dots}${more}</div>
          <span class="wr-mini-note">One green square for each saved day in the run.</span>
        </div>
      </div>
    `);
  }

  // 12. Top data center or region with pixel map ripple
  if (topRegion) {
    add('region', 'Top data center or region', `
      <div class="wr-head">
        <p class="wr-kicker">Where it ran</p>
        <h2 class="wr-h2 wr-region-title">${esc(topRegion.name)}</h2>
      </div>
      <div class="wr-body wr-region-body">
        <div class="wr-anchor">
          <div class="wr-big-wrap wr-anim" style="--d:.06s"><span class="wr-big wr-big-green" data-count="${topRegion.energy.mid * 1000}" data-fmt="wh">${fmtWh(topRegion.energy.mid * 1000)}</span><span class="wr-unit">Wh</span></div>
          <p class="wr-range">Range ${fmtWh(topRegion.energy.low * 1000)} to ${fmtWh(topRegion.energy.high * 1000)} Wh</p>
          <p class="wr-lead">${esc(topRegion.operator)} · ${esc(topRegion.region || topRegion.country)}</p>
          <p class="wr-sub">${fmtPct(topRegion.share, 0)} of tokens · confidence ${esc(topRegion.confidence)}</p>
        </div>
        <div class="wr-map-bg wr-map-region wr-anim" style="--d:.14s" aria-hidden="true">${mapSvg()}</div>
      </div>
    `);
  } else {
    add('region', 'Top data center or region', `
      <div class="wr-head">
        <p class="wr-kicker">Where it ran</p>
        <h2 class="wr-h2">No data center matched these results.</h2>
      </div>
      <div class="wr-body wr-region-body">
        <div class="wr-anchor">
          <p class="wr-lead">These saved results did not match a known data center.</p>
          <div class="wr-hair" aria-hidden="true"></div>
          <a class="wr-btn wr-btn-secondary" href="#/">Run a calculation</a>
        </div>
      </div>
    `);
  }

  } // end multi-result deck

  // Closing share card
  const limitedNote = allSaved.length > visible.length
    ? `<p class="wr-limit-note">Your plan shows ${fmtInt(visible.length)} of ${fmtInt(allSaved.length)} saved results${rules.historyDays ? ` (newest ${rules.maxSavedResults}, last ${rules.historyDays} days)` : ''}. <a href="#/billing">See plans</a></p>`
    : '';
  add('close', `Your ${y} share card`, `
    <div class="wr-head">
      <p class="wr-kicker wr-anim" style="--d:.04s">That's a wrap</p>
      <h2 class="wr-h2 wr-anim" style="--d:.08s">Your ${esc(y)} in one card.</h2>
    </div>
    <div class="wr-body wr-close-body">
      <div class="wr-share-card wr-anim" style="--d:.18s" aria-label="Share card">
        <div class="wr-share-top"><span class="wr-share-brand"><span class="wr-share-mark" aria-hidden="true"></span>Kleen</span><span class="wr-share-tag">Wrapped</span></div>
        <div class="wr-share-year" aria-hidden="true">${esc(y)}</div>
        <p class="wr-share-title">Your year in AI use.</p>
        <div class="wr-share-stats">
          ${shareStats.map((st) => `<div><span class="k">${esc(st.k)}</span><span class="v${st.k === 'Top model' ? ' is-model' : ''}">${esc(st.v)}</span></div>`).join('')}
        </div>
        <p class="wr-share-foot">${esc(rules.name)} plan</p>
      </div>
      <div class="wr-share-side">
        <p class="wr-lead wr-anim" style="--d:.12s">From saved results.</p>
        <div class="wr-share-actions wr-anim" style="--d:.26s">
          <button type="button" class="wr-btn wr-btn-primary" data-wr-download>${DOWNLOAD_ICON}Download PNG</button>
          <button type="button" class="wr-btn wr-btn-secondary" data-wr-replay>${REPLAY_ICON}Replay</button>
        </div>
        <p class="wr-share-status" role="status" data-wr-share-status></p>
        <p class="wr-source"><a class="inline-link" href="${withBase('/mockup/method/')}">Method</a></p>
        ${limitedNote}
      </div>
    </div>
  `);

  const deckLabel = `Kleen Wrapped ${y}`;
  const slideHtml = slides.map((s, i) => `<section class="wr-slide wr-kind-${esc(s.kind)}" data-wr-slide data-wr-kind="${esc(s.kind)}" data-wr-title="${esc(s.title)}"${s.wait ? ' data-wr-wait="true"' : ''}${s.extra} aria-label="${i + 1} of ${slides.length}: ${esc(s.title)}">
      <div class="wr-slide-inner">${s.inner}</div>
    </section>`).join('');
  const segments = slides.map((s, i) => `<button type="button" class="wr-seg" data-wr-goto="${i}" aria-label="Go to slide ${i + 1} of ${slides.length}: ${esc(s.title)}"><span class="wr-seg-track"><span class="wr-seg-fill"></span></span></button>`).join('');

  return `<div class="wr-deck" role="dialog" aria-modal="true" aria-label="${esc(deckLabel)}" tabindex="-1" data-wr-deck>
    <header class="wr-top">
      <nav class="wr-back-nav" aria-label="Wrapped">
        <a class="wr-back" href="#/dashboard" aria-label="Back to Dashboard">${BACK_ICON}<span>Back</span></a>
      </nav>
      <nav class="wr-progress" aria-label="Story progress">${segments}</nav>
      <button type="button" class="wr-toggle" data-wr-toggle aria-label="Pause autoplay" aria-pressed="false"><span class="wr-toggle-icon" aria-hidden="true">${PAUSE_ICON}</span><span class="wr-toggle-label">Pause</span></button>
    </header>
    <div class="wr-stage" data-wr-stage>
      ${slideHtml}
    </div>
    <footer class="wr-footer">
      <span class="wr-count" data-wr-count>1 / ${slides.length}</span>
      <nav class="wr-nav" aria-label="Slide navigation">
        <button type="button" class="wr-icon-btn" data-wr-prev aria-label="Previous slide">${CHEV_UP}</button>
        <button type="button" class="wr-icon-btn" data-wr-next aria-label="Next slide">${CHEV_DOWN}</button>
      </nav>
    </footer>
    <div class="wr-hold" data-wr-hold aria-hidden="true">Paused. Release to continue.</div>
    <p class="sr-only" role="status" aria-live="polite" data-wr-status></p>
    <script type="application/json" id="wr-data">${wrJson}</script>
  </div>`;
}

// ------------------------------------------------------------------ runtime
const WR_ICON = {
  pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 5v14"/><path d="M16 5v14"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7V5Z"/></svg>',
};

export function initWrapped(root) {
  if (!root) return { destroy() {} };
  const slides = [...root.querySelectorAll('[data-wr-slide]')];
  if (!slides.length) {
    const onEmptyKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); location.hash = '#/dashboard'; }
    };
    document.addEventListener('keydown', onEmptyKey);
    return { destroy() { document.removeEventListener('keydown', onEmptyKey); } };
  }

  const deck = root;
  const stage = root.querySelector('[data-wr-stage]') || root;
  const segs = [...root.querySelectorAll('.wr-seg')];
  const toggleBtn = root.querySelector('[data-wr-toggle]');
  const toggleIcon = toggleBtn ? toggleBtn.querySelector('.wr-toggle-icon') : null;
  const toggleLabel = toggleBtn ? toggleBtn.querySelector('.wr-toggle-label') : null;
  const countEl = root.querySelector('[data-wr-count]');
  const prevBtn = root.querySelector('[data-wr-prev]');
  const nextBtn = root.querySelector('[data-wr-next]');
  const holdEl = root.querySelector('[data-wr-hold]');
  const statusEl = root.querySelector('[data-wr-status]');
  const dataEl = root.querySelector('#wr-data');
  let shareData = null;
  try { shareData = dataEl ? JSON.parse(dataEl.textContent || 'null') : null; } catch (e) { shareData = null; }

  let reduceQuery = null;
  let reduced = false;
  try { reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)'); reduced = !!reduceQuery.matches; } catch (e) { reduceQuery = null; reduced = false; }

  let idx = -1;
  let manualPaused = reduced;
  let atEnd = false;
  let waiting = false;
  let holding = false;
  let hidden = typeof document !== 'undefined' ? !!document.hidden : false;
  let elapsed = 0;
  let lastTs = 0;
  let rafId = 0;
  let destroyed = false;
  let countRafs = [];
  let holdTimer = 0;
  let pointer = null;
  let suppressClickUntil = 0;

  const durations = slides.map((s) => {
    const k = s.dataset.wrKind;
    if (k === 'open') return 6000;
    if (k === 'guess') return 9000;
    if (k === 'close') return 0;
    return 8000;
  });

  function fmtSigLocal(v, n = 3) {
    if (typeof v !== 'number' || !Number.isFinite(v)) return '0';
    if (v === 0) return '0';
    const abs = Math.abs(v);
    const p = Math.floor(Math.log10(abs));
    const decimals = Math.max(0, Math.min(12, n - 1 - p));
    const rounded = Number(v.toFixed(decimals));
    return rounded.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: 0 });
  }

  function formatCount(v, fmt) {
    if (!Number.isFinite(v)) return String(v);
    if (fmt === 'tokens') {
      const abs = Math.abs(v);
      if (abs >= 1e9) return `${fmtSigLocal(v / 1e9, 3)}B`;
      if (abs >= 1e6) return `${fmtSigLocal(v / 1e6, 3)}M`;
      if (abs >= 1e4) return `${fmtSigLocal(v / 1e3, 3)}K`;
      return Math.round(v).toLocaleString('en-US');
    }
    if (fmt === 'sig') return fmtSigLocal(v, 3);
    if (fmt === 'eq') {
      const abs = Math.abs(v);
      if (abs >= 100) return Math.round(v).toLocaleString('en-US');
      if (abs >= 10) return Number(v.toFixed(1)).toLocaleString('en-US');
      return Number(v.toFixed(2)).toLocaleString('en-US');
    }
    if (fmt === 'usd') return v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
    return Math.round(v).toLocaleString('en-US');
  }

  function cancelCounts() {
    countRafs.forEach((id) => cancelAnimationFrame(id));
    countRafs = [];
  }

  function runCounts(slide) {
    cancelCounts();
    const els = [...slide.querySelectorAll('[data-count]')];
    for (const el of els) {
      if (el.dataset.wrFinal == null) el.dataset.wrFinal = el.textContent;
      // Pass 40: figures show their final value immediately. No count-up.
      el.textContent = el.dataset.wrFinal;
    }
  }

  function updateProgress() {
    const n = slides.length;
    const activeKind = idx >= 0 && slides[idx] ? slides[idx].dataset.wrKind : '';
    const dur = idx >= 0 ? (durations[idx] || 8000) : 8000;
    let p = 0;
    if (idx === n - 1) p = 1;
    else if (waiting) p = 0;
    else if (reduced) p = 1;
    else p = Math.max(0, Math.min(1, elapsed / dur));
    segs.forEach((seg, i) => {
      const fill = seg.querySelector('.wr-seg-fill');
      const value = i < idx ? 1 : i === idx ? p : 0;
      if (fill) fill.style.transform = `scaleX(${value.toFixed(4)})`;
      seg.classList.toggle('is-current', i === idx);
      if (i === idx) seg.setAttribute('aria-current', 'step');
      else seg.removeAttribute('aria-current');
    });
    if (countEl) countEl.textContent = `${idx + 1} / ${n}`;
    deck.dataset.wrActive = activeKind;
  }

  function updateControls() {
    deck.classList.toggle('is-holding', holding);
    if (!toggleBtn) return;
    if (reduced) {
      toggleBtn.disabled = true;
      toggleBtn.setAttribute('aria-pressed', 'true');
      toggleBtn.setAttribute('aria-label', 'Autoplay off because reduced motion is on');
      if (toggleLabel) toggleLabel.textContent = 'Autoplay off';
      if (toggleIcon) toggleIcon.innerHTML = WR_ICON.pause;
    } else {
      toggleBtn.disabled = false;
      const playing = !manualPaused && !atEnd;
      toggleBtn.setAttribute('aria-pressed', playing ? 'false' : 'true');
      toggleBtn.setAttribute('aria-label', playing ? 'Pause autoplay' : (atEnd ? 'Play again from the start' : 'Play autoplay'));
      if (toggleLabel) toggleLabel.textContent = playing ? 'Pause' : 'Play';
      if (toggleIcon) toggleIcon.innerHTML = playing ? WR_ICON.pause : WR_ICON.play;
    }
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= slides.length - 1;
  }

  function announce(text) {
    if (!statusEl) return;
    statusEl.textContent = '';
    setTimeout(() => { if (!destroyed) statusEl.textContent = text; }, 60);
  }

  function resetLeaving(slide) {
    if (!slide) return;
    slide.classList.remove('is-active', 'is-pre', 'is-leaving-next', 'is-leaving-prev', 'is-reset-below');
  }

  function go(target, dir, initial = false) {
    if (target < 0) return;
    if (target >= slides.length) target = slides.length - 1;
    if (!initial && target === idx) return;
    const prevIdx = idx;
    const prev = prevIdx >= 0 ? slides[prevIdx] : null;
    const next = slides[target];
    if (!next) return;
    // Pass 40: slide changes switch at once. No slide, rise, or fade transition.
    if (prev && prev !== next) resetLeaving(prev);
    slides.forEach((s) => {
      if (s !== next) resetLeaving(s);
      // Only the active slide is focusable and exposed to screen readers.
      const on = s === next;
      if (on) {
        s.removeAttribute('aria-hidden');
        s.inert = false;
      } else {
        s.setAttribute('aria-hidden', 'true');
        s.inert = true;
      }
    });
    resetLeaving(next);
    next.classList.add('is-active');
    idx = target;
    elapsed = 0;
    const done = next.dataset.wrDone === 'true';
    waiting = next.dataset.wrWait === 'true' && !done && !reduced;
    atEnd = idx === slides.length - 1;
    if (atEnd) elapsed = durations[idx] || 8000;
    deck.classList.toggle('is-waiting', !!waiting);
    cancelCounts();
    runCounts(next);
    updateProgress();
    updateControls();
    announce(`Slide ${idx + 1} of ${slides.length}: ${next.dataset.wrTitle || next.getAttribute('aria-label') || ''}`);
  }

  function next() {
    if (idx >= slides.length - 1) return;
    go(idx + 1, 1);
  }

  function prev() {
    if (idx <= 0) return;
    go(idx - 1, -1);
  }

  function toggleAutoplay() {
    if (reduced) return;
    if (atEnd) { replay(); return; }
    manualPaused = !manualPaused;
    lastTs = 0;
    updateControls();
    announce(manualPaused ? 'Autoplay paused.' : 'Autoplay playing.');
  }

  function toggleFlip(btn) {
    const on = btn.classList.toggle('is-flipped');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    const front = btn.querySelector('.wr-flip-front');
    const back = btn.querySelector('.wr-flip-back');
    if (front) front.setAttribute('aria-hidden', on ? 'true' : 'false');
    if (back) back.setAttribute('aria-hidden', on ? 'false' : 'true');
    const frontLabel = btn.dataset.wrLabelFront || 'Water card. Showing bottles. Flip for range and source.';
    const backLabel = btn.dataset.wrLabelBack || 'Water card. Showing range and source. Flip for bottles.';
    btn.setAttribute('aria-label', on ? backLabel : frontLabel);
    const slide = btn.closest('[data-wr-slide]');
    if (!slide) return;
    slide.dataset.wrDone = 'true';
    if (slide === slides[idx]) {
      waiting = false;
      elapsed = 0;
      deck.classList.remove('is-waiting');
      updateProgress();
      updateControls();
      if (!reduced) announce(on ? 'Card flipped to range and source.' : 'Card flipped back to bottles.');
    }
  }

  function handleGuess(btn) {
    const slide = btn.closest('[data-wr-slide]');
    if (!slide || slide.dataset.wrDone === 'true') return;
    const options = [...slide.querySelectorAll('[data-wr-guess]')];
    const correctBtn = options.find((b) => b.dataset.wrCorrect === 'true');
    const tie = slide.dataset.wrTie === 'true';
    const answerLabel = slide.dataset.wrAnswerLabel || '';
    const answerDetail = slide.dataset.wrAnswerDetail || '';
    options.forEach((b) => {
      b.disabled = true;
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      if (tie) b.classList.add('is-correct');
      else if (b === correctBtn) b.classList.add('is-correct');
      else if (b === btn) b.classList.add('is-wrong');
    });
    const got = !tie && btn === correctBtn;
    const result = slide.querySelector('[data-wr-guess-result]');
    const detail = slide.querySelector('[data-wr-guess-detail]');
    if (result) result.textContent = tie ? `It was a tie. ${answerLabel}.` : got ? `You got it. ${answerLabel}.` : `Good guess. The answer was ${answerLabel}.`;
    if (detail) detail.textContent = answerDetail;
    const reveal = slide.querySelector('[data-wr-reveal]');
    if (reveal) reveal.hidden = false;
    slide.classList.add('is-revealed');
    slide.dataset.wrDone = 'true';
    if (slide === slides[idx]) {
      waiting = false;
      elapsed = 0;
      deck.classList.remove('is-waiting');
      updateProgress();
      updateControls();
    }
  }

  function drawFittedText(ctx, text, x, y, maxWidth, maxSize, minSize, weight) {
    let size = maxSize;
    const setFont = () => { ctx.font = `${weight} ${size}px Inter, system-ui, -apple-system, "Segoe UI", sans-serif`; };
    setFont();
    while (size > minSize && ctx.measureText(text).width > maxWidth) {
      size -= 1;
      setFont();
    }
    let out = text;
    if (ctx.measureText(out).width > maxWidth) {
      while (out.length > 1 && ctx.measureText(`${out}...`).width > maxWidth) out = out.slice(0, -1);
      out = `${out.trimEnd()}...`;
    }
    ctx.fillText(out, x, y);
  }

  function drawShareCard(ctx, data, W, H) {
    const green = '#3AE374';
    const mint = '#A6FAC2';
    const text = '#E8EAED';
    const text2 = '#9BA1A8';
    const line = '#2B3036';
    ctx.fillStyle = '#08090A';
    ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = green;
    ctx.fillRect(72, 68, 26, 26);
    ctx.fillStyle = text;
    ctx.font = '600 36px Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText('Kleen', 114, 92);
    ctx.font = '600 22px Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillStyle = text2;
    ctx.textAlign = 'right';
    ctx.fillText('WRAPPED', 1008, 90);
    ctx.textAlign = 'left';
    ctx.fillStyle = line;
    ctx.fillRect(72, 140, 936, 2);
    ctx.fillStyle = green;
    ctx.font = '600 176px Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(String(data && data.year ? data.year : ''), 64, 338);
    ctx.fillStyle = text;
    ctx.font = '600 44px Inter, system-ui, sans-serif';
    ctx.fillText('Your year in AI use.', 72, 424);
    ctx.fillStyle = text2;
    ctx.font = '400 26px Inter, system-ui, sans-serif';
    ctx.fillText('From saved results.', 72, 470);
    const stats = data && Array.isArray(data.stats) ? data.stats.slice(0, 6) : [];
    const startY = 560;
    const rowH = 170;
    stats.forEach((s, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 72 + col * 486;
      const y = startY + row * rowH;
      ctx.fillStyle = text2;
      ctx.font = '500 20px Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
      ctx.fillText(String(s.k || '').toUpperCase(), x, y);
      ctx.fillStyle = text;
      drawFittedText(ctx, String(s.v || ''), x, y + 66, 440, 46, 22, 600);
      ctx.fillStyle = '#1C2024';
      ctx.fillRect(x, y + 96, 440, 1);
    });
    ctx.fillStyle = line;
    ctx.fillRect(72, 1200, 936, 2);
    ctx.fillStyle = mint;
    ctx.font = '500 26px Inter, system-ui, sans-serif';
    ctx.fillText(data && data.plan ? `${data.plan} plan` : '', 72, 1258);
    ctx.fillStyle = green;
    ctx.fillRect(72, 1300, 60, 6);
  }

  function downloadShareCard() {
    const status = root.querySelector('[data-wr-share-status]');
    const data = shareData || { year: '', plan: '', stats: [] };
    let canvas;
    try {
      canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
    } catch (e) {
      if (status) status.textContent = 'Could not make the PNG in this browser.';
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      if (status) status.textContent = 'Could not make the PNG in this browser.';
      return;
    }
    try {
      drawShareCard(ctx, data, canvas.width, canvas.height);
    } catch (e) {
      if (status) status.textContent = 'Could not make the PNG in this browser.';
      return;
    }
    const filename = `kleen-wrapped-${data.year || '2026'}.png`;
    const trigger = (url, revoke) => {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (revoke) setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 2000);
      if (status) status.textContent = `Saved ${filename}.`;
      announce(`Share card saved as ${filename}.`);
    };
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) {
          if (status) status.textContent = 'Could not make the PNG in this browser.';
          return;
        }
        trigger(URL.createObjectURL(blob), true);
      }, 'image/png');
    } else {
      trigger(canvas.toDataURL('image/png'), false);
    }
  }

  function resetInteractive() {
    slides.forEach((s) => {
      delete s.dataset.wrDone;
      s.classList.remove('is-revealed');
      s.querySelectorAll('[data-wr-guess]').forEach((b) => {
        b.disabled = false;
        b.classList.remove('is-correct', 'is-wrong');
        b.removeAttribute('aria-pressed');
      });
      const reveal = s.querySelector('[data-wr-reveal]');
      if (reveal) reveal.hidden = true;
      const result = s.querySelector('[data-wr-guess-result]');
      if (result) result.textContent = '';
      const detail = s.querySelector('[data-wr-guess-detail]');
      if (detail) detail.textContent = '';
      const flip = s.querySelector('[data-wr-flip]');
      if (flip) {
        flip.classList.remove('is-flipped');
        flip.setAttribute('aria-pressed', 'false');
        const front = flip.querySelector('.wr-flip-front');
        const back = flip.querySelector('.wr-flip-back');
        if (front) front.setAttribute('aria-hidden', 'false');
        if (back) back.setAttribute('aria-hidden', 'true');
        if (flip.dataset.wrLabelFront) flip.setAttribute('aria-label', flip.dataset.wrLabelFront);
      }
    });
  }

  function replay() {
    resetInteractive();
    const status = root.querySelector('[data-wr-share-status]');
    if (status) status.textContent = '';
    manualPaused = reduced;
    atEnd = false;
    waiting = false;
    elapsed = 0;
    lastTs = 0;
    deck.classList.remove('is-waiting');
    if (idx === 0) {
      cancelCounts();
      runCounts(slides[0]);
      updateProgress();
      updateControls();
      announce(`Slide 1 of ${slides.length} again.`);
    } else {
      go(0, 1);
    }
  }

  function onClick(e) {
    if (destroyed) return;
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const prevEl = target.closest('[data-wr-prev]');
    if (prevEl) { e.preventDefault(); prev(); return; }
    const nextEl = target.closest('[data-wr-next]');
    if (nextEl) { e.preventDefault(); next(); return; }
    const toggleEl = target.closest('[data-wr-toggle]');
    if (toggleEl) { e.preventDefault(); toggleAutoplay(); return; }
    const replayEl = target.closest('[data-wr-replay]');
    if (replayEl) { e.preventDefault(); replay(); return; }
    const downloadEl = target.closest('[data-wr-download]');
    if (downloadEl) { e.preventDefault(); downloadShareCard(); return; }
    const segEl = target.closest('[data-wr-goto]');
    if (segEl) {
      e.preventDefault();
      const to = parseInt(segEl.dataset.wrGoto, 10);
      if (Number.isFinite(to)) go(to, to >= idx ? 1 : -1);
      return;
    }
    const flipEl = target.closest('[data-wr-flip]');
    if (flipEl) { e.preventDefault(); toggleFlip(flipEl); return; }
    const guessEl = target.closest('[data-wr-guess]');
    if (guessEl) { e.preventDefault(); handleGuess(guessEl); return; }
    if (target.closest('a, button, input, select, textarea, [role="button"]')) return;
    if (performance.now() < suppressClickUntil) return;
    if (!stage.contains(target)) return;
    next();
  }

  function onKey(e) {
    if (destroyed) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target instanceof Element ? e.target : null;
    if (target && target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const onControl = target && target.closest('button, a');
    if ((e.key === ' ' || e.key === 'Enter') && onControl) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      prev();
    } else if (e.key === ' ') {
      e.preventDefault();
      toggleAutoplay();
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0, -1);
    } else if (e.key === 'End') {
      e.preventDefault();
      go(slides.length - 1, 1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      location.hash = '#/dashboard';
    }
  }

  function onPointerDown(e) {
    if (destroyed) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    if (target.closest('button, a, input, select, textarea, [role="button"], [data-wr-flip]')) return;
    if (pointer) return;
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false, held: false };
    holding = true;
    lastTs = 0;
    holdTimer = setTimeout(() => {
      if (pointer) {
        pointer.held = true;
        deck.classList.add('is-holding');
        if (holdEl) holdEl.textContent = 'Paused. Release to continue.';
      }
    }, 240);
    try { if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }

  function endPointer(commit) {
    if (!pointer) return;
    const p = pointer;
    pointer = null;
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
    holding = false;
    deck.classList.remove('is-holding');
    lastTs = 0;
    if (!commit) return;
    const dx = (p._lastX != null ? p._lastX : p.x) - p.x;
    const dy = (p._lastY != null ? p._lastY : p.y) - p.y;
    const dur = performance.now() - p.t;
    if (p.moved) {
      suppressClickUntil = performance.now() + 400;
      if (Math.abs(dy) >= 40 && Math.abs(dy) >= Math.abs(dx)) {
        if (dy < 0) next();
        else prev();
      }
      return;
    }
    if (p.held || dur >= 380) {
      suppressClickUntil = performance.now() + 400;
    }
  }

  function onPointerMove(e) {
    if (!pointer || e.pointerId !== pointer.id) return;
    const dy = Math.abs(e.clientY - pointer.y);
    const dx = Math.abs(e.clientX - pointer.x);
    pointer._lastX = e.clientX;
    pointer._lastY = e.clientY;
    if (dy > 10 || dx > 10) pointer.moved = true;
    if (pointer.moved && holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = 0;
      deck.classList.remove('is-holding');
    }
  }

  function onPointerUp(e) {
    if (!pointer || e.pointerId !== pointer.id) return;
    pointer._lastX = e.clientX;
    pointer._lastY = e.clientY;
    endPointer(true);
  }

  function onPointerCancel(e) {
    if (!pointer || e.pointerId !== pointer.id) return;
    endPointer(false);
  }

  function onVisibility() {
    hidden = !!document.hidden;
    if (hidden) {
      holding = false;
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
      deck.classList.remove('is-holding');
    }
    lastTs = 0;
  }

  function onMotionChange(e) {
    reduced = !!e.matches;
    manualPaused = reduced;
    waiting = false;
    deck.classList.remove('is-waiting');
    lastTs = 0;
    slides.forEach((s) => {
      if (reduced) {
        s.querySelectorAll('[data-count]').forEach((el) => {
          if (el.dataset.wrFinal != null) el.textContent = el.dataset.wrFinal;
        });
      }
    });
    if (slides[idx]) {
      cancelCounts();
      runCounts(slides[idx]);
      const done = slides[idx].dataset.wrDone === 'true';
      waiting = slides[idx].dataset.wrWait === 'true' && !done && !reduced;
      deck.classList.toggle('is-waiting', !!waiting);
    }
    updateProgress();
    updateControls();
  }

  function frame(ts) {
    if (destroyed) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.max(0, Math.min(100, ts - lastTs));
    lastTs = ts;
    if (idx >= 0) {
      const autoOn = !reduced && !manualPaused && !holding && !hidden && !atEnd && !waiting;
      if (autoOn) {
        elapsed += dt;
        const dur = durations[idx] || 8000;
        if (elapsed >= dur) {
          elapsed = dur;
          go(idx + 1, 1);
        }
      }
      updateProgress();
    }
    rafId = requestAnimationFrame(frame);
  }

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onVisibility);
  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointercancel', onPointerCancel);
  if (reduceQuery) {
    if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onMotionChange);
    else if (reduceQuery.addListener) reduceQuery.addListener(onMotionChange);
  }

  go(0, 1, true);
  lastTs = 0;
  rafId = requestAnimationFrame(frame);
  if (document.activeElement === document.body || document.activeElement === document.getElementById('main')) {
    try { root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      cancelAnimationFrame(rafId);
      cancelCounts();
      if (holdTimer) clearTimeout(holdTimer);
      root.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerCancel);
      if (reduceQuery) {
        if (reduceQuery.removeEventListener) reduceQuery.removeEventListener('change', onMotionChange);
        else if (reduceQuery.removeListener) reduceQuery.removeListener(onMotionChange);
      }
      slides.forEach((s) => { if (s._wrLeaveTimer) clearTimeout(s._wrLeaveTimer); });
      unlockPage('wrapped');
      document.body.classList.remove('wr-open');
    },
  };
}
