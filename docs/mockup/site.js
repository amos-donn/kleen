// Kleen landing site: shared chrome on every page under /mockup/.
// Top bar (scroll pill, Product / Developer / Carbon panels, each placed under its own button), mobile sheet,
// fake account menu. Sign-in is a full page at /signin. Browser storage only, no server.

import { BASE_PATH, withBase, rememberFocusReturn, consumeFocusReturn } from '../src/base.js';
import { initTouchPress } from '../src/touch-press.js';

initTouchPress();

const $ = (id) => document.getElementById(id);
const PLANS = ['Free', 'Trial', 'Personal', 'Business', 'Enterprise', 'Government', 'Chat Plus', 'Chat Pro', 'Chat Team'];
const CHAT_PLANS = ['Chat Plus', 'Chat Pro', 'Chat Team'];
const planDisplay = (plan) => (CHAT_PLANS.includes(plan) ? 'Chat' : plan);
const isChatPage = () => /\/mockup\/chat\/?$/.test(location.pathname);
const STORE_KEY = 'kleen.mock.account.v1';

/* ============================================================ live status (screen readers) */
const liveStatus = $('live-status');
function announce(text) {
  if (!liveStatus) return;
  liveStatus.textContent = '';
  window.setTimeout(() => { liveStatus.textContent = text; }, 30);
}

/* ============================================================ top bar: scroll pill */
const topbar = $('topbar');
const hero = $('hero') || document.querySelector('.page-hero');
let scrollTick = false;
function syncPill() {
  scrollTick = false;
  if (!topbar || !hero) return;
  const past = hero.getBoundingClientRect().bottom <= 4;
  topbar.classList.toggle('is-pill', past);
}
function onScroll() {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(syncPill);
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
syncPill();

/* ============================================================ elements */
const megaBtn = $('mega-btn');
const megaPanel = $('mega-panel');
const accountBtn = $('account-btn');
const accountMenu = $('account-menu');
const menuToggle = $('menu-toggle');
const mobilePanel = $('mobile-panel');
const signoutBtn = $('signout-btn');

// Scrim behind the mobile sheet. Created here so every shared-header page gets it.
const menuScrim = document.createElement('button');
menuScrim.type = 'button';
menuScrim.id = 'menu-scrim';
menuScrim.className = 'menu-scrim';
menuScrim.hidden = true;
menuScrim.tabIndex = -1;
menuScrim.setAttribute('aria-label', 'Close menu');
document.body.appendChild(menuScrim);

let mobileInert = [];
function lockMobilePage() {
  mobileInert = [];
  const addInert = (el) => {
    if (!el || el.inert) return;
    el.inert = true;
    mobileInert.push(el);
  };
  const skipTag = /^(SCRIPT|STYLE|LINK|TEMPLATE)$/;
  for (const child of document.body.children) {
    if (child === topbar || child === menuScrim || skipTag.test(child.tagName)) continue;
    // Some shared pages wrap the topbar in a shell (for example chat's marketing root).
    // Inert the shell's other children, never the shell that contains the topbar.
    if (topbar && child.contains(topbar)) {
      for (const sib of child.children) {
        if (sib === topbar || skipTag.test(sib.tagName)) continue;
        addInert(sib);
      }
      continue;
    }
    addInert(child);
  }
  if (topbar) {
    topbar.querySelectorAll('.topbar-in > .brand, .topbar-in > .topnav, .topbar-right > :not(#menu-toggle), .nav-panel, #account-menu').forEach(addInert);
  }
}
function unlockMobilePage() {
  for (const el of mobileInert) el.inert = false;
  mobileInert = [];
}

/* ============================================================ overlays: open state */
const overlays = {
  mega: false, dev: false, carbon: false, account: false, mobile: false,
};
const parts = {
  mega: { btn: megaBtn, panel: megaPanel },
  dev: { btn: $('dev-btn'), panel: $('dev-menu') },
  carbon: { btn: $('carbon-btn'), panel: $('carbon-menu') },
  account: { btn: accountBtn, panel: accountMenu },
};

function closeOverlay(name, focusBtn = false) {
  if (!overlays[name]) return;
  const p = parts[name];
  overlays[name] = false;
  if (p.btn && p.btn.getAttribute('aria-expanded') !== null) p.btn.setAttribute('aria-expanded', 'false');
  if (p.panel) p.panel.hidden = true;
  if (focusBtn && p.btn) p.btn.focus();
}
function closeAllOverlays(except) {
  for (const name of Object.keys(overlays)) {
    if (name === except) continue;
    if (name === 'mobile') closeMobile(); else closeOverlay(name);
  }
}
function closeAccount(f = false) { closeOverlay('account', f); }

/* ============================================================ top bar panels: Product, Developer and Carbon share one panel style; each opens under its own button */
const navPlacers = [];
function placeOpenNavPanels() {
  for (const fn of navPlacers) fn();
}
function navWrap(name) {
  const p = parts[name];
  return p && p.btn ? p.btn.closest('.nav-item') : null;
}
function setupNavPanel(name) {
  const { btn, panel } = parts[name];
  const wrap = navWrap(name);
  if (!btn || !panel || !wrap) return;
  let hoverTimer = 0;
  let closeTimer = 0;

  // Centre the panel under its own button, then clamp it inside the viewport (16px side margin).
  // The panel is absolutely positioned against the header, so work in header coordinates.
  function place() {
    const host = panel.offsetParent;
    if (!host) return;
    const hb = host.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const pw = panel.offsetWidth;
    if (!pw) return;
    const half = pw / 2;
    const margin = 16;
    const center = b.left + b.width / 2 - hb.left;
    const min = margin + half - hb.left;
    const max = vw - margin - half - hb.left;
    panel.style.left = Math.max(min, Math.min(max, center)) + 'px';
  }
  navPlacers.push(() => { if (overlays[name]) place(); });

  function open(focusItem = false, edge = 'first') {
    window.clearTimeout(closeTimer);
    window.clearTimeout(hoverTimer);
    closeAllOverlays(name);
    if (!overlays[name]) {
      overlays[name] = true;
      btn.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    }
    place();
    if (focusItem) {
      const cards = [...panel.querySelectorAll('.menu-card')];
      const target = edge === 'last' ? cards[cards.length - 1] : cards[0];
      if (target) target.focus();
    }
  }
  function close(focusBtn = false) {
    window.clearTimeout(hoverTimer);
    window.clearTimeout(closeTimer);
    closeOverlay(name, focusBtn);
  }

  btn.setAttribute('aria-haspopup', 'true');
  btn.addEventListener('click', () => { if (overlays[name]) close(); else open(); });
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      open(true, e.key === 'ArrowUp' ? 'last' : 'first');
      return;
    }
    // Tab from the open button enters the panel instead of skipping past it.
    if (e.key === 'Tab' && !e.shiftKey && overlays[name]) {
      const first = panel.querySelector('.menu-card');
      if (first) { e.preventDefault(); first.focus(); }
    }
  });
  wrap.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return;
    window.clearTimeout(closeTimer);
    window.clearTimeout(hoverTimer);
    hoverTimer = window.setTimeout(() => open(false), 70);
  });
  wrap.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'touch') return;
    window.clearTimeout(hoverTimer);
    closeTimer = window.setTimeout(() => {
      if (!wrap.matches(':focus-within')) closeOverlay(name);
    }, 280);
  });
  panel.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'touch') window.clearTimeout(closeTimer);
  });
  panel.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'touch') {
      closeTimer = window.setTimeout(() => {
        if (!panel.matches(':focus-within')) closeOverlay(name);
      }, 240);
    }
  });
  panel.addEventListener('click', (e) => {
    if (e.target.closest('a[href]')) closeOverlay(name);
  });
  panel.addEventListener('keydown', (e) => {
    const cards = [...panel.querySelectorAll('.menu-card')];
    const i = cards.indexOf(document.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
    if (e.key === 'Home') { e.preventDefault(); if (cards[0]) cards[0].focus(); return; }
    if (e.key === 'End') { e.preventDefault(); const last = cards[cards.length - 1]; if (last) last.focus(); return; }
    // Shift+Tab from the first card returns to the button; Tab past the last card closes the panel.
    if (e.key === 'Tab' && e.shiftKey && i === 0) { e.preventDefault(); btn.focus(); return; }
    if (e.key === 'Tab' && !e.shiftKey && i === cards.length - 1) { closeOverlay(name); return; }
    if (i < 0) return;
    const cols = 2;
    let next = -1;
    if (e.key === 'ArrowRight') next = i + 1 < cards.length ? i + 1 : i;
    else if (e.key === 'ArrowLeft') next = i - 1 >= 0 ? i - 1 : i;
    else if (e.key === 'ArrowDown') next = i + cols < cards.length ? i + cols : i;
    else if (e.key === 'ArrowUp') next = i - cols >= 0 ? i - cols : i;
    if (next >= 0) { e.preventDefault(); cards[next].focus(); }
  });
  panel.addEventListener('focusout', (e) => {
    if (!overlays[name]) return;
    const to = e.relatedTarget;
    if (to && !wrap.contains(to) && !panel.contains(to)) closeOverlay(name);
  });
  document.addEventListener('focusin', (e) => {
    if (overlays[name] && !wrap.contains(e.target) && !panel.contains(e.target)) closeOverlay(name);
  });
}
setupNavPanel('mega');
setupNavPanel('dev');
setupNavPanel('carbon');
// Keep an open panel aligned under its button when the page scrolls, resizes, or the bar animates to the pill.
window.addEventListener('resize', placeOpenNavPanels);
window.addEventListener('scroll', placeOpenNavPanels, { passive: true });
const topbarIn = document.querySelector('.topbar-in');
if (topbarIn) topbarIn.addEventListener('transitionend', (e) => { if (e.target === topbarIn && e.propertyName === 'width') placeOpenNavPanels(); });

// A desktop panel must not stay open when the bar switches to the mobile sheet.
const mobileBar = window.matchMedia('(max-width: 900px)');
const onBarMode = () => {
  if (!mobileBar.matches) return;
  for (const name of ['mega', 'dev', 'carbon']) closeOverlay(name);
};
if (mobileBar.addEventListener) mobileBar.addEventListener('change', onBarMode);
else if (mobileBar.addListener) mobileBar.addListener(onBarMode);

/* ============================================================ mobile sheet */
function closeMobile(focusBtn = false) {
  if (!overlays.mobile) return;
  overlays.mobile = false;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  mobilePanel.hidden = true;
  menuScrim.hidden = true;
  document.body.classList.remove('menu-open');
  unlockMobilePage();
  if (focusBtn) menuToggle.focus();
}
if (menuToggle && mobilePanel) {
  menuToggle.addEventListener('click', () => {
    if (overlays.mobile) { closeMobile(); return; }
    closeAllOverlays('mobile');
    overlays.mobile = true;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    mobilePanel.hidden = false;
    menuScrim.hidden = false;
    document.body.classList.add('menu-open');
    lockMobilePage();
  });
  menuScrim.addEventListener('click', (e) => {
    e.preventDefault();
    closeMobile(true);
  });
  mobilePanel.addEventListener('click', (e) => {
    if (e.target.closest('a[href]')) closeMobile();
  });
  const mqDesktop = window.matchMedia('(min-width: 901px)');
  const onMq = () => { if (mqDesktop.matches) closeMobile(); };
  if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', onMq); else mqDesktop.addListener(onMq);
}
// Keep keyboard focus inside the open mobile sheet: menu button, then panel items, then back to menu button.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || !overlays.mobile || !menuToggle || !mobilePanel) return;
  const panelItems = [...mobilePanel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter((el) => !el.hidden && el.offsetParent !== null);
  if (!panelItems.length) { e.preventDefault(); menuToggle.focus(); return; }
  const active = document.activeElement;
  if (active === menuToggle) {
    e.preventDefault();
    (e.shiftKey ? panelItems[panelItems.length - 1] : panelItems[0]).focus();
    return;
  }
  const i = panelItems.indexOf(active);
  if (!e.shiftKey && (i === panelItems.length - 1 || i < 0)) {
    e.preventDefault();
    menuToggle.focus();
  } else if (e.shiftKey && i <= 0) {
    e.preventDefault();
    menuToggle.focus();
  }
});

/* ============================================================ account menu */
function openAccount(focusFirst = false) {
  closeAllOverlays('account');
  renderAccountMenu();
  overlays.account = true;
  accountBtn.setAttribute('aria-expanded', 'true');
  accountMenu.hidden = false;
  if (focusFirst) {
    const first = accountMenu.querySelector('a[href], button');
    if (first) first.focus();
  }
}
if (accountBtn && accountMenu) {
  accountBtn.addEventListener('click', () => { if (overlays.account) closeAccount(); else openAccount(); });
  accountBtn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      openAccount(true);
    }
  });
  accountMenu.addEventListener('focusout', (e) => {
    if (!overlays.account) return;
    const to = e.relatedTarget;
    if (to && !accountBtn.contains(to) && !accountMenu.contains(to)) closeAccount();
  });
  document.addEventListener('focusin', (e) => {
    if (overlays.account && !accountBtn.contains(e.target) && !accountMenu.contains(e.target)) closeAccount();
  });
}

/* ============================================================ Escape and outside clicks */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (overlays.mega) closeOverlay('mega', true);
  else if (overlays.dev) closeOverlay('dev', true);
  else if (overlays.carbon) closeOverlay('carbon', true);
  else if (overlays.account) closeAccount(true);
  else if (overlays.mobile) closeMobile(true);
});
document.addEventListener('pointerdown', (e) => {
  const t = e.target;
  for (const name of ['mega', 'dev', 'carbon']) {
    if (!overlays[name]) continue;
    const wrap = parts[name].btn ? parts[name].btn.closest('.nav-item') : null;
    if (wrap && !wrap.contains(t) && !parts[name].panel.contains(t)) closeOverlay(name);
  }
  if (overlays.account && !accountBtn.contains(t) && !accountMenu.contains(t)) closeAccount();
  if (overlays.mobile) {
    if (t === menuScrim || (t.closest && t.closest('.menu-scrim'))) { e.preventDefault(); closeMobile(true); }
    else if (!mobilePanel.contains(t) && !menuToggle.contains(t)) closeMobile();
  }
});

/* ---- Mobile sheet content: copy the desktop panel cards into the sheet, so the two never drift ---- */
function fillMobileMenu() {
  const boxes = [
    [$('mobile-cards'), parts.mega.panel],
    [$('mobile-dev'), parts.dev.panel],
    [$('mobile-carbon'), parts.carbon.panel],
  ];
  for (const [box, panel] of boxes) {
    if (!box || !panel) continue;
    box.textContent = '';
    for (const card of panel.querySelectorAll('.nav-panel-grid .menu-card')) box.append(card.cloneNode(true));
  }
}
fillMobileMenu();

/* ============================================================ fake account state (localStorage only) */
let account = null;

function loadAccount() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const a = JSON.parse(raw);
    if (!a || typeof a.email !== 'string' || !PLANS.includes(a.plan)) return null;
    return { name: typeof a.name === 'string' && a.name ? a.name : a.email.split('@')[0], email: a.email, plan: a.plan };
  } catch (err) {
    return null;
  }
}
function saveAccount(next) {
  account = next;
  try {
    if (next) localStorage.setItem(STORE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORE_KEY);
  } catch (err) { /* private mode: keep it in memory for this page only */ }
  applyAccount();
}
function initialFor(a) {
  const s = (a.name || a.email || 'K').trim();
  return (s[0] || 'K').toUpperCase();
}
function renderAccountMenu() {
  if (!account) return;
  $('acc-name').textContent = account.name;
  $('acc-email').textContent = account.email;
  $('acc-avatar').textContent = initialFor(account);
  const planLabel = $('acc-plan-label');
  if (planLabel) planLabel.textContent = `Plan · ${planDisplay(account.plan)}`;
  const chatLink = $('acc-chat-link');
  if (chatLink) {
    const hasChat = CHAT_PLANS.includes(account.plan);
    chatLink.hidden = !hasChat;
    chatLink.href = hasChat && isChatPage() ? '#chat-live-sec' : withBase('/mockup/chat/');
  }
}
function renderMobileAccount() {
  const box = $('mobile-account');
  if (!box) return;
  box.textContent = '';
  if (account) {
    const row = document.createElement('div');
    row.className = 'mobile-acc-row';
    const who = document.createElement('div');
    const nm = document.createElement('strong');
    nm.textContent = account.name;
    const pl = document.createElement('small');
    pl.textContent = `Signed in · ${planDisplay(account.plan)}`;
    who.append(nm, pl);
    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn btn-secondary btn-sm';
    openBtn.textContent = 'Account';
    openBtn.addEventListener('click', () => { closeMobile(); openAccount(); });
    row.append(who, openBtn);
    if (CHAT_PLANS.includes(account.plan)) {
      const chat = document.createElement('a');
      chat.className = 'btn btn-primary btn-block';
      chat.href = isChatPage() ? '#chat-live-sec' : withBase('/mockup/chat/');
      chat.textContent = 'Open Kleen Chat preview';
      box.append(row, chat);
    } else {
      box.append(row);
    }
    const out = document.createElement('button');
    out.type = 'button';
    out.className = 'btn btn-quiet btn-block';
    out.textContent = 'Sign out';
    out.addEventListener('click', () => { closeMobile(); signOut(); });
    box.append(out);
  } else {
    const start = document.createElement('a');
    start.className = 'btn btn-primary btn-block';
    start.href = withBase('/#/');
    start.textContent = 'Start free';
    const signin = document.createElement('a');
    signin.className = 'btn btn-quiet btn-block';
    signin.href = withReturn(withBase('/signin?plan=Free'));
    signin.textContent = 'Sign in';
    box.append(start, signin);
  }
}
function applyAccount() {
  const start = $('cta-start');
  const signinLink = $('cta-signin');
  if (!start || !signinLink || !accountBtn) return;
  const chatNote = $('chat-account-note');
  if (chatNote) {
    if (account && !CHAT_PLANS.includes(account.plan)) {
      const noteText = $('chat-account-note-text');
      if (noteText) noteText.textContent = `Signed in as ${account.name} on ${account.plan}.`;
      chatNote.hidden = false;
    } else {
      chatNote.hidden = true;
    }
  }
  if (account) {
    start.hidden = true;
    signinLink.hidden = true;
    accountBtn.hidden = false;
    $('account-label').textContent = account.name;
    $('account-chip').textContent = planDisplay(account.plan);
    // The name label is hidden on narrow phones; keep a spoken name on the avatar button.
    accountBtn.setAttribute('aria-label', `Account menu: ${account.name}, ${planDisplay(account.plan)}`);
    $('account-avatar').textContent = initialFor(account);
    renderAccountMenu();
  } else {
    start.hidden = false;
    signinLink.hidden = false;
    accountBtn.hidden = true;
    closeAccount();
  }
  renderMobileAccount();
}
function isVisible(el) {
  return !!el && !el.hidden && el.offsetParent !== null;
}
function signOut() {
  // End the session only. The app account, plan, email and data stay in this browser.
  try {
    const raw = JSON.parse(localStorage.getItem('kleen.account.v1') || 'null');
    if (raw && typeof raw === 'object') {
      raw.signedIn = false;
      delete raw.mockSeen;
      localStorage.setItem('kleen.account.v1', JSON.stringify(raw));
    }
  } catch (err) { /* blocked */ }
  saveAccount(null);
  announce('Signed out.');
  const targets = [$('cta-signin'), menuToggle, $('cta-start')];
  const target = targets.find(isVisible);
  if (target) target.focus();
}
if (signoutBtn) signoutBtn.addEventListener('click', () => { closeAccount(); signOut(); });

/* Sign-in controls go to the full sign-in page. Add the current path so the page can return here. */
function withReturn(href) {
  const url = new URL(href, location.href);
  // Plan buttons carry their own return path (the app or the chat page).
  if (url.searchParams.has('return')) return href;
  url.searchParams.set('return', location.pathname + location.search + location.hash);
  return url.pathname + url.search + url.hash;
}
for (const a of document.querySelectorAll(`a[href^="${BASE_PATH}/signin"]`)) {
  a.href = withReturn(a.getAttribute('href'));
}

// Remember the sign-in link that started the trip so focus can come back to it.
document.addEventListener('click', (e) => {
  const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a) return;
  const href = a.getAttribute('href') || '';
  if (/(^|\/)signin(?:[/?#]|$)/.test(href)) rememberFocusReturn(a);
}, true);
account = loadAccount();
applyAccount();
consumeFocusReturn();
window.addEventListener('pageshow', (e) => {
  consumeFocusReturn();
  if (!e.persisted) return;
  account = loadAccount();
  applyAccount();
});

/* ============================================================ motion: scroll reveals, count-ups, walkthrough steppers */
function initMotion() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealEls = [...document.querySelectorAll('[data-reveal]')];

  // Stagger children that sit in the same parent (cards, plans, stats, facts).
  const seen = new Map();
  for (const el of revealEls) {
    const p = el.parentElement;
    if (!p) continue;
    const n = seen.get(p) || 0;
    seen.set(p, n + 1);
    if (n > 0) el.style.setProperty('--rd', Math.min(n, 5) * 55 + 'ms');
  }
  const show = (el) => el.classList.add('is-in');
  const canObserve = 'IntersectionObserver' in window;
  if (reduce.matches || !canObserve) {
    revealEls.forEach(show);
  } else {
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        show(en.target);
        io.unobserve(en.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  }

  // Count-ups: real counts only. The HTML keeps the final value for no-script and reduced motion.
  const counters = [...document.querySelectorAll('[data-count]')];
  if (!counters.length) return;
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const run = (el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    if (reduce.matches) { el.textContent = fmt(target); return; }
    const start = performance.now();
    const dur = 900;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(target * eased);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target);
    };
    requestAnimationFrame(tick);
  };
  if (reduce.matches || !canObserve) {
    counters.forEach(run);
    return;
  }
  const countIo = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      run(en.target);
      countIo.unobserve(en.target);
    }
  }, { threshold: 0.5 });
  counters.forEach((el) => {
    el.textContent = '0';
    countIo.observe(el);
  });
}

// One stepper engine for every walkthrough on the site. Pinned on desktop (CSS height), click targets on small screens.
function initSteppers() {
  for (const stepper of document.querySelectorAll('[data-stepper]')) {
    const steps = [...stepper.querySelectorAll('.tour-step')];
    const screens = [...stepper.querySelectorAll('.mock-screen')];
    if (!steps.length) continue;
    const desktop = window.matchMedia('(min-width: 1000px)');
    let active = -1;

    function setStep(i) {
      if (i === active) return;
      active = i;
      steps.forEach((b, idx) => {
        if (idx === i) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
      screens.forEach((s, idx) => {
        const on = idx === i;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', String(!on));
      });
    }
    steps.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        setStep(idx);
        if (desktop.matches) {
          const top = stepper.getBoundingClientRect().top + window.scrollY;
          const total = stepper.offsetHeight - window.innerHeight;
          window.scrollTo({ top: top + total * ((idx + 0.5) / steps.length), behavior: 'smooth' });
        }
      });
    });

    let tick = false;
    function sync() {
      tick = false;
      if (!desktop.matches) return;
      const r = stepper.getBoundingClientRect();
      const total = Math.max(1, stepper.offsetHeight - window.innerHeight);
      const p = Math.min(0.9999, Math.max(0, -r.top / total));
      setStep(Math.min(steps.length - 1, Math.floor(p * steps.length)));
    }
    function onScroll() {
      if (tick) return;
      tick = true;
      requestAnimationFrame(sync);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const onMode = () => { active = -1; if (desktop.matches) sync(); else setStep(0); };
    if (desktop.addEventListener) desktop.addEventListener('change', onMode);
    else if (desktop.addListener) desktop.addListener(onMode);
    setStep(0);
    sync();
  }
}

/* On the chat page, never link the page to itself. Menu cards that point at Kleen Chat go to the composer;
   current-page footer links become plain current items. */
function fixSelfLinks() {
  if (!isChatPage()) return;
  const here = location.pathname.replace(/\/+$/, '');
  document.querySelectorAll('a[href]').forEach((a) => {
    let u;
    try { u = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (u.origin !== location.origin || u.search || u.hash) return;
    if (u.pathname.replace(/\/+$/, '') !== here) return;
    if (a.classList.contains('menu-card')) {
      a.setAttribute('href', '#chat-live-sec');
    } else {
      a.setAttribute('aria-current', 'page');
      a.removeAttribute('href');
    }
  });
}

initMotion();
initSteppers();
fixSelfLinks();

/* ============================================================ anchor landing after fonts settle
   Instrument Serif and Inter swap in after first paint. A deep link can land under the sticky topbar
   when fallback metrics shift the page, so re-apply the target scroll after load, fonts and layout settle. */
function settleHashScroll() {
  if (!location.hash || location.hash.length < 2) return;
  let id = location.hash.slice(1);
  try { id = decodeURIComponent(id); } catch (err) { /* keep raw id */ }
  const el = document.getElementById(id) || document.getElementsByName(id)[0];
  if (!el) return;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - margin));
  window.scrollTo({ top, behavior: 'instant' });
}
if (location.hash) {
  const resettle = () => requestAnimationFrame(settleHashScroll);
  window.addEventListener('load', resettle, { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resettle).catch(() => {});
  window.setTimeout(resettle, 350);
  window.setTimeout(resettle, 900);
}
