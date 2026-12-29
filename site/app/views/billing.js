import { DAY_MS, fmtDay } from './shared.js';
import { signinHref, withBase } from '../../src/base.js';
import { loadSaved } from '../analytics.js';
import { loadLastExport } from '../export.js';
import { esc } from '../format.js';
import { PLAN_ORDER, PLAN_RULES, SIGNIN_HREF, canChangePlan, effectivePlanId, exportGraceActive, featureShort, planRules, rawPlanRules, roleNote, seatsUsed, trialDaysLeft, trialEndISO, trialExpired, visibleResults } from '../plans.js';
import { fmtReceiptUsd, loadReceipts, receiptDateText } from '../receipts.js';

export function viewBilling(state, account) {
  const rules = planRules(account);
  const raw = rawPlanRules(account);
  const planId = effectivePlanId(account);
  const allSaved = loadSaved();
  const savedUsed = visibleResults(account, allSaved).length;
  const keysUsed = Object.keys(state.keys || {}).filter((k) => state.keys[k]).length;
  const usedSeats = seatsUsed(account, state.team);
  const owner = canChangePlan(account);
  const expired = trialExpired(account);
  const days = trialDaysLeft(account);
  const trialNote = account.plan === 'trial'
    ? (expired
      ? `<section class="panel lock-box" aria-label="Trial ended"><p class="hint">Trial ended ${esc(trialEndISO(account))}. You are on Free.</p></section>`
      : `<section class="panel trial-panel" aria-label="Trial countdown"><p class="hint"><strong class="k-inline">Trial:</strong> ${days} ${days === 1 ? 'day' : 'days'} left, ends ${esc(trialEndISO(account))}.</p></section>`)
    : '';

  const signinFor = (planName) => signinHref(planName, '/#/billing');
  const isPaid = planId === 'personal' || planId === 'business';
  const canceled = !!account.canceled;
  const renewalMs = account.renewalAt || (account.purchasedAt ? account.purchasedAt + 30 * DAY_MS : null);
  const accessMs = account.accessEnds || renewalMs;
  const accessText = fmtDay(accessMs);
  const renewalText = fmtDay(renewalMs);
  const currentRank = PLAN_ORDER.indexOf(planId);
  const downgradeTarget = planId === 'business' ? 'personal' : ((planId === 'personal' || planId === 'trial') ? 'free' : '');
  const planCards = PLAN_ORDER.map((id) => {
    const p = PLAN_RULES[id];
    const on = planId === id;
    let foot = '';
    if (on) foot = '';
    else if (id === 'trial') foot = planId === 'free'
      ? (account.signedIn
        ? `<button type="button" class="btn btn-primary btn-sm" data-action="start-trial">Start 14 day trial</button>`
        : `<a class="btn btn-primary btn-sm" href="${signinFor('Trial')}">Start 14 day trial</a>`)
      : `<button type="button" class="btn btn-quiet btn-sm" disabled aria-disabled="true" title="Trial is available on Free">Start 14 day trial</button>`;
    else if (id === 'personal') foot = planId === 'business'
      ? `<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="personal">Downgrade to Personal</button>`
      : `<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="personal">Choose Personal</button>`;
    else if (id === 'business') foot = `<button type="button" class="btn btn-primary btn-sm" data-action="checkout-plan" data-plan="business">Choose Business</button>`;
    else if (id === 'free') foot = account.signedIn && currentRank > PLAN_ORDER.indexOf('free')
      ? `<button type="button" class="btn btn-quiet btn-sm" data-action="downgrade-ask" data-plan="free">Switch to Free</button>`
      : '';
    else foot = `<a class="btn btn-secondary btn-sm" href="${withBase('/contact/')}">Contact Kleen</a>`;
    return `<div class="plan-card${on ? ' is-current' : ''}" role="group" aria-label="${esc(p.name)} plan${on ? ', current plan' : ''}">
      <span class="plan-top"><span class="plan-name">${esc(p.name)}</span></span>
      <span class="plan-who">${esc(p.who)}</span>
      <span class="plan-price">${esc(p.price)}</span>
      <div class="plan-act">${on ? '<span class="plan-current">Current</span>' : foot}</div>
    </div>`;
  }).join('');
  const planNote = account.signedIn && account.role !== 'owner'
    ? (roleNote(account) || 'Only an owner can change the plan.')
    : '';

  function usageRow(label, value, pct = null, locked = false, segments = 0, used = 0) {
    const hasMeter = typeof pct === 'number';
    let meter = '';
    if (segments > 1) {
      meter = `<span class="usage-meter is-seg" role="img" aria-label="${used} of ${segments} used">${Array.from({ length: segments }, (_, i) => `<i${i < used ? ' class="is-on"' : ''}></i>`).join('')}</span>`;
    } else if (hasMeter) {
      meter = `<span class="usage-meter" aria-hidden="true"><span style="width:${pct}%"></span></span>`;
    }
    return `<div class="usage-row${hasMeter ? ' has-meter' : ''}">
      <div class="usage-top">
        <span class="usage-name">${esc(label)}</span>
        ${locked ? '<span class="pill pill-optional">Locked</span>' : ''}
        ${meter}
        <span class="usage-val num">${esc(value)}</span>
      </div>
    </div>`;
  }

  const savedLimit = rules.maxSavedResults;
  const savedLimitNum = typeof savedLimit === 'number';
  const savedPct = savedLimitNum && savedLimit > 0 ? Math.min(100, Math.round((savedUsed / savedLimit) * 100)) : null;
  const savedValue = savedLimitNum ? `${savedUsed} / ${savedLimit}` : `${savedUsed} / Unlimited`;
  const historyValue = rules.historyDays ? `${rules.historyDays} days` : 'Full history';
  const seatLimitNum = typeof rules.seats === 'number';
  const seatPct = rules.teamDashboard && seatLimitNum && rules.seats > 0 ? Math.min(100, Math.round((usedSeats / rules.seats) * 100)) : null;
  const seatsLocked = !rules.teamDashboard;
  const keysLocked = !rules.apiKeys;
  const seatsValue = seatsLocked ? featureShort('teamDashboard') : (seatLimitNum ? `${usedSeats} / ${rules.seats}` : `${usedSeats} / Custom seats`);
  const keysValue = rules.apiKeys ? `${keysUsed} connected` : featureShort('apiKeys');
  const grace = exportGraceActive(account);
  const exportsLocked = !rules.exports;
  const exportsValue = rules.exports ? 'On' : (grace ? 'Last export only' : featureShort('exports'));
  const usageHtml = `<section class="panel" aria-label="Usage against plan limits">
    <div class="panel-head"><h2 class="section-title">Usage against plan limits</h2></div>
    <div class="usage-list">
      ${usageRow('Saved results', savedValue, savedPct, false, savedLimitNum && savedLimit > 0 ? savedLimit : 0, savedUsed)}
      ${usageRow('History kept', historyValue)}
      ${usageRow('Seats in team list', seatsValue, seatPct, seatsLocked, rules.teamDashboard && seatLimitNum && rules.seats > 1 ? rules.seats : 0, usedSeats)}
      ${usageRow('Provider keys', keysValue, null, keysLocked)}
      ${usageRow('Exports', exportsValue, null, exportsLocked)}
    </div>
  </section>`;

  const markYes = (planName, feature) => `<svg class="cmp-mark" role="img" aria-label="${esc(planName)}: Yes for ${esc(feature)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
  const markNo = (planName, feature) => `<svg class="cmp-mark is-no" role="img" aria-label="${esc(planName)}: No for ${esc(feature)}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6l12 12M18 6l-12 12"/></svg>`;
  const yes = (p, feature, b) => (b ? markYes(p.name, feature) : markNo(p.name, feature));
  const matrixRows = [
    ['Who it is for', (p) => esc(p.who)],
    ['Price', (p) => esc(p.price)],
    ['Account', (p) => esc(p.account)],
    ['Enter tokens by hand', (p, feature) => yes(p, feature, true)],
    ['Provider keys', (p, feature) => yes(p, feature, p.apiKeys)],
    ['History kept', (p) => esc(p.historyDays ? `${p.historyDays} days` : 'Full')],
    ['Saved results', (p) => esc(p.maxSavedResults ? String(p.maxSavedResults) : 'Unlimited')],
    ['Exports (JSON and CSV)', (p, feature) => yes(p, feature, p.exports)],
    ['API and SDK', () => 'Preview'],
    ['Integrations', () => 'Preview'],
    ['Carbon test batch', () => 'Test'],
    ['Seats in team list', (p) => esc(!p.teamDashboard ? 'No team list' : (typeof p.seats === 'number' ? (p.id === 'business' ? `${p.seats} seats included` : String(p.seats)) : 'Custom seats'))],
    ['Team workspace and dashboard', (p, feature) => yes(p, feature, p.teamDashboard)],
  ];
  const compactIds = ['free', 'personal'];
  const compactPick = (key, id) => `<label class="compare-m-pick"><span class="compare-m-label">Plan ${key.toUpperCase()}</span><select class="input compare-m-select" data-compare-select="${key}" aria-label="Plan ${key.toUpperCase()}">${PLAN_ORDER.map((pid) => `<option value="${esc(PLAN_RULES[pid].name)}"${pid === id ? ' selected' : ''}>${esc(PLAN_RULES[pid].name)}</option>`).join('')}</select></label>`;
  const compactTable = `<div class="matrix-compact" data-compare-m>
      <div class="compare-m-picks">${compactPick('a', compactIds[0])}${compactPick('b', compactIds[1])}</div>
      <table class="compare-m-table">
        <caption class="sr-only">Compare two Kleen plans</caption>
        <thead><tr><th scope="col">Feature</th>${compactIds.map((id, i) => `<th scope="col" data-compare-head="${i === 0 ? 'a' : 'b'}">${esc(PLAN_RULES[id].name)}</th>`).join('')}</tr></thead>
        <tbody>
          ${matrixRows.map(([label, fn]) => `<tr><th scope="row">${esc(label)}</th>${compactIds.map((id, i) => {
            const v = fn(PLAN_RULES[id], label);
            const cls = /class="cmp-mark is-no"/.test(v) ? ' class="no"' : (/class="cmp-mark"/.test(v) ? ' class="yes"' : '');
            return `<td${cls} data-compare-cell="${i === 0 ? 'a' : 'b'}">${v}</td>`;
          }).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  const matrixHtml = `<section class="panel" aria-label="Plan matrix">
    <div class="panel-head"><h2 class="section-title">Compare plans</h2><span class="pill pill-optional">Prices</span></div>
    <p class="hint mt8 matrix-note">Carbon test batch orders are demo test orders with no registry record.</p>
    <div class="table-wrap matrix-wrap">
      <table class="table matrix-table">
        <caption class="sr-only">Compare plans</caption>
        <thead><tr><th scope="col">Feature</th>${PLAN_ORDER.map((id) => `<th scope="col" class="${id === planId ? 'is-current' : ''}">${esc(PLAN_RULES[id].name)}${id === planId ? '<span class="sub">Current</span>' : ''}</th>`).join('')}</tr></thead>
        <tbody>
          ${matrixRows.map(([label, fn]) => `<tr><th scope="row">${esc(label)}</th>${PLAN_ORDER.map((id) => `<td class="${id === planId ? 'is-current' : ''}" data-plan="${esc(PLAN_RULES[id].name)}">${fn(PLAN_RULES[id], label)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
      ${compactTable}
    </div>
  </section>`;

  const downgradeRows = (targetId) => {
    const from = rules;
    const to = PLAN_RULES[targetId];
    if (!to) return '';
    const onoff = (b) => (b ? 'On' : 'Locked');
    const rows = [];
    if (from.price !== to.price) rows.push(['Price', `${from.price} -> ${to.price}`]);
    if (from.historyDays !== to.historyDays) rows.push(['History kept', `${from.historyDays ? `${from.historyDays} days` : 'Full'} -> ${to.historyDays ? `${to.historyDays} days` : 'Full'}`]);
    rows.push(['Saved results', `${typeof from.maxSavedResults === 'number' ? from.maxSavedResults : 'Unlimited'} -> ${typeof to.maxSavedResults === 'number' ? to.maxSavedResults : 'Unlimited'}`]);
    if (from.exports !== to.exports) rows.push(['Exports (JSON and CSV)', `${onoff(from.exports)} -> ${onoff(to.exports)}`]);
    if (from.apiKeys !== to.apiKeys) rows.push(['Provider keys', `${onoff(from.apiKeys)} -> ${onoff(to.apiKeys)}`]);
    if (from.teamDashboard !== to.teamDashboard) rows.push(['Team workspace and dashboard', `${onoff(from.teamDashboard)} -> ${onoff(to.teamDashboard)}`]);
    if (from.seats !== to.seats) rows.push(['Seats', `${typeof from.seats === 'number' ? from.seats : 'Custom'} -> ${typeof to.seats === 'number' ? to.seats : 'Custom'}`]);
    if (from.support !== to.support) rows.push(['Support', `${from.support} -> ${to.support}`]);
    return rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
  };
  const targetValid = state.downgrade && PLAN_RULES[state.downgrade] && state.downgrade !== planId && PLAN_ORDER.indexOf(state.downgrade) < currentRank;
  const downgradeHtml = targetValid ? (() => {
    const to = PLAN_RULES[state.downgrade];
    const explainsLock = !to.exports && rules.exports
      ? 'Last export stays available for 30 days.'
      : '';
    return `<section class="panel lock-box" aria-label="Downgrade preview">
      <div class="lock-head"><h2 class="section-title">Downgrade to ${esc(to.name)}?</h2><span class="pill pill-optional">Before you confirm</span></div>
      <p class="hint mt8">What changes:</p>
      <div class="table-wrap mt12" tabindex="0" role="region" aria-label="Downgrade changes">
        <table class="table"><caption class="sr-only">Plan changes after downgrade</caption><thead><tr><th scope="col">Feature</th><th scope="col">Now -> After</th></tr></thead><tbody>${downgradeRows(state.downgrade)}</tbody></table>
      </div>
      <p class="hint mt8">${explainsLock}${explainsLock ? ' Older or over-limit data stays hidden.' : ''}</p>
      <div class="row-actions mt12">
        <button type="button" class="btn btn-primary" data-action="downgrade-confirm" data-plan="${esc(state.downgrade)}">Confirm downgrade to ${esc(to.name)}</button>
        <button type="button" class="btn btn-secondary" data-action="downgrade-cancel">Keep ${esc(rules.name)}</button>
      </div>
    </section>`;
  })() : '';

  const receipts = loadReceipts();
  const receiptRows = receipts.map((r) => `<tr>
      <td class="num stack-lead-a" data-label="Date">${esc(receiptDateText(r))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${esc(r.id)}</span><span class="sub">${esc(r.title)}</span></span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${esc(fmtReceiptUsd(r.amountUsd))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${esc(r.id)}">Download receipt</button></td>
    </tr>`).join('');
  const receiptsHtml = `<section class="panel" aria-label="Receipts">
    <div class="panel-head"><h2 class="section-title">Receipts</h2><span class="pill pill-measured">${receipts.length}</span></div>
    ${receipts.length === 0
      ? '<p class="hint mt8">No receipts yet.</p>'
      : `<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Plan and carbon test batch receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${receiptRows}</tbody></table></div>`}
  </section>`;
  const lastExp = loadLastExport();
  const lastExportHtml = grace ? `<section class="panel" aria-label="Last export">
    <div class="panel-head"><h2 class="section-title">Last export</h2><span class="pill pill-optional">30 day access</span></div>
    <p class="hint">Available until ${esc(fmtDay(account.exportGraceUntil))}.</p>
    ${lastExp ? `<p class="hint mt8">${esc(lastExp.name)} · saved ${esc(String(lastExp.at || '').slice(0, 10))}</p><p class="mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="export-last">Download last export</button></p>` : '<p class="hint mt8">No export file saved before the downgrade.</p>'}
  </section>` : '';

  const accountLine = account.signedIn
    ? `<p class="hint mt8">Signed in as ${esc(account.email || 'Account')}.</p>`
    : (account.email
      ? `<p class="hint mt8">Signed out. ${esc(account.email)}. <a href="${SIGNIN_HREF}">Sign in</a></p>`
      : '<p class="hint mt8">Browser only. No account yet.</p>');
  const renewalHtml = isPaid ? `<div class="mt12">
    ${canceled
      ? `<p class="hint"><strong class="k-inline">Renewal canceled.</strong> ${esc(rules.name)} stays active until ${esc(accessText)}.</p>
         <p class="mt8"><button type="button" class="btn btn-secondary btn-sm" data-action="resume-renewal">Resume renewal</button></p>`
      : `<p class="hint"><strong class="k-inline">Renewal:</strong> ${renewalText ? esc(renewalText) : 'not set'}.</p>`}
    <div class="row-actions mt12">
      ${!canceled ? '<button type="button" class="btn btn-secondary btn-sm" data-action="cancel-renewal">Cancel renewal</button>' : ''}
      ${downgradeTarget ? `<button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="${esc(downgradeTarget)}">Downgrade to ${esc(PLAN_RULES[downgradeTarget].name)}</button>` : ''}
    </div>
  </div>` : (planId === 'trial' && downgradeTarget ? `<div class="row-actions mt12"><button type="button" class="btn btn-secondary btn-sm" data-action="downgrade-ask" data-plan="free">Downgrade to Free</button></div>` : '');

  const chatHtml = `<section class="panel" aria-label="Kleen Chat preview">
    <div class="panel-head"><h2 class="section-title">Kleen Chat</h2><span class="pill pill-optional">Preview</span></div>
    <p class="mt12"><a class="btn btn-secondary btn-sm" href="${withBase('/mockup/chat/')}">Open Kleen Chat preview</a></p>
  </section>`;

  const priceText = `${rules.price}.`;
  return `<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Billing</h1>
      <p class="lead">Current plan, usage and limits. Carbon test batches are demo test orders with no registry record.</p>
    </div>
    ${trialNote}
    <section class="panel" aria-label="Current plan">
      <div class="panel-head"><h2 class="section-title">Current plan</h2><span class="pill pill-measured">${esc(rules.name)}</span></div>
      <p class="hint"><strong class="k-inline">${esc(rules.name)}</strong> · ${esc(priceText)}</p>
      ${accountLine}
      ${renewalHtml}
      ${downgradeHtml}
    </section>
    ${lastExportHtml}
    ${receiptsHtml}
    <section class="panel" aria-label="Change plan">
      <div class="panel-head"><h2 class="section-title">Change plan</h2></div>
      ${planNote ? `<p class="hint">${esc(planNote)}</p>` : ''}
      <p class="hint plans-demo-line">Demo price · test checkout.</p>
      <div class="plan-grid mt12">${planCards}</div>
    </section>
    ${usageHtml}
    ${chatHtml}
    ${matrixHtml}
  </div>`;
}

// ------------------------------------------------------------------ Checkout
