// Public carbon ledger at /ledger/. One normalized data set: entries, payments
// and paid-off totals all reconcile to the same kilograms. Local checkout
// receipts add a payment row and a matching credit-purchase entry row.
import DATA from './ledger-data.js';
import { loadReceipts } from '../app/receipts.js';
import { CONFIDENCE_LABEL, REFERENCE_PENDING } from '../src/constants.js';

const $ = (id) => document.getElementById(id);
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
const r4 = (n) => Math.round(Number(n || 0) * 10000) / 10000;
const num = (n) => (typeof n === 'number' && Number.isFinite(n) ? n : 0);
const fmtInt = (n) => Math.round(num(n)).toLocaleString('en-US');
const fmtDec = (n, d) => num(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtUsd = (n) => '$' + num(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtKg = (kg) => (kg >= 1000 ? fmtDec(kg / 1000, 2) + ' t' : fmtDec(kg, 2) + ' kg');
const fmtKgExact = (kg) => fmtDec(kg, 4) + ' kg';
const fmtDate = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};
const sum = (list, fn) => r4(list.reduce((a, x) => a + num(fn(x)), 0));

const STATUS = { paid: 'Paid in full', partial: 'Partial', pending: 'Pending', unpaid: 'Unpaid', processing: 'Processing', failed: 'Failed' };
const statusClass = (s) => {
  if (s === 'paid') return 'is-paid';
  if (s === 'partial') return 'is-partial';
  if (s === 'pending' || s === 'processing') return 'is-pending';
  if (s === 'failed') return 'is-failed';
  return 'is-unpaid';
};

/* ---------- static ledger data ---------- */
const staticEntries = (Array.isArray(DATA.entries) ? DATA.entries : []).map((e) => {
  const co2Kg = typeof e.co2Kg === 'number' ? e.co2Kg : (e.co2G && e.co2G.mid ? e.co2G.mid / 1000 : 0);
  const paidKg = r4(e.paidKg || 0);
  const pendingKg = r4(e.pendingKg || 0);
  const unretiredKg = typeof e.unretiredKg === 'number' ? e.unretiredKg : r4(Math.max(0, co2Kg - paidKg - pendingKg));
  let status = 'unpaid';
  if (paidKg > 0) status = unretiredKg <= 0.0001 && pendingKg <= 0.0001 ? 'paid' : 'partial';
  else if (pendingKg > 0) status = 'pending';
  return { ...e, co2Kg, paidKg, pendingKg, unretiredKg, status, counted: paidKg > 0, confidence: e.confidence || CONFIDENCE_LABEL };
});

const staticPayments = (Array.isArray(DATA.payments) ? DATA.payments : []).map((p) => {
  const nominalKg = r4(p.kg || 0);
  const coversKg = r4((p.covers || []).reduce((a, c) => a + num(c.kg), 0));
  const paidOffKg = p.status === 'paid' ? r4(p.paidOffKg != null ? p.paidOffKg : (coversKg || nominalKg)) : 0;
  const pendingKg = p.status === 'processing' ? r4(p.pendingKg != null ? p.pendingKg : (coversKg || nominalKg)) : 0;
  return {
    ...p,
    kg: nominalKg,
    co2Kg: p.status === 'failed' ? nominalKg : r4(paidOffKg + pendingKg),
    paidOffKg,
    pendingKg,
    counted: p.status === 'paid',
    referenceId: p.referenceId || REFERENCE_PENDING,
    projectName: p.projectName || REFERENCE_PENDING,
    registryName: p.registryName || REFERENCE_PENDING,
    retirementDate: p.retirementDate || REFERENCE_PENDING,
  };
});
const staticPayById = Object.fromEntries(staticPayments.map((p) => [p.id, p]));

/* ---------- local checkout receipts ---------- */
function localPayments() {
  let list = [];
  try { list = loadReceipts(); } catch (e) { list = []; }
  return (Array.isArray(list) ? list : [])
    .filter((r) => r && r.kind === 'credit' && Number(r.tonnes) > 0)
    .map((r) => {
      const kg = r4(Number(r.tonnes) * 1000);
      return {
        id: String(r.id),
        ts: r.ts,
        portfolio: r.portfolio,
        portfolioName: r.portfolioName || r.portfolio || 'Carbon',
        pricePerTonne: r.pricePerTonne,
        kg,
        tonnes: Number(r.tonnes),
        co2Kg: kg,
        paidOffKg: kg,
        pendingKg: 0,
        amountUsd: num(r.amountUsd),
        status: 'paid',
        counted: true,
        local: true,
        receiptId: r.id,
        referenceId: r.referenceId || REFERENCE_PENDING,
        projectName: r.projectName || REFERENCE_PENDING,
        registryName: r.registryName || REFERENCE_PENDING,
        retirementDate: r.retirementDate || REFERENCE_PENDING,
      };
    });
}
const localPays = localPayments();
const payments = staticPayments.concat(localPays);
const localEntries = localPays.map((p) => ({
  id: p.id,
  ts: p.ts,
  account: { kind: 'checkout', label: 'Checkout' },
  model: 'credit',
  modelName: 'Credit purchase',
  tokens: 0,
  co2Kg: p.kg,
  paidKg: p.kg,
  pendingKg: 0,
  unretiredKg: 0,
  status: 'paid',
  counted: true,
  confidence: CONFIDENCE_LABEL,
  local: true,
  paymentId: p.id,
}));
const entries = staticEntries.concat(localEntries);

/* Entries sit in the period of the payment that covers them, so payment and
   entry rows line up in month and year views. Unpaid rows use their own date. */
function entryPeriodTs(e) {
  const p = e.paymentId ? staticPayById[e.paymentId] : null;
  return (p && String(p.id) !== String(e.id) ? p.ts : e.ts) || e.ts;
}
function inPeriod(ts) {
  const s = String(ts || '');
  if (state.period === 'all') return true;
  return s.slice(0, state.period.length) === state.period;
}

/* ---------- period list ---------- */
const months = {};
function addPeriod(ts) {
  const ym = String(ts || '').slice(0, 7);
  if (/^\d{4}-\d{2}$/.test(ym)) months[ym] = (months[ym] || 0) + 1;
}
entries.forEach((e) => addPeriod(entryPeriodTs(e)));
payments.forEach((p) => addPeriod(p.ts));

function fillPeriods() {
  const sel = $('ledger-period');
  if (!sel) return;
  let html = '<option value="all">All time</option>';
  const ys = [...new Set(Object.keys(months).map((ym) => ym.slice(0, 4)))].sort().reverse();
  if (ys.length) {
    html += '<optgroup label="Years">';
    ys.forEach((y) => { html += '<option value="' + y + '">' + y + '</option>'; });
    html += '</optgroup>';
  }
  const ms = Object.keys(months).sort().reverse();
  if (ms.length) {
    html += '<optgroup label="Months">';
    ms.forEach((m) => {
      const d = new Date(m + '-01T00:00:00Z');
      const label = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
      html += '<option value="' + m + '">' + esc(label) + '</option>';
    });
    html += '</optgroup>';
  }
  sel.innerHTML = html;
  sel.value = state.period;
}

const state = { period: 'all', status: 'all' };

/* ---------- read date ---------- */
function newestRowISO() {
  let best = 0;
  for (const x of entries.concat(payments)) {
    const t = Date.parse(x.ts || '');
    if (Number.isFinite(t) && t > best) best = t;
  }
  return best ? new Date(best).toISOString() : null;
}
function renderReadLine() {
  const el = $('ledger-read');
  if (!el) return;
  const iso = newestRowISO();
  if (!iso) { el.textContent = 'No rows.'; return; }
  const age = Date.now() - Date.parse(iso);
  const stale = age > 86400000;
  const read = fmtDate(iso);
  el.textContent = `Data read ${read} from the newest row.${stale ? ' Data is more than one day old.' : ''}`;
  el.dataset.newest = iso;
  el.dataset.stale = stale ? 'true' : 'false';
  el.classList.toggle('is-stale', stale);
}

/* ---------- render ---------- */
function render() {
  const periodEntries = entries.filter((e) => inPeriod(entryPeriodTs(e)));
  const periodPays = payments.filter((p) => inPeriod(p.ts));

  const co2Kg = sum(periodEntries, (e) => e.co2Kg);
  const paidKg = sum(periodEntries, (e) => e.paidKg);
  const pendingKg = sum(periodEntries, (e) => e.pendingKg);
  const unretiredKg = sum(periodEntries, (e) => e.unretiredKg);
  const paysPaidKg = sum(periodPays, (p) => p.paidOffKg);
  const paysPendingKg = sum(periodPays, (p) => p.pendingKg);
  const pct = co2Kg > 0 ? (paidKg / co2Kg) * 100 : 0;
  const paidPct = co2Kg > 0 ? Math.max(0, Math.min(100, pct)) : 0;
  const pendingPct = co2Kg > 0 ? Math.max(0, Math.min(100 - paidPct, (pendingKg / co2Kg) * 100)) : 0;
  const unretiredPct = Math.max(0, 100 - paidPct - pendingPct);

  const title = $('hero-title');
  if (title) {
    title.textContent = fmtKg(paidKg) + ' CO2 paid off.';
    title.dataset.paidKg = paidKg.toFixed(4);
  }

  const head = $('ledger-head');
  if (head) {
    const periodLabel = state.period === 'all' ? 'All time' : state.period;
    head.dataset.totalCo2Kg = co2Kg.toFixed(4);
    head.dataset.totalPaidKg = paidKg.toFixed(4);
    head.dataset.totalPendingKg = pendingKg.toFixed(4);
    head.dataset.totalUnretiredKg = unretiredKg.toFixed(4);
    head.dataset.paymentPaidKg = paysPaidKg.toFixed(4);
    head.innerHTML =
      '<div class="lh-top">' +
        '<div><div class="lh-kicker mono">' + esc(periodLabel) + ' · ' + esc(fmtInt(periodEntries.length)) + ' ' + (periodEntries.length === 1 ? 'entry' : 'entries') + ' · ' + esc(fmtInt(periodPays.length)) + ' ' + (periodPays.length === 1 ? 'payment' : 'payments') + '</div>' +
        '<div class="lh-big">' + esc(fmtKg(paidKg)) + ' paid off</div>' +
        '<div class="lh-sub">Paid off ' + esc(fmtKgExact(paidKg)) + ' + Pending ' + esc(fmtKgExact(pendingKg)) + ' + Unretired ' + esc(fmtKgExact(unretiredKg)) + ' = CO2 entered ' + esc(fmtKgExact(co2Kg)) + '.</div></div>' +
        '<div class="lh-side"><div class="lh-side-k mono">Paid off</div><div class="lh-side-v">' + esc(fmtDec(paidPct, 1)) + '%</div></div>' +
      '</div>' +
      '<div class="ledger-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(paidPct) + '" aria-valuetext="' + esc(fmtDec(paidPct, 1)) + '% paid off">' +
        '<span class="paid" style="width:' + paidPct.toFixed(2) + '%"></span>' +
        '<span class="pending" style="width:' + pendingPct.toFixed(2) + '%"></span>' +
        '<span class="unretired" style="width:' + unretiredPct.toFixed(2) + '%"></span>' +
      '</div>' +
      '<div class="ledger-legend">' +
        '<span><i></i>Paid off ' + esc(fmtKgExact(paidKg)) + '</span>' +
        '<span><i class="is-mid"></i>Pending ' + esc(fmtKgExact(pendingKg)) + '</span>' +
        '<span><i class="is-off"></i>Unretired ' + esc(fmtKgExact(unretiredKg)) + '</span>' +
      '</div>';
  }

  const stats = $('ledger-stats');
  if (stats) {
    const tile = (numText, label) => '<div class="stat"><span class="stat-num">' + esc(numText) + '</span><span class="stat-lbl">' + esc(label) + '</span></div>';
    stats.innerHTML =
      tile(fmtKg(co2Kg), 'CO2 entered') +
      tile(fmtKg(paidKg), 'Paid off') +
      tile(fmtKg(pendingKg), 'Pending') +
      tile(fmtKg(unretiredKg), 'Unretired');
  }

  /* entries */
  const logRows = periodEntries
    .filter((e) => state.status === 'all' || (state.status === 'offset' ? e.paidKg > 0 : e.status === state.status))
    .slice()
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)) || String(a.id).localeCompare(String(b.id)));
  const countedRows = logRows.filter((e) => e.counted).length;
  const notCountedRows = logRows.length - countedRows;
  const countEl = $('ledger-count');
  if (countEl) countEl.textContent = logRows.length + ' ' + (logRows.length === 1 ? 'entry' : 'entries');
  const logEl = $('ledger-log');
  if (logEl) {
    const filterPaid = sum(logRows, (e) => e.paidKg);
    const filterPending = sum(logRows, (e) => e.pendingKg);
    const filterUnretired = sum(logRows, (e) => e.unretiredKg);
    const filterCo2 = sum(logRows, (e) => e.co2Kg);
    logEl.dataset.totalCo2Kg = filterCo2.toFixed(4);
    logEl.dataset.totalPaidKg = filterPaid.toFixed(4);
    logEl.dataset.totalPendingKg = filterPending.toFixed(4);
    logEl.dataset.totalUnretiredKg = filterUnretired.toFixed(4);
    if (!logRows.length) {
      logEl.innerHTML = '<p class="ld-empty">No entries.</p>';
    } else {
      const body = logRows.map((e) => {
        const statusText = STATUS[e.status] || e.status;
        return '<tr data-entry-id="' + esc(e.id) + '" data-counted="' + (e.counted ? 'true' : 'false') + '">' +
          '<td>' + esc(fmtDate(e.ts)) + '</td>' +
          '<td class="mono">' + esc(e.id) + '</td>' +
          '<td class="mono">' + esc(e.account && e.account.label ? e.account.label : '—') + '</td>' +
          '<td>' + esc(e.modelName || e.model || '—') + '</td>' +
          '<td class="num r">' + esc(fmtInt(e.tokens)) + '</td>' +
          '<td class="num r co2-kg">' + esc(fmtKgExact(e.co2Kg)) + '</td>' +
          '<td class="num r paid-off-kg">' + esc(fmtKgExact(e.paidKg)) + '</td>' +
          '<td class="num r pending-kg">' + esc(fmtKgExact(e.pendingKg)) + '</td>' +
          '<td class="num r unretired-kg">' + esc(fmtKgExact(e.unretiredKg)) + '</td>' +
          '<td><span class="ld-pill ' + statusClass(e.status) + '">' + esc(statusText) + '</span></td>' +
          '<td class="counted-cell"><span class="ld-count ' + (e.counted ? 'is-counted' : 'is-not') + '">' + (e.counted ? 'Counted' : 'Not counted') + '</span></td>' +
          '<td class="confidence-cell">' + esc(e.confidence || CONFIDENCE_LABEL) + '</td>' +
        '</tr>';
      }).join('');
      logEl.innerHTML = '<table class="ld-table ld-entries" data-total-co2-kg="' + filterCo2.toFixed(4) + '" data-total-paid-kg="' + filterPaid.toFixed(4) + '" data-total-pending-kg="' + filterPending.toFixed(4) + '" data-total-unretired-kg="' + filterUnretired.toFixed(4) + '">' +
        '<caption class="sr-only">Public ledger entries by account and model</caption>' +
        '<thead><tr><th scope="col">Date</th><th scope="col">Entry</th><th scope="col">Account</th><th scope="col">Model</th><th scope="col" class="r">Tokens</th><th scope="col" class="r">CO2 kg</th><th scope="col" class="r">Paid off kg</th><th scope="col" class="r">Pending kg</th><th scope="col" class="r">Unretired kg</th><th scope="col">Status</th><th scope="col">Counted</th><th scope="col">Confidence</th></tr></thead>' +
        '<tbody>' + body + '</tbody>' +
        '<tfoot><tr class="ld-total"><td colspan="5">Total · ' + logRows.length + ' entries (' + countedRows + ' counted · ' + notCountedRows + ' not counted)</td>' +
          '<td class="num r">' + esc(fmtKgExact(filterCo2)) + '</td>' +
          '<td class="num r">' + esc(fmtKgExact(filterPaid)) + '</td>' +
          '<td class="num r">' + esc(fmtKgExact(filterPending)) + '</td>' +
          '<td class="num r">' + esc(fmtKgExact(filterUnretired)) + '</td>' +
          '<td colspan="3">Counted = paid off total</td></tr></tfoot>' +
        '</table>';
    }
  }

  /* payments and retired batches */
  const payRows = periodPays.slice().sort((a, b) => String(b.ts).localeCompare(String(a.ts)) || String(a.id).localeCompare(String(b.id)));
  const payCount = $('ledger-pay-count');
  if (payCount) payCount.textContent = payRows.length + ' ' + (payRows.length === 1 ? 'payment' : 'payments');
  const payEl = $('ledger-pay');
  if (payEl) {
    const pPaid = sum(payRows, (p) => p.paidOffKg);
    const pPending = sum(payRows, (p) => p.pendingKg);
    const pCo2 = sum(payRows, (p) => p.co2Kg);
    const pAmount = sum(payRows, (p) => p.amountUsd);
    const pFailed = sum(payRows.filter((p) => p.status === 'failed'), (p) => p.kg);
    const paidCount = payRows.filter((p) => p.status === 'paid').length;
    const procCount = payRows.filter((p) => p.status === 'processing').length;
    const failCount = payRows.filter((p) => p.status === 'failed').length;
    payEl.dataset.totalCo2Kg = pCo2.toFixed(4);
    payEl.dataset.totalPaidKg = pPaid.toFixed(4);
    payEl.dataset.totalPendingKg = pPending.toFixed(4);
    if (!payRows.length) {
      payEl.innerHTML = '<p class="ld-empty">No payments.</p>';
    } else {
      const body = payRows.map((p) => '<tr data-payment-id="' + esc(p.id) + '" data-status="' + esc(p.status) + '"' + (p.local ? ' data-local="true"' : '') + '>' +
        '<td>' + esc(fmtDate(p.ts)) + '</td>' +
        '<td class="mono">' + esc(p.id) + '</td>' +
        '<td>' + esc(p.portfolioName || p.portfolio || '—') + '</td>' +
        '<td class="num r co2-kg">' + esc(fmtKgExact(p.co2Kg)) + '</td>' +
        '<td class="num r paid-off-kg">' + esc(fmtKgExact(p.paidOffKg)) + '</td>' +
        '<td class="num r pending-kg">' + esc(fmtKgExact(p.pendingKg)) + '</td>' +
        '<td class="num r">' + esc(fmtUsd(p.amountUsd)) + '</td>' +
        '<td><span class="ld-pill ' + statusClass(p.status) + '">' + esc(STATUS[p.status] || p.status) + '</span></td>' +
        '<td class="counted-cell"><span class="ld-count ' + (p.counted ? 'is-counted' : 'is-not') + '">' + (p.counted ? 'Counted' : 'Not counted') + '</span></td>' +
        '<td class="ref-cell">' + esc(p.referenceId || REFERENCE_PENDING) + '</td>' +
        '<td class="ref-cell">' + esc(p.projectName || REFERENCE_PENDING) + '</td>' +
        '<td class="ref-cell">' + esc(p.registryName || REFERENCE_PENDING) + '</td>' +
        '<td class="ref-cell">' + esc(p.retirementDate || REFERENCE_PENDING) + '</td>' +
      '</tr>').join('');
      payEl.innerHTML = '<table class="ld-table ld-payments" data-total-co2-kg="' + pCo2.toFixed(4) + '" data-total-paid-kg="' + pPaid.toFixed(4) + '" data-total-pending-kg="' + pPending.toFixed(4) + '">' +
        '<caption class="sr-only">Public ledger payments and retired batches</caption>' +
        '<thead><tr><th scope="col">Date</th><th scope="col">Payment</th><th scope="col">Portfolio</th><th scope="col" class="r">CO2 kg</th><th scope="col" class="r">Paid off kg</th><th scope="col" class="r">Pending kg</th><th scope="col" class="r">Amount</th><th scope="col">Status</th><th scope="col">Counted</th><th scope="col">Reference</th><th scope="col">Project</th><th scope="col">Registry</th><th scope="col">Retirement date</th></tr></thead>' +
        '<tbody>' + body + '</tbody>' +
        '<tfoot><tr class="ld-total"><td colspan="3">Total · ' + payRows.length + ' payments (' + paidCount + ' paid · ' + procCount + ' processing · ' + failCount + ' failed)</td>' +
          '<td class="num r">' + esc(fmtKgExact(pCo2)) + '</td>' +
          '<td class="num r">' + esc(fmtKgExact(pPaid)) + '</td>' +
          '<td class="num r">' + esc(fmtKgExact(pPending)) + '</td>' +
          '<td class="num r">' + esc(fmtUsd(pAmount)) + '</td>' +
          '<td></td>' +
          '<td>Paid off counted</td>' +
          '<td colspan="4">Failed ' + esc(fmtKgExact(pFailed)) + ' not counted</td></tr></tfoot>' +
        '</table>';
    }
  }

  renderReadLine();

  /* Keep the head reconciliation visible in tests and assistive text. */
  if (head) {
    head.setAttribute('aria-label', `Paid off ${fmtKgExact(paidKg)} from entries and ${fmtKgExact(paysPaidKg)} from payments. Pending ${fmtKgExact(pendingKg)} entries and ${fmtKgExact(paysPendingKg)} payments. Unretired ${fmtKgExact(unretiredKg)}.`);
  }
}

/* ---------- controls ---------- */
fillPeriods();
const periodSel = $('ledger-period');
if (periodSel) periodSel.addEventListener('change', () => { state.period = periodSel.value || 'all'; render(); });
const statusSel = $('ledger-status');
if (statusSel) statusSel.addEventListener('change', () => { state.status = statusSel.value || 'all'; render(); });
render();
