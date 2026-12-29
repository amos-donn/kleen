// Build presentation: display strings, share markup and formatting helpers.
// All raw values come from data.mjs.
import { SITE_URL, area, routing, modelEnergy, COUNT as DATA_COUNT, engine, providerForModel, ledgerPaidKg, ledgerPendingKg, ledgerCo2Kg, ledgerUnretiredKg, ledgerPaidCount, ledgerEntryCount, ledgerNewestEntryISO, RANGE_MULTIPLIERS } from './data.mjs';
import { fmtRange, sig } from '../site/app/format.js';

const siteUrl = (p = '/') => `${SITE_URL}${p.startsWith('/') ? p : '/' + p}`;
const SHARE_IMAGES = {
  site: { path: '/assets/share/site.png', alt: 'Kleen wordmark on a dark background with the line Carbon reporting for the API age.' },
  chat: { path: '/assets/share/chat.png', alt: 'Kleen Chat wordmark on a dark background with the line 24 models. Carbon numbers on every reply.' },
};
const FAVICON_LINKS = `<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">`;

/* ---------- source metadata: factor, unit and range for every source id ---------- */
function buildSourceMeta() {
  const use = new Map();
  const add = (id, factor, unit, range) => {
    if (typeof id !== 'string' || !id || !area.sources[id]) return;
    if (!use.has(id)) use.set(id, []);
    const list = use.get(id);
    if (!list.some((u) => u.factor === factor && u.unit === unit && u.range === range)) list.push({ factor, unit, range });
  };
  const x = (n) => '×' + Number(n).toFixed(2);
  const range = (r) => `${x(r.low)} to ${x(r.high)}`;
  const factorDefs = {
    pue: ['PUE', 'ratio', range(RANGE_MULTIPLIERS.pue)],
    wue: ['WUE', 'L/kWh', range(RANGE_MULTIPLIERS.wue)],
    gridCarbonIntensity: ['Grid carbon', 'g CO2e/kWh', range(RANGE_MULTIPLIERS.gridCarbonIntensity)],
    gridWaterIntensity: ['Grid water', 'L/kWh', range(RANGE_MULTIPLIERS.gridWaterIntensity)],
  };
  const rows = area.areas.map((r) => (Array.isArray(r) ? Object.fromEntries(area.areaColumns.map((c, i) => [c, r[i]])) : r));
  for (const row of rows) {
    for (const key of Object.keys(factorDefs)) {
      const v = row[key];
      if (v && v.source) add(v.source, ...factorDefs[key]);
    }
    if (row.waterStressSource && typeof row.waterStressSource === 'string') add(row.waterStressSource, 'Water stress', 'index 0–5', 'Published band');
    if (row.siteWater && row.siteWater.source) add(row.siteWater.source, 'Site water', 'ML/year', 'Published total');
    if (row.siteEnergy && row.siteEnergy.source) add(row.siteEnergy.source, 'Site energy', 'MWh/year', 'Published total');
  }
  const fb = modelEnergy.fallbacks || {};
  for (const key of Object.keys(factorDefs)) {
    if (fb[key] && fb[key].source) add(fb[key].source, ...factorDefs[key]);
    for (const op of Object.values(fb.operator || {})) {
      if (op && op[key] && op[key].source) add(op[key].source, ...factorDefs[key]);
    }
  }
  const modelEnergyRange = range(RANGE_MULTIPLIERS.modelEnergy);
  for (const m of modelEnergy.models || []) {
    for (const id of (m.sources || [])) add(id, 'Model energy', 'Wh/token', modelEnergyRange);
    if (m.trainingSource) add(m.trainingSource, 'Training share', 'Wh/query', 'Published value');
  }
  for (const a of Object.values(modelEnergy.anchors || {})) if (a && a.source) add(a.source, 'Model anchor', 'Wh/task', 'Published median');
  for (const p of (modelEnergy.publishedTaskValues || [])) {
    if (p && p.source) add(p.source, 'Published task energy', 'Wh/task', Array.isArray(p.range) ? `${p.range[0]} to ${p.range[1]} Wh` : 'Published figure');
  }
  const walkRouting = (obj, path) => {
    if (!obj || typeof obj !== 'object') return;
    if (Array.isArray(obj)) { for (const v of obj) walkRouting(v, path); return; }
    if (typeof obj.source === 'string') {
      if (path.includes('.routes[') || path.includes('.providers.')) add(obj.source, 'Routing share', 'share of tokens', 'Assumed share 0–100%');
      else if (/openrouter/i.test(path)) add(obj.source, 'OpenRouter route', 'share of tokens', 'Assumed share 0–100%');
      else add(obj.source, 'Routing rule', 'rule', 'Published rule');
    }
    if (Array.isArray(obj.sources)) for (const id of obj.sources) add(id, 'Routing rule', 'rule', 'Published rule');
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'source' || k === 'sources') continue;
      walkRouting(v, `${path}.${k}`);
    }
  };
  walkRouting(routing, 'routing');
  for (const [k, v] of Object.entries(routing.meta || {})) {
    if (typeof v === 'string' && /source$/.test(k)) add(v, 'OpenRouter route', 'share of tokens', 'Assumed share 0–100%');
    if (v && typeof v === 'object' && typeof v.source === 'string') add(v.source, 'OpenRouter route', 'share of tokens', 'Assumed share 0–100%');
  }
  return use;
}
function defaultSourceUse(s) {
  const text = `${s.title || ''} ${s.note || ''}`.toLowerCase();
  if (/pue|power usage/.test(text)) return { factor: 'PUE context', unit: 'ratio', range: 'Context only' };
  if (/wue|water/.test(text)) return { factor: 'Water context', unit: 'L/kWh or ML', range: 'Context only' };
  if (/routing|openrouter|location|region|data cent|cloud/.test(text)) return { factor: 'Site or routing context', unit: 'site list', range: 'Published list' };
  if (/energy|watt|wh|token/.test(text)) return { factor: 'Energy context', unit: 'Wh or kWh', range: 'Context only' };
  return { factor: 'Context', unit: 'reference', range: 'Not a numeric factor' };
}
const sourceUse = buildSourceMeta();
const numericSources = Object.keys(area.sources).filter((id) => {
  const uses = sourceUse.get(id) || [defaultSourceUse(area.sources[id] || {})];
  return uses.some((u) => !/context|routing|openrouter/i.test(u.factor));
}).length;
const COUNT = { ...DATA_COUNT, numericSources, otherSources: DATA_COUNT.sources - numericSources };

// One owner for coverage wording. Every page reads these fields, so each number
// states what it counts and the totals stay consistent across the site.
const COVERAGE = {
  sites: `${COUNT.sites} sites and cloud regions`,
  sitesNote: `${COUNT.anchors} anchor rows in the area file are excluded.`,
  regions: `${COUNT.regionsWithData} covered regions with grid carbon`,
  routingProviders: `${COUNT.providers} provider routing keys`,
  reviewed: `${COUNT.sourcedProviders} providers reviewed for PUE and WUE`,
  pue: `${COUNT.providersWithPueWue} publish PUE and WUE; ${COUNT.sourcedProviders - COUNT.providersWithPueWue} publish neither; ${COUNT.providers - COUNT.sourcedProviders} of the ${COUNT.providers} routing keys have no PUE or WUE row`,
  routingModels: `${COUNT.routedModels} models: ${COUNT.hostKnown} with known hosting, ${COUNT.hostUnknown} on vendor-average`,
};

const xMulHtml = (n) => `&times;${Number(n).toFixed(2)}`;

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const planLink = (plan, ret = '/#/') => {
  if (plan === 'Enterprise' || plan === 'Government') return '/contact/';
  // Free needs no account, so Start free opens the calculator directly.
  if (plan === 'Free') return '/#/';
  return `/signin?plan=${encodeURIComponent(plan)}&return=${encodeURIComponent(ret)}`;
};
const chatLink = (plan) => planLink(plan, '/mockup/chat/');

/* ---------- ledger display values ---------- */
const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
const ledgerNewestEntryLabel = (() => {
  if (!ledgerNewestEntryISO) return '';
  const d = new Date(ledgerNewestEntryISO);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const date = `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  const ss = String(d.getUTCSeconds()).padStart(2, '0');
  return `${date}, ${hh}:${mm}:${ss} UTC`;
})();
const fmtKg = (kg) => (kg >= 1000 ? `${(kg / 1000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} t` : `${Number(kg).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg`);
const fmtKg4 = (kg) => `${Number(kg).toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 })} kg`;
const fmtKg1 = (kg) => `${Number(kg).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg`;
const LEDGER = {
  paid: fmtKg1(ledgerPaidKg),
  co2: fmtKg1(ledgerCo2Kg),
  pending: fmtKg1(ledgerPendingKg),
  unretired: fmtKg1(ledgerUnretiredKg),
  payments: ledgerPaidCount,
  entries: ledgerEntryCount,
  paidKg: ledgerPaidKg,
  pendingKg: ledgerPendingKg,
  co2Kg: ledgerCo2Kg,
  unretiredKg: ledgerUnretiredKg,
};

/* ---------- landing demo figures from the engine (same workload as the app result) ---------- */
const HOME_DEMO = (() => {
  const model = 'gpt-5';
  const inputTokens = 1000000;
  const outputTokens = 3000000;
  const res = engine.estimate([{ model, provider: providerForModel(model), inputTokens, outputTokens }], { includeTraining: true });
  const t = res.totals;
  const kwh = (r) => ({ low: r.low / 1000, mid: r.mid / 1000, high: r.high / 1000 });
  const co2 = fmtRange(t.co2G, 'co2');
  const energy = fmtRange(kwh(t.energyWh), 'energy');
  const water = fmtRange(kwh(t.totalWaterMl), 'water');
  const entry0 = res.entries && res.entries[0];
  const fbCi = modelEnergy.fallbacks && modelEnergy.fallbacks.gridCarbonIntensity ? modelEnergy.fallbacks.gridCarbonIntensity.value : 0;
  const gridCarbon = res.entries[0].regions.reduce((s, x) => {
    const row = engine.getArea(x.areaId);
    const raw = row && row.gridCarbonIntensity;
    const v = raw && typeof raw === 'object' ? raw.value : raw;
    return s + x.share * (v != null ? Number(v) : Number(fbCi || 0));
  }, 0);
  const dash = (s) => s.replace(' – ', '&ndash;');
  return {
    model, inputTokens, outputTokens,
    co2Mid: co2.midNum, co2Range: dash(co2.rangeNum),
    energyMid: energy.mid, energyRange: dash(energy.rangeNum),
    waterMid: water.mid, waterRange: dash(water.rangeNum),
    gridCarbon: `${sig(gridCarbon, 3)} g/kWh`,
    hubRange: `${co2.rangeNum.replace(' – ', ' to ')} ${co2.unit} CO2`,
    sourceRoles: (entry0 && entry0.sourceRoles) || {},
    routingRegions: entry0 && Array.isArray(entry0.regions) ? entry0.regions.length : 0,
  };
})();

/* ---------- hero workload presets from the same engine workload model ---------- */
const HOME_WORKLOADS = [
  { id: '1m', label: '1M', inputTokens: 250000, outputTokens: 750000 },
  { id: '4m', label: '4M', inputTokens: 1000000, outputTokens: 3000000 },
  { id: '16m', label: '16M', inputTokens: 4000000, outputTokens: 12000000 },
].map((w) => {
  const res = engine.estimate([{ model: 'gpt-5', provider: providerForModel('gpt-5'), inputTokens: w.inputTokens, outputTokens: w.outputTokens }], { includeTraining: true });
  const t = res.totals;
  const kwh = (r) => ({ low: r.low / 1000, mid: r.mid / 1000, high: r.high / 1000 });
  const co2 = fmtRange(t.co2G, 'co2');
  const energy = fmtRange(kwh(t.energyWh), 'energy');
  const water = fmtRange(kwh(t.totalWaterMl), 'water');
  return { ...w, tokens: w.inputTokens + w.outputTokens, co2: co2.midNum, co2Range: co2.rangeNum.replace(' – ', '–'), energy: energy.mid, water: water.mid };
});

export { siteUrl, SHARE_IMAGES, FAVICON_LINKS, sourceUse, defaultSourceUse, COUNT, COVERAGE, xMulHtml, esc, planLink, chatLink, fmtInt, ledgerNewestEntryLabel, fmtKg, fmtKg4, fmtKg1, LEDGER, HOME_DEMO, HOME_WORKLOADS, fmtRange, sig };
