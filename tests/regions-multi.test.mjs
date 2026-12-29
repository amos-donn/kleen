// Pass 62: four-region fixture and multi-region Regions model checks.
// Fixture source lives in perf/ and is never imported by site/ or shipped in docs/.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { FIXTURE_RECORD_ID, FIXTURE_ROWS, FIXTURE_RANGE } from '../perf/fixture62-src.mjs';
import { buildViewData, axisTicks, rowGeometry, rowMidValue, rowValue, readoutFor, mapPlan, mapBins, mapLegendHead, unitRefFor, RANKED_SORT_LINE } from '../site/app/regions-model.js';

const fixture = JSON.parse(fs.readFileSync(new URL('../perf/fixtures62/four-regions-result.json', import.meta.url), 'utf8'));
const areas = [
  { id: 'aws-us-east-1', countryCode: 'US' },
  { id: 'aws-ap-northeast-1', countryCode: 'JP' },
  { id: 'ms-westeurope', countryCode: 'NL' },
  { id: 'aws-sa-east-1', countryCode: 'BR' },
];
const regions = [
  { code: 'NL', name: 'Netherlands' },
  { code: 'US', name: 'United States' },
  { code: 'JP', name: 'Japan' },
  { code: 'BR', name: 'Brazil' },
];
const dataFor = (metric, result = fixture.result) => buildViewData({ metric, result, regions, areas, geo: null });
const unitOf = (s) => String(s).trim().split(/\s+/).find((w) => /^(g|kg|L|mL|Wh|kWh)$/.test(w));

test('Pass 62 fixture source has four manual rows with different tokens in NL, US, JP, BR', () => {
  assert.equal(FIXTURE_RECORD_ID, 'r-fixture62-four');
  assert.deepEqual(FIXTURE_ROWS.map((r) => r.region).sort(), ['BR', 'JP', 'NL', 'US']);
  const totals = FIXTURE_ROWS.map((r) => r.inputTokens + r.outputTokens);
  assert.equal(new Set(totals).size, 4);
  assert.ok(FIXTURE_ROWS.every((r) => r.source === 'manual' && r.provider === 'anthropic' && r.model === 'claude-sonnet-5.5'));
  assert.ok(FIXTURE_ROWS.every((r) => r.day >= FIXTURE_RANGE.from && r.day <= FIXTURE_RANGE.to));
  assert.equal(fixture.id, FIXTURE_RECORD_ID);
  assert.equal(fixture.rowCount, 4);
  assert.equal(fixture.tokens.total, totals.reduce((a, b) => a + b, 0));
});

test('four-region saved result carries four centers with different token totals', () => {
  const centers = fixture.result.centers;
  assert.equal(centers.length, 4);
  assert.deepEqual([...new Set(centers.map((c) => c.country))].sort(), ['Brazil', 'Japan', 'Netherlands', 'United States']);
  const tokens = centers.map((c) => c.tokens.mid);
  assert.equal(new Set(tokens).size, 4);
  assert.equal(tokens.reduce((a, b) => a + b, 0), fixture.tokens.total);
  assert.ok(centers.every((c) => c.co2.mid > 0 && c.water.mid > 0 && c.energy.mid > 0));
});

test('multi-region Bar scales every region to one shared maximum and one unit', () => {
  for (const metric of ['co2', 'water', 'energy']) {
    const d = dataFor(metric);
    assert.equal(d.single, false);
    assert.deepEqual(d.data.map((r) => r.code), ['US', 'JP', 'NL', 'BR']);
    const axis = axisTicks(d);
    const axisUnit = unitOf(axis.max);
    assert.ok(axisUnit);
    assert.equal(unitOf(axis.zero), axisUnit);
    assert.equal(unitOf(axis.mid), axisUnit);
    let maxHigh = 0;
    const ref = unitRefFor(d, metric);
    for (const r of d.data) {
      assert.equal(unitOf(rowValue(r, metric, ref)), axisUnit);
      assert.equal(unitOf(rowMidValue(r, metric, ref)), axisUnit);
      assert.equal(unitOf(readoutFor(r.code, d).value), axisUnit);
      const p = rowGeometry(r, d);
      assert.ok(p.hi <= 100.001 && p.hi >= 0);
      assert.ok(p.w >= 0);
      if (r.high > maxHigh) maxHigh = r.high;
    }
    const topPct = (d.data[0].high / d.maxHigh) * 100;
    assert.ok(Math.abs(topPct - 100) < 1e-6);
    assert.ok(d.data.some((r) => r.high === d.maxHigh));
  }
});

test('multi-region Ranked keeps descending rows, real top region share, and single-region stays single', () => {
  for (const metric of ['co2', 'water', 'energy']) {
    const d = dataFor(metric);
    assert.equal(d.data.length, 4);
    for (let i = 1; i < d.data.length; i++) assert.ok(d.data[i - 1].high >= d.data[i].high || d.data[i - 1].mid >= d.data[i].mid);
    assert.equal(d.summary.topName, 'United States');
    assert.equal(d.summary.totals.length, 3);
    for (const t of d.summary.totals) {
      const pct = Number(t.shareText.replace('%', ''));
      assert.ok(pct > 0 && pct < 100);
    }
  }
  const oneResult = {
    ...fixture.result,
    centers: [fixture.result.centers[0]],
    totals: {
      ...fixture.result.totals,
      tokens: { ...fixture.result.totals.tokens, in: 2600000, out: 1100000 },
      energy: { ...fixture.result.centers[0].energy, unit: 'kWh' },
      water: { ...fixture.result.totals.water, total: { ...fixture.result.centers[0].water, unit: 'L' } },
      co2: { ...fixture.result.centers[0].co2, unit: 'g' },
    },
  };
  const one = dataFor('co2', oneResult);
  assert.equal(one.data.length, 1);
  assert.equal(one.single, true);
  assert.equal(one.summary.topName, 'United States');
  assert.ok(one.summary.totals.every((t) => t.shareText === '100%'));
});

test('Pass 63 bar geometry draws to the estimate, keeps a low-high whisker, and drops the single-region estimate tick', () => {
  const d = dataFor('co2');
  for (const r of d.data) {
    const p = rowGeometry(r, d);
    assert.ok(p.mid <= p.hi + 1e-9);
    assert.ok(Math.abs(p.w - (p.hi - p.lo)) < 1e-9);
  }
  const tight = {
    metric: 'water', data: [{ code: 'NL', name: 'Netherlands', hasData: true, low: 0.4, mid: 0.5, high: 100 }],
    single: true, maxHigh: 100, maxScale: 100,
  };
  assert.equal(axisTicks(tight).showMid, false);
  const roomy = {
    metric: 'co2', data: [{ code: 'NL', name: 'Netherlands', hasData: true, low: 30, mid: 80, high: 200 }],
    single: true, maxHigh: 200, maxScale: 200,
  };
  // Pass 64: the single-region middle tick is the estimate, not a midpoint. Drop it.
  assert.equal(axisTicks(roomy).showMid, false);
  // Multi-region middle tick is the real arithmetic midpoint (max / 2).
  const multi = axisTicks(dataFor('co2'));
  assert.equal(multi.midPct, 50);
  assert.equal(unitOf(multi.mid), unitOf(multi.max));
});

test('Pass 64 Water uses one unit across chart and summary when totals and regions disagree', () => {
  const checkWaterUnits = (d) => {
    const axis = axisTicks(d);
    const unit = unitOf(axis.max);
    assert.ok(unit, 'axis has a unit');
    assert.equal(unitOf(axis.zero), unit);
    const ref = unitRefFor(d, 'water');
    for (const r of d.data) {
      assert.equal(unitOf(rowValue(r, 'water', ref)), unit);
      assert.equal(unitOf(rowMidValue(r, 'water', ref)), unit);
      assert.equal(unitOf(readoutFor(r.code, d).value), unit);
    }
    const t = d.summary.totals.find((x) => x.key === 'water');
    assert.equal(unitOf(`${t.midText} ${t.unit}`), unit);
    assert.equal(unitOf(`${t.lowText} ${t.unit}`), unit);
    assert.equal(unitOf(`${t.highText} ${t.unit}`), unit);
    if (t.regionText !== '—') assert.equal(unitOf(t.regionText), unit);
    const legend = mapLegendHead(d);
    if (legend) assert.equal(unitOf(legend), unit);
    if (d.single) {
      assert.equal(unitOf(mapBins(d)[0].label), unit);
      assert.equal(unitOf(axis.max), unit);
    }
    return unit;
  };
  const scaleCenters = (result, scale) => {
    const copy = structuredClone(result);
    copy.centers = copy.centers.map((c) => ({ ...c, water: { low: c.water.low * scale, mid: c.water.mid * scale, high: c.water.high * scale } }));
    return copy;
  };
  // Totals in litres (20 L) while every region high is under 1 L: all places must use L.
  const totalsLiters = dataFor('water', scaleCenters(fixture.result, 0.02));
  assert.equal(checkWaterUnits(totalsLiters), 'L');
  // Totals under 1 L while a region high is 7.3 L: all places must use L, not mL.
  const totalsSmall = structuredClone(fixture.result);
  totalsSmall.totals.water.total = { low: 0.1, mid: 0.2, high: 0.4, unit: 'L' };
  assert.equal(checkWaterUnits(dataFor('water', totalsSmall)), 'L');
  // Single-region page uses the same shared unit in bar axis, map legend label and summary.
  const one = structuredClone(fixture.result);
  one.centers = [scaleCenters(fixture.result, 0.02).centers[2]];
  assert.equal(checkWaterUnits(dataFor('water', one)), 'L');
});

test('Pass 64 Ranked states its sort key and keeps the low-high range next to the midpoint', () => {
  assert.equal(RANKED_SORT_LINE, 'Ranked by upper estimate');
  for (const r of dataFor('co2').data) {
    const ref = unitRefFor(dataFor('co2'), 'co2');
    assert.match(rowMidValue(r, 'co2', ref), /g$/);
    assert.match(rowValue(r, 'co2', ref), /–.*g$/);
  }
});

test('Pass 63 narrow map fits the whole world without pan', () => {
  const data = dataFor('co2');
  const codes = [...data.data.map((r) => r.code), ...data.gaps.map((r) => r.code)].slice(0, 4);
  const geom = { W: 1000, H: 378, shapes: Object.fromEntries(codes.map((c) => [c, { code: c, marker: null, polys: [], center: { x: 500, y: 189 }, minX: 1, maxX: 2, minY: 1, maxY: 2 }])) };
  const plan = mapPlan(geom, data, codes, true);
  assert.equal(plan.pan, false);
  assert.equal(plan.focused, false);
  assert.deepEqual(plan.bands[0].box, { x: 0, y: 0, w: 1000, h: 378 });
});
