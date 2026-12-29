// Pass 72: sync the phone plan compare selectors with the desktop compare table.
function syncCompactCompare(root) {
  const desktop = document.querySelector('.compare-desktop table.compare');
  if (!root || !desktop) return;
  const sourceRows = [...desktop.querySelectorAll('tbody tr')];
  const compactRows = [...root.querySelectorAll('tbody tr')];
  root.querySelectorAll('[data-compare-select]').forEach((select) => {
    const key = select.dataset.compareSelect;
    const plan = select.value;
    const head = root.querySelector(`[data-compare-head="${key}"]`);
    if (head) head.textContent = plan;
    compactRows.forEach((row, i) => {
      const src = sourceRows[i] && sourceRows[i].querySelector(`td[data-plan="${plan}"]`);
      const dst = row.querySelector(`[data-compare-cell="${key}"]`);
      if (!src || !dst) return;
      dst.innerHTML = src.innerHTML;
      dst.className = src.className;
    });
  });
}
function initCompareToggle() {
  document.querySelectorAll('[data-compare-toggle]').forEach((btn) => {
    const id = btn.getAttribute('aria-controls');
    const wrap = id ? document.getElementById(id) : null;
    if (!wrap) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(open));
      btn.textContent = open ? 'Hide full table' : 'Show full table';
      wrap.hidden = !open;
    });
  });
}
function initCompare() {
  initCompareToggle();
  document.querySelectorAll('[data-compare-m]').forEach((root) => {
    syncCompactCompare(root);
    root.addEventListener('change', (e) => {
      if (e.target && e.target.matches && e.target.matches('[data-compare-select]')) syncCompactCompare(root);
    });
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initCompare);
else initCompare();
