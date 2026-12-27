import { displayField, fmtISODay } from './shared.js';
import { withBase } from '../../src/base.js';
import { aggregate, loadSaved, nonOverlappingSaved } from '../analytics.js';
import { esc, fmtRange, fmtUSD, sig } from '../format.js';
import { visibleResults } from '../plans.js';
import { TEST_FIELD, loadReceipts, receiptDateText } from '../receipts.js';

export const CARBON_PORTFOLIOS = [
  ['value', 'Value', 12],
  ['impactLite', 'Impact Lite', 16],
  ['impact', 'Impact', 20],
];
export async function viewCarbon(state, account) {
  const { default: ledgerPayments } = await import('../../ledger/ledger-payments.js');
  const head = `<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Carbon</p>
    <h1>Carbon</h1>
    <p class="lead"><span class="pill pill-optional">Test</span> Test orders from saved results.</p>
  </div>`;
  const allSaved = visibleResults(account, loadSaved());
  const countedSaved = nonOverlappingSaved(allSaved);
  const agg = aggregate(countedSaved);
  const t = agg.totals;
  const co2 = fmtRange(t.co2, 'co2');
  const tonnesMid = t.co2.mid / 1e6;
  const tonnesLow = t.co2.low / 1e6;
  const tonnesHigh = t.co2.high / 1e6;
  const fmtTonnes = (v) => sig(v, 3);
  const savedHtml = t.count === 0
    ? `<section class="panel empty-state" aria-label="No saved usage">
        <h2 class="panel-title">No saved results yet.</h2>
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
            <div class="stat-head"><span class="stat-name">Credits to pay it off</span><span class="pill pill-optional">1 credit = 1,000 kg CO2</span></div>
            <div class="stat-big">${fmtTonnes(tonnesMid)} ${Math.abs(tonnesMid - 1) < 0.0005 ? 'credit' : 'credits'}</div>
            <div class="stat-range">Range ${fmtTonnes(tonnesLow)} – ${fmtTonnes(tonnesHigh)} credits</div>
          </div>
        </div>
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
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${esc(r.referenceId || TEST_FIELD)}</span></td>
      <td class="stack-pair" data-label="Project"><span class="stack-val">${esc(r.projectName || TEST_FIELD)}</span></td>
      <td class="stack-pair" data-label="Registry"><span class="stack-val">${esc(r.registryName || TEST_FIELD)}</span></td>
      <td class="stack-pair" data-label="Retirement date"><span class="stack-val">${esc(r.retirementDate || TEST_FIELD)}</span></td>
      <td class="r stack-action"><button type="button" class="btn btn-secondary btn-sm" data-action="download-receipt" data-id="${esc(r.id)}">Download receipt</button></td>
    </tr>`).join('');
  const paidBatches = ledgerPayments.filter((p) => p.status === 'paid');
  const published = (v) => displayField(v, '');
  const registryMissing = 'Registry details not published';
  const registryLine = (p) => {
    const details = [];
    const project = published(p.projectName);
    const registry = published(p.registryName);
    const retirement = published(p.retirementDate);
    if (project) details.push(`Project ${project}`);
    if (registry) details.push(`Registry ${registry}`);
    if (retirement) details.push(`Retired ${retirement}`);
    return details.length ? details.join(' · ') : registryMissing;
  };
  const allRegistryMissing = paidBatches.length > 0 && paidBatches.every((p) => registryLine(p) === registryMissing);
  const retiredRows = paidBatches.map((p) => `<tr>
      <td class="num stack-lead-a" data-label="Date">${esc(fmtISODay(p.ts))}</td>
      <td class="stack-pair" data-label="Batch"><span class="stack-val"><span class="model-name">${esc(p.id)}</span><span class="sub">${esc(p.portfolioName || p.portfolio)}</span>${allRegistryMissing ? '' : `<span class="batch-registry-note">${esc(registryLine(p))}</span>`}</span></td>
      <td class="r num stack-pair" data-label="CO2"><span class="stack-val">${esc(Number(p.paidOffKg || p.kg || 0).toLocaleString('en-US', { maximumFractionDigits: 4 }))} kg</span></td>
      <td class="stack-pair" data-label="Reference"><span class="stack-val">${esc(displayField(p.referenceId))}</span></td>
    </tr>`).join('');
  return `<div class="stack">
    ${head}
    ${savedHtml}
    <div class="dash-cols">
      <section class="panel" aria-label="Test order">
        <div class="panel-head"><h2 class="section-title">Test order</h2><span class="pill pill-optional">1 credit = 1 tonne CO2</span></div>
        <div class="int-form">
          <label><span class="field-label">Portfolio</span><select class="input" id="cr-portfolio" data-field="cr-portfolio">${CARBON_PORTFOLIOS.map(([id, name, price]) => `<option value="${id}"${port === id ? ' selected' : ''}>${name} · $${price} per tonne</option>`).join('')}</select></label>
          <label><span class="field-label">Tonnes of CO2</span><input class="input mono" id="cr-tonnes" data-field="cr-tonnes" type="number" inputmode="decimal" enterkeyhint="done" autocomplete="off" min="0.01" step="0.01" value="${esc(tonnesDraft)}"></label>
        </div>
        <p class="hint mt8">Test total: <strong class="mono" id="cr-total">${esc(fmtUSD(liveUsd))}</strong></p>
        <p class="mt12 row-actions"><button type="button" class="btn btn-primary" data-action="credits-buy">Start test order</button></p>
        ${state.creditsNote ? `<p class="hint mt8" role="status">${esc(state.creditsNote)}</p>` : ''}
      </section>
      <section class="panel" aria-label="Test receipts">
        <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="pill pill-measured">${receipts.length}</span></div>
        ${receipts.length === 0
          ? '<p class="hint">No test orders yet.</p>'
          : `<p class="hint">Test tonnes: <strong class="mono">${esc(sig(totalTonnes, 3))} t</strong> · ${esc(fmtUSD(totalUsd))}.</p><div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Carbon credit receipts</caption><thead><tr><th scope="col">Date</th><th scope="col">Order</th><th scope="col" class="r">CO2</th><th scope="col" class="r">Amount</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>${receiptRows}</tbody></table></div>`}
      </section>
    </div>
    <section class="panel" aria-label="Carbon ledger">
      <div class="panel-head"><h2 class="section-title">Public ledger retired batches</h2><span class="pill pill-measured">${paidBatches.length} paid</span></div>
      ${allRegistryMissing ? `<p class="hint mt8 batch-registry-section-note">${esc(registryMissing)}</p>` : ''}
      ${retiredRows ? `<div class="table-wrap stack-wrap mt12"><table class="table stack-table"><caption class="sr-only">Public ledger retired batches</caption><thead><tr><th scope="col">Date</th><th scope="col">Batch</th><th scope="col" class="r">CO2</th><th scope="col">Reference</th></tr></thead><tbody>${retiredRows}</tbody></table></div>` : ''}
      <p class="mt12"><a class="btn btn-secondary btn-sm" href="${withBase('/ledger/')}">View the public ledger</a></p>
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Team
