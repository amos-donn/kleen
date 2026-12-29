// Touch pressed-state fallback. Pointer down on touch adds .is-pressed so a
// pressed style still shows when a mobile browser delays or drops :active.
const INTERACTIVE = 'button, a[href], summary, [role="button"], [role="tab"], [role="option"], [role="menuitem"], [role="switch"], .menu-card, .chat-row, .side-row, .map-pin';

export function initTouchPress() {
  let current = null;
  let keyCurrent = null;
  const clear = () => {
    if (current) current.classList.remove('is-pressed');
    current = null;
  };
  const clearKey = () => {
    if (keyCurrent) keyCurrent.classList.remove('is-pressed');
    keyCurrent = null;
  };
  const isControl = (target) => {
    const el = target && target.closest ? target.closest(INTERACTIVE) : null;
    if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true' || el.closest('[inert]')) return null;
    return el;
  };
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
    const el = e.target.closest && e.target.closest(INTERACTIVE);
    if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true' || el.closest('[inert]')) return;
    clear();
    current = el;
    el.classList.add('is-pressed');
  }, { capture: true, passive: true });
  document.addEventListener('pointerup', clear, true);
  document.addEventListener('pointercancel', clear, true);
  document.addEventListener('pointermove', (e) => {
    if (!current || (e.pointerType !== 'touch' && e.pointerType !== 'pen')) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || !current.contains(el)) clear();
  }, { capture: true, passive: true });
  window.addEventListener('scroll', clear, true);
  window.addEventListener('blur', clear);

  // Keyboard pressed state. Space and Enter light the control while held,
  // so keyboard users see the same press response as mouse and touch.
  document.addEventListener('keydown', (e) => {
    if (e.repeat || (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'Spacebar')) return;
    const el = isControl(e.target);
    if (!el) return;
    if (el.tagName === 'A' && e.key !== 'Enter') return;
    clearKey();
    keyCurrent = el;
    el.classList.add('is-pressed');
  }, { capture: true, passive: true });
  document.addEventListener('keyup', (e) => {
    if (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'Spacebar') return;
    clearKey();
  }, { capture: true, passive: true });
  document.addEventListener('focusout', clearKey, true);
  window.addEventListener('blur', clearKey);
}
