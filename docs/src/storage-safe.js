// Browser storage guard. Every read is checked and every write can fail
// without a white screen. One plain message covers corrupt data or a full quota.
export const STORAGE_MSG = {
  blocked: 'This browser blocked browser storage. Kleen will keep working for this visit, but it cannot save your data.',
  corrupt: 'Some saved browser data could not be read. Kleen started with a clean state in this browser.',
  write: 'Kleen could not save data. Browser storage is full or blocked. Kleen keeps working for this visit, but changes will not be saved.',
  chat: 'This browser could not save chat history. Chats stay for this visit only.',
};
const PLAN_IDS = ['free', 'trial', 'personal', 'business', 'enterprise', 'government'];
const ALL_PLANS = [...PLAN_IDS, 'Free', 'Trial', 'Personal', 'Business', 'Enterprise', 'Government', 'Chat Plus', 'Chat Pro', 'Chat Team'];
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const isStr = (v, max = 100000) => typeof v === 'string' && v.length <= max;
const isNumOrNull = (v) => v === null || v === undefined || (typeof v === 'number' && Number.isFinite(v));
let failed = false;
let handler = null;
export function storageFailed() { return failed; }
export function onStorageFailure(fn) {
  handler = typeof fn === 'function' ? fn : null;
  if (failed && handler) { try { handler(); } catch (e) { /* ignore */ } }
}
export function noteStorageFailure() {
  if (failed) return false;
  failed = true;
  if (handler) { try { handler(); } catch (e) { /* ignore */ } }
  return true;
}
function storeFor(areaName) {
  const g = typeof window !== 'undefined' ? window : globalThis;
  return areaName === 'session' ? g.sessionStorage : g.localStorage;
}
export function safeSet(areaName, key, value) {
  try {
    const area = storeFor(areaName);
    area.setItem(key, value);
    return true;
  } catch (e) { noteStorageFailure(); return false; }
}
export function safeRemove(areaName, key) {
  try {
    const area = storeFor(areaName);
    area.removeItem(key);
    return true;
  } catch (e) { noteStorageFailure(); return false; }
}
export function safeGet(areaName, key) {
  try {
    const area = storeFor(areaName);
    return area.getItem(key);
  } catch (e) { noteStorageFailure(); return null; }
}
export function safeKeys(areaName, prefix) {
  try {
    const area = storeFor(areaName);
    const out = [];
    for (let i = 0; i < area.length; i++) {
      const k = area.key(i);
      if (k && (!prefix || k.startsWith(prefix))) out.push(k);
    }
    return out;
  } catch (e) { noteStorageFailure(); return []; }
}

function validAccount(v) {
  if (!isObj(v)) return false;
  if (v.v !== undefined && v.v !== 1) return false;
  if (v.plan !== undefined && !PLAN_IDS.includes(v.plan)) return false;
  if (v.signedIn !== undefined && typeof v.signedIn !== 'boolean') return false;
  if (v.email !== undefined && !isStr(v.email, 320)) return false;
  if (v.name !== undefined && !isStr(v.name, 200)) return false;
  if (v.workspaceName !== undefined && !isStr(v.workspaceName, 200)) return false;
  if (v.passHash !== undefined && !isStr(v.passHash, 256)) return false;
  if (v.chatPlan !== undefined && !isStr(v.chatPlan, 40)) return false;
  if (v.mockSeen !== undefined && !isStr(v.mockSeen, 20000)) return false;
  if (v.canceled !== undefined && typeof v.canceled !== 'boolean') return false;
  for (const k of ['trialStart', 'trialEnd', 'renewalAt', 'accessEnds', 'exportGraceUntil', 'purchasedAt']) if (!isNumOrNull(v[k])) return false;
  return true;
}
function validMock(v) {
  if (!isObj(v)) return false;
  if (v.v !== undefined && v.v !== 1) return false;
  if (v.plan !== undefined && (!isStr(v.plan, 40) || !ALL_PLANS.includes(v.plan))) return false;
  if (v.email !== undefined && !isStr(v.email, 320)) return false;
  if (v.name !== undefined && !isStr(v.name, 200)) return false;
  if (v.passHash !== undefined && !isStr(v.passHash, 256)) return false;
  return v.restore === undefined || typeof v.restore === 'boolean';
}
function validOnboardingDone(v) {
  if (!isObj(v)) return false;
  if (v.v !== undefined && v.v !== 1) return false;
  return v.done === undefined || typeof v.done === 'boolean';
}
function validOnboardingProfile(v) {
  if (!isObj(v)) return false;
  if (v.v !== undefined && v.v !== 1) return false;
  if (v.step !== undefined && !(Number.isInteger(v.step) && v.step >= 0 && v.step <= 4)) return false;
  if (v.name !== undefined && !isStr(v.name, 200)) return false;
  if (v.teamSize !== undefined && !isStr(v.teamSize, 20)) return false;
  if (v.model !== undefined && !isStr(v.model, 100)) return false;
  if (v.tokensIn !== undefined && !isStr(String(v.tokensIn), 40)) return false;
  if (v.tokensOut !== undefined && !isStr(String(v.tokensOut), 40)) return false;
  if (v.region !== undefined && v.region !== null && !isObj(v.region)) return false;
  if (v.estimate !== undefined && v.estimate !== null && !(isObj(v.estimate) && isObj(v.estimate.totals))) return false;
  return true;
}
function validSavedList(v) {
  if (!Array.isArray(v) || v.length > 500) return false;
  for (const r of v) {
    if (!isObj(r) || !isStr(r.id, 200) || !isObj(r.result) || !isObj(r.result.totals)) return false;
    if (!isStr(r.day || '', 20)) return false;
    if (r.range !== undefined && (!isObj(r.range) || !isStr(r.range.from || '', 20) || !isStr(r.range.to || '', 20))) return false;
  }
  return true;
}
function validChatStore(v) {
  if (!isObj(v)) return false;
  if (v.v !== undefined && v.v !== 1) return false;
  if (v.chats !== undefined && !Array.isArray(v.chats)) return false;
  if (v.chats && v.chats.length > 200) return false;
  for (const c of v.chats || []) {
    if (!isObj(c) || !isStr(c.id, 200) || !Array.isArray(c.messages) || c.messages.length > 2000) return false;
    if (c.title !== undefined && !isStr(c.title, 500)) return false;
    for (const m of c.messages) {
      if (!isObj(m) || (m.role !== 'user' && m.role !== 'assistant') || !isStr(m.text, 50000)) return false;
    }
  }
  return v.activeChat === undefined || v.activeChat === null || isStr(v.activeChat, 200);
}
const CHECKS = {
  'kleen.account.v1': [300000, validAccount],
  'kleen.mock.account.v1': [200000, validMock],
  'kleen.period.v1': [10000, (v) => isObj(v) && ['7d', '30d', '90d', '365d', 'all', 'custom'].includes(v.preset)],
  'kleen.dash.v1': [10000, (v) => isObj(v) && ['7d', '30d', 'all', 'custom'].includes(v.preset) && (v.trend === undefined || ['day', 'week'].includes(v.trend)) && (v.from === undefined || isStr(v.from, 20)) && (v.to === undefined || isStr(v.to, 20))],
  'kleen.location.v1': [10000, (v) => isObj(v) && ['country', 'area', 'source', 'place'].every((k) => v[k] === undefined || isStr(v[k], 300)) && isNumOrNull(v.lat) && isNumOrNull(v.lon)],
  'kleen.team.v1': [500000, (v) => isObj(v) && Array.isArray(v.members) && v.members.length <= 5000 && v.members.every((m) => isObj(m) && isStr(m.email || '', 320) && isStr(m.id || '', 200) && ['owner', 'member', 'viewer'].includes(m.role))],
  'kleen.integrations.v1': [200000, (v) => isObj(v) && (v.apps === undefined || (isObj(v.apps) && Object.keys(v.apps).length <= 100))],
  'kleen.credits.v1': [500000, (v) => isObj(v) && Array.isArray(v.receipts) && v.receipts.length <= 200],
  'kleen.keys.v1': [500000, (v) => isObj(v) && Object.keys(v).length <= 100 && Object.values(v).every((k) => isObj(k) && isStr(k.key || '', 10000))],
  'kleen.usage.v1': [6000000, (v) => isObj(v) && Object.keys(v).length <= 100 && Object.values(v).every((u) => isObj(u) && Array.isArray(u.rows || []) && (u.rows || []).length <= 100000)],
  'kleen.manual.v1': [6000000, (v) => Array.isArray(v) && v.length <= 10000 && v.every((m) => isObj(m) && isStr(m.model || '', 100) && typeof m.inputTokens === 'number' && Number.isFinite(m.inputTokens) && m.inputTokens >= 0 && typeof m.outputTokens === 'number' && Number.isFinite(m.outputTokens) && m.outputTokens >= 0 && isStr(m.from || '', 20) && isStr(m.to || '', 20))],
  'kleen.results.v1': [8000000, validSavedList],
  'kleen.inbox.v1': [1000000, (v) => isObj(v) && (v.items === undefined || (Array.isArray(v.items) && v.items.length <= 100))],
  'kleen.receipts.v1': [1000000, (v) => Array.isArray(v) && v.length <= 200 && v.every((r) => isObj(r) && isStr(r.id || '', 50) && isStr(r.title || '', 300))],
  'kleen.lastexport.v1': [4600000, (v) => isObj(v) && isStr(v.name || '', 300) && isStr(v.text || '', 4500000) && (v.mime === undefined || isStr(v.mime, 100))],
  'kleen.onboarding.done.v1': [50000, validOnboardingDone],
  'kleen.onboarding.pending.v1': [10000, (v) => isObj(v) && isNumOrNull(v.at)],
  'kleen.onboarding.profile.v1': [300000, validOnboardingProfile],
  'kleen.pendingCheckout.v1': [10000, (v) => isObj(v) && ((v.kind === 'plan' && ['personal', 'business'].includes(v.plan)) || v.kind === 'trial')],
  'kleen.analyze.sidebar.v1': [10000, (v) => v === true || isObj(v)],
  'kleen.focus.return.v1': [10000, (v) => isObj(v) && (v.selector === null || isStr(v.selector || '', 500))],
  'kleen.apikey.v1': [100000, (v) => isObj(v)],
  'kleen.chat.sidebar.v1': [10000, (v) => v === true || isObj(v)],
  'kleen.chat.app.v1': [9000000, validChatStore],
};
function validCheckoutDraft(v) {
  if (!isObj(v)) return false;
  if (v.v !== undefined && v.v !== 1) return false;
  if (v.receiptId !== undefined && !isStr(v.receiptId, 50)) return false;
  if (v.kind === 'plan') return ['personal', 'business'].includes(v.plan);
  if (v.kind === 'credit') return typeof v.tonnes === 'number' && v.tonnes > 0 && v.tonnes <= 1e9 && typeof v.amountUsd === 'number' && Number.isFinite(v.amountUsd) && v.amountUsd >= 0;
  return false;
}

// Remove corrupt, half-written, wrong-version or oversized values and report one
// state. A blocked or full storage area is never written to.
export function auditStorage() {
  let ls = null;
  let blocked = false;
  let corrupt = false;
  const removed = [];
  try {
    ls = window.localStorage;
    const probe = 'kleen.storage.probe.v1';
    ls.setItem(probe, '1');
    ls.removeItem(probe);
  } catch (e) { blocked = true; }
  if (!blocked && ls) {
    try {
      if (ls.getItem('kleen.theme.v1') !== null && !['light', 'dark'].includes(ls.getItem('kleen.theme.v1'))) {
        ls.removeItem('kleen.theme.v1'); removed.push('kleen.theme.v1'); corrupt = true;
      }
    } catch (e) { corrupt = true; }
    for (const [key, [limit, check]] of Object.entries(CHECKS)) {
      let raw = null;
      try { raw = ls.getItem(key); } catch (e) { corrupt = true; break; }
      if (raw === null) continue;
      let ok = raw.length <= limit;
      if (ok) { try { ok = check(JSON.parse(raw)); } catch (e) { ok = false; } }
      if (!ok) {
        try { ls.removeItem(key); removed.push(key); } catch (e) { /* ignore */ }
        corrupt = true;
      }
    }
  }
  let sessionCorrupt = false;
  try {
    const ss = window.sessionStorage;
    const raw = ss.getItem('kleen.checkout.v1');
    if (raw !== null) {
      let ok = raw.length <= 20000;
      if (ok) { try { ok = validCheckoutDraft(JSON.parse(raw)); } catch (e) { ok = false; } }
      if (!ok) { ss.removeItem('kleen.checkout.v1'); corrupt = true; sessionCorrupt = true; }
    }
  } catch (e) { /* session storage is optional */ }
  if (blocked) { failed = true; }
  return {
    blocked,
    corrupt,
    removed,
    sessionCorrupt,
    notice: blocked ? STORAGE_MSG.blocked : corrupt ? STORAGE_MSG.corrupt : '',
  };
}
