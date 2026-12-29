// Pass 83: plan and receipt helper strings match the pricing and billing pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PLAN_ORDER, PLAN_RULES, effectivePlanId, planRules } from '../site/app/plans.js';
import { PLAN_PRICES, PLAN_PRICE_TEXT } from '../site/app/prices.js';
import {
  TEST_FIELD, fmtReceiptUsd, receiptDateText, receiptFileName, receiptText, validateCardDetails, cardDigits,
} from '../site/app/receipts.js';

test('plan helpers produce the prices the pricing page shows', () => {
  const pricing = fs.readFileSync(new URL('../docs/mockup/pricing/index.html', import.meta.url), 'utf8');
  assert.deepEqual(PLAN_ORDER, ['free', 'trial', 'personal', 'business', 'enterprise', 'government']);
  assert.deepEqual(PLAN_PRICES, { free: 0, personal: 5, business: 100 });
  assert.deepEqual(PLAN_PRICE_TEXT, {
    free: '$0 per month',
    trial: 'Free for 14 days',
    personal: '$5 per month',
    business: '$100 per month',
    enterprise: 'Custom',
    government: 'Custom',
  });
  const expected = {
    free: ['Free', '$0 per month'],
    trial: ['Trial', 'Free for 14 days'],
    personal: ['Personal', '$5 per month'],
    business: ['Business', '$100 per month'],
    enterprise: ['Enterprise', 'Custom'],
    government: ['Government', 'Custom'],
  };
  for (const id of PLAN_ORDER) {
    assert.equal(PLAN_RULES[id].price, expected[id][1]);
    assert.ok(pricing.includes(expected[id][0]), `pricing page names ${id}`);
    assert.ok(pricing.includes(expected[id][1]), `pricing page shows ${id} price`);
  }
  const personal = { plan: 'personal', signedIn: true, trialEnd: null, role: 'owner' };
  assert.equal(effectivePlanId(personal), 'personal');
  assert.equal(planRules(personal).price, '$5 per month');
  const billingPrice = `${planRules(personal).price}.`;
  assert.equal(billingPrice, '$5 per month.');
});

test('receipt helpers produce the receipt strings the billing and checkout pages show', () => {
  assert.equal(TEST_FIELD, 'Not issued (test order)');
  assert.equal(fmtReceiptUsd(5), '$5.00');
  assert.equal(fmtReceiptUsd(100), '$100.00');
  assert.equal(receiptDateText({ ts: '2026-12-29T12:00:00.000Z' }), 'December 29, 2026');
  assert.equal(receiptFileName({ id: 'KL-1001' }), 'kleen-receipt-KL-1001.txt');
  const rec = {
    id: 'KL-1001',
    ts: '2026-12-29T12:00:00.000Z',
    kind: 'credit',
    title: 'Carbon test batch',
    detail: '1 tCO2e test batch',
    amountUsd: 12.5,
    cardLast4: '4242',
    tonnes: 1,
    referenceId: TEST_FIELD,
    projectName: TEST_FIELD,
    registryName: TEST_FIELD,
    retirementDate: TEST_FIELD,
  };
  assert.equal(receiptText(rec), [
    'KLEEN RECEIPT',
    '',
    'Order number: KL-1001',
    'Date: December 29, 2026',
    'Item: Carbon test batch',
    'Detail: 1 tCO2e test batch',
    'Amount: $12.50',
    'Card: test card ending 4242',
    'Status: Test order.',
    'Reference: Not issued (test order)',
    'Project: Not issued (test order)',
    'Registry: Not issued (test order)',
    'Retirement date: Not issued (test order)',
    'Test batch: Test order. Not retired; not in the public ledger.',
    '',
  ].join('\n'));
  assert.equal(cardDigits('4242 4242 4242 4242'), '4242424242424242');
  assert.deepEqual(validateCardDetails({ name: '', number: '', exp: '', cvc: '' }), { error: 'Enter the name on the card.', field: 'name' });
  assert.deepEqual(validateCardDetails({ name: 'A', number: '4242424242424242', exp: '12/30', cvc: '123' }), { error: '', field: '' });
  assert.deepEqual(validateCardDetails({ name: 'A', number: '4000000000000002', exp: '12/30', cvc: '123' }), { error: 'Card declined. Try test card 4242 4242 4242 4242.', field: 'number' });
});
