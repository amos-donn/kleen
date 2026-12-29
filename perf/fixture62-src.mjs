// Pass 62 test/screenshot fixture source. Not shipped in site/ or docs/.
// Four manual usage rows, each estimated in its own country, are merged into
// one saved result for the Regions route. Live default data stays unchanged.
export const FIXTURE_RECORD_ID = 'r-fixture62-four';
export const FIXTURE_RANGE = { from: '2026-11-28', to: '2026-12-27' };
export const FIXTURE_ROWS = [
  { id: 'p62-nl', region: 'NL', provider: 'anthropic', model: 'claude-sonnet-5.5', day: '2026-12-15', inputTokens: 1000000, outputTokens: 400000, source: 'manual' },
  { id: 'p62-us', region: 'US', provider: 'anthropic', model: 'claude-sonnet-5.5', day: '2026-12-15', inputTokens: 2600000, outputTokens: 1100000, source: 'manual' },
  { id: 'p62-jp', region: 'JP', provider: 'anthropic', model: 'claude-sonnet-5.5', day: '2026-12-15', inputTokens: 1500000, outputTokens: 600000, source: 'manual' },
  { id: 'p62-br', region: 'BR', provider: 'anthropic', model: 'claude-sonnet-5.5', day: '2026-12-15', inputTokens: 700000, outputTokens: 300000, source: 'manual' },
];

const zero = () => ({ low: 0, mid: 0, high: 0 });
const addR = (a, b) => ({ low: a.low + b.low, mid: a.mid + b.mid, high: a.high + b.high });

export async function buildFourRegionRecord(engine) {
  const results = [];
  for (const spec of FIXTURE_ROWS) {
    const row = { ...spec };
    delete row.region;
    delete row.id;
    const r = await engine.estimate({ rows: [row], period: FIXTURE_RANGE, context: { region: spec.region } });
    if (r.unavailable || !r.centers || !r.centers.length) {
      throw new Error(`Pass 62 fixture estimate failed for ${spec.region}: ${r.line || 'no centers'}`);
    }
    results.push(r);
  }
  const merged = JSON.parse(JSON.stringify(results[0]));
  merged.period = FIXTURE_RANGE;
  merged.totals = {
    tokens: {
      in: results.reduce((s, r) => s + r.totals.tokens.in, 0),
      out: results.reduce((s, r) => s + r.totals.tokens.out, 0),
      measured: false,
      entered: true,
    },
    requests: { value: null, measured: false },
    spend: { value: null, unit: 'USD', measured: false },
    energy: results.reduce((a, r) => addR(a, r.totals.energy), zero()),
    water: mergeWater(results),
    co2: results.reduce((a, r) => addR(a, r.totals.co2), zero()),
    trainingShare: null,
    embodied: null,
  };
  merged.totals.energy.unit = 'kWh';
  merged.totals.co2.unit = 'g';
  merged.byModel = [];
  merged.byProvider = [];
  merged.byMonth = [];
  merged.grid = [];
  merged.centers = [];
  merged.sources = [...new Set(results.flatMap((r) => r.sources || []))];
  merged.notes = [...new Set(results.flatMap((r) => r.notes || []))];
  merged.routing = {
    ...results[0].routing,
    items: results.flatMap((r) => (r.routing && r.routing.items) || []),
    sources: [...new Set(results.flatMap((r) => (r.routing && r.routing.sources) || []))],
  };
  merged.routing.line = results.map((r) => r.routing && r.routing.line).filter(Boolean).join(' ');
  merged.routing.pair = 'Historical period · four regions';
  for (const r of results) {
    merged.byModel.push(...(r.byModel || []));
    merged.byProvider.push(...(r.byProvider || []));
    merged.byMonth.push(...(r.byMonth || []));
    merged.grid.push(...(r.grid || []));
    merged.centers.push(...(r.centers || []));
  }
  const totalTokens = merged.totals.tokens.in + merged.totals.tokens.out;
  for (const c of merged.centers) c.share = totalTokens > 0 ? c.tokens.mid / totalTokens : 0;
  merged.centers.sort((a, b) => b.share - a.share);
  if (merged.meta) merged.meta = { ...merged.meta, estimatedAt: '2026-12-27T10:00:00.000Z' };
  return {
    id: FIXTURE_RECORD_ID,
    savedAt: '2026-12-27T10:00:00.000Z',
    day: '2026-12-27',
    range: FIXTURE_RANGE,
    period: { from: FIXTURE_RANGE.from, to: FIXTURE_RANGE.to, daysCovered: 30 },
    daysCovered: 30,
    rowCount: FIXTURE_ROWS.length,
    models: [...new Set(results.flatMap((r) => (r.byModel || []).map((m) => m.model)))],
    tokens: { in: merged.totals.tokens.in, out: merged.totals.tokens.out, total: totalTokens },
    energy: { ...merged.totals.energy },
    water: { ...merged.totals.water.total },
    co2: { ...merged.totals.co2 },
    region: merged.region || null,
    routing: merged.routing || null,
    sources: [...merged.sources],
    result: merged,
    fingerprint: 'fixture62-four-regions',
  };
}

function mergeWater(results) {
  const out = { direct: zero(), indirect: zero(), total: zero() };
  for (const r of results) {
    out.direct = addR(out.direct, r.totals.water.direct);
    out.indirect = addR(out.indirect, r.totals.water.indirect);
    out.total = addR(out.total, r.totals.water.total);
  }
  out.total.unit = 'L';
  out.direct.unit = 'L';
  out.indirect.unit = 'L';
  return out;
}
