// Shared plan rules for every Kleen page.
// Edit limits, seats, trial length and features in PLAN_RULES only.
// Every page and every gated action reads from here.
import { addDays, todayISO, maxISO } from './format.js';
import { PLAN_PRICE_TEXT } from './prices.js';
import { signinHref } from '../src/base.js';

export const PLAN_ORDER = ['free', 'trial', 'personal', 'business', 'enterprise', 'government'];
export const CHAT_PLAN_NAMES = ['Chat Plus', 'Chat Pro', 'Chat Team'];

// Plan limits: free.historyDays = 30, free.maxSavedResults = 3, business.seats = 5.
// Change them here and every page, meter, lock note and gate changes with them.
export const PLAN_RULES = {
  free: {
    id: 'free',
    name: 'Free',
    who: 'Trying it out',
    account: 'No account needed',
    signedIn: false,
    trialDays: null,
    historyDays: 30,
    maxSavedResults: 3,
    seats: 1,
    apiKeys: false,
    exports: false,
    apiSdk: false,
    carbonCredits: false,
    teamDashboard: false,
    integrations: false,
    workspace: false,
    support: 'Inbox message only (no email)',
    price: PLAN_PRICE_TEXT.free,
  },
  trial: {
    id: 'trial',
    name: 'Trial',
    who: 'Checking a real month',
    account: 'Sign in, 14 days',
    signedIn: true,
    trialDays: 14,
    historyDays: null,
    maxSavedResults: null,
    seats: 1,
    apiKeys: true,
    exports: true,
    apiSdk: false,
    carbonCredits: false,
    teamDashboard: false,
    integrations: false,
    workspace: false,
    support: 'Inbox message only (no email)',
    price: PLAN_PRICE_TEXT.trial,
  },
  personal: {
    id: 'personal',
    name: 'Personal',
    who: 'One person',
    account: 'Sign in',
    signedIn: true,
    trialDays: null,
    historyDays: null,
    maxSavedResults: null,
    seats: 1,
    apiKeys: true,
    exports: true,
    apiSdk: false,
    carbonCredits: false,
    teamDashboard: false,
    integrations: false,
    workspace: false,
    support: 'Inbox message only (no email)',
    price: PLAN_PRICE_TEXT.personal,
  },
  business: {
    id: 'business',
    name: 'Business',
    who: 'A team, shared work',
    account: 'Sign in, team list in this browser',
    signedIn: true,
    trialDays: null,
    historyDays: null,
    maxSavedResults: null,
    seats: 5,
    seatsNote: '5 seats included',
    apiKeys: true,
    exports: true,
    apiSdk: false,
    carbonCredits: false,
    teamDashboard: true,
    integrations: false,
    workspace: true,
    support: 'Inbox message only (no email)',
    price: PLAN_PRICE_TEXT.business,
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    who: 'Large AI estates',
    account: 'Sign in, team list in this browser',
    signedIn: true,
    trialDays: null,
    historyDays: null,
    maxSavedResults: null,
    seats: 'custom',
    seatsNote: 'Custom seats',
    apiKeys: true,
    exports: true,
    apiSdk: false,
    carbonCredits: false,
    teamDashboard: true,
    integrations: false,
    workspace: true,
    support: 'Inbox message only (no email)',
    price: PLAN_PRICE_TEXT.enterprise,
    custom: true,
  },
  government: {
    id: 'government',
    name: 'Government',
    who: 'Public agencies',
    account: 'Sign in, team list in this browser',
    signedIn: true,
    trialDays: null,
    historyDays: null,
    maxSavedResults: null,
    seats: 'custom',
    seatsNote: 'Custom seats',
    apiKeys: true,
    exports: true,
    apiSdk: false,
    carbonCredits: false,
    teamDashboard: true,
    integrations: false,
    workspace: true,
    support: 'Inbox message only (no email)',
    price: PLAN_PRICE_TEXT.government,
    custom: true,
  },
};

// One plain line per locked feature: why it is locked and what plan unlocks it.
export const FEATURE_INFO = {
  apiKeys: { label: 'Provider keys in this browser', unlock: 'personal', lock: 'Provider keys connect on Trial and above in this browser. Manual entry works on Free.' },
  exports: { label: 'Exports', unlock: 'personal', lock: 'Exports are on Trial and above.' },
  apiSdk: { label: 'API and SDK', unlock: 'personal', lock: 'The live API and SDK are not hosted yet. A local preview runs in this browser on every plan.' },
  carbonCredits: { label: 'Carbon credits', unlock: 'personal', lock: 'Buying carbon credits is not hosted yet. A test order in this browser saves a receipt only.' },
  teamDashboard: { label: 'Team dashboard and workspace', unlock: 'business', lock: 'Team workspace is on Business and above in this browser.' },
  integrations: { label: 'Integrations', unlock: 'business', lock: 'Integrations are not hosted yet. Settings save in this browser only.' },
  workspace: { label: 'Team workspace in this browser', unlock: 'business', lock: 'Team workspace in this browser is on Business and above.' },
};

export const ACCOUNT_KEY = 'kleen.account.v1';
export const TEAM_KEY = 'kleen.team.v1';
export const SIGNIN_HREF = signinHref('Free', '/#/billing');
// The sign-in page (/signin) stores its session payload here. Keep the two in sync.
export const MOCK_ACCOUNT_KEY = 'kleen.mock.account.v1';
// A paid plan or trial chosen on the landing page waits here until checkout or sign-in finishes.
export const PENDING_CHECKOUT_KEY = 'kleen.pendingCheckout.v1';
export function loadPendingCheckout() {
  try {
    const p = JSON.parse(localStorage.getItem(PENDING_CHECKOUT_KEY) || 'null');
    if (!p || typeof p !== 'object') return null;
    if (p.kind === 'plan' && ['personal', 'business'].includes(p.plan)) return { kind: 'plan', plan: p.plan };
    if (p.kind === 'trial') return { kind: 'trial' };
    return null;
  } catch (e) { return null; }
}
export function savePendingCheckout(pending) {
  try { localStorage.setItem(PENDING_CHECKOUT_KEY, JSON.stringify(pending)); } catch (e) { /* blocked */ }
}
export function clearPendingCheckout() {
  try { localStorage.removeItem(PENDING_CHECKOUT_KEY); } catch (e) { /* blocked */ }
}

// Set by loadAccount when the sign-in page changed the account. main.js reads it once.
let signInEvent = null;
export function takeSignInEvent() {
  const event = signInEvent;
  signInEvent = null;
  return event;
}

const DAY_MS = 86400000;
const DEFAULT_ACCOUNT = {
  plan: 'free',
  signedIn: false,
  email: '',
  name: '',
  passHash: '',
  workspaceName: '',
  role: 'owner',
  trialStart: null,
  trialEnd: null,
  canceled: false,
  renewalAt: null,
  accessEnds: null,
  exportGraceUntil: null,
  purchasedAt: null,
  chatPlan: '',
  mockSeen: null,
};

function mockPlanId(plan) {
  const s = String(plan || '').trim().toLowerCase();
  if (s === 'trial') return 'trial';
  if (s === 'personal') return 'personal';
  if (s === 'business') return 'business';
  if (s === 'enterprise') return 'enterprise';
  if (s === 'government') return 'government';
  return 'free';
}

export function loadAccount() {
  let raw = null;
  try {
    raw = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || 'null');
  } catch (e) {
    raw = null;
  }
  const stored = raw && typeof raw === 'object' ? raw : null;
  const a = { ...DEFAULT_ACCOUNT, ...(stored || {}) };
  if (!PLAN_ORDER.includes(a.plan)) a.plan = 'free';
  if (!['owner', 'member', 'viewer'].includes(a.role)) a.role = 'owner';
  // Sign out ends the session only. The plan, email and data stay stored.
  if (typeof a.signedIn !== 'boolean') a.signedIn = !!(stored && a.plan !== 'free');
  if (typeof a.name !== 'string') a.name = '';
  if (typeof a.email !== 'string') a.email = '';
  if (typeof a.passHash !== 'string') a.passHash = '';
  if (typeof a.workspaceName !== 'string') a.workspaceName = '';
  if (typeof a.canceled !== 'boolean') a.canceled = false;
  for (const key of ['trialStart', 'trialEnd', 'renewalAt', 'accessEnds', 'exportGraceUntil', 'purchasedAt']) {
    if (typeof a[key] !== 'number' || !Number.isFinite(a[key])) a[key] = null;
  }
  if (!CHAT_PLAN_NAMES.includes(a.chatPlan)) a.chatPlan = '';
  if (a.plan === 'trial') {
    if (!a.trialStart) a.trialStart = Date.now();
    if (!a.trialEnd) a.trialEnd = a.trialStart + (PLAN_RULES.trial.trialDays || 14) * DAY_MS;
  } else {
    a.trialStart = null;
    a.trialEnd = null;
  }
  // Fold the sign-in page state into the app account when it changed.
  const beforePlan = a.plan;
  const beforeSignedIn = a.signedIn;
  let mockRaw = null;
  try {
    mockRaw = localStorage.getItem(MOCK_ACCOUNT_KEY);
  } catch (e) { mockRaw = null; }
  if (mockRaw) {
    let mock = null;
    try { mock = JSON.parse(mockRaw); } catch (e) { mock = null; }
    if (mock && typeof mock === 'object' && a.mockSeen !== mockRaw) {
      const mockEmail = typeof mock.email === 'string' ? mock.email : '';
      const sameEmail = !!(a.email && mockEmail && a.email.toLowerCase() === mockEmail.toLowerCase());
      const restore = mock.restore === true && sameEmail;
      if (CHAT_PLAN_NAMES.includes(mock.plan)) {
        // Kleen Chat is a separate subscription. Keep the app plan and remember the chat plan.
        a.chatPlan = mock.plan;
        a.signedIn = true;
        if (typeof mock.name === 'string' && mock.name) a.name = mock.name;
        a.email = mockEmail;
        if (typeof mock.passHash === 'string' && mock.passHash) a.passHash = mock.passHash;
        a.mockSeen = mockRaw;
        signInEvent = { plan: a.plan, chatPlan: a.chatPlan, email: a.email || '', prevPlan: beforePlan, prevSignedIn: beforeSignedIn, restored: false, at: Date.now() };
        return a;
      }
      a.chatPlan = '';
      if (restore) {
        // Same email and password restores the account, plan, email and data.
        a.signedIn = true;
        if (typeof mock.name === 'string' && mock.name) a.name = mock.name;
        if (typeof mock.passHash === 'string' && mock.passHash) a.passHash = mock.passHash;
      } else {
        const mapped = mockPlanId(mock.plan);
        a.plan = mapped;
        a.signedIn = true;
        a.email = mockEmail;
        a.name = typeof mock.name === 'string' ? mock.name : (mockEmail ? mockEmail.split('@')[0] : '');
        a.passHash = typeof mock.passHash === 'string' ? mock.passHash : '';
        a.role = 'owner';
        a.workspaceName = '';
        a.canceled = false;
        a.renewalAt = null;
        a.accessEnds = null;
        a.exportGraceUntil = null;
        a.purchasedAt = null;
        if (mapped === 'trial') {
          a.trialStart = Date.now();
          a.trialEnd = a.trialStart + (PLAN_RULES.trial.trialDays || 14) * DAY_MS;
        } else {
          a.trialStart = null;
          a.trialEnd = null;
        }
      }
      a.mockSeen = mockRaw;
      signInEvent = {
        plan: a.plan,
        email: a.email || '',
        prevPlan: beforePlan,
        prevSignedIn: beforeSignedIn,
        restored: restore,
        at: Date.now(),
      };
    }
  }
  return a;
}

export function saveAccount(account) {
  try {
    const raw = { ...account };
    delete raw.mockSeen;
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(raw));
    if (!account.signedIn) {
      try { localStorage.removeItem(MOCK_ACCOUNT_KEY); } catch (e) { /* blocked */ }
      return;
    }
    const planName = CHAT_PLAN_NAMES.includes(account.chatPlan) ? account.chatPlan : ((PLAN_RULES[account.plan] && PLAN_RULES[account.plan].name) || 'Free');
    const email = account.email || '';
    const mock = {
      name: account.name || (email ? email.split('@')[0] : 'Account'),
      email,
      plan: planName,
      restore: true,
      passHash: account.passHash || '',
    };
    const mockStr = JSON.stringify(mock);
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify({ ...account, mockSeen: mockStr }));
    if (localStorage.getItem(MOCK_ACCOUNT_KEY) !== mockStr) {
      localStorage.setItem(MOCK_ACCOUNT_KEY, mockStr);
    }
  } catch (e) { /* storage full or blocked */ }
}

export function setPlan(account, planId) {
  if (!PLAN_ORDER.includes(planId)) return account;
  const rules = PLAN_RULES[planId];
  const next = { ...account, plan: planId };
  next.signedIn = !!account.signedIn || planId !== 'free';
  next.role = rules.workspace ? (['owner', 'member', 'viewer'].includes(account.role) ? account.role : 'owner') : 'owner';
  if (planId === 'trial') {
    next.trialStart = Date.now();
    next.trialEnd = next.trialStart + (rules.trialDays || 14) * DAY_MS;
  } else {
    next.trialStart = null;
    next.trialEnd = null;
  }
  if (planId === 'free') {
    next.canceled = false;
    next.renewalAt = null;
    next.accessEnds = null;
  }
  return next;
}

// Sign out ends the session only. The stored plan, email and data stay.
export function signOut(account) {
  return { ...account, signedIn: false };
}

export function signIn(account) {
  return { ...account, signedIn: true };
}

export function effectivePlanId(account) {
  if (account.plan === 'trial') {
    if (!account.trialEnd || Date.now() >= account.trialEnd) return 'free';
  }
  if ((account.plan === 'personal' || account.plan === 'business') && account.canceled && account.accessEnds && Date.now() >= account.accessEnds) {
    return 'free';
  }
  return account.plan;
}

export function planRules(account) {
  return PLAN_RULES[effectivePlanId(account)];
}

export function rawPlanRules(account) {
  return PLAN_RULES[account.plan] || PLAN_RULES.free;
}

export function trialExpired(account) {
  return account.plan === 'trial' && (!account.trialEnd || Date.now() >= account.trialEnd);
}

export function trialDaysLeft(account) {
  if (account.plan !== 'trial' || !account.trialEnd) return 0;
  return Math.max(0, Math.ceil((account.trialEnd - Date.now()) / DAY_MS));
}

export function trialEndISO(account) {
  if (!account.trialEnd) return '';
  return new Date(account.trialEnd).toISOString().slice(0, 10);
}

export function can(account, feature) {
  const rules = planRules(account);
  return rules[feature] === true;
}

// The last export file stays downloadable for 30 days after a downgrade that locks exports.
export function exportGraceActive(account) {
  if (can(account, 'exports')) return false;
  return !!(account.exportGraceUntil && Date.now() < account.exportGraceUntil);
}
export function canExport(account) {
  return can(account, 'exports') || exportGraceActive(account);
}

export function canEdit(account) {
  return account.role !== 'viewer';
}

export function isOwner(account) {
  return account.role === 'owner';
}

export function canChangePlan(account) {
  return account.role === 'owner';
}

export function canManageRoles(account) {
  return account.role === 'owner';
}

export function canInvite(account) {
  return account.role === 'owner' || account.role === 'member';
}

export function roleLabel(role) {
  if (role === 'owner') return 'Owner';
  if (role === 'member') return 'Member';
  return 'Viewer';
}

export function roleNote(account) {
  if (account.role === 'viewer') return 'You are a viewer. You can view data only. Ask an owner or member to make changes.';
  if (account.role === 'member') return 'You are a member. You can edit data and invite people. Only an owner can change the plan, roles or workspace name.';
  return '';
}

export function unlockPlanName(feature) {
  const info = FEATURE_INFO[feature];
  const p = info && PLAN_RULES[info.unlock];
  return p ? p.name : 'Personal';
}

// Returns { text, ctaPlan, ctaLabel } for a locked feature, or null if allowed.
export function lockNote(account, feature) {
  if (can(account, feature)) return null;
  const info = FEATURE_INFO[feature];
  if (!info) return { text: 'This feature is not on your plan.', ctaPlan: 'billing', ctaLabel: 'See plans' };
  return { text: info.lock, ctaPlan: info.unlock, ctaLabel: `See ${PLAN_RULES[info.unlock].name} plans` };
}

export function historyStartISO(account) {
  const rules = planRules(account);
  if (!rules.historyDays) return null;
  return addDays(todayISO(), -(rules.historyDays - 1));
}

export function clampHistoryRange(account, from, to) {
  const min = historyStartISO(account);
  if (!min) return { from, to, limited: false };
  const start = maxISO(from, min);
  return { from: start, to, limited: start !== from };
}

export function visibleResults(account, all) {
  const rules = planRules(account);
  let list = [...(all || [])].sort((a, b) => String(b.savedAt || '').localeCompare(String(a.savedAt || '')));
  const min = historyStartISO(account);
  if (min) list = list.filter((r) => (r.day || String(r.savedAt || '').slice(0, 10)) >= min);
  if (rules.maxSavedResults) list = list.slice(0, rules.maxSavedResults);
  return list;
}

export function workspaceLabel(account) {
  const rules = planRules(account);
  if (!account.signedIn) return 'Browser only';
  if (rules.workspace && account.workspaceName) return account.workspaceName;
  if (rules.workspace) return 'Kleen workspace';
  if (account.signedIn) return `${rules.name} workspace`;
  return 'Browser only';
}

export function planLabel(account) {
  const rules = planRules(account);
  if (account.plan === 'trial' && effectivePlanId(account) === 'free') return 'Free (trial ended)';
  return rules.name;
}

export function seatsUsed(account, team) {
  const rules = planRules(account);
  if (!rules.workspace) return 1;
  const members = (team && Array.isArray(team.members)) ? team.members : [];
  return 1 + members.length; // current user plus invited members
}
