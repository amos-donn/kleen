// Pass 64: two-tab reconciliation helpers for manual rows and provider usage.
import test from 'node:test';
import assert from 'node:assert/strict';

const mem = new Map();
const localStorageStub = {
  get length() { return mem.size; },
  key(i) { return [...mem.keys()][i] ?? null; },
  getItem(k) { return mem.has(k) ? mem.get(k) : null; },
  setItem(k, v) { mem.set(String(k), String(v)); },
  removeItem(k) { mem.delete(String(k)); },
  clear() { mem.clear(); },
};
globalThis.localStorage = localStorageStub;
globalThis.window = {
  localStorage: localStorageStub,
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
};

const row = (id, model = 'gpt-5-mini') => ({
  id, provider: 'auto', model, inputTokens: 1000, outputTokens: 2000, from: '2026-12-20', to: '2026-12-20',
});
localStorageStub.setItem('kleen.manual.v1', JSON.stringify([row('m-1')]));
localStorageStub.setItem('kleen.usage.v1', JSON.stringify({
  openai: { rows: [{ day: '2026-12-20', model: 'gpt-5', inputTokens: 10, outputTokens: 20 }], at: '2026-12-27T10:00:00.000Z' },
}));

const store = await import('../site/app/store.js');
const readManual = () => JSON.parse(localStorageStub.getItem('kleen.manual.v1'));
const readUsage = () => JSON.parse(localStorageStub.getItem('kleen.usage.v1'));

test('Pass 64 manual add re-reads stored rows and keeps other tab additions', () => {
  assert.equal(store.addManualRowToStore(row('m-2', 'claude-sonnet-5.5')), true);
  assert.deepEqual(readManual().map((r) => r.id), ['m-1', 'm-2']);
  // Another older tab writes a row directly while this tab still has the old state.
  localStorageStub.setItem('kleen.manual.v1', JSON.stringify([...readManual(), row('m-3')]));
  assert.equal(store.addManualRowToStore(row('m-4', 'gpt-5')), true);
  assert.deepEqual(readManual().map((r) => r.id), ['m-1', 'm-2', 'm-3', 'm-4']);
  assert.deepEqual(store.state.manual.map((r) => r.id), ['m-1', 'm-2', 'm-3', 'm-4']);
});

test('Pass 64 manual remove re-reads and removes only its id', () => {
  localStorageStub.setItem('kleen.manual.v1', JSON.stringify([...readManual(), row('m-5')]));
  store.removeManualRowFromStore('m-2');
  assert.deepEqual(readManual().map((r) => r.id), ['m-1', 'm-3', 'm-4', 'm-5']);
  assert.deepEqual(store.state.manual.map((r) => r.id), ['m-1', 'm-3', 'm-4', 'm-5']);
});

test('Pass 64 provider usage writes merge per provider and deletion removes only one provider', () => {
  store.state.usage.anthropic = { rows: [], at: '2026-12-27T11:00:00.000Z' };
  store.saveUsage('anthropic');
  assert.deepEqual(Object.keys(readUsage()).sort(), ['anthropic', 'openai']);
  // Other tab adds OpenRouter; this tab updates OpenAI with a newer timestamp.
  localStorageStub.setItem('kleen.usage.v1', JSON.stringify({ ...readUsage(), openrouter: { rows: [], at: '2026-12-27T12:00:00.000Z' } }));
  store.state.usage.openai = { rows: [], at: '2026-12-27T13:00:00.000Z' };
  store.saveUsage();
  const merged = readUsage();
  assert.deepEqual(Object.keys(merged).sort(), ['anthropic', 'openai', 'openrouter']);
  assert.equal(merged.openai.at, '2026-12-27T13:00:00.000Z');
  assert.equal(merged.openrouter.at, '2026-12-27T12:00:00.000Z');
  delete store.state.usage.openai;
  store.saveUsage('openai', { remove: true });
  assert.deepEqual(Object.keys(readUsage()).sort(), ['anthropic', 'openrouter']);
  assert.deepEqual(Object.keys(store.state.usage).sort(), ['anthropic', 'openrouter']);
});
