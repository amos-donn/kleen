// Keyboard and focus helpers for the Regions picker listbox.
export function pickOptions() {
  return [...document.querySelectorAll('#rg-pick [data-rg-pick]')].filter((el) => !el.hidden);
}

// One Tab from a listbox option leaves the listbox in one move. SVG options
// otherwise blur to <body> first because the browser treats the focused <g>
// as having no next tab stop. Find the next/previous tabbable control in DOM
// order outside the listbox so focus lands on the real next control.
export function tabbableOutsideListbox(listbox, backwards) {
  const sel = 'a[href], button, input, select, textarea, [tabindex]';
  const all = [...document.querySelectorAll(sel)];
  const usable = all.filter((el) => {
    if (listbox.contains(el)) return false;
    if (el.disabled || el.getAttribute('tabindex') === '-1') return false;
    if (el.hidden || el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    if (el.tagName === 'INPUT' && el.type === 'hidden') return false;
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    return el.getClientRects().length > 0;
  });
  if (!usable.length) return null;
  if (backwards) {
    return usable.filter((el) => listbox.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING).pop() || null;
  }
  return usable.find((el) => listbox.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) || null;
}

export function scrollPick(el, center) {
  const list = el.closest('.rg-pick-list');
  if (!list || !list.clientHeight) return;
  if (center) {
    // Pass 30: at tablet the list shows six whole 34 px rows. Align the
    // selected row to a whole row so no neighbour is half clipped.
    const rowH = el.offsetHeight || 0;
    const rows = rowH > 0 ? Math.round(list.clientHeight / rowH) : 0;
    const wholeRows = rows >= 2 && Math.abs(rows * rowH - list.clientHeight) < 1 && window.matchMedia && window.matchMedia('(min-width: 521px) and (max-width: 899px)').matches;
    if (wholeRows) {
      const opts = pickOptions();
      const idx = opts.indexOf(el);
      if (idx >= 0) {
        const maxTop = Math.max(0, opts.length - rows);
        const topIdx = Math.max(0, Math.min(idx - Math.floor(rows / 2), maxTop));
        list.scrollTop = topIdx * rowH;
        return;
      }
    }
    list.scrollTop = Math.max(0, el.offsetTop - (list.clientHeight - el.offsetHeight) / 2);
    return;
  }
  const lr = list.getBoundingClientRect(), r = el.getBoundingClientRect();
  if (r.top < lr.top) list.scrollTop -= lr.top - r.top;
  else if (r.bottom > lr.bottom) list.scrollTop += r.bottom - lr.bottom;
}

export function focusPick(code) {
  const opts = pickOptions();
  const el = opts.find((x) => x.dataset.rgPick === code);
  if (!el) return;
  opts.forEach((x) => x.setAttribute('tabindex', x === el ? '0' : '-1'));
  try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { /* ignore */ } }
  scrollPick(el, false);
}
