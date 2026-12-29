// Build data: paths, counts, source data, ledger figures and the engine.
// No HTML or display formatting lives here; see present.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODEL_CATALOG, MODEL_LIST_NOTE, providerForModel } from '../site/app/models.js';
import { CONFIDENCE_LABEL, CONFIDENCE_RAISED_NOTE, RANGE_MULTIPLIERS } from '../site/src/constants.js';
import { createEngine } from '../site/src/estimator.js';

const PROJECT_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.join(PROJECT_ROOT, 'site');
const MOCK = path.join(ROOT, 'mockup');
const readJSON = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const SITE_ORIGIN = 'https://amos-donn.github.io';
const SITE_BASE = '/kleen';
const SITE_URL = SITE_ORIGIN + SITE_BASE;

/* ---------- live counts from the data files ---------- */
const area = readJSON('data/area-profile.json');
const routing = readJSON('data/routing-map.json');
const modelEnergy = readJSON('data/model-energy.json');
const sourced = readJSON('data/sourced-data.json');
const sourcedRegions = Array.isArray(sourced.regions) ? sourced.regions : [];
const sourcedProviders = Array.isArray(sourced.providers) ? sourced.providers : [];
const sourcedRouting = Array.isArray(sourced.routing) ? sourced.routing : [];
const idx = Object.fromEntries(area.areaColumns.map((c, i) => [c, i]));
const anchorRows = area.areas.filter((r) => r[idx.kind] === 'anchor');
const siteRows = area.areas.filter((r) => r[idx.kind] !== 'anchor');
const COUNT = {
  sites: siteRows.length,
  countries: sourcedRegions.length,
  regions: sourcedRegions.length,
  regionsWithData: sourcedRegions.filter((r) => r.gridCarbon != null && Number.isFinite(Number(r.gridCarbon)) && r.gridYear && r.gridSource).length,
  sourcedProviders: sourcedProviders.length,
  providersWithPueWue: sourcedProviders.filter((p) => p.pue != null && p.wue != null).length,
  routedModels: sourcedRouting.length,
  hostKnown: sourcedRouting.filter((r) => r.hostKnown === 'yes').length,
  hostUnknown: sourcedRouting.filter((r) => r.hostKnown !== 'yes').length,
  providers: Object.keys(routing.providers).length,
  sources: Object.keys(area.sources).length,
  models: MODEL_CATALOG.length,
  rateRows: modelEnergy.models.length,
  families: Object.keys(routing.modelRouting).length,
  rows: area.areas.length,
  anchors: anchorRows.length,
  readDate: sourced.meta && sourced.meta.readDate ? sourced.meta.readDate : '',
};
if (!COUNT.regions || !COUNT.sourcedProviders || !COUNT.routedModels) throw new Error('sourced-data.json is missing regions, providers or routing');

/* ---------- ledger figures and normalized data (same data as /ledger/) ---------- */
const ledgerSrc = fs.readFileSync(path.join(MOCK, '../mockups/carbon-ledger/demo-data.js'), 'utf8');
const rawLedger = JSON.parse(ledgerSrc.replace(/^[\s\S]*?window\.KLEEN_LEDGER_DEMO = /, '').replace(/;\s*$/, ''));
const round4 = (n) => Math.round(Number(n || 0) * 10000) / 10000;
const ledgerSum = (list, fn) => round4(list.reduce((a, x) => a + Number(fn(x) || 0), 0));

const LEDGER_TOL = 0.0001;
const ledgerEntriesBase = rawLedger.entries.map((e) => {
  const co2Kg = round4(typeof e.co2Kg === 'number' ? e.co2Kg : (e.co2G && e.co2G.mid ? e.co2G.mid / 1000 : 0));
  const paidKg = round4(e.paidKg || 0);
  const pendingKg = round4(e.pendingKg || 0);
  const unretiredKg = round4(Math.max(0, co2Kg - paidKg - pendingKg));
  let status = 'unpaid';
  if (paidKg > 0) status = unretiredKg <= LEDGER_TOL && pendingKg <= LEDGER_TOL ? 'paid' : 'partial';
  else if (pendingKg > 0) status = 'pending';
  return {
    ...e, co2Kg, paidKg, pendingKg, unretiredKg, status, counted: paidKg > 0,
    confidence: CONFIDENCE_LABEL,
  };
});

const ledgerPayments = rawLedger.payments.map((p) => {
  const covers = (p.covers || []).map((c) => ({ id: String(c.id), kg: round4(c.kg || 0) }));
  const coversKg = round4(covers.reduce((a, c) => a + c.kg, 0));
  const nominalKg = round4(p.kg || 0);
  const paidOffKg = p.status === 'paid' ? round4(p.paidOffKg != null ? p.paidOffKg : (coversKg || nominalKg)) : 0;
  const pendingKg = p.status === 'processing' ? round4(p.pendingKg != null ? p.pendingKg : (coversKg || nominalKg)) : 0;
  const cleanRef = (value) => String(value).replace(/^DEMO-/, '');
  const receiptId = p.receiptId ? cleanRef(p.receiptId) : null;
  const missing = (field) => {
    if (p.status === 'failed') return `Missing: ${field} (payment failed)`;
    if (p.status === 'processing') return `Missing: ${field} (payment still processing)`;
    return `Missing: ${field}`;
  };
  return {
    ...p,
    covers,
    receiptId,
    ts: p.ts,
    kg: nominalKg,
    orderKg: nominalKg,
    coveredKg: round4(paidOffKg + pendingKg),
    co2Kg: round4(paidOffKg + pendingKg),
    paidOffKg,
    pendingKg,
    counted: p.status === 'paid',
    referenceId: p.referenceId ? cleanRef(p.referenceId) : (receiptId || missing('receipt ID')),
    projectName: p.projectName || missing('project name'),
    registryName: p.registryName || missing('registry name'),
    retirementDate: p.retirementDate || missing('retirement date'),
    entryIds: covers.map((c) => c.id),
  };
});

const ledgerEntryIds = new Set(ledgerEntriesBase.map((e) => e.id));
const ledgerPayIds = new Set(ledgerPayments.map((p) => p.id));
const ledgerEntryCover = new Map();
for (const p of ledgerPayments) {
  if (p.status === 'failed' && p.covers.length) throw new Error(`Failed payment ${p.id} must not cover entries`);
  if (p.status === 'paid' && p.pendingKg > LEDGER_TOL) throw new Error(`Paid payment ${p.id} has pending kg`);
  if (p.status === 'processing' && p.paidOffKg > LEDGER_TOL) throw new Error(`Processing payment ${p.id} is counted as paid off`);
  if (Math.abs(round4(p.paidOffKg + p.pendingKg) - p.coveredKg) > LEDGER_TOL) throw new Error(`Payment ${p.id} covered kg does not equal paid off plus pending`);
  for (const c of p.covers) {
    if (!ledgerEntryIds.has(c.id)) throw new Error(`Payment ${p.id} covers missing entry ${c.id}`);
    if (!ledgerEntryCover.has(c.id)) ledgerEntryCover.set(c.id, { paid: 0, pending: 0 });
    const bucket = ledgerEntryCover.get(c.id);
    if (p.status === 'paid') bucket.paid = round4(bucket.paid + c.kg);
    else if (p.status === 'processing') bucket.pending = round4(bucket.pending + c.kg);
  }
}
const ledgerEntryPayIds = new Map();
for (const p of ledgerPayments) {
  for (const c of p.covers) {
    if (!ledgerEntryPayIds.has(c.id)) ledgerEntryPayIds.set(c.id, []);
    if (!ledgerEntryPayIds.get(c.id).includes(p.id)) ledgerEntryPayIds.get(c.id).push(p.id);
  }
}
for (const e of ledgerEntriesBase) {
  if (Math.abs(round4(e.paidKg + e.pendingKg + e.unretiredKg) - e.co2Kg) > LEDGER_TOL) throw new Error(`Entry ${e.id} does not add up to CO2 entered`);
  const cover = ledgerEntryCover.get(e.id) || { paid: 0, pending: 0 };
  if (Math.abs(cover.paid - e.paidKg) > LEDGER_TOL) throw new Error(`Entry ${e.id} paid kg does not match its payment covers`);
  if (Math.abs(cover.pending - e.pendingKg) > LEDGER_TOL) throw new Error(`Entry ${e.id} pending kg does not match its payment covers`);
  if (e.counted !== (e.paidKg > 0)) throw new Error(`Entry ${e.id} counted flag does not match paid off kg`);
}
const ledgerEntries = ledgerEntriesBase.map((e) => ({
  ...e,
  paymentIds: [...new Set([...(ledgerEntryPayIds.get(e.id) || []), ...(e.paymentId ? [e.paymentId] : [])])].filter((id) => ledgerPayIds.has(id)),
}));
for (const e of ledgerEntries) {
  for (const id of e.paymentIds) {
    const p = ledgerPayments.find((x) => x.id === id);
    if (!p.covers.some((c) => c.id === e.id)) throw new Error(`Entry ${e.id} links payment ${id} that does not cover it`);
  }
}

const ledgerIncoming = (rawLedger.incoming || []).map((e) => {
  const co2Kg = typeof e.co2Kg === 'number' ? e.co2Kg : (e.co2G && e.co2G.mid ? e.co2G.mid / 1000 : 0);
  return { ...e, co2Kg, confidence: CONFIDENCE_LABEL };
});

const ledgerData = {
  meta: {
    label: 'Public ledger',
    engineReadDate: rawLedger.meta.engineReadDate || null,
    rateCard: rawLedger.meta.rateCard ? { inputPerM: rawLedger.meta.rateCard.inputPerM, outputPerM: rawLedger.meta.rateCard.outputPerM, note: 'Rate card.' } : null,
    units: rawLedger.meta.units || null,
    confidenceLabel: CONFIDENCE_LABEL,
    confidenceRaisedNote: CONFIDENCE_RAISED_NOTE,
    definitions: 'Paid off = demo test batches with no registry record; not retired. Pending = payment processing. Unretired = CO2 entered minus paid off minus pending. Counted = included in the paid off total.',
  },
  models: rawLedger.models || [],
  endpoints: rawLedger.endpoints || [],
  sources: rawLedger.sources || {},
  entries: ledgerEntries,
  payments: ledgerPayments,
  incoming: ledgerIncoming,
};

const ledgerPaidKg = ledgerSum(ledgerEntries, (e) => e.paidKg);
const ledgerPendingKg = ledgerSum(ledgerEntries, (e) => e.pendingKg);
const ledgerCo2Kg = ledgerSum(ledgerEntries, (e) => e.co2Kg);
const ledgerUnretiredFromRows = ledgerSum(ledgerEntries, (e) => e.unretiredKg);
const ledgerUnretiredKg = round4(ledgerCo2Kg - ledgerPaidKg - ledgerPendingKg);
const ledgerPaidPaysKg = ledgerSum(ledgerPayments.filter((p) => p.status === 'paid'), (p) => p.paidOffKg);
const ledgerPendingPaysKg = ledgerSum(ledgerPayments.filter((p) => p.status === 'processing'), (p) => p.pendingKg);
if (Math.abs(ledgerPaidKg - ledgerPaidPaysKg) > LEDGER_TOL) throw new Error(`Ledger paid rows do not match payments: ${ledgerPaidKg} vs ${ledgerPaidPaysKg}`);
if (Math.abs(ledgerPendingKg - ledgerPendingPaysKg) > LEDGER_TOL) throw new Error(`Ledger pending rows do not match payments: ${ledgerPendingKg} vs ${ledgerPendingPaysKg}`);
if (Math.abs(ledgerUnretiredFromRows - ledgerUnretiredKg) > LEDGER_TOL) throw new Error(`Ledger unretired rows do not match the formula: ${ledgerUnretiredFromRows} vs ${ledgerUnretiredKg}`);
if (Math.abs(round4(ledgerPaidKg + ledgerPendingKg + ledgerUnretiredKg) - ledgerCo2Kg) > LEDGER_TOL) throw new Error('Ledger rows do not add up to CO2 entered');
if (ledgerUnretiredKg < -LEDGER_TOL) throw new Error('Ledger formula gives negative unretired kg');
const ledgerBucketKg = ['paid', 'partial', 'pending', 'unpaid'].map((status) => ledgerSum(ledgerEntries.filter((e) => e.status === status), (e) => e.co2Kg));
if (Math.abs(round4(ledgerBucketKg.reduce((a, n) => a + n, 0)) - ledgerCo2Kg) > LEDGER_TOL) throw new Error('Ledger status buckets do not add up to CO2 entered');
const ledgerPaidCount = ledgerPayments.filter((p) => p.status === 'paid').length;
const ledgerEntryCount = ledgerEntries.length;
const ledgerNewestEntryISO = ledgerEntries.map((e) => e.ts).filter((ts) => Number.isFinite(Date.parse(ts || ''))).sort((a, b) => Date.parse(b) - Date.parse(a))[0] || null;

/* ---------- engine instance ---------- */
const engine = createEngine({ areaProfile: area, routingMap: routing, modelEnergy });

export { PROJECT_ROOT, ROOT, MOCK, readJSON, SITE_ORIGIN, SITE_BASE, SITE_URL, area, routing, modelEnergy, sourced, sourcedRegions, sourcedProviders, sourcedRouting, idx, anchorRows, siteRows, COUNT, ledgerData, ledgerPaidKg, ledgerPendingKg, ledgerCo2Kg, ledgerUnretiredKg, ledgerPaidCount, ledgerEntryCount, ledgerNewestEntryISO, engine, MODEL_CATALOG, MODEL_LIST_NOTE, providerForModel, CONFIDENCE_LABEL, CONFIDENCE_RAISED_NOTE, RANGE_MULTIPLIERS };
