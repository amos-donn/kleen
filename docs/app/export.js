// Pure export builders for one result. The saved result's own period, totals,
// models, providers and engine source ids go into both JSON and CSV.
import { CONFIDENCE_LABEL } from '../src/constants.js';
import { safeSet } from '../src/storage-safe.js';
const uniq = (list) => [...new Set((list || []).filter(Boolean))];

// The last export file stays available for 30 days after a downgrade that locks exports.
export const LAST_EXPORT_KEY = 'kleen.lastexport.v1';
export function loadLastExport() {
  try {
    const raw = JSON.parse(localStorage.getItem(LAST_EXPORT_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return null;
    if (typeof raw.name !== 'string' || typeof raw.text !== 'string') return null;
    return raw;
  } catch (e) { return null; }
}
export function saveLastExport(file) {
  if (!file || typeof file.name !== 'string' || typeof file.text !== 'string') return false;
  if (file.text.length > 4000000) return false;
  return safeSet('local', LAST_EXPORT_KEY, JSON.stringify({ ...file, at: file.at || new Date().toISOString() }));
}

function exportRegion(result) {
  const r = result && result.region;
  if (r && r.mode === 'selected') {
    return {
      mode: 'selected', code: r.code || null, name: r.name || null, areaId: r.areaId || null,
      site: r.site || null, operator: r.operator || null, cloudRegion: r.cloudRegion || null,
      profileType: r.profileType || null, ownProfile: r.ownProfile === true, fallback: r.fallback || null,
      line: r.line || null,
    };
  }
  return {
    mode: 'default', code: null, name: 'Default', areaId: null, site: null, operator: null,
    cloudRegion: null, profileType: 'default', ownProfile: null, fallback: null,
    line: 'No region selected. Kleen uses the default provider routing split.',
  };
}

function csvField(v) {
  const s = v == null ? '' : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function exportFileName(ctx, ext) {
  const range = (ctx && ctx.range) || {};
  const from = range.from || 'period';
  const to = range.to || 'period';
  return `kleen-export-${from}-to-${to}.${ext}`;
}

export function exportSources(result) {
  const rt = result && result.routing;
  const routingSrc = rt ? [
    ...(Array.isArray(rt.sources) ? rt.sources : []),
    ...((rt.items || []).flatMap((i) => (Array.isArray(i.sources) ? i.sources : []))),
  ] : [];
  if (result && Array.isArray(result.sources) && result.sources.length) return uniq([...result.sources, ...routingSrc]);
  return uniq([
    ...(((result && result.centers) || []).flatMap((c) => (c.sources || []).map((s) => (typeof s === 'string' ? s : s && s.id)))),
    ...routingSrc,
  ]);
}

function exportRouting(result) {
  const rt = result && result.routing;
  if (!rt || typeof rt !== 'object') return null;
  const items = (Array.isArray(rt.items) ? rt.items : []).map((i) => ({
    model: i.model || null,
    modelName: i.modelName || null,
    status: i.status || null,
    line: i.line || '',
    pair: i.pair || '',
    rangeLabel: i.rangeLabel || null,
    vendorAverage: i.vendorAverage === true,
    hosted: i.hosted === true ? true : (i.hosted === false ? false : null),
    providers: Array.isArray(i.providers) ? i.providers : [],
    regionCodes: Array.isArray(i.regionCodes) ? i.regionCodes : [],
    areaId: i.areaId || null,
    site: i.site || null,
    operator: i.operator || null,
    sources: Array.isArray(i.sources) ? i.sources : [],
  }));
  return {
    status: rt.status || null,
    line: rt.line || '',
    pair: rt.pair || '',
    rangeLabel: rt.rangeLabel || null,
    vendorAverage: rt.vendorAverage === true,
    model: rt.model || null,
    modelName: rt.modelName || null,
    regionCode: rt.regionCode || null,
    regionName: rt.regionName || null,
    host: rt.host || null,
    nearest: rt.nearest || null,
    items,
    summary: rt.summary || null,
    sources: uniq([...(Array.isArray(rt.sources) ? rt.sources : []), ...items.flatMap((i) => i.sources || [])]),
  };
}

function routingItemFor(routing, modelId) {
  if (!routing || !Array.isArray(routing.items)) return null;
  return routing.items.find((i) => i.model === modelId || i.modelName === modelId) || routing.items[0] || null;
}

export function buildExportJson(ctx) {
  const r = ctx.result;
  const range = ctx.range || (r.period || {});
  const routing = exportRouting(r);
  const byModel = (r.byModel || []).map((m) => {
    const ri = routingItemFor(routing, m.model);
    return {
      model: m.model,
      provider: m.provider,
      confidence: CONFIDENCE_LABEL,
      tokens: m.tokens,
      energy: { ...m.energy, unit: 'kWh' },
      water: { ...m.water, unit: 'L' },
      co2: { ...m.co2, unit: 'g' },
      routingLine: ri ? ri.line : null,
      modelRegionPair: ri ? ri.pair : null,
      routingStatus: ri ? ri.status : null,
      vendorAverage: ri ? ri.vendorAverage === true : false,
    };
  });
  const providers = uniq(byModel.map((m) => m.provider));
  const sources = exportSources(r);
  const area = r.area && r.area.label ? { area: r.area.label } : null;
  const region = exportRegion(r);
  const rawTotals = r.totals || {};
  const totalsOut = {
    ...rawTotals,
    ...(rawTotals.energy ? { energy: { ...rawTotals.energy, unit: 'kWh' } } : {}),
    ...(rawTotals.water ? {
      water: {
        ...rawTotals.water,
        ...(rawTotals.water.direct ? { direct: { ...rawTotals.water.direct, unit: 'L' } } : {}),
        ...(rawTotals.water.indirect ? { indirect: { ...rawTotals.water.indirect, unit: 'L' } } : {}),
        ...(rawTotals.water.total ? { total: { ...rawTotals.water.total, unit: 'L' } } : {}),
      },
    } : {}),
    ...(rawTotals.co2 ? { co2: { ...rawTotals.co2, unit: 'g' } } : {}),
  };
  return {
    generator: 'Kleen',
    exportedAt: new Date().toISOString(),
    savedResultId: ctx.savedId || null,
    confidence: CONFIDENCE_LABEL,
    confidenceBasis: 'factor-based estimate',
    period: { from: range.from || null, to: range.to || null, daysCovered: ctx.daysCovered == null ? null : ctx.daysCovered },
    location: area,
    region,
    routing,
    modelRoutingLine: routing ? routing.line : null,
    modelRegionPair: routing ? routing.pair : null,
    providerMode: (r.meta && r.meta.providerMode) || 'selected',
    providers,
    models: byModel,
    sources,
    totals: totalsOut,
    byModel,
    byProvider: r.byProvider || [],
    byMonth: r.byMonth || [],
    routingGrid: (r.grid || []).map((g) => {
      const { confidenceGrade, ...row } = g;
      return {
        ...row,
        confidence: CONFIDENCE_LABEL,
        tokens: g.tokens == null ? null : g.tokens,
        sourceIds: Array.isArray(g.sourceIds) ? g.sourceIds : [],
        energy: { ...g.energy, unit: 'kWh' },
        water: { ...g.water, unit: 'L' },
        co2: { ...g.co2, unit: 'g' },
      };
    }),
    centers: (r.centers || []).map((c) => {
      const { confidenceGrade, paths, ...rest } = c;
      return {
        ...rest,
        confidence: CONFIDENCE_LABEL,
        paths: (paths || []).map((p) => {
          const { confidenceGrade: pathGrade, ...path } = p;
          return { ...path, confidence: CONFIDENCE_LABEL };
        }),
      };
    }),
    notes: r.notes || [],
    meta: r.meta || null,
  };
}

export function buildExportCsv(ctx) {
  const r = ctx.result;
  const t = r.totals || {};
  const inTotal = (t.tokens && t.tokens.in) || 0;
  const outTotal = (t.tokens && t.tokens.out) || 0;
  const header = [
    'model', 'provider', 'host', 'user_area', 'region', 'data_center', 'share', 'confidence',
    'input_tokens', 'output_tokens', 'tokens', 'sources',
    'energy_unit', 'energy_low_kwh', 'energy_mid_kwh', 'energy_high_kwh',
    'water_unit', 'water_low_l', 'water_mid_l', 'water_high_l',
    'co2_unit', 'co2_low_g', 'co2_mid_g', 'co2_high_g',
    'estimate_region_code', 'estimate_region_name', 'estimate_region_site', 'estimate_region_profile_type', 'estimate_region_profile_line',
    'model_routing_line', 'model_region_pair', 'routing_status', 'routing_range_label', 'routing_source_ids',
  ];
  const region = exportRegion(r);
  const routing = exportRouting(r);
  const regionCols = region.mode === 'selected'
    ? [region.code, region.name, region.site || '', region.profileType || '', region.line || '']
    : ['default', 'Default', 'provider routing split', 'default', region.line];
  const lines = [header.join(',')];
  for (const g of (r.grid || [])) {
    const share = Number(g.share) || 0;
    const inTok = Math.round(inTotal * share);
    const outTok = Math.round(outTotal * share);
    const tokens = g.tokens == null ? inTok + outTok : Math.round(g.tokens);
    const row = [
      g.model, g.provider, g.host || '', g.area ? g.area.label : '', g.region ? g.region.name : '', g.center ? g.center.name : '',
      Number(share.toFixed(6)), CONFIDENCE_LABEL,
      inTok, outTok, tokens, (g.sourceIds || []).join(' '),
      'kWh', Number((g.energy.low).toPrecision(8)), Number((g.energy.mid).toPrecision(8)), Number((g.energy.high).toPrecision(8)),
      'L', Number((g.water.low).toPrecision(8)), Number((g.water.mid).toPrecision(8)), Number((g.water.high).toPrecision(8)),
      'g', Number((g.co2.low).toPrecision(8)), Number((g.co2.mid).toPrecision(8)), Number((g.co2.high).toPrecision(8)),
      ...regionCols,
      ...(() => {
        const ri = routingItemFor(routing, g.model);
        return [
          ri ? ri.line : '',
          ri ? ri.pair : '',
          ri ? (ri.status || '') : (routing ? (routing.status || '') : ''),
          ri ? (ri.rangeLabel || '') : (routing ? (routing.rangeLabel || '') : ''),
          ri ? (ri.sources || []).join(' ') : (routing ? (routing.sources || []).join(' ') : ''),
        ];
      })(),
    ];
    lines.push(row.map(csvField).join(','));
  }
  return lines.join('\r\n') + '\r\n';
}
