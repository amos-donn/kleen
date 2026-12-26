import { kvLine } from './shared.js';
import { esc, fmtUSD, sig } from '../format.js';
import { PLAN_RULES } from '../plans.js';
import { PLAN_PRICES } from '../prices.js';
import { TEST_FIELD, findReceipt, fmtReceiptUsd, receiptDateText } from '../receipts.js';

export function viewCheckout(state, account) {
  const co = state.checkout;
  if (!co) {
    return `<div class="stack"><div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Checkout</h1></div><section class="panel"><p class="hint">No checkout is open.</p><p class="mt12"><a class="btn btn-primary" href="#/billing">Go to Billing</a></p></section></div>`;
  }
  if (co.receiptId) {
    const r = findReceipt(co.receiptId);
    if (r) {
      const creditTonnes = Number(r.tonnes) || 0;
      const item = r.kind === 'credit'
        ? `${sig(creditTonnes, 3)} ${Math.abs(creditTonnes - 1) < 0.0005 ? 'tonne' : 'tonnes'} of CO2 test order (not retired)`
        : `${PLAN_RULES[r.plan || 'personal'] ? PLAN_RULES[r.plan || 'personal'].name : 'Kleen'} plan test order`;
      return `<div class="stack">
        <div class="page-head"><p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p><h1>Test receipt</h1><p class="lead">${esc(r.id)}</p></div>
        <section class="panel" aria-label="Test receipt" data-receipt="${esc(r.id)}">
          <div class="panel-head"><h2 class="section-title">${esc(r.title)}</h2><span class="pill pill-measured">${esc(r.id)}</span></div>
          <div class="mt12">
            ${kvLine('Order number', esc(r.id))}
            ${kvLine('Test amount', esc(fmtReceiptUsd(r.amountUsd)))}
            ${kvLine('Date', esc(receiptDateText(r)))}
            ${kvLine('Item', esc(item))}
            ${kvLine('Status', 'Test order')}
            ${r.kind === 'credit' ? `${kvLine('Reference', esc(r.referenceId || TEST_FIELD))}${kvLine('Project', esc(r.projectName || TEST_FIELD))}${kvLine('Registry', esc(r.registryName || TEST_FIELD))}${kvLine('Retirement date', esc(r.retirementDate || TEST_FIELD))}` : ''}
            ${r.cardLast4 ? kvLine('Card', `test card ending ${esc(r.cardLast4)}`) : ''}
          </div>
          <div class="row-actions mt12">
            <button type="button" class="btn btn-primary" data-action="download-receipt" data-id="${esc(r.id)}">Download receipt</button>
            <a class="btn btn-secondary" href="#/billing">Go to Billing</a>
            ${r.kind === 'credit' ? '<a class="btn btn-secondary" href="#/carbon">Go to Carbon</a>' : ''}
          </div>
        </section>
      </div>`;
    }
  }
  const isCredit = co.kind === 'credit';
  const plan = isCredit ? null : (PLAN_RULES[co.plan] || PLAN_RULES.personal);
  const amount = isCredit ? Number(co.amountUsd) || 0 : PLAN_PRICES[co.plan] || 0;
  const title = isCredit ? `${sig(Number(co.tonnes) || 0, 3)} t CO2 test order` : `${plan.name} test order`;
  const orderTonnes = Number(co.tonnes) || 0;
  const detail = isCredit
    ? `${co.portfolioName || 'Carbon'} portfolio · ${sig(orderTonnes, 3)} ${Math.abs(orderTonnes - 1) < 0.0005 ? 'tonne' : 'tonnes'} of CO2 at $${co.pricePerTonne} per tonne.`
    : `$${amount} per month for the ${plan.name} plan.`;
  const f = state.fields || {};
  const err = state.checkoutError ? `<p class="key-status error mt8" role="alert">${esc(state.checkoutError)}${state.checkoutOffline ? ' <button type="button" class="btn btn-secondary btn-sm" data-action="checkout-confirm">Retry</button>' : ''}</p>` : '';
  const backHref = isCredit ? '#/carbon' : '#/billing';
  return `<div class="stack checkout">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Checkout</p>
      <h1>Test checkout</h1>
      <p class="lead">${esc(detail)}</p>
    </div>
    <section class="panel" aria-label="Test order summary">
      <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-measured">${esc(title)}</span></div>
      <p class="hint mt8">Test total <strong class="mono">${esc(fmtUSD(amount))}</strong></p>
    </section>
    <section class="panel" aria-label="Card details">
      <div class="panel-head"><h2 class="section-title">Card</h2></div>
      <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
      <div class="int-form mt12">
        <label><span class="field-label">Name on card</span><input class="input" id="co-name" data-field="co-name" type="text" autocomplete="off" value="${esc(f['co-name'] || '')}"></label>
        <label><span class="field-label">Card number</span><input class="input mono" id="co-card" data-field="co-card" type="text" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${esc(f['co-card'] || '')}"></label>
        <label><span class="field-label">Expiry</span><input class="input mono" id="co-exp" data-field="co-exp" type="text" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5" value="${esc(f['co-exp'] || '')}"></label>
        <label><span class="field-label">CVC</span><input class="input mono" id="co-cvc" data-field="co-cvc" type="text" inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" value="${esc(f['co-cvc'] || '')}"></label>
      </div>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="checkout-confirm">Confirm test order · ${esc(fmtUSD(amount))}</button>
        <button type="button" class="btn btn-secondary" data-action="checkout-cancel">Cancel</button>
      </div>
      ${state.checkoutError ? err : ''}
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Settings
