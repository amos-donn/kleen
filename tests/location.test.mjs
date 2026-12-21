// Location resolution tests: deterministic, no network.
// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createEngine, resolveLocation, resolveProviderLocation } from '../src/estimator.js';

const load = (name) => JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), 'utf8'));
const data = {
  areaProfile: load('area-profile.json'),
  routingMap: load('routing-map.json'),
  modelEnergy: load('model-energy.json'),
  usStates: load('us-states.json'),
};
const engine = createEngine(data);

const POINTS = {
  tahoe: { lat: 39.0968, lon: -120.0324 },
  newYork: { lat: 40.7128, lon: -74.0060 },
  london: { lat: 51.5074, lon: -0.1278 },
  tokyo: { lat: 35.6762, lon: 139.6503 },
  sydney: { lat: -33.8688, lon: 151.2093 },
};

test('resolveLocation: Tahoe is in California and near a US West data center', () => {
  const r = engine.resolveLocation({ ...POINTS.tahoe, limit: 5 });
  assert.equal(r.userRegion.countryCode, 'US');
  assert.equal(r.userRegion.stateCode, 'CA');
  assert.equal(r.userRegion.state, 'California');
  assert.ok(r.nearest.length === 5);
  assert.ok(r.nearest[0].distanceKm < 100, `nearest ${r.nearest[0].areaId} is ${r.nearest[0].distanceKm} km away`);
  assert.equal(r.nearest[0].countryCode, 'US');
  assert.ok(['CA', 'NV', 'OR', 'WA', 'AZ', 'ID', 'UT'].includes(r.nearest[0].state), 'nearest should be in the US West');
  assert.ok(Array.isArray(r.nearest[0].providers), 'providers that use the area are listed');
  assert.ok(['low', 'medium', 'high'].includes(r.nearest[0].confidence));
  // same input gives the same output
  assert.deepEqual(engine.resolveLocation({ ...POINTS.tahoe, limit: 5 }), r);
});

test('resolveLocation: New York is in New York and near a US East data center', () => {
  const r = engine.resolveLocation({ ...POINTS.newYork, limit: 5 });
  assert.equal(r.userRegion.countryCode, 'US');
  assert.equal(r.userRegion.stateCode, 'NY');
  assert.equal(r.userRegion.state, 'New York');
  assert.ok(r.nearest[0].distanceKm < 100, `nearest ${r.nearest[0].areaId} is ${r.nearest[0].distanceKm} km away`);
  assert.ok(r.nearest[0].countryCode === 'US');
  assert.ok(['NJ', 'NY', 'VA', 'PA', 'MD', 'OH', 'MA'].includes(r.nearest[0].state));
});

test('resolveLocation: London, Tokyo and Sydney resolve to their countries and nearby sites', () => {
  const london = engine.resolveLocation(POINTS.london);
  assert.equal(london.userRegion.countryCode, 'GB');
  assert.ok(london.nearest[0].countryCode === 'GB');
  assert.ok(london.nearest[0].distanceKm < 50, `London nearest ${london.nearest[0].areaId} ${london.nearest[0].distanceKm} km`);

  const tokyo = engine.resolveLocation(POINTS.tokyo);
  assert.equal(tokyo.userRegion.countryCode, 'JP');
  assert.ok(tokyo.nearest[0].countryCode === 'JP');
  assert.ok(tokyo.nearest[0].distanceKm < 50, `Tokyo nearest ${tokyo.nearest[0].areaId} ${tokyo.nearest[0].distanceKm} km`);

  const sydney = engine.resolveLocation(POINTS.sydney);
  assert.equal(sydney.userRegion.countryCode, 'AU');
  assert.ok(sydney.nearest[0].countryCode === 'AU');
  assert.ok(sydney.nearest[0].distanceKm < 50, `Sydney nearest ${sydney.nearest[0].areaId} ${sydney.nearest[0].distanceKm} km`);
});

test('resolveLocation: nearest rows carry distance, operator, site, providers and confidence', () => {
  const r = engine.resolveLocation({ ...POINTS.tokyo, limit: 3 });
  for (const n of r.nearest) {
    assert.ok(n.areaId && n.site && n.operator && n.region);
    assert.equal(typeof n.distanceKm, 'number');
    assert.ok(n.distanceKm >= 0);
    assert.ok(['low', 'medium', 'high'].includes(n.confidence));
    assert.ok(Array.isArray(n.providers));
    for (const p of n.providers) {
      assert.ok(p.provider && typeof p.share === 'number');
      assert.ok(routingHasProvider(p.provider), `provider ${p.provider} exists in routing map`);
    }
  }
  const sorted = r.nearest.map((n) => n.distanceKm);
  assert.deepEqual(sorted, [...sorted].sort((a, b) => a - b), 'nearest list is sorted by distance');
});
function routingHasProvider(key) { return Boolean(data.routingMap.providers[key]); }

test('resolveProviderLocation: Tahoe resolves to Google and OpenAI US West regions', () => {
  const google = engine.resolveProviderLocation({ ...POINTS.tahoe, provider: 'google' });
  assert.equal(google.provider, 'google');
  assert.equal(google.likely.countryCode, 'US');
  assert.ok(['NV', 'CA', 'OR', 'WA', 'AZ', 'ID', 'UT'].includes(google.likely.state), `Google likely ${google.likely.areaId}`);
  assert.equal(google.routingScope, 'multi-site');
  assert.ok(google.likely.distanceKm < 500);

  const openai = engine.resolveProviderLocation({ ...POINTS.tahoe, provider: 'openai' });
  assert.equal(openai.likely.countryCode, 'US');
  assert.ok(['CA', 'WA', 'OR', 'NV', 'AZ'].includes(openai.likely.state), `OpenAI likely ${openai.likely.areaId}`);
  assert.match(openai.likely.areaId, /west|stargate|abilene|us/, 'OpenAI likely region is a US West row');

  const byModel = engine.resolveProviderLocation({ ...POINTS.tahoe, model: 'gpt-5' });
  assert.equal(byModel.provider, 'openai');
  assert.equal(byModel.modelFamily, 'openai');
  assert.ok(byModel.likely.distanceKm > 0);
});

test('resolveProviderLocation: provider region differs by city', () => {
  const tokyoGoogle = engine.resolveProviderLocation({ ...POINTS.tokyo, provider: 'google' });
  assert.equal(tokyoGoogle.likely.countryCode, 'JP');
  assert.match(tokyoGoogle.likely.areaId, /google/);

  const londonGoogle = engine.resolveProviderLocation({ ...POINTS.london, provider: 'google' });
  assert.equal(londonGoogle.likely.countryCode, 'GB');
  assert.ok(londonGoogle.likely.distanceKm < 50);

  const sydneyGoogle = engine.resolveProviderLocation({ ...POINTS.sydney, provider: 'google' });
  assert.equal(sydneyGoogle.likely.areaId, 'google-sydney');

  const nycAmazon = engine.resolveProviderLocation({ ...POINTS.newYork, provider: 'amazon-bedrock' });
  assert.equal(nycAmazon.likely.countryCode, 'US');
  assert.ok(nycAmazon.likely.distanceKm < 500);
});

test('resolveProviderLocation: country-only providers say so', () => {
  const mistral = engine.resolveProviderLocation({ lat: 40.7128, lon: -74.006, provider: 'mistral' });
  assert.equal(mistral.routingScope, 'country');
  assert.deepEqual(mistral.onlyCountry, { countryCode: 'FR', country: 'France' });
  assert.match(mistral.rule, /routes only within France/);
  assert.ok(mistral.likely.countryCode === 'FR');

  const deepseek = engine.resolveProviderLocation({ ...POINTS.london, provider: 'deepseek' });
  assert.equal(deepseek.routingScope, 'country');
  assert.equal(deepseek.onlyCountry.countryCode, 'CN');
});

test('resolveProviderLocation: OpenRouter returns every candidate host', () => {
  const r = engine.resolveProviderLocation({ ...POINTS.newYork, provider: 'openrouter', model: 'deepseek-chat' });
  assert.equal(r.provider, 'openrouter');
  assert.equal(r.routingScope, 'multi-host');
  assert.ok(r.hosts.length >= 4, 'DeepSeek should list several OpenRouter hosts');
  assert.ok(r.hosts.every((h) => h.provider && h.likely && typeof h.routeShare === 'number'));
  assert.ok(r.hosts.every((h) => ['low', 'medium', 'high'].includes(h.likely.confidence)));
  // all OpenRouter shares are labelled assumed and low confidence
  const entry = data.routingMap.modelRouting.find((m) => m.family === 'deepseek');
  const orRoutes = entry.routes.filter((x) => x.mode === 'openrouter');
  assert.ok(orRoutes.every((x) => x.shareBasis === 'assumed' && x.confidence === 'low'));
  assert.ok(Math.abs(orRoutes.reduce((s, x) => s + x.share, 0) - 1) < 0.002);

  const auto = engine.resolveProviderLocation({ ...POINTS.tahoe, model: 'claude-sonnet-4-5' });
  assert.equal(auto.provider, 'anthropic');
  assert.equal(auto.modelFamily, 'anthropic');
  assert.ok(auto.routingRules && auto.routingRules.inferenceResidency, 'published routing rules are attached');
});

test('standalone exports work with data and reject bad coordinates', () => {
  const r = resolveLocation(POINTS.tahoe, data);
  assert.equal(r.userRegion.stateCode, 'CA');
  const p = resolveProviderLocation({ ...POINTS.tokyo, provider: 'google' }, data);
  assert.equal(p.likely.countryCode, 'JP');
  assert.throws(() => engine.resolveLocation({ lat: 200, lon: 0 }), TypeError);
  assert.throws(() => engine.resolveLocation({ lat: 'x', lon: 0 }), TypeError);
  assert.throws(() => engine.resolveProviderLocation({ lat: 0, lon: 0, provider: 'not-a-provider' }), /Unknown provider/);
});

test('routing rules and new model families are present in the data', () => {
  const families = new Set(data.routingMap.modelRouting.map((m) => m.family));
  for (const f of ['openai', 'openai-oss', 'anthropic', 'google', 'mistral', 'meta', 'deepseek', 'xai', 'alibaba', 'kimi', 'glm', 'minimax']) {
    assert.ok(families.has(f), `missing model routing family ${f}`);
  }
  const routes = data.routingMap.modelRouting;
  assert.ok(routes.every((r) => r.routingRules && r.routingRules.sources && r.routingRules.sources.length), 'each family has routing rules with sources');
  // every provider area references a real row
  const ids = new Set(engine.listAreas().map((a) => a.id));
  for (const [key, p] of Object.entries(data.routingMap.providers)) {
    for (const a of p.areas) assert.ok(ids.has(a.areaId), `${key} -> missing area ${a.areaId}`);
  }
});
