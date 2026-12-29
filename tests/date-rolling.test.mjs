// Pass 83: date helpers use the same rolling window the Results page prints.
import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, todayISO } from '../site/app/format.js';
import { manualDateFields } from '../site/app/date-fields.js';
import { safeCustomRange } from '../site/app/date-rules.js';

globalThis.window = {
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
  location: { hash: '', pathname: '/', href: 'http://localhost/' },
};
globalThis.document = {
  getElementById: () => null,
  documentElement: { dataset: {} },
  body: { classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} },
  addEventListener() {}, removeEventListener() {},
  querySelector: () => null, querySelectorAll: () => [],
  createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, addEventListener() {} }),
  hidden: false, readyState: 'complete',
};
globalThis.location = { hash: '', pathname: '/', href: 'http://localhost/', origin: 'http://localhost', search: '' };
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {}, key() {}, length: 0 };
const helpers = await import('../site/app/helpers.js');
const { state } = await import('../site/app/store.js');

test('manual date defaults and custom-range fallback match the printed 30 day window', () => {
  const today = todayISO();
  const expected = { from: addDays(today, -29), to: today };
  const manual = manualDateFields({ fields: {}, dateErrors: {} }, today);
  assert.deepEqual(manual.defaults, expected);
  assert.deepEqual(safeCustomRange('', '', today), expected);

  const before = state.period.preset;
  state.period = { preset: '30d' };
  const printed = helpers.periodRange();
  assert.deepEqual({ from: printed.from, to: printed.to }, expected);
  assert.equal(`${printed.from} to ${printed.to}`, `${manual.defaults.from} to ${manual.defaults.to}`);
  state.period = { preset: before };
});

test('period presets match the rolling windows the page reads', () => {
  const today = todayISO();
  const days = { '7d': 7, '30d': 30, '90d': 90, '365d': 365 };
  const before = state.period;
  for (const [preset, count] of Object.entries(days)) {
    state.period = { preset };
    const range = helpers.periodRange();
    assert.deepEqual({ from: range.from, to: range.to }, { from: addDays(today, -(count - 1)), to: today }, preset);
  }
  state.period = before;
});
