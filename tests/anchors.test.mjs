// Anchor tests: the engine must land near the published figures in KLEEN-PLAN.md.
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

function near(actual, expected, pct, label) {
  const diff = Math.abs(actual - expected);
  assert.ok(
    diff <= Math.abs(expected) * pct,
    `${label}: got ${actual}, expected ${expected} (+/-${(pct * 100).toFixed(0)}%)`,
  );
}

test('OpenAI anchor: 0.33 Wh, 0.002 mL on-site water, 0.91 mL indirect water, 0.15 g CO2e', () => {
  const a = modelEnergy.anchors.openai;
  const r = engine.estimateOne(
    { model: a.model, provider: a.provider, ...a.usage },
    { forceAreas: a.forceAreas },
  );
  near(r.energyWh.mid, 0.33, 0.05, 'energy Wh');
  near(r.directWaterMl.mid, 0.002, 0.10, 'direct (on-site) water mL');
  near(r.indirectWaterMl.mid, 0.91, 0.05, 'indirect water mL');
  near(r.co2G.mid, 0.15, 0.05, 'CO2 g');
  // the published anchors must sit inside the reported ranges
  assert.ok(r.energyWh.low <= 0.33 && r.energyWh.high >= 0.33);
  assert.ok(r.co2G.low <= 0.15 && r.co2G.high >= 0.15);
  // OpenAI excludes embodied emissions
  assert.equal(r.embodied, null);
});

test('Google anchor: 0.24 Wh, 0.26 mL on-site water, 0.03 g CO2e', () => {
  const a = modelEnergy.anchors.google;
  const r = engine.estimateOne(
    { model: a.model, provider: a.provider, ...a.usage },
    { forceAreas: a.forceAreas },
  );
  near(r.energyWh.mid, 0.24, 0.05, 'energy Wh');
  near(r.directWaterMl.mid, 0.26, 0.05, 'on-site water mL');
  near(r.co2G.mid, 0.03, 0.05, 'CO2 g');
  // Google reports on-site cooling water only, not indirect water
  assert.ok(r.indirectWaterMl.mid > 0, 'indirect water is still reported separately');
});

test('Mistral anchor: 1.14 g CO2e and 45 mL per 400-token response (lifecycle, upstream included)', () => {
  const a = modelEnergy.anchors.mistral;
  const r = engine.estimateOne(
    { model: a.model, provider: a.provider, ...a.usage },
    { includeEmbodied: true, forceAreas: a.forceAreas },
  );
  near(r.co2G.mid, 1.14, 0.02, 'CO2 g with upstream');
  near(r.totalWaterMl.mid, 45, 0.02, 'total water mL with upstream');
  // operational-only result is much lower; the gap is the upstream/embodied part
  const op = engine.estimateOne(
    { model: a.model, provider: a.provider, ...a.usage },
    { forceAreas: a.forceAreas },
  );
  assert.ok(op.co2G.mid < 0.05, 'operational CO2 should be far below the lifecycle total');
  assert.ok(op.totalWaterMl.mid < 5, 'operational water should be far below the lifecycle total');
  assert.ok(op.embodied, 'embodied/upstream is reported as a separate optional value');
  near(op.embodied.co2G.mid, 1.1275, 0.001, 'upstream CO2 residual');
  near(op.embodied.waterMl.mid, 44.3163, 0.001, 'upstream water residual');
});

test('default (unforced) routes also land near the OpenAI and Google anchors within their ranges', () => {
  // Without forcing the anchor row, the routed US/Google mix should still give an energy near the anchor.
  const openai = engine.estimateOne({ model: 'gpt-5', provider: 'openai', inputTokens: 50, outputTokens: 400 });
  assert.ok(openai.energyWh.low <= 0.33 && openai.energyWh.high >= 0.33,
    `OpenAI routed energy range ${JSON.stringify(openai.energyWh)} should include 0.33`);
  const google = engine.estimateOne({ model: 'gemini-pro', provider: 'google', inputTokens: 50, outputTokens: 400 });
  assert.ok(google.energyWh.low <= 0.24 && google.energyWh.high >= 0.24,
    `Google routed energy range ${JSON.stringify(google.energyWh)} should include 0.24`);
});
