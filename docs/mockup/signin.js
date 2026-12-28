// Kleen sign-in page at /signin and /signin/. Browser storage only.
// One local account per browser. Signing back in with the same email and password restores it.
import { initPixelMap, NORTH_AMERICA_BOUNDS } from './pixel-map.js';
import { hashPassword } from '../app/auth.js';
import { ACCOUNT_KEY, savePendingCheckout } from '../app/plans.js';
import { BASE_PATH, withBase, markFocusReturnFallback } from '../src/base.js';
import { safeSet, safeRemove, STORAGE_MSG } from '../src/storage-safe.js';

const $ = (id) => document.getElementById(id);
const STORE_KEY = 'kleen.mock.account.v1';
const PLAN_NAMES = ['Free', 'Trial', 'Personal', 'Business', 'Enterprise', 'Government'];
const CHAT_PLAN_NAMES = ['Chat Plus', 'Chat Pro', 'Chat Team'];
const ALL_PLANS = [...PLAN_NAMES, ...CHAT_PLAN_NAMES];
const PLAN_ID_NAME = { free: 'Free', trial: 'Trial', personal: 'Personal', business: 'Business', enterprise: 'Enterprise', government: 'Government' };
const storedPlanName = (value) => {
  const s = String(value || '').trim().toLowerCase();
  if (PLAN_ID_NAME[s]) return PLAN_ID_NAME[s];
  return ALL_PLANS.find((p) => p.toLowerCase() === s) || 'Free';
};

const params = new URLSearchParams(location.search);

function canonicalPlan(value) {
  const s = String(value || '').trim().toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ');
  return ALL_PLANS.find((p) => p.toLowerCase() === s) || 'Free';
}

let storedProblem = '';
function readStoredAccount() {
  try {
    const text = localStorage.getItem(ACCOUNT_KEY);
    if (!text) return null;
    let raw;
    try { raw = JSON.parse(text); } catch (err) { storedProblem = STORAGE_MSG.corrupt; safeRemove('local', ACCOUNT_KEY); return null; }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) { storedProblem = STORAGE_MSG.corrupt; safeRemove('local', ACCOUNT_KEY); return null; }
    if (raw.v !== undefined && raw.v !== 1) { storedProblem = STORAGE_MSG.corrupt; safeRemove('local', ACCOUNT_KEY); return null; }
    return raw;
  } catch (err) {
    storedProblem = STORAGE_MSG.blocked;
    return null;
  }
}

const plan = canonicalPlan(params.get('plan'));
const isChatPlan = CHAT_PLAN_NAMES.includes(plan);
// Kleen Chat is a preview, not a plan. Old Chat plan links go straight to the preview.
if (isChatPlan) location.replace(withBase('/mockup/chat/'));
let mode = params.get('mode') === 'signup' ? 'signup' : 'signin';

function safeReturn(value) {
  if (typeof value !== 'string') return null;
  if (!value.startsWith('/') || value.startsWith('//')) return null;
  const target = withBase(value);
  const signinPath = `${BASE_PATH}/signin`;
  if (target === signinPath || target.startsWith(signinPath + '?') || target.startsWith(signinPath + '/') || target.startsWith(signinPath + '.html')) return null;
  return target;
}
function referrerPath() {
  try {
    const url = new URL(document.referrer);
    if (url.origin !== location.origin) return null;
    return safeReturn(url.pathname + url.search + url.hash);
  } catch (err) {
    return null;
  }
}

const safeReturnTo = safeReturn(params.get('return'));
const defaultTarget = withBase(isChatPlan ? '/mockup/chat/' : '/');
const returnTo = safeReturnTo || defaultTarget;
const fromThisSite = !!referrerPath();

function goBack() {
  if (fromThisSite && history.length > 1) history.back();
  else {
    markFocusReturnFallback();
    location.assign(safeReturnTo || referrerPath() || defaultTarget);
  }
}

const home = $('signin-home');
const form = $('signin-form');
const heading = $('signin-heading');
const planValue = $('signin-plan-value');
const emailInput = $('si-email');
const passInput = $('si-pass');
const passHint = $('si-pass-hint');
const errEl = $('signin-err');
const submitBtn = $('signin-submit');
const cancelBtn = $('signin-cancel');
const modeBtns = [...document.querySelectorAll('[data-mode]')];

if (planValue) planValue.textContent = isChatPlan ? 'Kleen Chat preview' : plan;

function clearError() {
  if (!errEl) return;
  errEl.textContent = '';
  errEl.hidden = true;
  if (emailInput) { emailInput.removeAttribute('aria-invalid'); if (emailInput.getAttribute('aria-describedby') === 'signin-err') emailInput.removeAttribute('aria-describedby'); }
  if (passInput) {
    passInput.removeAttribute('aria-invalid');
    if (mode === 'signup' && passHint) passInput.setAttribute('aria-describedby', 'si-pass-hint');
    else if (passInput.getAttribute('aria-describedby') === 'signin-err') passInput.removeAttribute('aria-describedby');
  }
}
function showError(text, focusEl) {
  if (errEl) {
    errEl.textContent = text;
    errEl.hidden = false;
  }
  if (focusEl) {
    focusEl.setAttribute('aria-invalid', 'true');
    if (errEl) focusEl.setAttribute('aria-describedby', focusEl === passInput && mode === 'signup' && passHint ? 'si-pass-hint signin-err' : 'signin-err');
    focusEl.focus();
  }
}
function submitLabel() {
  return mode === 'signup' ? 'Create account' : 'Sign in';
}
function syncMode() {
  const signup = mode === 'signup';
  for (const b of modeBtns) b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
  heading.textContent = signup ? 'Create your account' : (plan === 'Trial' ? 'Start your 14 day trial' : isChatPlan ? 'Sign in to Kleen Chat' : 'Sign in to Kleen');
  submitBtn.textContent = submitLabel();
  if (emailInput) emailInput.setAttribute('autocomplete', signup ? 'email' : 'username');
  if (passInput) {
    passInput.setAttribute('autocomplete', signup ? 'new-password' : 'current-password');
    passInput.setAttribute('enterkeyhint', signup ? 'done' : 'go');
    passInput.placeholder = signup ? 'At least 8 characters' : 'Your password';
    if (signup) passInput.setAttribute('minlength', '8');
    else passInput.removeAttribute('minlength');
    if (signup && passHint) passInput.setAttribute('aria-describedby', 'si-pass-hint');
    else if (!signup) passInput.removeAttribute('aria-describedby');
  }
  if (passHint) passHint.hidden = !signup;
  clearError();
}

for (const b of modeBtns) {
  b.addEventListener('click', () => {
    mode = b.dataset.mode === 'signup' ? 'signup' : 'signin';
    syncMode();
    if (emailInput) emailInput.focus();
  });
}

if (home) home.addEventListener('click', (e) => { e.preventDefault(); goBack(); });
if (cancelBtn) cancelBtn.addEventListener('click', goBack);

if (form) {
  let busy = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const email = emailInput.value.trim();
    const pass = passInput.value;
    clearError();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError(email ? 'Enter a valid email address.' : 'Enter your email address.', emailInput);
      return;
    }
    if (pass.length < 1) {
      showError('Enter your password.', passInput);
      return;
    }
    if (mode === 'signup' && pass.length < 8) {
      showError('Use at least 8 characters for your password.', passInput);
      return;
    }
    busy = true;
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Checking…'; }
    const fail = (msg, el) => {
      busy = false;
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitLabel(); }
      showError(msg, el);
    };
    try {
      // Only a one-way hash is stored in this browser. The password is never stored.
      const hash = await hashPassword(email, pass);
      const stored = readStoredAccount();
      const sameEmail = !!(stored && typeof stored.email === 'string' && stored.email && stored.email.toLowerCase() === email.toLowerCase());
      if (mode === 'signup' && sameEmail) {
        fail('An account for this email is already in this browser. Sign in instead.', emailInput);
        return;
      }
      if (mode === 'signin' && !sameEmail) {
        fail('No account for that email. Create one?', emailInput);
        return;
      }
      let payload;
      if (sameEmail) {
        if (stored.passHash && stored.passHash !== hash) {
          fail('That password does not match the account in this browser.', passInput);
          return;
        }
        // Same email and password: restore the stored account and email.
        // A plan button that was clicked carries its chosen plan through sign-in.
        const chosenPlan = plan === 'Trial' || isChatPlan ? plan : null;
        payload = {
          name: stored.name || email.split('@')[0],
          email: stored.email,
          plan: chosenPlan || storedPlanName(stored.plan),
          restore: !chosenPlan,
          passHash: hash,
        };
      } else {
        let planName = 'Free';
        if (plan === 'Trial') planName = 'Trial';
        else if (isChatPlan) planName = plan;
        payload = { name: email.split('@')[0], email, plan: planName, restore: false, passHash: hash };
      }
      if (plan === 'Personal' || plan === 'Business') {
        // Paid plans wait for checkout. No plan starts here.
        savePendingCheckout({ kind: 'plan', plan: plan.toLowerCase() });
      } else if (plan === 'Trial') {
        savePendingCheckout({ kind: 'trial' });
      }
      if (!safeSet('local', STORE_KEY, JSON.stringify(payload))) {
        fail('This browser blocked storage, so your account could not be saved.', emailInput);
        return;
      }
      busy = false;
      const target = (plan === 'Personal' || plan === 'Business') ? withBase('/#/billing') : returnTo;
      markFocusReturnFallback();
      location.assign(target);
    } catch (err) {
      fail('Sign-in could not complete in this browser. Try again.', emailInput);
    }
  });
}

readStoredAccount();
syncMode();
if (storedProblem) {
  showError(storedProblem, null);
  if (errEl) errEl.setAttribute('role', 'alert');
}
requestAnimationFrame(() => { if (emailInput) emailInput.focus(); });

/* Pixel map, zoomed to North America, full bleed on the right panel.
   Same shared module and look as the homepage hero map. */
initPixelMap($('signin-map'), { NORTH_AMERICA_BOUNDS });
