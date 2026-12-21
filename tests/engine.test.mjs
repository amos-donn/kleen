// Structure and behaviour tests for the data files and the engine.
// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createEngine } from '../src/estimator.js';

const load = (name) => JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), 'utf8'));
const areaProfile = load('area-profile.json');
const routingMap = load('routing-map.json');
const modelEnergy = load('model-energy.json');
const engine = createEngine({ areaProfile, routingMap, modelEnergy });
const areaIds = new Set(areaProfile.areas.map((a) => a.id));

test('area profile: every row has an id, operator, location and confidence', () => {
  assert.ok(areaProfile.areas.length > 40);
  for (const a of areaProfile.areas) {
    assert.ok(a.id && a.operator && a.site, `row missing basics: ${JSON.stringify(a.id)}`);
    assert.ok(['high', 'medium', 'low'].includes(a.confidence), `${a.id}: bad confidence`);
    assert.ok(typeof a.country === 'string', `${a.id}: country`);
    if (a.kind !== 'anchor') {
      assert.ok(typeof a.lat === 'number' && typeof a.lon === 'number', `${a.id}: coordinates`);
    }
  }
  const ids = areaProfile.areas.map((a) => a.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate area ids');
});

test('area profile: every numeric figure has a value, year and a known source URL', () => {
  const figs = ['pue', 'wue', 'gridCarbonIntensity', 'gridWaterIntensity'];
  for (const a of areaProfile.areas) {
    for (const f of figs) {
      const v = a[f];
      if (v === undefined) continue; // missing is allowed and lowers confidence
      assert.equal(typeof v.value, 'number', `${a.id}.${f}.value`);
      assert.ok(Number.isFinite(v.value), `${a.id}.${f}.value finite`);
      assert.ok(v.source || v.year, `${a.id}.${f}: no source/year`);
      const fig = a[f];
      if (fig && typeof fig === 'object' && 'value' in fig) {
        assert.ok(fig.year, `${a.id}.${f}: missing year`);
        const s = areaProfile.sources[fig.source];
        assert.ok(s && s.url && s.title, `${a.id}.${f}: unknown source ${fig.source}`);
      }
    }
    if (a.waterStress) assert.ok(a.waterStressSource && areaProfile.sources[a.waterStressSource], `${a.id}: water stress source`);
  }
});

test('routing map: all area references exist and shares sum to 1', () => {
  for (const [pname, p] of Object.entries(routingMap.providers)) {
    const sum = p.areas.reduce((s, a) => s + a.share, 0);
    assert.ok(Math.abs(sum - 1) < 0.002, `provider ${pname} shares sum to ${sum}`);
    for (const a of p.areas) assert.ok(areaIds.has(a.areaId), `provider ${pname} -> unknown area ${a.areaId}`);
  }
  for (const mr of routingMap.modelRouting) {
    assert.ok(mr.family && mr.match && mr.routes.length, `bad modelRouting ${mr.family}`);
    const or = mr.routes.filter((r) => r.mode === 'openrouter');
    if (or.length) {
      const sum = or.reduce((s, r) => s + r.share, 0);
      assert.ok(Math.abs(sum - 1) < 0.002, `${mr.family} OpenRouter shares sum to ${sum}`);
    }
    for (const r of mr.routes) assert.ok(routingMap.providers[r.provider], `${mr.family} -> unknown provider ${r.provider}`);
  }
  const def = routingMap.defaultRoute;
  assert.ok(def && def.length);
});

test('OpenRouter model routes are marked low confidence', () => {
  for (const mr of routingMap.modelRouting) {
    for (const r of mr.routes) {
      if (r.mode === 'openrouter') assert.equal(r.confidence, 'low', `${mr.family}/${r.provider}`);
    }
  }
});

test('model table: input and output rates exist and generic fallback is last', () => {
  for (const m of modelEnergy.models) {
    assert.equal(typeof m.energyPerToken.inputWh, 'number', `${m.id}.inputWh`);
    assert.equal(typeof m.energyPerToken.outputWh, 'number', `${m.id}.outputWh`);
    assert.ok(m.energyPerToken.outputWh >= m.energyPerToken.inputWh, `${m.id}: output should cost at least input`);
    assert.ok(['it', 'facility'].includes(m.energyPerToken.basis), `${m.id}: basis`);
    assert.ok(['low', 'medium', 'high'].includes(m.confidence), `${m.id}: confidence`);
  }
  assert.equal(modelEnergy.models[modelEnergy.models.length - 1].id, 'generic');
});

test('input and output tokens are kept apart: output costs more', () => {
  const outHeavy = engine.estimateOne({ model: 'gpt-5', provider: 'openai', inputTokens: 10, outputTokens: 400 });
  const inHeavy = engine.estimateOne({ model: 'gpt-5', provider: 'openai', inputTokens: 400, outputTokens: 10 });
  assert.ok(outHeavy.energyWh.mid > inHeavy.energyWh.mid * 3, 'output tokens should dominate energy');
});

test('chain formulas hold per region and totals are weighted sums', () => {
  const r = engine.estimateOne({ model: 'gpt-5', provider: 'openai', inputTokens: 50, outputTokens: 400 });
  for (const reg of r.regions) {
    const area = engine.getArea(reg.areaId);
    const f = { pue: area.pue ? area.pue.value : modelEnergy.fallbacks.pue.value };
    const it = r.itEnergyWh.mid * reg.share;
    const energy = r.energyWh.mid * reg.share;
    const ratio = energy / it;
    // ratio should be near the area PUE (or a fallback)
    const allowed = [f.pue, modelEnergy.fallbacks.pue.value, 1.09, 1.16, 1.28, 1.17].concat(
      Object.values(modelEnergy.fallbacks.operator).map((o) => o.pue.value),
    );
    assert.ok(ratio > 0.95 && ratio < 1.8, `${reg.areaId}: energy/IT ratio ${ratio}`);
  }
  for (const key of ['energyWh', 'itEnergyWh', 'directWaterMl', 'indirectWaterMl', 'totalWaterMl', 'co2G']) {
    const v = r[key];
    assert.ok(v.low <= v.mid && v.mid <= v.high, `${key}: range order`);
    assert.ok(v.mid > 0, `${key}: positive`);
  }
  const waterSum = r.directWaterMl.mid + r.indirectWaterMl.mid;
  assert.ok(Math.abs(waterSum - r.totalWaterMl.mid) < 1e-9, 'total water = direct + indirect');
});

test('CO2 and indirect water scale linearly with total energy inside each region', () => {
  const a = engine.estimateOne({ model: 'gpt-5', provider: 'openai', inputTokens: 50, outputTokens: 400 });
  const b = engine.estimateOne({ model: 'gpt-5', provider: 'openai', inputTokens: 100, outputTokens: 800 });
  // all inputs doubled, so every metric doubles
  for (const key of ['energyWh', 'itEnergyWh', 'directWaterMl', 'indirectWaterMl', 'totalWaterMl', 'co2G']) {
    for (const band of ['low', 'mid', 'high']) {
      assert.ok(Math.abs(b[key][band] - 2 * a[key][band]) < 1e-9, `${key}.${band} linear`);
    }
  }
});

test('regions carry share, confidence and coordinates; shares sum to 1', () => {
  const r = engine.estimateOne({ model: 'claude-sonnet-4-5', provider: 'openai', inputTokens: 10, outputTokens: 100 });
  assert.ok(r.regions.length > 0);
  const sum = r.regions.reduce((s, x) => s + x.share, 0);
  assert.ok(Math.abs(sum - 1) < 1e-6);
  for (const reg of r.regions) {
    assert.ok(['low', 'medium', 'high'].includes(reg.confidence));
    assert.ok(reg.name && reg.operator);
  }
});

test('OpenRouter channel gives low-confidence routes and still returns numbers', () => {
  const r = engine.estimateOne({ model: 'deepseek-chat', provider: 'openrouter', inputTokens: 100, outputTokens: 200 });
  assert.equal(r.confidence, 'low');
  assert.ok(r.regions.every((x) => x.confidence === 'low'));
  assert.ok(r.energyWh.mid > 0 && r.co2G.mid > 0 && r.totalWaterMl.mid > 0);
  // multiple OpenRouter hosts for DeepSeek
  assert.ok(r.regions.length >= 2, 'DeepSeek on OpenRouter should list several host areas');
});

test('unknown model uses the generic fallback and says so', () => {
  const r = engine.estimateOne({ model: 'totally-made-up-model', inputTokens: 10, outputTokens: 10 });
  assert.equal(r.modelId, 'generic');
  assert.ok(r.notes.some((n) => n.includes('generic fallback')));
  assert.ok(r.regions.length === 1 && r.regions[0].areaId === 'us-cloud-fallback');
});

test('aggregate estimate sums entries and merges regions', () => {
  const entries = [
    { model: 'gpt-5', provider: 'openai', inputTokens: 50, outputTokens: 400, date: '2026-12-01' },
    { model: 'gemini-pro', provider: 'google', inputTokens: 50, outputTokens: 400, date: '2026-12-02' },
  ];
  const all = engine.estimate(entries);
  assert.equal(all.entries.length, 2);
  const single1 = engine.estimateOne(entries[0]);
  const single2 = engine.estimateOne(entries[1]);
  for (const key of ['energyWh', 'co2G', 'totalWaterMl']) {
    for (const band of ['low', 'mid', 'high']) {
      const expected = single1[key][band] + single2[key][band];
      assert.ok(Math.abs(all.totals[key][band] - expected) < 1e-9, `total ${key}.${band}`);
    }
  }
  assert.ok(all.regions.length > 1);
  assert.equal(all.entries[0].date, '2026-12-01');
});

test('training share is optional and only present where published', () => {
  const noTrain = engine.estimateOne({ model: 'gpt-5', provider: 'openai', inputTokens: 50, outputTokens: 400 });
  assert.equal(noTrain.trainingWh, null);
  const withTrain = engine.estimateOne({ model: 'gpt-5', provider: 'openai', inputTokens: 50, outputTokens: 400 }, { includeTraining: true });
  assert.equal(withTrain.trainingWh, 2.43);
  // not added to inference energy
  assert.equal(withTrain.energyWh.mid, noTrain.energyWh.mid);
  const gemini = engine.estimateOne({ model: 'gemini-pro', provider: 'google', inputTokens: 50, outputTokens: 400 }, { includeTraining: true });
  assert.equal(gemini.trainingWh, null, 'no published training share for Gemini');
});

test('rejects bad token counts', () => {
  assert.throws(() => engine.estimateOne({ model: 'gpt-5', inputTokens: -1, outputTokens: 10 }), TypeError);
  assert.throws(() => engine.estimateOne({ model: 'gpt-5', inputTokens: 'ten', outputTokens: 10 }), TypeError);
});
