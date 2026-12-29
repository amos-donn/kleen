// Model hosting and region routing for the picker and the engine.
// Facts come from data/routing-map.json (direct model routes and provider areas)
// and data/area-profile.json (area rows with a public operator and site).
// OpenRouter routes are dynamic (host and region change per request), so they do
// not count as published hosting. No hosting fact lives only in this file.
import { MODEL_CATALOG, CUSTOM_MODEL, findModel, modelDisplayName } from './models.js';

export const ROUTING_UNKNOWN_LINE = 'Routing is unknown for this model.';
export const UNPUBLISHED_LINE = ROUTING_UNKNOWN_LINE;
export const CUSTOM_LINE = 'No vendor hosting; estimate uses your entered rate.';
export const VENDOR_AVERAGE_RANGE = 'Vendor-average range';

// Catalog model to model-energy / routing family. check-sources verifies this
// map against model-energy.json and routing-map.json.
export const MODEL_ROUTE_FAMILY = {
  'gpt-6.3-astra': 'openai',
  'gpt-6.2-sol': 'openai',
  'gpt-6.1-terra': 'openai',
  'gpt-6-luna': 'openai',
  'gpt-5': 'openai',
  'gpt-5-mini': 'openai',
  'gpt-oss-120b': 'openai-oss',
  'claude-opus-5.5': 'anthropic',
  'claude-sonnet-5.5': 'anthropic',
  'claude-haiku-5.5': 'anthropic',
  'claude-fable-5': 'anthropic',
  'gemini-4-neon': 'google',
  'gemini-3.8-flash': 'google',
  'grok-4': 'xai',
  'llama-4-maverick': 'meta',
  'llama-4-scout': 'meta',
  'mistral-large-4': 'mistral',
  'mistral-small-4': 'mistral',
  'deepseek-v4-pro': 'deepseek',
  'qwen3.5-max': 'alibaba',
  'qwen3-coder': 'alibaba',
  'kimi-k2': 'kimi',
  'glm-5': 'glm',
  'minimax-m2': 'minimax',
};

const VENDOR_BY_GROUP = {
  openai: 'OpenAI', anthropic: 'Anthropic', google: 'Google', xai: 'xAI', meta: 'Meta',
  mistral: 'Mistral AI', deepseek: 'DeepSeek', alibaba: 'Alibaba Cloud', other: 'Other',
};

const CONF_RANK = { low: 0, medium: 1, high: 2 };

function normalizeRows(areaProfile) {
  if (!areaProfile) return [];
  if (Array.isArray(areaProfile)) return areaProfile.filter((r) => r && typeof r === 'object');
  const cols = Array.isArray(areaProfile.areaColumns) ? areaProfile.areaColumns : [];
  return (areaProfile.areas || []).map((row) => {
    if (!Array.isArray(row)) return row;
    const o = {};
    for (let i = 0; i < cols.length; i++) if (row[i] !== null && row[i] !== undefined) o[cols[i]] = row[i];
    return o;
  }).filter((r) => r && typeof r === 'object');
}

const ownFig = (f) => !!(f && typeof f === 'object' && !f.proxy);

// Same ranking as the selected-region profile chooser: one row per country,
// own PUE/WUE first, then filled figures, confidence, and area id.
export function profileScore(r) {
  const p = r && r.pue, w = r && r.wue;
  const ownP = ownFig(p), ownW = ownFig(w);
  const present = [p, w, r && r.gridCarbonIntensity, r && r.gridWaterIntensity].filter(Boolean).length;
  const ownOther = (ownFig(r && r.gridCarbonIntensity) ? 1 : 0) + (ownFig(r && r.gridWaterIntensity) ? 1 : 0);
  return [ownP && ownW ? 1 : 0, ownP || ownW ? 1 : 0, present, ownOther, CONF_RANK[r && r.confidence] || 0, ownP ? 1 : 0, ownW ? 1 : 0];
}

export function pickProfileRow(rows, preferredId) {
  const list = (rows || []).slice();
  if (preferredId) {
    const pref = list.find((r) => r.id === preferredId);
    if (pref) return pref;
  }
  return list.sort((a, b) => {
    const sa = profileScore(a), sb = profileScore(b);
    for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return sb[i] - sa[i];
    return String(a.id).localeCompare(String(b.id));
  })[0] || null;
}

const cleanLabel = (label) => String(label || '').split(' (')[0].trim();
const regionDisplayName = (row, code) => {
  const name = row && row.country ? row.country : code;
  return String(code || '').toUpperCase() === 'HK' ? 'Hong Kong' : (name || code || '');
};
const isIdentified = (row) => !!(row && row.id && row.countryCode && row.kind !== 'anchor'
  && !/unidentified/i.test(String(row.operator || '')) && !/-fallback$/.test(String(row.id)));

function haversineKm(a, b) {
  if (!a || !b || !Number.isFinite(a.lat) || !Number.isFinite(a.lon) || !Number.isFinite(b.lat) || !Number.isFinite(b.lon)) return Infinity;
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const la1 = a.lat * rad, la2 = b.lat * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function createModelRouting({ areaProfile, routingMap } = {}) {
  const rows = normalizeRows(areaProfile);
  const byId = new Map(rows.map((r) => [r.id, r]));
  const sourcedByModel = new Map((Array.isArray(routingMap && routingMap.sourcedRouting) ? routingMap.sourcedRouting : []).map((r) => [r.model, r]));
  const coveredCodes = new Set(rows.filter((r) => r.kind !== 'anchor' && r.countryCode).map((r) => r.countryCode));
  const familyCache = new Map();
  const familyBase = { routingMap: routingMap || {}, providers: (routingMap && routingMap.providers) || {} };

  function regionName(code) {
    const c = String(code || '').trim().toUpperCase();
    if (!c) return 'Default';
    const row = rows.find((r) => r.kind !== 'anchor' && r.countryCode === c);
    return regionDisplayName(row, c);
  }

  function genericRowsFor(code) {
    const c = String(code || '').trim().toUpperCase();
    return rows.filter((r) => r.kind !== 'anchor' && r.countryCode === c);
  }

  function genericArea(code, preferredId) {
    return pickProfileRow(genericRowsFor(code), preferredId);
  }

  function buildFamily(family) {
    if (familyCache.has(family)) return familyCache.get(family);
    const modelRouting = Array.isArray(familyBase.routingMap.modelRouting) ? familyBase.routingMap.modelRouting : [];
    const fr = modelRouting.find((r) => r.family === family) || null;
    const routes = fr && Array.isArray(fr.routes) ? fr.routes : (familyBase.routingMap.defaultRoute || []);
    const direct = routes.filter((r) => r.mode === 'direct');
    const areaProviders = new Map();
    const sources = new Set();
    const publicProviders = new Map();

    for (const rt of direct) {
      const p = rt.provider;
      const prov = familyBase.providers[p] || {};
      if (rt.source) sources.add(rt.source);
      if (prov.source) sources.add(prov.source);
      let contributed = false;
      for (const a of (prov.areas || [])) {
        const row = byId.get(a.areaId);
        if (!isIdentified(row) || !coveredCodes.has(row.countryCode)) continue;
        contributed = true;
        if (!areaProviders.has(row.id)) areaProviders.set(row.id, new Set());
        areaProviders.get(row.id).add(p);
      }
      if (contributed) publicProviders.set(p, cleanLabel(prov.label || p));
    }

    let status = areaProviders.size ? 'public' : 'unpublished';
    const providers = [];
    if (status === 'public') {
      for (const [id, label] of publicProviders) providers.push({ id, label });
    } else {
      const seen = new Set();
      for (const rt of routes) {
        const p = rt.provider;
        const prov = familyBase.providers[p] || {};
        if (rt.source) sources.add(rt.source);
        if (prov.source) sources.add(prov.source);
        if (seen.has(p)) continue;
        seen.add(p);
        providers.push({ id: p, label: cleanLabel(prov.label || p) });
      }
    }
    providers.sort((a, b) => String(a.id).localeCompare(String(b.id)));
    if (fr && fr.routingRules && Array.isArray(fr.routingRules.sources)) {
      for (const sid of fr.routingRules.sources) sources.add(sid);
    }

    let regions = [];
    const regionByCode = new Map();
    if (status === 'public') {
      const grouped = new Map();
      for (const areaId of areaProviders.keys()) {
        const row = byId.get(areaId);
        if (!row) continue;
        const code = row.countryCode;
        if (!grouped.has(code)) grouped.set(code, []);
        grouped.get(code).push(row);
      }
      for (const [code, list] of grouped) {
        const sortedRows = list.slice().sort((a, b) => {
          const sa = profileScore(a), sb = profileScore(b);
          for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return sb[i] - sa[i];
          return String(a.id).localeCompare(String(b.id));
        });
        const region = {
          code,
          name: regionDisplayName(sortedRows[0], code),
          rows: sortedRows,
          providers: [...new Set(sortedRows.flatMap((r) => [...(areaProviders.get(r.id) || [])]))].sort(),
        };
        regions.push(region);
        regionByCode.set(code, region);
      }
      regions.sort((a, b) => a.name.localeCompare(b.name) || a.code.localeCompare(b.code));
    }

    const base = {
      family,
      status,
      providers,
      areaIds: [...areaProviders.keys()].sort(),
      sources: [...sources].sort(),
      sourcesSet: sources,
      regions: status === 'public' ? regions : [],
      regionByCode: status === 'public' ? regionByCode : new Map(),
      regionCount: status === 'public' ? regions.length : 0,
      ownStatus: status,
    };
    familyCache.set(family, base);
    return base;
  }

  function recordFor(modelId) {
    const m = findModel(modelId);
    if (m && m.id === CUSTOM_MODEL.id) {
      return {
        modelId: m.id, modelName: m.name, groupLabel: m.groupLabel, vendor: 'Custom', family: 'custom',
        status: 'custom', providers: [], areaIds: [], sources: [], regions: [], regionByCode: new Map(), regionCount: 0,
        hostKnown: null, hostProvider: null, endpoint: null, sourceUrl: null, sourceNote: null,
      };
    }
    if (!m) return recordForFamily(familyForUnknown(modelId), modelId, modelId);
    const fam = MODEL_ROUTE_FAMILY[m.id] || 'generic';
    const base = buildFamily(fam);
    const src = sourcedByModel.get(m.id) || null;
    const hostKnown = src ? src.hostKnown === 'yes' : base.status === 'public';
    const rec = {
      ...base,
      modelId: m.id, modelName: m.name, groupLabel: m.groupLabel,
      vendor: VENDOR_BY_GROUP[m.groupId] || m.groupLabel || 'Vendor',
      hostKnown, hostProvider: hostKnown && src ? src.provider : null,
      vendorProvider: src ? src.provider : null,
      endpoint: src ? src.endpoint : null, sourceUrl: src ? src.sourceUrl : null, sourceNote: src ? src.note : null,
    };
    if (src && src.hostKnown === 'no') {
      return { ...rec, status: 'unpublished', regions: [], regionByCode: new Map(), regionCount: 0, ownStatus: 'unknown' };
    }
    return rec;
  }

  function familyForUnknown(modelId) {
    return 'generic';
  }

  function recordForFamily(family, modelId, displayName) {
    const fam = family || 'generic';
    const base = buildFamily(fam);
    const m = modelId && findModel(modelId);
    if (m) return recordFor(modelId);
    return {
      ...base,
      modelId: modelId || 'unknown',
      modelName: displayName || modelDisplayName(modelId) || modelId || 'Unknown model',
      groupLabel: 'Other',
      vendor: 'Vendor',
    };
  }

  function nearestRegion(record, fromCode) {
    if (!record || record.status !== 'public' || !record.regionCount) return null;
    const fromRow = genericArea(fromCode) || rows.find((r) => r.countryCode === String(fromCode || '').toUpperCase() && r.kind !== 'anchor') || null;
    let best = null;
    for (const region of record.regions) {
      const row = region.rows[0];
      const distanceKm = haversineKm(fromRow, row);
      const cand = { code: region.code, name: region.name, areaId: row.id, site: row.site || '', operator: row.operator || '', distanceKm: Number.isFinite(distanceKm) ? Math.round(distanceKm) : null };
      if (!best) { best = cand; continue; }
      if (cand.distanceKm == null) continue;
      if (best.distanceKm == null || cand.distanceKm < best.distanceKm || (cand.distanceKm === best.distanceKm && cand.name.localeCompare(best.name) < 0)) best = cand;
    }
    return best;
  }

  function hostingArea(record, code, preferredAreaId) {
    if (!record || record.status !== 'public') return null;
    const region = record.regionByCode.get(String(code || '').toUpperCase());
    if (!region || !region.rows.length) return null;
    if (preferredAreaId) {
      const pref = region.rows.find((r) => r.id === preferredAreaId);
      if (pref) return pref;
    }
    return region.rows[0];
  }

  function describe(record, regionCode) {
    const code = String(regionCode || '').trim().toUpperCase();
    const name = code ? regionName(code) : 'Default';
    const base = { regionCode: code || null, regionName: name, pair: `Model: ${record.modelName} · Region: ${name}` };
    if (record.status === 'custom') {
      return { ...base, status: 'custom', line: CUSTOM_LINE, hosted: null, nearest: null, vendorAverage: false, rangeLabel: null, regionCount: 0, providers: [], sources: record.sources };
    }
    if (record.status !== 'public') {
      return { ...base, status: 'unpublished', line: ROUTING_UNKNOWN_LINE, hosted: null, nearest: null, vendorAverage: true, rangeLabel: VENDOR_AVERAGE_RANGE, regionCount: 0, hostKnown: false, hostProvider: null, providers: record.providers.map((p) => p.label), sources: record.sources };
    }
    const N = record.regionCount;
    const plural = N === 1 ? 'region' : 'regions';
    const host = record.hostProvider || null;
    if (code) {
      const region = record.regionByCode.get(code);
      if (region) {
        const line = host ? `Host: ${host} · using your region: ${name}` : `Served in ${N} ${plural}; using your region: ${name}`;
        return { ...base, status: 'public', line, hosted: true, nearest: null, vendorAverage: false, rangeLabel: null, regionCount: N, hostKnown: true, hostProvider: host, providers: record.providers.map((p) => p.label), sources: record.sources, areaId: null };
      }
      const nearest = nearestRegion(record, code);
      const nearestName = nearest ? nearest.name : 'none';
      const line = host ? `Host: ${host} · not served in ${name}; nearest: ${nearestName}` : `Not served in ${name}; nearest: ${nearestName}`;
      return { ...base, status: 'public', line, hosted: false, nearest, vendorAverage: false, rangeLabel: null, regionCount: N, hostKnown: true, hostProvider: host, providers: record.providers.map((p) => p.label), sources: record.sources };
    }
    let line;
    if (host) line = `Host: ${host} · served in ${N} ${plural}`;
    else if (record.providers.length === 1) line = `Served in ${N} ${plural} by ${record.providers[0].label}`;
    else line = `Served in ${N} ${plural} by ${record.vendor && record.vendor !== 'Other' ? record.vendor : (record.providers[0] ? record.providers[0].label : 'partners')} and partners`;
    return { ...base, status: 'public', line, hosted: null, nearest: null, vendorAverage: false, rangeLabel: null, regionCount: N, hostKnown: true, hostProvider: host, providers: record.providers.map((p) => p.label), sources: record.sources };
  }

  function modelForId(modelId) {
    return recordFor(modelId);
  }

  const records = MODEL_CATALOG.map((m) => recordFor(m.id));
  const byModel = Object.fromEntries(records.map((r) => [r.modelId, r]));
  const summary = {
    total: MODEL_CATALOG.length,
    public: records.filter((r) => r.status === 'public').length,
    unpublished: records.filter((r) => r.status === 'unpublished').length,
    unknown: records.filter((r) => r.status !== 'public' && r.status !== 'custom').length,
    unpublishedModels: records.filter((r) => r.status === 'unpublished').map((r) => r.modelName),
  };

  return {
    rows, byId, coveredCodes, records, byModel, summary,
    regionName, genericArea, recordFor, recordForFamily, modelForId,
    nearestRegion, hostingArea, describe, family: buildFamily,
  };
}

// Inbox and copy helper: routing line plus model-region pair from one result.
export function routingCopyText(result) {
  const r = result && result.routing;
  if (!r) return '';
  const parts = [];
  if (r.pair) parts.push(/[.!?]$/.test(r.pair) ? r.pair : `${r.pair}.`);
  if (r.line) parts.push(`Model routing: ${/[.!?]$/.test(r.line) ? r.line : `${r.line}.`}`);
  return parts.join(' ');
}

