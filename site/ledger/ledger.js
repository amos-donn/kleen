// Public carbon ledger at /ledger/. One static data set: entries, payments and
// totals all reconcile to the same kilograms. Local checkout receipts stay in
// this browser and are not part of the public ledger.
import DATA from './ledger-data-lean.js';
import { CONFIDENCE_LABEL } from '../src/constants.js';

const $ = (id) => document.getElementById(id);
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
const r4 = (n) => Math.round(Number(n || 0) * 10000) / 10000;
const num = (n) => (typeof n === 'number' && Number.isFinite(n) ? n : 0);
const fmtInt = (n) => Math.round(num(n)).toLocaleString('en-US');
const fmtDec = (n, d) => num(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtUsd = (n) => '$' + num(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtKg1 = (kg) => fmtDec(kg, 1) + ' kg';
const dg = (kg) => String(Math.round(num(kg) * 10000));
const fmtTExact = (kg) => fmtDec(kg / 1000, 2) + ' t';
const TOL = 0.0001;
const r1 = (n) => Math.round(Number(n || 0) * 10) / 10;
const alloc1 = (values, target) => {
  const targetUnits = Math.round(Number(target || 0) * 10);
  const items = values.map((v, i) => {
    const x = Number(v || 0) * 10;
    const floor = Math.floor(x + 1e-9);
    return { i, floor, frac: x - floor };
  });
  let rem = targetUnits - items.reduce((a, x) => a + x.floor, 0);
  const order = [...items].sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (const it of order) {
    if (rem <= 0) break;
    it.floor += 1;
    rem -= 1;
  }
  const out = Array(values.length).fill(0);
  for (const it of items) out[it.i] = it.floor / 10;
  return out;
};
const fmtDate = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Date missing';
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};
const fmtDateTime = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Date missing';
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const date = `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  const ss = String(d.getUTCSeconds()).padStart(2, '0');
  return `${date}, ${hh}:${mm}:${ss} UTC`;
};
const sum = (list, fn) => r4(list.reduce((a, x) => a + num(fn(x)), 0));
const plural = (n, one, many) => `${fmtInt(n)} ${n === 1 ? one : (many || one + 's')}`;
const isMissing = (s) => /^Missing:/i.test(String(s || ''));

const ENTRY_STATUS = { paid: 'Test only - not retired', partial: 'Partial', pending: 'Pending', unpaid: 'Unpaid' };
const ENTRY_COUNTS = { paid: 'Test only - not retired', partial: 'Partial', pending: 'Pending', unpaid: 'Unpaid' };
const PAY_STATUS = { paid: 'Test only - not retired', processing: 'Processing', failed: 'Failed' };
const PAY_COUNTS = { paid: 'Test only - not retired', processing: 'Pending', failed: 'Not counted' };
const MISSING_LABEL = 'Not issued (test ledger)';
const BUCKETS = [
  ['paid', 'Paid off'],
  ['partial', 'Partial'],
  ['pending', 'Pending'],
  ['unpaid', 'Unpaid'],
];
const statusClass = (s) => {
  if (s === 'paid') return 'is-paid';
  if (s === 'partial') return 'is-partial';
  if (s === 'pending' || s === 'processing') return 'is-pending';
  if (s === 'failed') return 'is-failed';
  return 'is-unpaid';
};

/* ---------- static ledger data ---------- */
const staticPayments = (Array.isArray(DATA.payments) ? DATA.payments : []).map((p) => {
  const covers = (Array.isArray(p.covers) ? p.covers : []).map((c) => ({ id: String(c.id), kg: r4(c.kg) }));
  const coversKg = r4(covers.reduce((a, c) => a + c.kg, 0));
  const nominalKg = r4(p.kg || 0);
  const paidOffKg = p.status === 'paid' ? r4(p.paidOffKg != null ? p.paidOffKg : (coversKg || nominalKg)) : 0;
  const pendingKg = p.status === 'processing' ? r4(p.pendingKg != null ? p.pendingKg : (coversKg || nominalKg)) : 0;
  const missing = (field) => {
    if (p.status === 'failed') return `Missing: ${field} (payment failed)`;
    if (p.status === 'processing') return `Missing: ${field} (payment still processing)`;
    return `Missing: ${field}`;
  };
  const receiptId = p.receiptId ? String(p.receiptId) : null;
  return {
    ...p,
    covers,
    receiptId,
    kg: nominalKg,
    orderKg: nominalKg,
    coveredKg: r4(paidOffKg + pendingKg),
    co2Kg: r4(paidOffKg + pendingKg),
    paidOffKg,
    pendingKg,
    counted: p.status === 'paid',
    referenceId: p.referenceId || receiptId || missing('receipt ID'),
    projectName: p.projectName || missing('project name'),
    registryName: p.registryName || missing('registry name'),
    retirementDate: p.retirementDate || missing('retirement date'),
    entryIds: covers.map((c) => c.id),
  };
});
const staticPayById = Object.fromEntries(staticPayments.map((p) => [p.id, p]));

const staticEntriesRaw = (Array.isArray(DATA.entries) ? DATA.entries : []).map((e) => {
  const co2Kg = r4(typeof e.co2Kg === 'number' ? e.co2Kg : (e.co2G && e.co2G.mid ? e.co2G.mid / 1000 : 0));
  const paidKg = r4(e.paidKg || 0);
  const pendingKg = r4(e.pendingKg || 0);
  const unretiredKg = typeof e.unretiredKg === 'number' ? r4(e.unretiredKg) : r4(Math.max(0, co2Kg - paidKg - pendingKg));
  let status = 'unpaid';
  if (paidKg > 0) status = unretiredKg <= TOL && pendingKg <= TOL ? 'paid' : 'partial';
  else if (pendingKg > 0) status = 'pending';
  return { ...e, co2Kg, paidKg, pendingKg, unretiredKg, status, counted: paidKg > 0, confidence: e.confidence || CONFIDENCE_LABEL };
});
const coverPaymentIds = new Map();
for (const p of staticPayments) {
  for (const c of p.covers) {
    if (!coverPaymentIds.has(c.id)) coverPaymentIds.set(c.id, []);
    if (!coverPaymentIds.get(c.id).includes(p.id)) coverPaymentIds.get(c.id).push(p.id);
  }
}
const entries = staticEntriesRaw.map((e) => ({
  ...e,
  paymentIds: [...new Set([
    ...(coverPaymentIds.get(e.id) || []),
    ...(Array.isArray(e.paymentIds) ? e.paymentIds : []),
    ...(e.paymentId ? [e.paymentId] : []),
  ])].filter((id) => Boolean(staticPayById[id])),
}));
const payments = staticPayments;

/* Entries sit in the period of the payment that covers them, so payment and
   entry rows line up in month and year views. Unpaid rows use their own date. */
function entryPeriodTs(e) {
  const pid = e.paymentId || (e.paymentIds && e.paymentIds[0]);
  const p = pid ? staticPayById[pid] : null;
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

const state = { period: 'all' };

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

function periodLabel() {
  const sel = $('ledger-period');
  if (!sel) return state.period === 'all' ? 'All time' : state.period;
  const opt = [...sel.options].find((o) => o.value === state.period);
  return opt ? opt.textContent : (state.period === 'all' ? 'All time' : state.period);
}

/* ---------- read date ---------- */
function newestEntryISO() {
  let best = 0;
  for (const x of entries) {
    const t = Date.parse(x.ts || '');
    if (Number.isFinite(t) && t > best) best = t;
  }
  return best ? new Date(best).toISOString() : null;
}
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
  const entryIso = newestEntryISO();
  const fresh = $('ledger-freshness');
  const when = entryIso ? fmtDateTime(entryIso) : '';
  if (fresh) fresh.textContent = entryIso ? `Newest entry: ${when}.` : '';
  el.dataset.newest = entryIso || newestRowISO() || '';
  el.dataset.stale = 'false';
  el.dataset.fixed = 'true';
  el.classList.remove('is-stale');
}

/* ---------- totals from rows ---------- */
function computeTotals(entryRows, payRows) {
  const co2EnteredKg = sum(entryRows, (e) => e.co2Kg);
  const entryPaidKg = sum(entryRows, (e) => e.paidKg);
  const entryPendingKg = sum(entryRows, (e) => e.pendingKg);
  const entryUnretiredKg = sum(entryRows, (e) => e.unretiredKg);
  const paidOffKg = sum(payRows.filter((p) => p.status === 'paid'), (p) => p.paidOffKg);
  const pendingKg = sum(payRows.filter((p) => p.status === 'processing'), (p) => p.pendingKg);
  const unretiredKg = r4(co2EnteredKg - paidOffKg - pendingKg);
  const buckets = BUCKETS.map(([key, label]) => {
    const rows = entryRows.filter((e) => e.status === key);
    return { key, label, count: rows.length, kg: sum(rows, (e) => e.co2Kg) };
  });
  const bucketSumKg = sum(buckets, (b) => b.kg);
  const failedRows = payRows.filter((p) => p.status === 'failed');
  return {
    co2EnteredKg,
    entryPaidKg,
    entryPendingKg,
    entryUnretiredKg,
    paidOffKg,
    pendingKg,
    unretiredKg,
    buckets,
    bucketSumKg,
    ordersKg: sum(payRows, (p) => p.orderKg),
    failedKg: sum(failedRows, (p) => p.orderKg),
    failedCoveredKg: sum(failedRows, (p) => p.coveredKg),
    amountUsd: sum(payRows, (p) => p.amountUsd),
    entries: entryRows.length,
    countedEntries: entryRows.filter((e) => e.counted).length,
    notCountedEntries: entryRows.length - entryRows.filter((e) => e.counted).length,
    payments: payRows.length,
    paidPayments: payRows.filter((p) => p.status === 'paid').length,
    processingPayments: payRows.filter((p) => p.status === 'processing').length,
    failedPayments: failedRows.length,
  };
}

/* ---------- reconciliation block ---------- */
function renderHead(t, label, bucketShownKg) {
  const head = $('ledger-head');
  if (!head) return;
  head.dataset.co2EnteredDg = dg(t.co2EnteredKg);
  head.dataset.paidOffDg = dg(t.paidOffKg);
  head.dataset.pendingDg = dg(t.pendingKg);
  head.dataset.unretiredDg = dg(t.unretiredKg);
  head.dataset.bucketSumDg = dg(t.bucketSumKg);
  head.dataset.entriesCount = String(t.entries);
  head.dataset.countedEntriesCount = String(t.countedEntries);
  head.dataset.notCountedEntriesCount = String(t.notCountedEntries);
  head.dataset.paymentsCount = String(t.payments);
  head.dataset.paidPaymentsCount = String(t.paidPayments);
  head.dataset.processingPaymentsCount = String(t.processingPayments);
  head.dataset.failedPaymentsCount = String(t.failedPayments);
  head.dataset.failedDg = dg(t.failedKg);
  head.dataset.ordersDg = dg(t.ordersKg);
  for (const b of t.buckets) {
    const key = b.key.charAt(0).toUpperCase() + b.key.slice(1);
    head.dataset['bucket' + key + 'Dg'] = dg(b.kg);
    head.dataset['bucket' + key + 'Count'] = String(b.count);
  }
  const paidShare = t.co2EnteredKg > 0 ? Math.max(0, (t.paidOffKg / t.co2EnteredKg) * 100) : 0;
  const pendingShare = t.co2EnteredKg > 0 ? Math.max(0, (t.pendingKg / t.co2EnteredKg) * 100) : 0;
  const unretiredShare = t.co2EnteredKg > 0 ? Math.max(0, (t.unretiredKg / t.co2EnteredKg) * 100) : 0;
  const dCo2 = r1(t.co2EnteredKg);
  const dPaid = r1(t.paidOffKg);
  const dPending = r1(t.pendingKg);
  const dUnretired = r1(dCo2 - dPaid - dPending);
  const bucketShown = Array.isArray(bucketShownKg) ? bucketShownKg : t.buckets.map((b) => r1(b.kg));
  const fig = (key, labelText, rule, kg) => (
    '<div class="recon-fig recon-' + key + '" data-fig="' + key + '">' +
      '<dt>' + esc(labelText) + '</dt>' +
      '<dd><span class="recon-kg" data-figure="' + key + '">' + esc(fmtKg1(kg)) + '</span>' +
      '<span class="recon-t" title="' + esc(fmtTExact(kg)) + '">' + esc(fmtTExact(kg)) + '</span>' +
      '<span class="recon-rule">' + esc(rule) + '</span></dd>' +
    '</div>'
  );
  const bucketParts = t.buckets.map((b, i) => (
    '<span class="recon-bucket">' + esc(b.label) + ' (' + esc(plural(b.count, 'entry', 'entries')) + ') ' +
    '<strong data-bucket-kg="' + b.key + '">' + esc(fmtKg1(bucketShown[i])) + '</strong></span>'
  )).join(' + ');
  head.innerHTML =
    '<div class="lh-top">' +
      '<div>' +
        '<div class="lh-kicker mono">' + esc(label) + ' · ' + esc(plural(t.entries, 'entry', 'entries')) + ' · ' + esc(fmtInt(t.countedEntries)) + ' counted · ' + esc(plural(t.payments, 'payment', 'payments')) + '</div>' +
        '<h2 id="ledger-recon-title" class="recon-title">Reconciliation</h2>' +
        '<div class="lh-big"><span class="ld-nowrap">' + esc(fmtKg1(dPaid)) + '</span> CO2 in demo test batches with no registry record</div>' +
        '<div class="lh-sub">Figures shown in kg to one decimal. Totals equal the sum of the displayed rows; t lines show tCO2e to two decimals.</div>' +
      '</div>' +
    '<dl class="recon-grid">' +
      fig('co2Entered', 'CO2 entered', 'All entry rows', dCo2) +
      fig('paidOff', 'Paid off', 'Test batches only · not retired', dPaid) +
      fig('pending', 'Pending', 'Payments still processing', dPending) +
      fig('unretired', 'Unretired', 'CO2 entered − paid off − pending', dUnretired) +
    '</dl>' +
    '<div class="recon-equations">' +
      '<p class="recon-eq" data-equation="rule"><span class="recon-eq-label">Rule</span> CO2 entered <strong>' + esc(fmtKg1(dCo2)) + '</strong> − Paid off <strong>' + esc(fmtKg1(dPaid)) + '</strong> − Pending <strong>' + esc(fmtKg1(dPending)) + '</strong> = Unretired <strong>' + esc(fmtKg1(dUnretired)) + '</strong></p>' +
      '<p class="recon-eq" data-equation="sum"><span class="recon-eq-label">Totals row</span> Paid off <strong>' + esc(fmtKg1(dPaid)) + '</strong> + Pending <strong>' + esc(fmtKg1(dPending)) + '</strong> + Unretired <strong>' + esc(fmtKg1(dUnretired)) + '</strong> = CO2 entered <strong>' + esc(fmtKg1(dCo2)) + '</strong></p>' +
      '<p class="recon-eq recon-eq-buckets" data-equation="buckets"><span class="recon-eq-label">Status buckets</span> ' + bucketParts + ' = CO2 entered <strong data-bucket-sum>' + esc(fmtKg1(dCo2)) + '</strong></p>' +
    '</div>' +
    '<p class="recon-counts">' + esc(fmtInt(t.entries)) + ' entries shown, ' + esc(fmtInt(t.countedEntries)) + ' counted entries, ' + esc(plural(t.payments, 'payment', 'payments')) + ' shown. Paid off uses ' + esc(plural(t.paidPayments, 'test batch payment', 'test batch payments')) + ' only; pending uses ' + esc(plural(t.processingPayments, 'processing payment', 'processing payments')) + ' only. ' + esc(plural(t.failedPayments, 'failed payment', 'failed payments')) + ' (' + esc(fmtKg1(t.failedKg)) + ' order size) ' + (t.failedPayments === 1 ? 'is' : 'are') + ' not counted.</p>' +
    '<div class="ledger-bar" role="progressbar" aria-label="Paid off, pending and unretired shares of CO2 entered" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + paidShare.toFixed(2) + '" aria-valuetext="Paid off ' + esc(fmtKg1(dPaid)) + ' of ' + esc(fmtKg1(dCo2)) + '">' +
      '<span class="paid" style="width:' + paidShare.toFixed(2) + '%"></span>' +
      '<span class="pending" style="width:' + pendingShare.toFixed(2) + '%"></span>' +
      '<span class="unretired" style="width:' + unretiredShare.toFixed(2) + '%"></span>' +
    '</div>' +
    '<div class="ledger-legend">' +
      '<span><i></i>Paid off ' + esc(fmtKg1(dPaid)) + '</span>' +
      '<span><i class="is-mid"></i>Pending ' + esc(fmtKg1(dPending)) + '</span>' +
      '<span><i class="is-off"></i>Unretired ' + esc(fmtKg1(dUnretired)) + '</span>' +
    '</div>';
}

/* ---------- render ---------- */
const openLists = { entries: false, payments: false };
const ENTRY_PREVIEW = 5;
const PAY_PREVIEW = 3;

function syncListControls(entryCount, payCount) {
  const make = (kind, total, preview, labelOne, labelMany) => {
    const id = kind === 'entries' ? 'ledger-log' : 'ledger-pay';
    const wrapId = kind === 'entries' ? 'ledger-log-more' : 'ledger-pay-more';
    let wrap = $(wrapId);
    const host = $(id);
    if (!wrap && host) {
      wrap = document.createElement('div');
      wrap.className = 'ld-more-wrap';
      wrap.id = wrapId;
      host.insertAdjacentElement('afterend', wrap);
    }
    const table = host && host.querySelector('table');
    if (!wrap || !table) return;
    const needs = total > preview;
    table.classList.toggle('is-expanded', !!openLists[kind]);
    let btn = wrap.querySelector('[data-ld-more]');
    if (!needs) { wrap.innerHTML = ''; return; }
    if (!btn) {
      wrap.innerHTML = '<button type="button" class="btn btn-quiet btn-sm ld-more" data-ld-more="' + kind + '" aria-controls="' + id + '" aria-expanded="false"></button>';
      btn = wrap.querySelector('[data-ld-more]');
      btn.addEventListener('click', () => {
        openLists[kind] = !openLists[kind];
        renderListState();
      });
    }
    const open = !!openLists[kind];
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? (kind === 'entries' ? 'Show fewer entries' : 'Show fewer payments') : 'Show all ' + fmtInt(total) + ' ' + (total === 1 ? labelOne : labelMany);
  };
  make('entries', entryCount, ENTRY_PREVIEW, 'entry', 'entries');
  make('payments', payCount, PAY_PREVIEW, 'payment', 'payments');
}

function renderListState() {
  for (const kind of ['entries', 'payments']) {
    const id = kind === 'entries' ? 'ledger-log' : 'ledger-pay';
    const table = $(id) && $(id).querySelector('table');
    if (table) table.classList.toggle('is-expanded', !!openLists[kind]);
    const wrap = $(kind === 'entries' ? 'ledger-log-more' : 'ledger-pay-more');
    const btn = wrap && wrap.querySelector('[data-ld-more]');
    if (btn) {
      const open = !!openLists[kind];
      const total = table ? table.querySelectorAll('tbody tr').length : 0;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (kind === 'entries') btn.textContent = open ? 'Show fewer entries' : 'Show all ' + fmtInt(total) + ' entries';
      else btn.textContent = open ? 'Show fewer payments' : 'Show all ' + fmtInt(total) + ' payments';
    }
  }
}

function shownEntryCo2(logRows, t) {
  const dCo2 = r1(t.co2EnteredKg);
  const dPaid = r1(t.paidOffKg);
  const dPending = r1(t.pendingKg);
  const dUnretired = r1(dCo2 - dPaid - dPending);
  const paidAlloc = alloc1(logRows.map((e) => e.paidKg), dPaid);
  const pendingAlloc = alloc1(logRows.map((e) => e.pendingKg), dPending);
  const unretAlloc = alloc1(logRows.map((e) => e.unretiredKg), dUnretired);
  const co2 = logRows.map((e, idx) => r1(paidAlloc[idx] + pendingAlloc[idx] + unretAlloc[idx]));
  return { dCo2, dPaid, dPending, dUnretired, paidAlloc, pendingAlloc, unretAlloc, co2 };
}

function render() {
  const periodEntries = entries.filter((e) => inPeriod(entryPeriodTs(e)));
  const periodPays = payments.filter((p) => inPeriod(p.ts));
  const t = computeTotals(periodEntries, periodPays);
  const logRows = periodEntries
    .slice()
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)) || String(a.id).localeCompare(String(b.id)));
  const entryShown = shownEntryCo2(logRows, t);
  const bucketShownKg = BUCKETS.map(([key]) => r1(logRows.reduce((sum, e, idx) => (e.status === key ? sum + entryShown.co2[idx] : sum), 0)));

  const title = $('hero-title');
  if (title) {
    title.innerHTML = '<span class="ld-nowrap">' + esc(fmtKg1(t.paidOffKg)) + '</span> CO2 in demo test batches with no registry record.';
    title.dataset.paidKg = t.paidOffKg.toFixed(1);
  }

  const checkOut = $('ledger-check-result');
  if (checkOut) {
    checkOut.textContent = '';
    checkOut.dataset.result = '';
    checkOut.classList.remove('is-pass', 'is-fail');
  }

  renderHead(t, periodLabel(), bucketShownKg);

  /* entries table */
  const countEl = $('ledger-count');
  if (countEl) countEl.textContent = plural(logRows.length, 'entry', 'entries');
  const logEl = $('ledger-log');
  if (logEl) {
    const { dCo2, dPaid, dPending, dUnretired, paidAlloc, pendingAlloc, unretAlloc } = entryShown;
    logEl.dataset.totalCo2Kg = dCo2.toFixed(1);
    logEl.dataset.totalPaidKg = dPaid.toFixed(1);
    logEl.dataset.totalPendingKg = dPending.toFixed(1);
    logEl.dataset.totalUnretiredKg = dUnretired.toFixed(1);
    if (!logRows.length) {
      logEl.innerHTML = '<p class="ld-empty">No entries.</p>';
    } else {
      const body = logRows.map((e, idx) => {
        const statusText = ENTRY_STATUS[e.status] || e.status;
        const paidD = paidAlloc[idx];
        const pendingD = pendingAlloc[idx];
        const unretD = unretAlloc[idx];
        const co2D = entryShown.co2[idx];
        const refs = e.paymentIds.length
          ? e.paymentIds.map((id) => '<a class="ref-link" href="#pay-' + esc(id) + '" data-goto-pay="' + esc(id) + '" aria-label="Show payment ' + esc(id) + ' for entry ' + esc(e.id) + ', ' + esc(fmtKg1(e.co2Kg)) + ' kg">' + esc(id) + '</a>').join(' ')
          : '<span class="muted">No payment linked</span>';
        const details =
          '<details class="ld-entry-details"><summary>Details</summary>' +
            '<dl class="ld-entry-detail-list">' +
              '<div><dt>Model</dt><dd class="entry-model">' + esc(e.modelName || e.model || 'Not supplied') + '</dd></div>' +
              '<div><dt>Tokens</dt><dd class="num entry-tokens">' + esc(fmtInt(e.tokens)) + '</dd></div>' +
              '<div><dt>Payment reference</dt><dd class="ref-cell refs-cell">' + refs + '</dd></div>' +
              '<div><dt>Counts toward</dt><dd class="counts-cell">' + esc(ENTRY_COUNTS[e.status] || statusText) + '</dd></div>' +
              '<div><dt>Counted</dt><dd class="counted-cell"><span class="ld-count ' + (e.counted ? 'is-counted' : 'is-not') + '">' + (e.counted ? 'Counted' : 'Not counted') + '</span></dd></div>' +
              '<div><dt>Confidence</dt><dd class="confidence-cell">' + esc(e.confidence || CONFIDENCE_LABEL) + '</dd></div>' +
            '</dl>' +
          '</details>';
        return '<tr id="entry-' + esc(e.id) + '" tabindex="-1" data-entry-id="' + esc(e.id) + '" data-status="' + esc(e.status) + '" data-counted="' + (e.counted ? 'true' : 'false') + '" data-raw-co2-dg="' + dg(e.co2Kg) + '" data-raw-paid-dg="' + dg(e.paidKg) + '" data-raw-pending-dg="' + dg(e.pendingKg) + '" data-raw-unretired-dg="' + dg(e.unretiredKg) + '">' +
          '<td class="entry-date">' + esc(fmtDate(e.ts)) + '</td>' +
          '<td class="mono id-cell entry-id" data-label="Entry">' + esc(e.id) + '</td>' +
          '<td class="mono entry-account" data-label="Account">' + esc(e.account && e.account.label ? e.account.label : 'Not supplied') + '</td>' +
          '<td class="num r co2-kg entry-co2" data-label="CO2 entered kg">' + esc(fmtKg1(co2D)) + '</td>' +
          '<td class="num r paid-off-kg" data-label="Paid off kg">' + esc(fmtKg1(paidD)) + '</td>' +
          '<td class="num r pending-kg" data-label="Pending kg">' + esc(fmtKg1(pendingD)) + '</td>' +
          '<td class="num r unretired-kg" data-label="Unretired kg">' + esc(fmtKg1(unretD)) + '</td>' +
          '<td class="entry-status"><span class="ld-pill ' + statusClass(e.status) + '">' + esc(statusText) + '</span></td>' +
          '<td class="entry-details-cell">' + details + '</td>' +
        '</tr>';
      }).join('');
      logEl.innerHTML = '<table class="ld-table ld-entries ld-stack' + (openLists.entries ? ' is-expanded' : '') + '">' +
        '<caption class="sr-only">Public ledger entries by account and model</caption>' +
        '<thead><tr><th scope="col">Date</th><th scope="col">Entry</th><th scope="col">Account</th><th scope="col" class="r">CO2 entered kg</th><th scope="col" class="r">Paid off kg</th><th scope="col" class="r">Pending kg</th><th scope="col" class="r">Unretired kg</th><th scope="col">Status</th><th scope="col">Details</th></tr></thead>' +
        '<tbody>' + body + '</tbody>' +
        '<tfoot><tr class="ld-total"><td colspan="3">Total · ' + esc(plural(logRows.length, 'entry', 'entries')) + ' (' + esc(fmtInt(t.countedEntries)) + ' counted · ' + esc(fmtInt(t.notCountedEntries)) + ' not counted)</td>' +
          '<td class="num r foot-co2-kg" data-label="CO2 entered kg">' + esc(fmtKg1(dCo2)) + '</td>' +
          '<td class="num r foot-paid-kg" data-label="Paid off kg">' + esc(fmtKg1(dPaid)) + '</td>' +
          '<td class="num r foot-pending-kg" data-label="Pending kg">' + esc(fmtKg1(dPending)) + '</td>' +
          '<td class="num r foot-unretired-kg" data-label="Unretired kg">' + esc(fmtKg1(dUnretired)) + '</td>' +
          '<td colspan="2">Counted = paid off or partial row; the paid part counts in paid off</td></tr></tfoot>' +
        '</table>';
    }
  }

  /* payments and test batches table */
  const payRows = periodPays
    .slice()
    .sort((a, b) => String(b.ts).localeCompare(String(a.ts)) || String(a.id).localeCompare(String(b.id)));
  const payCountEl = $('ledger-pay-count');
  if (payCountEl) payCountEl.textContent = plural(payRows.length, 'payment', 'payments');
  const payEl = $('ledger-pay');
  if (payEl) {
    const dPaid = r1(t.paidOffKg);
    const dPending = r1(t.pendingKg);
    const payPaidD = alloc1(payRows.map((p) => p.paidOffKg), dPaid);
    const payPendingD = alloc1(payRows.map((p) => p.pendingKg), dPending);
    const payOrdersRawD = alloc1(payRows.map((p) => p.orderKg), r1(t.ordersKg));
    const payCoveredD = payRows.map((p, i) => r1(payPaidD[i] + payPendingD[i]));
    const payOrdersD = payRows.map((p, i) => Math.max(payOrdersRawD[i], payCoveredD[i]));
    const footOrdersD = r1(payOrdersD.reduce((a, n) => a + n, 0));
    payEl.dataset.totalPaidKg = dPaid.toFixed(1);
    payEl.dataset.totalPendingKg = dPending.toFixed(1);
    payEl.dataset.totalOrdersKg = footOrdersD.toFixed(1);
    if (!payRows.length) {
      payEl.innerHTML = '<p class="ld-empty">No payments.</p>';
    } else {
      const body = payRows.map((p, idx) => {
        const paidD = payPaidD[idx];
        const pendingD = payPendingD[idx];
        const coveredD = payCoveredD[idx];
        const orderD = payOrdersD[idx];
        const entryLinks = p.covers.length
          ? p.covers.map((c) => '<a class="ref-link" href="#entry-' + esc(c.id) + '" data-goto-entry="' + esc(c.id) + '" aria-label="Show entry ' + esc(c.id) + ', ' + esc(fmtKg1(c.kg)) + ', for payment ' + esc(p.id) + '">' + esc(c.id) + '</a>').join(' ')
          : '<span class="muted">' + (p.status === 'failed' ? 'No entries: payment failed' : 'No entries linked') + '</span>';
        const refDd = (value, cls) => {
          const missing = isMissing(value);
          const shown = missing ? MISSING_LABEL : (value || MISSING_LABEL);
          return '<dd class="ref-cell ' + (missing ? 'is-missing ' : '') + (cls || '') + '" data-raw="' + esc(missing ? value : '') + '">' + esc(shown) + '</dd>';
        };
        return '<tr id="pay-' + esc(p.id) + '" tabindex="-1" data-payment-id="' + esc(p.id) + '" data-status="' + esc(p.status) + '">' +
          '<td class="pay-date" data-label="Date">' + esc(fmtDate(p.ts)) + '</td>' +
          '<td class="pay-id-cell" data-label="Payment"><span class="pay-id-wrap"><span class="mono pay-id">' + esc(p.id) + '</span><span class="pay-portfolio">' + esc(p.portfolioName || p.portfolio || 'Not supplied') + '</span></span></td>' +
          '<td class="num r order-kg" data-label="Order kg">' + esc(fmtKg1(orderD)) + '</td>' +
          '<td class="num r covered-kg" data-label="Covered CO2 kg">' + esc(fmtKg1(coveredD)) + '</td>' +
          '<td class="num r paid-off-kg" data-label="Paid off kg">' + esc(fmtKg1(paidD)) + '</td>' +
          '<td class="num r pending-kg" data-label="Pending kg">' + esc(fmtKg1(pendingD)) + '</td>' +
          '<td class="num r amount-cell" data-label="Amount">' + esc(fmtUsd(p.amountUsd)) + '</td>' +
          '<td class="pay-status" data-label="Status"><span class="ld-pill ' + statusClass(p.status) + '">' + esc(PAY_STATUS[p.status] || p.status) + '</span><span class="pay-counts counts-cell" data-label="Counts toward">' + esc(PAY_COUNTS[p.status] || p.status) + '</span></td>' +
          '<td class="ref-cell receipt-cell" data-label="Receipt or reference" data-raw="' + esc(isMissing(p.referenceId) ? p.referenceId : '') + '">' + esc(isMissing(p.referenceId) ? MISSING_LABEL : (p.referenceId || MISSING_LABEL)) + '</td>' +
          '<td class="ref-cell refs-cell" data-label="Entries covered">' + entryLinks + '</td>' +
          '<td class="pay-details-cell" data-label="Project · registry · retirement"><dl class="pay-detail-list">' +
            '<div><dt>Project</dt>' + refDd(p.projectName, 'project-cell') + '</div>' +
            '<div><dt>Registry</dt>' + refDd(p.registryName, 'registry-cell') + '</div>' +
            '<div><dt>Retirement date</dt>' + refDd(p.retirementDate, 'retirement-cell') + '</div>' +
          '</dl></td>' +
        '</tr>';
      }).join('');
      payEl.innerHTML = '<table class="ld-table ld-payments ld-stack' + (openLists.payments ? ' is-expanded' : '') + '">' +
        '<caption class="sr-only">Public ledger payments and test batches with the entries they cover</caption>' +
        '<thead><tr><th scope="col">Date</th><th scope="col">Payment</th><th scope="col" class="r">Order kg</th><th scope="col" class="r">Covered CO2 kg</th><th scope="col" class="r">Paid off kg</th><th scope="col" class="r">Pending kg</th><th scope="col" class="r">Amount</th><th scope="col">Status</th><th scope="col">Receipt or reference</th><th scope="col">Entries covered</th><th scope="col">Project · registry · retirement</th></tr></thead>' +
        '<tbody>' + body + '</tbody>' +
        '<tfoot><tr class="ld-total"><td colspan="2">Total · ' + esc(plural(payRows.length, 'payment', 'payments')) + ' (' + esc(fmtInt(t.paidPayments)) + ' test only · ' + esc(fmtInt(t.processingPayments)) + ' processing · ' + esc(fmtInt(t.failedPayments)) + ' failed)</td>' +
          '<td class="num r foot-orders-kg" data-label="Order kg">' + esc(fmtKg1(footOrdersD)) + '</td>' +
          '<td class="num r foot-covered-kg" data-label="Covered CO2 kg">' + esc(fmtKg1(r1(dPaid + dPending))) + '</td>' +
          '<td class="num r foot-paid-kg" data-label="Paid off kg">' + esc(fmtKg1(dPaid)) + '</td>' +
          '<td class="num r foot-pending-kg" data-label="Pending kg">' + esc(fmtKg1(dPending)) + '</td>' +
          '<td class="num r" data-label="Amount">' + esc(fmtUsd(t.amountUsd)) + '</td>' +
          '<td class="foot-status">Test batches only; processing pending</td>' +
          '<td class="foot-failed" colspan="3">Failed ' + esc(fmtKg1(t.failedKg)) + ' order size not counted</td></tr></tfoot>' +
        '</table>';
    }
  }

  syncListControls(logRows.length, payRows.length);
  renderReadLine();
}

/* ---------- check: re-run arithmetic from the rows in the browser ---------- */
function readCell(tr, cls) {
  const el = tr ? tr.querySelector('.' + cls) : null;
  if (!el) return NaN;
  const text = String(el.textContent || '').replace(/,/g, '');
  const m = text.match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : NaN;
}
function closeTo(a, b) {
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 0.06 + 1e-9;
}
function runCheck() {
  const out = $('ledger-check-result');
  if (!out) return { ok: false, errors: ['Check result element is missing.'] };
  const errors = [];
  const head = $('ledger-head');
  const entryTrs = [...document.querySelectorAll('#ledger-log tbody tr[data-entry-id]')];
  const payTrs = [...document.querySelectorAll('#ledger-pay tbody tr[data-payment-id]')];
  const headNum = (key) => {
    const v = Number(head && head.dataset[key]);
    return key.endsWith('Dg') ? v / 10000 : v;
  };
  const heading = (tr, id) => (tr && tr.dataset.entryId ? 'Entry ' + tr.dataset.entryId : (tr && tr.dataset.paymentId ? 'Payment ' + tr.dataset.paymentId : 'Row ' + (id || 'unknown')));

  if (!head || !entryTrs.length) errors.push('Entry rows are missing.');
  if (!head || !payTrs.length) errors.push('Payment rows are missing.');

  for (const tr of entryTrs) {
    const id = tr.dataset.entryId;
    const co2 = readCell(tr, 'co2-kg');
    const paid = readCell(tr, 'paid-off-kg');
    const pending = readCell(tr, 'pending-kg');
    const unretired = readCell(tr, 'unretired-kg');
    if (![co2, paid, pending, unretired].every(Number.isFinite)) {
      errors.push(heading(tr) + ': a kg cell is missing or not a number.');
      continue;
    }
    const shownCalc = r4(co2 - paid - pending);
    if (!closeTo(shownCalc, unretired)) {
      errors.push(heading(tr) + ': shown unretired ' + fmtKg1(unretired) + ' does not equal CO2 entered minus paid off minus pending (' + fmtKg1(shownCalc) + ').');
      continue;
    }
    const rawCo2 = Number(tr.dataset.rawCo2Dg) / 10000;
    const rawPaid = Number(tr.dataset.rawPaidDg) / 10000;
    const rawPending = Number(tr.dataset.rawPendingDg) / 10000;
    const rawUnretired = Number(tr.dataset.rawUnretiredDg) / 10000;
    const hasRaw = [rawCo2, rawPaid, rawPending, rawUnretired].every(Number.isFinite);
    const rco2 = hasRaw ? rawCo2 : co2;
    const rpaid = hasRaw ? rawPaid : paid;
    const rpending = hasRaw ? rawPending : pending;
    const runretired = hasRaw ? rawUnretired : unretired;
    const calc = r4(rco2 - rpaid - rpending);
    if (!closeTo(calc, runretired)) {
      errors.push(heading(tr) + ': unretired ' + fmtKg1(runretired) + ' does not equal CO2 entered minus paid off minus pending (' + fmtKg1(calc) + ').');
      continue;
    }
    let expectedStatus = 'unpaid';
    if (rpaid > TOL) expectedStatus = rpending <= TOL && calc <= TOL ? 'paid' : 'partial';
    else if (rpending > TOL) expectedStatus = 'pending';
    if (tr.dataset.status !== expectedStatus) {
      errors.push(heading(tr) + ': status "' + tr.dataset.status + '" does not match the kg columns.');
      continue;
    }
    const counted = tr.dataset.counted === 'true';
    if (counted !== (rpaid > TOL)) {
      errors.push(heading(tr) + ': counted flag does not match paid off kg.');
      continue;
    }
    const payLinks = [...tr.querySelectorAll('[data-goto-pay]')];
    if (rpaid > TOL && !payLinks.length) {
      errors.push(heading(tr) + ': paid off entry has no payment reference.');
      continue;
    }
    for (const a of payLinks) {
      const pid = a.dataset.gotoPay;
      if (!payTrs.some((x) => x.dataset.paymentId === pid)) {
        errors.push(heading(tr) + ': payment reference ' + pid + ' has no payment row.');
        break;
      }
    }
  }

  for (const tr of payTrs) {
    const id = tr.dataset.paymentId;
    const status = tr.dataset.status;
    const order = readCell(tr, 'order-kg');
    const covered = readCell(tr, 'covered-kg');
    const paid = readCell(tr, 'paid-off-kg');
    const pending = readCell(tr, 'pending-kg');
    if (![order, covered, paid, pending].every(Number.isFinite)) {
      errors.push(heading(tr) + ': a kg cell is missing or not a number.');
      continue;
    }
    if (!closeTo(r4(paid + pending), covered)) {
      errors.push(heading(tr) + ': covered CO2 ' + fmtKg1(covered) + ' does not equal paid off plus pending (' + fmtKg1(r4(paid + pending)) + ').');
      continue;
    }
    if (status === 'paid' && pending > TOL) {
      errors.push(heading(tr) + ': test batch payment has pending kg.');
      continue;
    }
    if (status === 'processing' && paid > TOL) {
      errors.push(heading(tr) + ': processing payment is counted as paid off.');
      continue;
    }
    if (status === 'failed' && (paid > TOL || pending > TOL || covered > TOL)) {
      errors.push(heading(tr) + ': failed payment has covered kg.');
      continue;
    }
    if (paid > order + TOL) {
      errors.push(heading(tr) + ': paid off kg is more than the order kg.');
      continue;
    }
    if (pending > order + TOL) {
      errors.push(heading(tr) + ': pending kg is more than the order kg.');
      continue;
    }
    const links = [...tr.querySelectorAll('[data-goto-entry]')];
    if (status !== 'failed' && !links.length) {
      errors.push(heading(tr) + ': payment has no entry references.');
      continue;
    }
    for (const a of links) {
      const eid = a.dataset.gotoEntry;
      const entryTr = entryTrs.find((x) => x.dataset.entryId === eid);
      if (!entryTr) {
        errors.push(heading(tr) + ': entry reference ' + eid + ' has no entry row.');
        break;
      }
    }
  }

  const sumRows = (rows, cls) => r4(rows.reduce((a, tr) => a + (Number.isFinite(readCell(tr, cls)) ? readCell(tr, cls) : 0), 0));
  const sums = {
    co2: sumRows(entryTrs, 'co2-kg'),
    entryPaid: sumRows(entryTrs, 'paid-off-kg'),
    entryPending: sumRows(entryTrs, 'pending-kg'),
    entryUnretired: sumRows(entryTrs, 'unretired-kg'),
    payPaid: sumRows(payTrs.filter((t) => t.dataset.status === 'paid'), 'paid-off-kg'),
    payPending: sumRows(payTrs.filter((t) => t.dataset.status === 'processing'), 'pending-kg'),
    payOrders: sumRows(payTrs, 'order-kg'),
    payCovered: sumRows(payTrs, 'covered-kg'),
  };
  const block = {
    co2: headNum('co2EnteredDg'),
    paid: headNum('paidOffDg'),
    pending: headNum('pendingDg'),
    unretired: headNum('unretiredDg'),
    entries: headNum('entriesCount'),
    counted: headNum('countedEntriesCount'),
    payments: headNum('paymentsCount'),
  };
  const cmp = (label, a, b) => {
    if (!closeTo(a, b)) errors.push(label + ': rows give ' + fmtKg1(a) + ', block shows ' + fmtKg1(b) + '.');
  };
  cmp('CO2 entered', sums.co2, block.co2);
  cmp('Paid off (test batch payments)', sums.payPaid, block.paid);
  cmp('Pending (processing payments)', sums.payPending, block.pending);
  cmp('Unretired formula', r4(sums.co2 - sums.payPaid - sums.payPending), block.unretired);
  cmp('Paid off entry rows', sums.entryPaid, block.paid);
  cmp('Pending entry rows', sums.entryPending, block.pending);
  cmp('Unretired entry rows', sums.entryUnretired, block.unretired);

  /* buckets from entry rows */
  let bucketSum = 0;
  let shownBucketSum = 0;
  for (const [key, label] of BUCKETS) {
    const rows = entryTrs.filter((t) => t.dataset.status === key);
    const kg = sumRows(rows, 'co2-kg');
    const kgKey = 'bucket' + key.charAt(0).toUpperCase() + key.slice(1) + 'Dg';
    const countKey = 'bucket' + key.charAt(0).toUpperCase() + key.slice(1) + 'Count';
    if (rows.length !== headNum(countKey)) errors.push(label + ' bucket count: rows give ' + rows.length + ', block shows ' + headNum(countKey) + '.');
    const shownBucket = head ? head.querySelector('[data-bucket-kg="' + key + '"]') : null;
    const shownBucketNum = shownBucket ? Number(String(shownBucket.textContent).replace(/,/g, '').replace(/[^0-9.-]/g, '')) : NaN;
    if (!Number.isFinite(shownBucketNum)) {
      errors.push(label + ' bucket line is missing a number.');
    } else {
      if (Math.abs(shownBucketNum - kg) > 0.001) errors.push(label + ' bucket line ' + fmtKg1(shownBucketNum) + ' does not match the displayed rows (' + fmtKg1(kg) + ').');
      if (Math.abs(shownBucketNum - headNum(kgKey)) > 0.11) errors.push(label + ' bucket display does not match the bucket total.');
      shownBucketSum = r4(shownBucketSum + shownBucketNum);
    }
    bucketSum = r4(bucketSum + kg);
  }
  cmp('Status buckets total CO2', bucketSum, block.co2);
  if (Math.abs(shownBucketSum - sums.co2) > 0.001) errors.push('Status bucket lines add to ' + fmtKg1(shownBucketSum) + ', displayed entry rows add to ' + fmtKg1(sums.co2) + '.');
  cmp('Status bucket lines total CO2', shownBucketSum, block.co2);

  /* displayed block figures and equations */
  const blockFigure = (key, datasetKey) => {
    const el = head ? head.querySelector('[data-figure="' + key + '"]') : null;
    const shown = el ? Number(String(el.textContent).replace(/,/g, '').replace(/[^0-9.-]/g, '')) : NaN;
    if (!closeTo(shown, headNum(datasetKey))) errors.push('Displayed ' + key + ' figure does not match the total from the rows.');
  };
  blockFigure('co2Entered', 'co2EnteredDg');
  blockFigure('paidOff', 'paidOffDg');
  blockFigure('pending', 'pendingDg');
  blockFigure('unretired', 'unretiredDg');
  if (!closeTo(r4(block.paid + block.pending + block.unretired), block.co2)) {
    errors.push('Rule in block: paid off plus pending plus unretired does not equal CO2 entered.');
  }

  /* displayed totals rows */
  const foot = (root, cls) => {
    const el = root ? root.querySelector('tfoot .' + cls) : null;
    if (!el) return NaN;
    const m = String(el.textContent).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return m ? Number(m[0]) : NaN;
  };
  const logEl = $('ledger-log');
  const payEl = $('ledger-pay');
  const footChecks = [
    ['Entries totals row CO2 entered', foot(logEl, 'foot-co2-kg'), sums.co2],
    ['Entries totals row paid off', foot(logEl, 'foot-paid-kg'), sums.entryPaid],
    ['Entries totals row pending', foot(logEl, 'foot-pending-kg'), sums.entryPending],
    ['Entries totals row unretired', foot(logEl, 'foot-unretired-kg'), sums.entryUnretired],
    ['Payments totals row order kg', foot(payEl, 'foot-orders-kg'), sums.payOrders],
    ['Payments totals row covered CO2', foot(payEl, 'foot-covered-kg'), sums.payCovered],
    ['Payments totals row paid off', foot(payEl, 'foot-paid-kg'), sums.payPaid],
    ['Payments totals row pending', foot(payEl, 'foot-pending-kg'), sums.payPending],
  ];
  for (const [label, shown, calculated] of footChecks) {
    if (!closeTo(shown, calculated)) errors.push(label + ' does not match the row sum (' + fmtKg1(calculated) + ').');
  }

  /* counts against actual rows */
  if (block.entries !== entryTrs.length) errors.push('Entry count: block shows ' + block.entries + ', table shows ' + entryTrs.length + ' rows.');
  const countedRows = entryTrs.filter((t) => t.dataset.counted === 'true').length;
  if (block.counted !== countedRows) errors.push('Counted entry count: block shows ' + block.counted + ', table shows ' + countedRows + ' counted rows.');
  if (block.payments !== payTrs.length) errors.push('Payment count: block shows ' + block.payments + ', table shows ' + payTrs.length + ' rows.');
  const badgeCount = (id) => {
    const el = $(id);
    const m = el ? String(el.textContent).match(/\d[\d,]*/) : null;
    return m ? Number(m[0].replace(/,/g, '')) : NaN;
  };
  if (badgeCount('ledger-count') !== entryTrs.length) errors.push('Entry badge count does not match the ' + entryTrs.length + ' entry rows shown.');
  if (badgeCount('ledger-pay-count') !== payTrs.length) errors.push('Payment badge count does not match the ' + payTrs.length + ' payment rows shown.');

  const ok = errors.length === 0;
  out.textContent = ok ? 'Totals match the rows.' : errors[0];
  out.dataset.result = ok ? 'pass' : 'fail';
  out.classList.toggle('is-pass', ok);
  out.classList.toggle('is-fail', !ok);
  return { ok, errors };
}

/* ---------- controls and links ---------- */
fillPeriods();
const periodSel = $('ledger-period');
if (periodSel) periodSel.addEventListener('change', () => { state.period = periodSel.value || 'all'; render(); });
const checkBtn = $('ledger-check');
if (checkBtn) {
  checkBtn.textContent = 'Check ledger totals';
  checkBtn.addEventListener('click', runCheck);
}
document.addEventListener('click', (event) => {
  const link = event.target.closest && event.target.closest('[data-goto-entry],[data-goto-pay]');
  if (!link) return;
  const entryId = link.dataset.gotoEntry;
  const payId = link.dataset.gotoPay;
  const target = document.getElementById((entryId ? 'entry-' : 'pay-') + (entryId || payId));
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  target.focus({ preventScroll: true });
  target.classList.remove('is-flash');
  void target.offsetWidth;
  target.classList.add('is-flash');
  const live = $('live-status');
  if (live) live.textContent = 'Showing ' + (entryId ? 'entry ' + entryId : 'payment ' + payId) + '.';
});
render();
window.__kleenLedgerReady = true;
if (window.__kleenLedgerBootTimer) clearTimeout(window.__kleenLedgerBootTimer);
(function () { const be = $('ledger-boot-error'); if (be) be.hidden = true; })();
