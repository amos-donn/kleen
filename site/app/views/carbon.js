import { displayField, fmtISODay } from './shared.js';
import { withBase } from '../../src/base.js';
import { aggregate, loadSaved, nonOverlappingSaved } from '../analytics.js';
import { esc, fmtRange, fmtUSD, sig } from '../format.js';
import { visibleResults } from '../plans.js';
import { loadReceipts, receiptDateText } from '../receipts.js';

export const CARBON_PORTFOLIOS = [
  ['value', 'Value', 12],
  ['impactLite', 'Impact Lite', 16],
  ['impact', 'Impact', 20],
];
export async function viewCarbon(state, account) {
  const { default: ledgerPayments } = await import('../../ledger/ledger-payments.js');
  const allSaved = visibleResults(account, loadSaved());
  const countedSaved = nonOverlappingSaved(allSaved);
  const agg = aggregate(countedSaved);
  const t = agg.totals;
  const head = `<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon test batches</h1>
    <p class="lead">${t.count > 0 ? 'Saved results estimate CO2. Test orders are whole-tonne test batches, separate from saved results.' : 'No saved result linked - test order only.'} Public ledger batches are demo test batches with no registry record.</p>
  </div>`;
  const co2 = fmtRange(t.co2, 'co2');
  const tonnesMid = t.co2.mid / 1e6;
  const tonnesLow = t.co2.low / 1e6;
  const tonnesHigh = t.co2.high / 1e6;
  const fmtTonnes = (v) => sig(v, 3);
  const fmtCredits = (v) => (Number(v) > 0 && Number(v) < 0.001 ? '<0.001' : fmtTonnes(v));
  const creditsRange = (low, high) => {
    const l = Number(low), h = Number(high);
    if (h > 0 && h < 0.001) return '<0.001';
    return `${l > 0 && l < 0.001 ? '<0.001' : fmtTonnes(l)} – ${fmtTonnes(h)}`;
  };
  const fmtBatchKg = (kg) => `${(Number(kg) || 0).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg`;
  const savedHtml = t.count === 0
    ? `<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved result linked - test order only.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>`
    : `<section class="panel carbon-saved-panel" aria-label="Saved usage">
        <div class="panel-head"><h2 class="section-title">CO2 from saved results</h2><span class="pill pill-estimated">Estimated</span></div>
        <div class="stats stats-2 carbon-stats">
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Total CO2</span></div>
            <div class="stat-big">${co2.mid}</div>
            <div class="stat-range">Range ${co2.range}</div>
          </div>
          <div class="stat">
            <div class="stat-head"><span class="stat-name">Saved CO2 in tonnes (tCO2e)</span><span class="pill pill-optional">1 tCO2e test batch = 1,000 kg CO2</span></div>
            <div class="stat-big">${fmtCredits(tonnesMid)} tCO2e</div>
            <div class="stat-range">Range ${creditsRange(tonnesLow, tonnesHigh)} tCO2e</div>
          </div>
        </div>
        <p class="hint mt8">These are tCO2e test batch estimates, not registry credits; public ledger batches are demo test batches with no registry record.</p>
      </section>`;
  const receipts = loadReceipts().filter((r) => r.kind === 'credit');
  const totalTonnes = receipts.reduce((a, r) => a + (Number(r.tonnes) || 0), 0);
  const totalUsd = receipts.reduce((a, r) => a + (Number(r.amountUsd) || 0), 0);
  const f = state.fields || {};
  const port = f['cr-portfolio'] || 'value';
  const tonnesDraft = f['cr-tonnes'] !== undefined ? f['cr-tonnes'] : '1';
  const current = CARBON_PORTFOLIOS.find((x) => x[0] === port) || CARBON_PORTFOLIOS[0];
  const liveUsd = Number(tonnesDraft) > 0 ? Number(tonnesDraft) * current[2] : 0;
  const receiptRows = receipts.map((r) => `<tr>
      <td class="num stack-lead-a" data-label="Date">${esc(receiptDateText(r))}</td>
      <td class="stack-pair" data-label="Order"><span class="stack-val"><span class="model-name">${esc(r.id)}</span><span class="sub">${esc(r.portfolioName || r.portfolio)}</span></span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${esc(sig(Number(r.tonnes) || 0, 3))} t</span></td>
      <td class="r num stack-pair" data-label="Amount"><span class="stack-val">${esc(fmtUSD(Number(r.amountUsd) || 0))}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${esc(r.id)}">Download receipt</button></td>
    </tr>`).join('');
  const paidBatches = ledgerPayments.filter((p) => p.status === 'paid');
  const published = (v) => displayField(v, 'Not issued (test ledger)');
  const registryLine = (p) => {
    const details = [];
    details.push(`Project ${published(p.projectName)}`);
    details.push(`Registry ${published(p.registryName)}`);
    details.push(`Retirement date ${published(p.retirementDate)}`);
    return details.join(' · ');
  };
  const retiredRows = paidBatches.map((p) => `<tr>
      <td class="num stack-lead-a" data-label="Date">${esc(fmtISODay(p.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${esc(p.id)}</span><span class="sub">${esc(p.portfolioName || p.portfolio)}</span>${registryLine(p) ? `<span class="batch-registry-note">${esc(registryLine(p))}</span>` : ''}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${esc(fmtBatchKg(p.paidOffKg || p.kg))}</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${esc(displayField(p.referenceId))}</span></td>
    </tr>`).join('');
  return `<div class="stack">
    ${head}
    ${savedHtml}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 tCO2e test batch = 1,000 kg CO2</span></div>
        <p class="hint mt8" data-test-batch-note><strong>Whole-tonne test batch.</strong> This test order buys a separate test batch (default 1 tCO2e = 1,000 kg CO2)${t.count > 0 ? `; it is not the saved result amount (${esc(co2.mid)})` : ''}. Change the tonnes below to order a different test batch size.</p>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${CARBON_PORTFOLIOS.map(([id, name, price]) => `<option value="${id}"${port === id ? ' selected' : ''}>${name} · $${price} per tonne</option>`).join('')}</select></label>
          <label><span class="field-label">Test batch size (tonnes)</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${esc(tonnesDraft)}"></label>
        </div>
        <p class="hint mt8">Test order total: <strong class="mono" id="cr-total">${esc(fmtUSD(liveUsd))}</strong></p>
        <p class="hint mt8">Batch weights are rounded to the nearest kg; portfolio prices are assumptions.</p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${state.creditsNote ? `<p class="hint mt8" role="status">${esc(state.creditsNote)}</p>` : ''}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${receipts.length}</span></div>
        ${receipts.length === 0
          ? '<p class="hint">No test orders yet.</p>'
          : `<p class="hint">Test tonnes: <strong class="mono">${esc(sig(totalTonnes, 3))} tCO2e</strong> · ${esc(fmtUSD(totalUsd))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon test batch receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${receiptRows}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger test batches</h2><span class="pill pill-measured">${paidBatches.length} demo test</span></div>
      <p class="hint mt8">Demo test batches with no registry record.</p>
      ${retiredRows ? `<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger test batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${retiredRows}</tbody></table></div>` : ''}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${withBase('/ledger/')}">View the public ledger</a></p>
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Team
