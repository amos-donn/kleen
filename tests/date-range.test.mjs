// Pass 63: an invalid custom date field keeps the last valid period on Results
// and Dashboard, keeps totals unchanged, and disables Save/apply.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  captureDateBaseline, setDateBaseline, clearDateBaseline,
  effectiveCustomRange, invalidCustomRange, periodDateFields, dashboardDateFields,
} from '../site/app/date-fields.js';

const TODAY = '2026-12-27';
const BASE = { from: '2026-11-28', to: '2026-12-27' };
const rows = [
  { day: '2026-11-29', co2: 10 },
  { day: '2026-12-05', co2: 20 },
  { day: '2026-12-15', co2: 40 },
  { day: '2026-12-25', co2: 80 },
];
const total = (range) => rows
  .filter((r) => r.day >= range.from && r.day <= range.to)
  .reduce((sum, r) => sum + r.co2, 0);

function makeState() {
  return {
    period: { preset: 'custom', ...BASE },
    dash: { preset: 'custom', trend: 'day', ...BASE },
    fields: {},
    dateErrors: {},
    dateBaseline: {},
  };
}

test('Results reversed custom range keeps the last valid period, totals and disables Save/apply', () => {
  const state = makeState();
  const before = effectiveCustomRange(state, 'period', 'r-', TODAY);
  assert.deepEqual(before, BASE);
  assert.equal(total(before), 150);

  // Valid From edit: 2026-12-20..2026-12-27 is applied while typing the pair.
  captureDateBaseline(state, 'period', 'r-', TODAY);
  state.fields['r-period-from'] = '2026-12-20';
  let fields = periodDateFields(state, 'r-', TODAY);
  assert.equal(fields.pair.valid, true);
  state.period.from = '2026-12-20';
  state.period.to = '2026-12-27';
  assert.deepEqual(effectiveCustomRange(state, 'period', 'r-', TODAY), { from: '2026-12-20', to: '2026-12-27' });
  assert.equal(total(effectiveCustomRange(state, 'period', 'r-', TODAY)), 80);

  // Reversed To: raw fields and error show, but the last valid period stays.
  state.fields['r-period-to'] = '2026-12-10';
  fields = periodDateFields(state, 'r-', TODAY);
  assert.equal(fields.from, '2026-12-20');
  assert.equal(fields.to, '2026-12-10');
  assert.equal(fields.toErr, 'To is before From.');
  assert.equal(fields.pair.valid, false);
  assert.equal(invalidCustomRange(state, 'period', 'r-', TODAY), true);
  const range = effectiveCustomRange(state, 'period', 'r-', TODAY);
  assert.deepEqual(range, BASE, 'invalid pair must not apply the hybrid 12-20..12-27 range');
  assert.equal(total(range), 150, 'totals stay as they were before the reversed edit');
  const applyDisabled = state.period.preset === 'custom' && !fields.pair.valid;
  assert.equal(applyDisabled, true);
  // Save handler guard: no result can be stored while the pair is invalid.
  let saves = 0;
  if (!(state.period.preset === 'custom' && invalidCustomRange(state, 'period', 'r-', TODAY))) saves++;
  assert.equal(saves, 0);

  // Fixing To makes the new valid range apply and enables Save/apply.
  state.fields['r-period-to'] = '2026-12-27';
  fields = periodDateFields(state, 'r-', TODAY);
  assert.equal(fields.pair.valid, true);
  assert.equal(invalidCustomRange(state, 'period', 'r-', TODAY), false);
  setDateBaseline(state, 'period', 'r-', { from: '2026-12-20', to: '2026-12-27' });
  state.period.from = '2026-12-20';
  state.period.to = '2026-12-27';
  const fixed = effectiveCustomRange(state, 'period', 'r-', TODAY);
  assert.deepEqual(fixed, { from: '2026-12-20', to: '2026-12-27' });
  assert.equal(total(fixed), 80);
  clearDateBaseline(state, 'period', 'r-');
});

test('Dashboard reversed custom range keeps the last valid period and totals', () => {
  const state = makeState();
  const before = effectiveCustomRange(state, 'dash', '', TODAY);
  assert.deepEqual(before, BASE);
  assert.equal(total(before), 150);

  captureDateBaseline(state, 'dash', '', TODAY);
  state.fields['dash-from'] = '2026-12-20';
  let fields = dashboardDateFields(state, TODAY);
  assert.equal(fields.pair.valid, true);
  state.dash.from = '2026-12-20';
  state.dash.to = '2026-12-27';

  state.fields['dash-to'] = '2026-12-10';
  fields = dashboardDateFields(state, TODAY);
  assert.equal(fields.toErr, 'To is before From.');
  assert.equal(fields.pair.valid, false);
  assert.equal(invalidCustomRange(state, 'dash', '', TODAY), true);
  const range = effectiveCustomRange(state, 'dash', '', TODAY);
  assert.deepEqual(range, BASE, 'Dashboard must not aggregate the hybrid 12-20..12-27 range');
  assert.equal(total(range), 150, 'Dashboard totals stay as they were');

  state.fields['dash-to'] = '2026-12-27';
  fields = dashboardDateFields(state, TODAY);
  assert.equal(fields.pair.valid, true);
  assert.equal(invalidCustomRange(state, 'dash', '', TODAY), false);
  assert.deepEqual(effectiveCustomRange(state, 'dash', '', TODAY), { from: '2026-12-20', to: '2026-12-27' });
  clearDateBaseline(state, 'dash', '');
});

test('a fresh invalid custom range keeps the stored last valid range without a baseline', () => {
  const state = makeState();
  state.fields['r-period-from'] = '2026-12-20';
  state.fields['r-period-to'] = '2026-12-10';
  assert.equal(invalidCustomRange(state, 'period', 'r-', TODAY), true);
  assert.deepEqual(effectiveCustomRange(state, 'period', 'r-', TODAY), BASE);
  state.fields['dash-from'] = '2026-12-20';
  state.fields['dash-to'] = '2026-12-10';
  assert.equal(invalidCustomRange(state, 'dash', '', TODAY), true);
  assert.deepEqual(effectiveCustomRange(state, 'dash', '', TODAY), BASE);
});
