// Kleen onboarding entry: lifecycle, auto-start and close.
import { lockPage, unlockPage } from '../src/page-lock.js';
import { MODEL_CATALOG } from './models.js';
import { onGlobalKeyDown, setStep } from './onboarding-events.js';
import { INT_META, S, TEAM_OPTIONS, hasPending, loadProfile, regionFromLocation } from './onboarding-state.js';
import { buildOverlay, drawMap } from './onboarding-view.js';

export { ONBOARDING_DONE_KEY, isOnboardingDone } from './onboarding-state.js';

export function initOnboarding(nextCtx) {
  S.ctx = nextCtx;
  if (!S.themeListenerBound) {
    S.themeListenerBound = true;
    window.addEventListener('kleentheme', () => {
      if (S.open && S.tour && S.tour.step === 1) drawMap();
    });
  }
}

export function maybeAutoStartOnboarding() {
  if (!S.ctx || S.open || !hasPending()) return false;
  const path = S.ctx.routePath ? S.ctx.routePath() : '';
  if (path === 'checkout' || path === 'wrapped' || path.startsWith('wrapped/')) return false;
  if (S.ctx.signedIn && !S.ctx.signedIn()) return false;
  const areas = S.ctx.getAreas ? S.ctx.getAreas() : [];
  if (!areas || !areas.length) return false;
  openOnboarding({ replay: false });
  return true;
}

export function openOnboarding(options = {}) {
  if (!S.ctx || S.open) return;
  const profile = loadProfile();
  const acc = S.ctx.getAccount ? S.ctx.getAccount() : {};
  const areas = S.ctx.getAreas ? S.ctx.getAreas() : [];
  const loc = S.ctx.getLocation ? S.ctx.getLocation() : {};
  const savedName = typeof profile.name === 'string' && profile.name ? profile.name : '';
  const accountName = typeof acc.name === 'string' && acc.name ? acc.name : (acc.email ? acc.email.split('@')[0] : '');
  const validTeam = TEAM_OPTIONS.some((o) => o.value === profile.teamSize) ? profile.teamSize : '1';
  const validModel = MODEL_CATALOG.some((m) => m.id === profile.model) ? profile.model : 'claude-sonnet-5.5';
  S.opener = document.activeElement;
  S.tour = {
    step: (() => {
      if (options.replay) return 0;
      const savedStep = Number.isInteger(profile.step) ? profile.step : 0;
      const hasEstimate = !!(profile.estimate && profile.estimateMeta && profile.estimate.totals);
      if (savedStep >= 3 && hasEstimate) return 3;
      if (savedStep >= 2) return 2;
      if (savedStep === 1) return 1;
      return 0;
    })(),
    replay: !!options.replay,
    name: savedName || accountName,
    teamSize: validTeam,
    region: regionFromLocation(loc, areas),
    model: validModel,
    tokensIn: profile.tokensIn != null && profile.tokensIn !== '' ? String(profile.tokensIn) : '5000',
    tokensOut: profile.tokensOut != null && profile.tokensOut !== '' ? String(profile.tokensOut) : '1000',
    estimate: (!options.replay && profile.estimate && profile.estimateMeta && profile.estimate.totals) ? profile.estimate : null,
    estimateMeta: (!options.replay && profile.estimate && profile.estimateMeta && profile.estimate.totals) ? profile.estimateMeta : null,
    running: false,
    keyProvider: 'openai',
    keyBusy: false,
    keyStatus: null,
    intApp: 'slack',
    intTarget: INT_META.slack.defaultTarget,
    intTargetDirty: false,
    intBusy: false,
    intStatus: null,
    connected: null,
    error: '',
    regionError: '',
    mapBusy: false,
  };
  S.open = true;
  buildOverlay();
  lockPage('onboarding');
  document.body.classList.add('ob-open');
  ['topbar', 'shell'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('inert', '');
  });
  const skip = document.querySelector('body > .skip');
  if (skip) skip.setAttribute('inert', '');
  S.globalKeyHandler = onGlobalKeyDown;
  document.addEventListener('keydown', S.globalKeyHandler, true);
  setStep(S.tour.step, { initial: true });
}

export function closeOverlay() {
  if (!S.open) return;
  S.open = false;
  if (S.globalKeyHandler) {
    document.removeEventListener('keydown', S.globalKeyHandler, true);
    S.globalKeyHandler = null;
  }
  const root = document.getElementById('onboarding-root');
  if (root) root.remove();
  unlockPage('onboarding');
  document.body.classList.remove('ob-open');
  ['topbar', 'shell'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.removeAttribute('inert');
  });
  const skip = document.querySelector('body > .skip');
  if (skip) { skip.removeAttribute('inert'); skip.removeAttribute('aria-hidden'); }
  const restore = S.opener;
  S.opener = null;
  S.tour = null;
  const validOpener = restore && restore !== document.body && restore !== document.documentElement && restore.isConnected && restore.focus && !(root && root.contains(restore));
  const target = validOpener ? restore : document.getElementById('main');
  if (target && target.focus) {
    try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
}
