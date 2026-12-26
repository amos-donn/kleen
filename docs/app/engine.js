// Kleen adapter. The only UI file that knows where the engine lives.
// It calls src/estimator.js and returns the shape in docs/LAYOUT.md section 7.
// No estimate math lives here: every range comes from the engine, then units are converted.
import { createEngine } from '../src/estimator.js';
import { CONFIDENCE_LABEL } from '../src/constants.js';
import { providerForModel } from './models.js';
import { loadAreaProfile, loadRoutingMap } from './areas.js';
import { createModelRouting, VENDOR_AVERAGE_RANGE } from './model-routing.js';
import { fetchJsonTimeout } from '../src/base.js';

let enginePromise = null;
let rawData = null;
let primedData = null;

// Embedded hosts can pass data they already loaded (area profile and routing
// map are primed through areas.js). usStates: null skips the state outlines
// when the host hides the location controls.
export function primeEngineData(data) {
  if (data && !primedData) primedData = data;
}

async function loadEngine() {
  if (!enginePromise) {
    enginePromise = (async () => {
      const get = async (path) => fetchJsonTimeout(new URL('data/' + path, document.baseURI), {}, 8000);
      const pre = primedData || {};
      const [areaProfile, routingMap, modelEnergy, usStates] = await Promise.all([
        loadAreaProfile(),
        loadRoutingMap(),
        pre.modelEnergy ? Promise.resolve(pre.modelEnergy) : get('model-energy.json'),
        Object.prototype.hasOwnProperty.call(pre, 'usStates') ? Promise.resolve(pre.usStates) : get('us-states.json'),
      ]);
      rawData = { areaProfile, routingMap, modelEnergy, usStates, routing: createModelRouting({ areaProfile, routingMap }) };
      return createEngine(rawData);
    })().catch((err) => { enginePromise = null; throw err; });
  }
  return enginePromise;
}

const zero = () => ({ low: 0, mid: 0, high: 0 });
const add = (a, b) => ({ low: a.low + b.low, mid: a.mid + b.mid, high: a.high + b.high });
const scale = (r, k) => ({ low: r.low * k, mid: r.mid * k, high: r.high * k });
const CONF_RANK = { low: 0, medium: 1, high: 2 };
const lowest = (a, b) => (CONF_RANK[a] <= CONF_RANK[b] ? a : b);
const whToKwh = (r) => ({ low: r.low / 1000, mid: r.mid / 1000, high: r.high / 1000 });
const mlToL = (r) => ({ low: r.low / 1000, mid: r.mid / 1000, high: r.high / 1000 });

// Resolve the provider the same way for every caller. An empty or 'auto'
// provider follows the model's own provider, which is the rule the landing
// demo and the API preview use. Results carry the provider that was used.
function engineProvider(p, model) {
  let s = String(p || '').toLowerCase();
  if (!s || s === 'auto') s = providerForModel(model);
  if (s === 'openrouter') return 'openrouter';
  if (!s || s === 'auto') return 'auto';
  if (!rawData) return s;
  if (rawData.routingMap.providers && rawData.routingMap.providers[s]) return s;
  return 'auto';
}

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

// Classify each area factor the same way the engine uses it: a site value from
// the area row, a labelled proxy (named row), an operator fleet fallback, or an
// industry fallback. The engine's own notes say the same thing in prose.
const AREA_FIGS = [
  ['pue', 'PUE'],
  ['wue', 'WUE'],
  ['gridCarbonIntensity', 'Grid carbon'],
  ['gridWaterIntensity', 'Grid water'],
];

function areaFactorInfo(area) {
  if (!area || !rawData) return null;
  const fbAll = rawData.modelEnergy.fallbacks || {};
  const op = (fbAll.operator && fbAll.operator[area.operator]) || {};
  const out = {};
  for (const [key, label] of AREA_FIGS) {
    const fig = area[key];
    const opFig = op[key];
    const fb = fbAll[key];
    if (fig && isNum(fig.value)) {
      out[key] = {
        field: label, value: fig.value, year: fig.year || null, source: fig.source || null,
        kind: fig.proxy ? 'proxy' : 'site', from: fig.proxy || null, note: fig.note || null,
      };
    } else if (opFig && isNum(opFig.value)) {
      out[key] = {
        field: label, value: opFig.value, year: opFig.year || null, source: opFig.source || null,
        kind: opFig.proxy ? 'proxy' : 'fallback', from: opFig.proxy || `${area.operator} fleet`, note: opFig.note || null,
      };
    } else if (fb && isNum(fb.value)) {
      out[key] = {
        field: label, value: fb.value, year: null, source: fb.source || null,
        kind: 'fallback', from: 'Industry fallback', note: fb.note || null,
      };
    } else {
      out[key] = null;
    }
  }
  return out;
}

function factorTags(factors) {
  if (!factors) return [];
  const tags = [];
  for (const [key] of AREA_FIGS) {
    const f = factors[key];
    if (f && (f.kind === 'proxy' || f.kind === 'fallback')) {
      tags.push({ field: f.field, kind: f.kind, from: f.from || '', source: f.source || '', value: f.value });
    }
  }
  return tags;
}

// ---- selected estimate region -------------------------------------------
// One selected country uses one area-profile row. Never blend rows.
// Areas in the country are ranked by own PUE/WUE, own grid figures, then
// confidence; ties sort by area id. A preferred area (from Settings, Connect
// or a location pin) wins when it belongs to the country.
const DEFAULT_REGION_LINE = 'No region selected. Kleen uses the default provider routing split.';

function defaultRegionMeta() {
  return {
    mode: 'default', code: null, name: 'Default', areaId: null, site: null, operator: null,
    cloudRegion: null, profileType: 'default', ownProfile: null, fallback: null,
    line: DEFAULT_REGION_LINE,
  };
}

function ownFig(f) { return !!(f && typeof f === 'object' && !f.proxy); }
function profileScore(r) {
  const p = r.pue, w = r.wue;
  const ownP = ownFig(p), ownW = ownFig(w);
  const present = [p, w, r.gridCarbonIntensity, r.gridWaterIntensity].filter(Boolean).length;
  const ownOther = (ownFig(r.gridCarbonIntensity) ? 1 : 0) + (ownFig(r.gridWaterIntensity) ? 1 : 0);
  return [ownP && ownW ? 1 : 0, ownP || ownW ? 1 : 0, present, ownOther, CONF_RANK[r.confidence] || 0, ownP ? 1 : 0, ownW ? 1 : 0];
}

function pickProfileArea(allAreas, code, preferredId) {
  const rows = (allAreas || []).filter((a) => a && a.kind !== 'anchor' && a.countryCode === code);
  if (!rows.length) return null;
  if (preferredId) {
    const pref = rows.find((r) => r.id === preferredId);
    if (pref) return pref;
  }
  return rows.slice().sort((a, b) => {
    const sa = profileScore(a), sb = profileScore(b);
    for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return sb[i] - sa[i];
    return String(a.id).localeCompare(String(b.id));
  })[0];
}

function opKeyFor(area, ops) {
  const op = String(area.operator || '');
  return Object.keys(ops || {}).find((k) => op === k || op.startsWith(k + ' ')) || '';
}

function regionMetaForArea(area, modelEnergy) {
  const p = area.pue, w = area.wue;
  const note = String(area.notes || '');
  const ops = (modelEnergy && modelEnergy.fallbacks && modelEnergy.fallbacks.operator) || {};
  const opKey = opKeyFor(area, ops);
  const opFb = opKey ? ops[opKey] : null;
  const pProxy = p && p.proxy ? String(p.proxy) : '';
  const wProxy = w && w.proxy ? String(w.proxy) : '';
  let profileType = 'own';
  let fallback = '';
  let noOwn = false;
  let missing = '';

  if (/FY25 regional PUE\/WUE/i.test(note)) {
    const wv = w ? Number(w.value) : NaN;
    const reg = Math.abs(wv - 0.34) < 0.02 ? 'Americas' : Math.abs(wv - 0.25) < 0.02 ? 'APAC' : 'EMEA';
    profileType = 'regional';
    fallback = `Microsoft ${reg} regional average`;
    noOwn = true;
  } else {
    const rm = note.match(/Regional FY25 average[^.]*?grouped with ([A-Za-z]+)/i);
    if (rm) { profileType = 'regional'; fallback = `Microsoft ${rm[1]} regional average`; noOwn = true; }
  }
  if (profileType === 'own' && /fleet PUE\/WUE/i.test(note)) {
    profileType = 'operator';
    fallback = `${opKey || String(area.operator || '').split(' ')[0]} fleet average`;
    noOwn = true;
  }
  if (profileType === 'own' && (pProxy || wProxy)) {
    noOwn = true;
    if (pProxy && wProxy && pProxy === wProxy) {
      fallback = pProxy;
      profileType = /average/i.test(pProxy) ? 'regional' : 'design';
    } else {
      fallback = `${String(area.operator || '').split(' ')[0]} design proxies`;
      profileType = 'design';
    }
  }
  if (profileType === 'own' && (!p || !w)) {
    if (!p && !w) {
      noOwn = true;
      if (opFb && (opFb.pue || opFb.wue)) { profileType = 'operator'; fallback = `${opKey} fleet average`; }
      else { profileType = 'industry'; fallback = 'industry fallback'; }
    } else {
      missing = !w ? 'WUE' : 'PUE';
      if (opFb && (missing === 'WUE' ? opFb.wue : opFb.pue)) fallback = `${opKey} fleet average`;
      else fallback = 'industry fallback';
      profileType = 'partial';
    }
  }

  const name = String(area.countryCode).toUpperCase() === 'HK' ? 'Hong Kong' : (area.country || area.countryCode || '');
  let line;
  if (profileType === 'own') line = `Region: ${name} (${area.site} profile).`;
  else if (profileType === 'partial') line = `Region: ${name} (${area.site} profile; ${missing} from ${fallback}).`;
  else line = `Region: ${name} (no own profile; used ${fallback}).`;

  return {
    mode: 'selected', code: area.countryCode || null, name, areaId: area.id,
    site: area.site || null, operator: area.operator || null, cloudRegion: area.cloudRegion || null,
    profileType, ownProfile: !noOwn, fallback: fallback || null, line,
  };
}

async function regionMetaFor(code, preferredAreaId) {
  const c = String(code || '').trim().toUpperCase();
  if (!c) return defaultRegionMeta();
  const engine = await loadEngine();
  const picked = pickProfileArea(engine.listAreas(), c, preferredAreaId || null);
  return picked ? regionMetaForArea(picked, rawData.modelEnergy) : defaultRegionMeta();
}

export async function estimate({ rows, period, context = {} }) {
  const engine = await loadEngine();
  const list = Array.isArray(rows) ? rows.filter((r) => (r.inputTokens || 0) + (r.outputTokens || 0) > 0) : [];
  if (!list.length) throw new TypeError('No usage rows');

  const routing = rawData.routing;
  const regionCode = typeof context.region === 'string' ? context.region.trim().toUpperCase() : '';
  const preferredArea = context.area || null;
  const usage = [];
  const rowPlans = [];
  const itemMap = new Map();
  let unserved = null;

  for (const r of list) {
    const model = r.model || 'unknown';
    const entry = engine.matchModel(model);
    let rec = routing.recordFor(model);
    if (rec.family === 'generic' && entry && entry.family && entry.family !== 'generic') {
      rec = routing.recordForFamily(entry.family, model, model);
    } else if (!entry || entry.id === 'generic') {
      rec = routing.recordForFamily('generic', model, model);
    }
    const desc = routing.describe(rec, regionCode);
    const force = [];
    let hostRow = null;
    if (regionCode && rec.status === 'public') {
      if (!desc.hosted) {
        unserved = { rec, desc };
        break;
      }
      hostRow = routing.hostingArea(rec, regionCode, preferredArea);
      if (hostRow) force.push(hostRow.id);
    } else if (regionCode && rec.status === 'custom') {
      hostRow = routing.genericArea(regionCode, preferredArea);
      if (hostRow) force.push(hostRow.id);
    }
    const u = {
      model,
      provider: engineProvider(r.provider, r.model),
      inputTokens: r.inputTokens || 0,
      outputTokens: r.outputTokens || 0,
      date: r.day || null,
    };
    if (force.length) u.forceAreas = force;
    if (r.customEnergy && isNum(r.customEnergy.inputWhPer1k) && isNum(r.customEnergy.outputWhPer1k)) {
      u.customEnergy = { inputWhPer1k: r.customEnergy.inputWhPer1k, outputWhPer1k: r.customEnergy.outputWhPer1k };
    }
    usage.push(u);
    rowPlans.push({ record: rec, desc, hostRow });
    const itemKey = `${rec.modelId}|${rec.modelName}`;
    if (!itemMap.has(itemKey)) {
      itemMap.set(itemKey, {
        ...desc,
        model: rec.modelId, modelName: rec.modelName, groupLabel: rec.groupLabel || null,
        providers: rec.providers.map((p) => ({ id: p.id, label: p.label })),
        regionCodes: (rec.regions || []).map((x) => x.code),
        areaId: hostRow ? hostRow.id : null,
        site: hostRow && rec.status === 'public' ? (hostRow.site || null) : null,
        operator: hostRow && rec.status === 'public' ? (hostRow.operator || null) : null,
        sources: [...(rec.sources || [])],
      });
    }
  }

  if (unserved) {
    const { rec, desc } = unserved;
    const nearest = desc.nearest || null;
    const line = `Not served in ${desc.regionName}: ${rec.modelName}. Nearest region with this model: ${nearest ? nearest.name : 'none'}.`;
    const rmeta = await regionMetaFor(regionCode, preferredArea);
    const item = {
      status: 'public', line: desc.line, pair: desc.pair, model: rec.modelId, modelName: rec.modelName,
      hosted: false, nearest, regionCode, regionName: desc.regionName,
      providers: rec.providers.map((p) => ({ id: p.id, label: p.label })),
      regionCodes: rec.regions.map((x) => x.code), vendorAverage: false, rangeLabel: null,
      sources: [...(rec.sources || [])],
    };
    return {
      unavailable: true,
      reason: 'model-not-served',
      line,
      pair: desc.pair,
      modelId: rec.modelId,
      modelName: rec.modelName,
      region: rmeta,
      nearest,
      routing: {
        status: 'not-served', line: desc.line, pair: desc.pair, rangeLabel: null, vendorAverage: false,
        model: rec.modelId, modelName: rec.modelName, regionCode, regionName: desc.regionName,
        nearest, host: null, items: [item], summary: routing.summary, sources: [...(rec.sources || [])],
      },
      period: period || null,
      totals: null, byModel: [], byProvider: [], byMonth: [], grid: [], centers: [],
      notes: [line], sources: [...(rec.sources || [])], confidence: CONFIDENCE_LABEL,
    };
  }

  const primaryHost = rowPlans.find((p) => p.record.status === 'public' && p.hostRow);
  let regionMeta;
  if (regionCode) {
    if (primaryHost && primaryHost.hostRow) {
      regionMeta = regionMetaForArea(primaryHost.hostRow, rawData.modelEnergy);
    } else {
      const picked = pickProfileArea(engine.listAreas(), regionCode, preferredArea);
      regionMeta = picked ? regionMetaForArea(picked, rawData.modelEnergy) : defaultRegionMeta();
    }
  } else {
    regionMeta = defaultRegionMeta();
  }
  const res = engine.estimate(usage, { includeTraining: true });

  // ---- measured inputs ----
  const keyRows = list.filter((r) => r.source === 'key');
  const manualRows = list.filter((r) => r.source === 'manual');
  const inTok = list.reduce((s, r) => s + (r.inputTokens || 0), 0);
  const outTok = list.reduce((s, r) => s + (r.outputTokens || 0), 0);
  const reqRows = list.filter((r) => isNum(r.requests));
  const spendRows = list.filter((r) => isNum(r.spendUSD));
  const measuredTokens = keyRows.length > 0;

  // ---- totals (base units: kWh, L, g) ----
  const t = res.totals;
  const totals = {
    tokens: { in: inTok, out: outTok, measured: measuredTokens, entered: manualRows.length > 0 },
    requests: { value: reqRows.length ? reqRows.reduce((s, r) => s + r.requests, 0) : null, measured: reqRows.length > 0 },
    spend: { value: spendRows.length ? spendRows.reduce((s, r) => s + r.spendUSD, 0) : null, unit: 'USD', measured: spendRows.length > 0 },
    energy: { ...whToKwh(t.energyWh), unit: 'kWh' },
    water: {
      direct: mlToL(t.directWaterMl),
      indirect: mlToL(t.indirectWaterMl),
      total: { ...mlToL(t.totalWaterMl), unit: 'L' },
    },
    co2: { low: t.co2G.low, mid: t.co2G.mid, high: t.co2G.high, unit: 'g' },
    trainingShare: null,
    embodied: t.embodied ? { low: t.embodied.co2G.low, mid: t.embodied.co2G.mid, high: t.embodied.co2G.high, unit: 'g', water: mlToL(t.embodied.waterMl) } : null,
  };

  const entries = res.entries.map((e, i) => {
    const row = list[i] || {};
    const tokens = (row.inputTokens || 0) + (row.outputTokens || 0);
    return { e, row, tokens };
  });
  // Real source ids the engine used for these rows, in engine order.
  const sourceIds = [...new Set(res.entries.flatMap((e) => (Array.isArray(e.sources) ? e.sources : [])))];

  // training share: optional separate line
  const trainSum = entries.reduce((s, x) => s + (isNum(x.e.trainingWh) ? x.e.trainingWh : 0), 0);
  if (trainSum > 0) totals.trainingShare = { low: trainSum / 1000, mid: trainSum / 1000, high: trainSum / 1000, unit: 'kWh' };

  // ---- breakdowns ----
  function breakdown(keyFn, build) {
    const map = new Map();
    for (const x of entries) {
      const key = keyFn(x);
      let item = map.get(key);
      if (!item) {
        item = { ...build(x), tokens: 0, energy: zero(), water: zero(), co2: zero() };
        map.set(key, item);
      }
      item.tokens += x.tokens + (x.row.source === 'manual' ? 0 : 0);
      item.energy = add(item.energy, whToKwh(x.e.energyWh));
      item.water = add(item.water, mlToL(x.e.totalWaterMl));
      item.co2 = add(item.co2, x.e.co2G);
    }
    return [...map.values()].sort((a, b) => b.tokens - a.tokens);
  }

  const byModel = breakdown(
    (x) => `${x.e.channel}|${x.e.model}`,
    (x) => ({ provider: x.e.channel, model: x.e.model }),
  );
  const byProvider = breakdown(
    (x) => x.e.channel,
    (x) => ({ provider: x.e.channel }),
  );
  const byMonth = breakdown(
    (x) => (x.e.date ? String(x.e.date).slice(0, 7) : 'unknown'),
    (x) => ({ month: x.e.date ? String(x.e.date).slice(0, 7) : 'unknown' }),
  );

  // ---- location / area ----
  // A coordinate from the browser location or a dropped pin takes priority over the typed area.
  const hasCoords = isNum(context.lat) && isNum(context.lon);
  const areaId = context.area || null;
  const areaRow = areaId ? engine.getArea(areaId) : null;
  const areaObj = {
    id: areaRow ? areaRow.id : null,
    label: context.areaLabel || (areaRow ? areaRow.site : 'Unknown area'),
    lat: hasCoords ? context.lat : (areaRow && isNum(areaRow.lat) ? areaRow.lat : null),
    lon: hasCoords ? context.lon : (areaRow && isNum(areaRow.lon) ? areaRow.lon : null),
    source: context.locationSource || (hasCoords ? 'coordinate' : (areaRow ? 'area' : null)),
  };
  const areaLat = areaObj.lat;
  const areaLon = areaObj.lon;

  // ---- routing grid: one row per model x area x region(center) ----
  const gridMap = new Map();
  for (const x of entries) {
    const weight = x.tokens > 0 ? x.tokens : 1;
    for (const reg of x.e.regions) {
      const key = `${x.e.channel}|${x.e.model}|${reg.areaId}`;
      let g = gridMap.get(key);
      if (!g) {
        g = {
          model: x.e.model,
          provider: x.e.channel,
          area: areaObj,
          region: { id: reg.areaId, name: reg.name },
          center: { id: reg.areaId, name: reg.name, operator: reg.operator },
          _shareSum: 0, _weightSum: 0,
          share: 0,
          energy: zero(), water: zero(), co2: zero(),
          confidence: reg.confidence,
          _tokens: 0,
          _sourceIds: new Set(),
          _entries: new Set(),
          _host: reg.provider || null,
          _assumed: reg.mode === 'openrouter',
        };
        gridMap.set(key, g);
      }
      if (reg.mode === 'openrouter') g._assumed = true;
      g._shareSum += reg.share * weight;
      g._weightSum += weight;
      g._tokens += x.tokens * reg.share;
      g.energy = add(g.energy, whToKwh(scale(x.e.energyWh, reg.share)));
      g.water = add(g.water, mlToL(scale(x.e.totalWaterMl, reg.share)));
      g.co2 = add(g.co2, scale(x.e.co2G, reg.share));
      g.confidence = lowest(g.confidence, reg.confidence);
      for (const s of x.e.sources || []) g._sourceIds.add(s);
      g._entries.add(x.e);
    }
  }
  const grid = [...gridMap.values()].map((g) => {
    g.share = g._weightSum > 0 ? g._shareSum / g._weightSum : 0;
    return g;
  }).sort((a, b) => b.energy.mid - a.energy.mid);

  // ---- area metadata: site water/energy plus proxy/fallback labels per figure ----
  const areaMetaCache = new Map();
  const areaMeta = (id) => {
    if (!areaMetaCache.has(id)) {
      const row = engine.getArea(id) || null;
      const factors = areaFactorInfo(row);
      areaMetaCache.set(id, {
        row,
        factors,
        tags: factorTags(factors),
        siteWater: row && row.siteWater ? row.siteWater : null,
        siteEnergy: row && row.siteEnergy ? row.siteEnergy : null,
      });
    }
    return areaMetaCache.get(id);
  };

  // ---- centers: one per data center = one map pin ----
  const totalTokens = entries.reduce((s, x) => s + x.tokens, 0);
  const centerMap = new Map();
  for (const g of grid) {
    const id = g.center.id;
    const meta = areaMeta(id);
    const row = meta.row;
    let c = centerMap.get(id);
    if (!c) {
      c = {
        id,
        name: g.center.name,
        operator: g.center.operator,
        region: row && row.cloudRegion ? row.cloudRegion : (row && row.state ? row.state : ''),
        country: row ? row.country : '',
        lat: row && isNum(row.lat) ? row.lat : null,
        lon: row && isNum(row.lon) ? row.lon : null,
        areaLat, areaLon,
        areaLabel: areaObj.label,
        share: 0,
        confidence: g.confidence,
        tokens: { low: 0, mid: 0, high: 0 },
        energy: zero(), water: zero(), co2: zero(),
        perRequest: null,
        yearly: null,
        profile: {
          pue: meta.factors ? meta.factors.pue : null,
          wue: meta.factors ? meta.factors.wue : null,
          gridCarbon: meta.factors ? meta.factors.gridCarbonIntensity : null,
          gridWater: meta.factors ? meta.factors.gridWaterIntensity : null,
          waterStress: row && row.waterStress ? row.waterStress : null,
          waterStressSource: row && row.waterStressSource ? row.waterStressSource : null,
        },
        siteWater: meta.siteWater,
        siteEnergy: meta.siteEnergy,
        tags: meta.tags,
        paths: [],
        sources: [],
        _sourceIds: new Set(),
        _area: row || null,
      };
      centerMap.set(id, c);
    }
    c.energy = add(c.energy, g.energy);
    c.water = add(c.water, g.water);
    c.co2 = add(c.co2, g.co2);
    c.confidence = lowest(c.confidence, g.confidence);
    c.tokens.mid += g._tokens;
    for (const s of g._sourceIds) c._sourceIds.add(s);
    c.paths.push({
      model: g.model,
      area: areaObj,
      region: g.region,
      share: g.share,
      energy: g.energy,
      water: g.water,
      co2: g.co2,
      confidence: g.confidence,
    });
  }
  const centers = [...centerMap.values()].map((c) => {
    const confidenceGrade = c.confidence;
    c.tokens = { low: c.tokens.mid, mid: c.tokens.mid, high: c.tokens.mid };
    c.share = totalTokens > 0 ? c.tokens.mid / totalTokens : 0;
    c.paths = c.paths.map((p) => ({ ...p, confidence: CONFIDENCE_LABEL, confidenceGrade: p.confidence }));
    c.paths.sort((a, b) => b.co2.mid - a.co2.mid);
    const sourceIds = new Set(c._sourceIds);
    if (c.siteWater && c.siteWater.source) sourceIds.add(c.siteWater.source);
    if (c.siteEnergy && c.siteEnergy.source) sourceIds.add(c.siteEnergy.source);
    c.sources = [...sourceIds].map((sid) => {
      const s = engine.sources[sid];
      return { id: sid, label: s ? s.title : sid, publisher: s ? s.publisher : '', date: s ? s.date : '' };
    });
    c.confidence = CONFIDENCE_LABEL;
    c.confidenceGrade = confidenceGrade;
    delete c._sourceIds;
    delete c._area;
    return c;
  }).sort((a, b) => b.share - a.share);

  // strip private fields from grid rows
  const cleanGrid = grid.map((g) => {
    const meta = areaMeta(g.center.id);
    const routeProv = rawData && rawData.routingMap.providers ? rawData.routingMap.providers[g.provider] : null;
    const hostInfo = rawData && rawData.routingMap.providers && g._host ? rawData.routingMap.providers[g._host] : null;
    return {
      model: g.model, provider: g.provider, providerLabel: routeProv ? routeProv.label : g.provider,
      tokens: g._tokens,
      sourceIds: [...g._sourceIds],
      host: g._host && g._host !== g.provider ? g._host : null,
      hostLabel: g._host && g._host !== g.provider && hostInfo ? hostInfo.label : null,
      area: g.area, region: g.region, center: g.center,
      share: g.share, energy: g.energy, water: g.water, co2: g.co2,
      confidence: CONFIDENCE_LABEL, confidenceGrade: g.confidence,
      assumedShare: !!g._assumed,
      tags: meta.tags, siteWater: meta.siteWater, siteEnergy: meta.siteEnergy,
    };
  });

  const routingItems = [...itemMap.values()];
  const primaryRouting = routingItems[0] || null;
  const vendorAverage = routingItems.length > 0 && routingItems.every((i) => i.vendorAverage);
  const routingSources = [...new Set(routingItems.flatMap((i) => i.sources || []))];
  for (const sid of routingSources) if (!sourceIds.includes(sid)) sourceIds.push(sid);
  const routingResult = primaryRouting ? {
    status: primaryRouting.status,
    line: primaryRouting.line,
    pair: primaryRouting.pair,
    rangeLabel: vendorAverage ? VENDOR_AVERAGE_RANGE : null,
    vendorAverage,
    model: primaryRouting.model,
    modelName: primaryRouting.modelName,
    regionCode: primaryRouting.regionCode,
    regionName: primaryRouting.regionName,
    host: primaryRouting.areaId ? {
      areaId: primaryRouting.areaId, site: primaryRouting.site, operator: primaryRouting.operator,
      providers: primaryRouting.providers,
    } : null,
    nearest: null,
    items: routingItems,
    summary: routing.summary,
    sources: routingSources,
  } : null;

  return {
    period: period || null,
    totals,
    confidence: CONFIDENCE_LABEL,
    confidenceGrade: res.confidenceGrade || 'low',
    byModel,
    byProvider,
    byMonth,
    grid: cleanGrid,
    centers,
    areaUnknown: !areaRow && !hasCoords,
    area: areaObj,
    region: regionMeta,
    routing: routingResult,
    notes: (res.notes || []).filter((n) => !String(n).startsWith('Route forced for validation:')),
    sources: sourceIds,
    meta: {
      profileVersion: engine.meta && engine.meta.profile ? engine.meta.profile.version : null,
      providerMode: list.some((r) => !r.provider || String(r.provider).toLowerCase() === 'auto') ? 'auto' : 'selected',
      estimatedAt: new Date().toISOString(),
    },
  };
}

// ---- location resolution ----
// Both helpers call the engine's own functions (src/estimator.js). No local
// nearest-centre code lives in the UI.
export async function resolveLocation({ lat, lon, limit } = {}) {
  const engine = await loadEngine();
  const q = { lat: Number(lat), lon: Number(lon) };
  if (limit != null) q.limit = Number(limit);
  return engine.resolveLocation(q);
}

export async function resolveProviderLocation({ lat, lon, provider, model } = {}) {
  const engine = await loadEngine();
  const q = { lat: Number(lat), lon: Number(lon) };
  if (provider != null && provider !== '') q.provider = String(provider);
  if (model != null && model !== '') q.model = String(model);
  return engine.resolveProviderLocation(q);
}

export async function listAreas() {
  const engine = await loadEngine();
  return engine.listAreas();
}

export async function getSources() {
  const engine = await loadEngine();
  return engine.sources;
}

export async function getMeta() {
  const engine = await loadEngine();
  return engine.meta;
}

export async function getArea(id) {
  const engine = await loadEngine();
  return engine.getArea(id);
}

export async function regionProfile(code, areaId) {
  return regionMetaFor(code, areaId || null);
}
