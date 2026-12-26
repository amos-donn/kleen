// Touch pressed-state fallback. Pointer down on touch adds .is-pressed so a
// pressed style still shows when a mobile browser delays or drops :active.
const INTERACTIVE = 'button, a[href], summary, [role="button"], [role="tab"], [role="option"], [role="menuitem"], [role="switch"], .menu-card, .chat-row, .side-row, .map-pin';

export function initTouchPress() {
  let current = null;
  const clear = () => {
    if (current) current.classList.remove('is-pressed');
    current = null;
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
}
