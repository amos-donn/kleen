// Kleen Wrapped story view: slides built from real saved results only.
// Playback lives in wrapped-runtime.js; wrapped.js is the module entry.
import { esc, fmtRange, fmtTokens, fmtInt, fmtPct, sig, fmtUSD } from './format.js';
import { providerName, modelDisplayName } from './models.js';
import { planRules, visibleResults } from './plans.js';
import { loadSaved, aggregate, yearResults, equivalents, EQ, nonOverlappingSaved } from './analytics.js';
import { withBase } from '../src/base.js';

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
    return `<div class="wr-deck wr-deck-empty" role="region" aria-label="Kleen Wrapped ${esc(y)}" tabindex="-1">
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

  return `<div class="wr-deck" role="region" aria-label="${esc(deckLabel)}" tabindex="-1" data-wr-deck>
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

