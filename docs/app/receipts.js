// Local test receipts for the preview checkout. Nothing here moves money,
// retires credits or calls a server. Receipts stay in this browser and show on
// Billing under Receipts. They never add rows to the public ledger.

export const RECEIPTS_KEY = 'kleen.receipts.v1';
export const TEST_FIELD = 'Not issued (test order)';
const LEGACY_CREDITS_KEY = 'kleen.credits.v1';

const readLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    const val = raw ? JSON.parse(raw) : null;
    return val == null ? fallback : val;
  } catch (e) { return fallback; }
};
const writeLS = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
};

function normalize(raw) {
  if (!raw || typeof raw !== 'object' || !raw.id) return null;
  const kind = raw.kind === 'plan' ? 'plan' : 'credit';
  return {
    id: String(raw.id),
    ts: typeof raw.ts === 'string' && !Number.isNaN(new Date(raw.ts).getTime()) ? raw.ts : new Date().toISOString(),
    kind,
    title: String(raw.title || (kind === 'plan' ? 'Kleen plan' : 'Carbon credits')).slice(0, 160),
    detail: String(raw.detail || '').slice(0, 240),
    amountUsd: Number.isFinite(Number(raw.amountUsd)) ? Number(raw.amountUsd) : 0,
    cardLast4: typeof raw.cardLast4 === 'string' ? raw.cardLast4.slice(0, 4) : '',
    plan: typeof raw.plan === 'string' ? raw.plan : null,
    tonnes: raw.tonnes == null ? null : Number(raw.tonnes),
    portfolio: typeof raw.portfolio === 'string' ? raw.portfolio : null,
    portfolioName: typeof raw.portfolioName === 'string' ? raw.portfolioName : null,
    pricePerTonne: raw.pricePerTonne == null ? null : Number(raw.pricePerTonne),
    referenceId: TEST_FIELD,
    projectName: TEST_FIELD,
    registryName: TEST_FIELD,
    retirementDate: TEST_FIELD,
  };
}

export function loadReceipts() {
  let list = [];
  const raw = readLS(RECEIPTS_KEY, []);
  if (Array.isArray(raw)) list = raw.map(normalize).filter(Boolean);
  // Carry over credit receipts from the earlier local store, one time.
  let changed = false;
  const legacy = readLS(LEGACY_CREDITS_KEY, null);
  const olds = legacy && Array.isArray(legacy.receipts) ? legacy.receipts : [];
  for (const o of olds) {
    if (!o || !o.id || list.some((r) => r.id === o.id)) continue;
    const rec = normalize({
      id: o.id,
      ts: o.ts,
      kind: 'credit',
      title: `${o.portfolioName || o.portfolio || 'Carbon'} carbon credits`,
      detail: `${o.tonnes} ${Math.abs(Number(o.tonnes) - 1) < 0.0005 ? 'tonne' : 'tonnes'} of CO2`,
      amountUsd: o.amountUsd,
      tonnes: o.tonnes,
      portfolio: o.portfolio,
      portfolioName: o.portfolioName,
      pricePerTonne: o.pricePerTonne,
      cardLast4: '',
    });
    if (rec) { list.push(rec); changed = true; }
  }
  list.sort((a, b) => String(b.ts).localeCompare(String(a.ts)) || String(b.id).localeCompare(String(a.id)));
  if (changed) saveReceipts(list);
  return list;
}

export function saveReceipts(list) {
  return writeLS(RECEIPTS_KEY, (list || []).slice(0, 100));
}

function nextOrderNumber(list) {
  const used = new Set((list || []).map((r) => r.id));
  let n = 1001;
  while (used.has(`KL-${n}`)) n++;
  return `KL-${n}`;
}

export function addReceipt(fields) {
  const list = loadReceipts();
  const kind = fields && fields.kind === 'plan' ? 'plan' : 'credit';
  const rec = normalize({
    id: nextOrderNumber(list),
    ts: new Date().toISOString(),
    kind,
    title: fields.title,
    detail: fields.detail,
    amountUsd: fields.amountUsd,
    cardLast4: fields.cardLast4,
    plan: fields.plan,
    tonnes: fields.tonnes,
    portfolio: fields.portfolio,
    portfolioName: fields.portfolioName,
    pricePerTonne: fields.pricePerTonne,
  });
  list.unshift(rec);
  saveReceipts(list);
  return rec;
}

export function findReceipt(id) {
  return loadReceipts().find((r) => r.id === id) || null;
}

export function receiptDateText(r) {
  const d = new Date(r && r.ts ? r.ts : Date.now());
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function fmtReceiptUsd(n) {
  return '$' + (Number(n) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function receiptText(r) {
  const lines = [
    'KLEEN RECEIPT',
    '',
    `Order number: ${r.id}`,
    `Date: ${receiptDateText(r)}`,
    `Item: ${r.title}`,
  ];
  if (r.detail) lines.push(`Detail: ${r.detail}`);
  lines.push(`Amount: ${fmtReceiptUsd(r.amountUsd)}`);
  if (r.cardLast4) lines.push(`Card: test card ending ${r.cardLast4}`);
  lines.push('Status: Test order in this browser. No money moved.');
  if (r.kind === 'credit') {
    lines.push(`Reference: ${r.referenceId || TEST_FIELD}`);
    lines.push(`Project: ${r.projectName || TEST_FIELD}`);
    lines.push(`Registry: ${r.registryName || TEST_FIELD}`);
    lines.push(`Retirement date: ${r.retirementDate || TEST_FIELD}`);
    lines.push('Credits: Test order only. No credits were retired. This receipt is not in the public ledger.');
  }
  lines.push('Account and plan stay in this browser.');
  return lines.join('\n') + '\n';
}

export function receiptFileName(r) {
  return `kleen-receipt-${r.id}.txt`;
}

export function downloadReceiptFile(r) {
  const name = receiptFileName(r);
  const blob = new Blob([receiptText(r)], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return name;
}

export function cardDigits(number) {
  return String(number || '').replace(/[^\d]/g, '');
}

// Card form check for the local test checkout. It never contacts a payment service.
export function validateCardDetails(card) {
  const name = String(card && card.name || '').trim();
  if (!name) return { error: 'Enter the name on the card.', field: 'name' };
  const digits = cardDigits(card.number);
  if (digits.length < 12 || digits.length > 19) return { error: 'Enter a test card number with 12 to 19 digits.', field: 'number' };
  const exp = String(card.exp || '').trim();
  const expMatch = exp.match(/^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/);
  if (!expMatch) return { error: 'Enter the expiry date as MM/YY.', field: 'exp' };
  const now = new Date();
  const expYear = 2000 + Number(expMatch[2]);
  const expMonth = Number(expMatch[1]);
  if (expYear < now.getFullYear() || (expYear === now.getFullYear() && expMonth < now.getMonth() + 1)) {
    return { error: 'Enter a future expiry date as MM/YY.', field: 'exp' };
  }
  const cvc = String(card.cvc || '').trim();
  if (!/^\d{3,4}$/.test(cvc)) return { error: 'Enter a 3 or 4 digit CVC.', field: 'cvc' };
  // Local test decline card. No payment service is called.
  if (digits === '4000000000000002') return { error: 'Card declined. Try test card 4242 4242 4242 4242.', field: 'number' };
  return { error: '', field: '' };
}
export function validateCard(card) {
  return validateCardDetails(card).error;
}
