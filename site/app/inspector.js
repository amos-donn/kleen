// Shared Estimate Inspector: one flat, keyboard-accessible row that opens in place.
// It shows factor, unit, range, source and where the factor is used.
// Used on the landing diagram, the Dashboard and Results example, and Analyze.
import { esc } from './format.js';
import { RANGE_MULTIPLIERS } from '../src/constants.js';

const FIELDS = [['factor', 'Factor'], ['unit', 'Unit'], ['range', 'Range'], ['source', 'Source'], ['used', 'Used in']];

function mulRange(r) {
  const x = (n) => '\u00d7' + Number(n).toFixed(2);
  return `${x(r.low)} to ${x(r.high)}`;
}

// One estimate's four factors, from the engine's source roles and the shared range multipliers.
export function factorInspectorItems(sourceRoles, fallbackSources = []) {
  const roles = sourceRoles || {};
  const ids = (key, fallback) => {
    const list = Array.isArray(roles[key]) && roles[key].length ? roles[key] : fallback;
    return list && list.length ? list.join(', ') : 'Not listed';
  };
  return [
    { id: 'energy', label: 'Model energy', factor: 'Model energy', unit: 'Wh/token', range: `${mulRange(RANGE_MULTIPLIERS.modelEnergy)} around mid`, source: ids('modelEnergy', fallbackSources), used: 'Energy for input and output tokens.' },
    { id: 'pue', label: 'PUE', factor: 'PUE', unit: 'ratio', range: `${mulRange(RANGE_MULTIPLIERS.pue)} around the site value`, source: ids('pue', fallbackSources), used: 'Total energy: IT energy \u00d7 PUE.' },
    { id: 'wue', label: 'WUE', factor: 'WUE', unit: 'L/kWh', range: `${mulRange(RANGE_MULTIPLIERS.wue)} around the site value`, source: ids('wue', fallbackSources), used: 'Direct water: IT energy \u00d7 WUE.' },
    { id: 'grid', label: 'Grid carbon', factor: 'Grid carbon', unit: 'g CO2e/kWh', range: `${mulRange(RANGE_MULTIPLIERS.gridCarbonIntensity)} around the grid intensity`, source: ids('gridCarbon', fallbackSources), used: 'CO2: total energy \u00d7 grid carbon \u00f7 1000.' },
  ];
}

export function inspectorHtml(items, opts = {}) {
  const id = opts.id || 'ei';
  const cols = Math.max(1, items.length);
  const buttons = items.map((it, i) => `<button type="button" class="ei-item${i === 0 ? ' is-active' : ''}" data-ei-item="${esc(it.id)}" data-ei-label="${esc(it.label)}" data-ei-factor="${esc(it.factor || '')}" data-ei-unit="${esc(it.unit || '')}" data-ei-range="${esc(it.range || '')}" data-ei-source="${esc(it.source || '')}" data-ei-used="${esc(it.used || '')}" aria-expanded="false" aria-controls="${esc(id)}-panel">${esc(it.label)}<span class="ei-item-go" aria-hidden="true">+</span></button>`).join('\n');
  return `<div class="ei" data-ei id="${esc(id)}">
      <div class="ei-row" style="--ei-cols:${cols}" role="group" aria-label="${esc(opts.label || 'Estimate inspector')}">
${buttons}
      </div>
      <div class="ei-panel" id="${esc(id)}-panel" data-ei-panel role="region" aria-live="polite" hidden></div>
    </div>`;
}

function panelHtml(btn) {
  const rows = FIELDS.map(([key, label]) => {
    const attr = 'ei' + key[0].toUpperCase() + key.slice(1);
    const value = btn.dataset[attr] || 'Not listed';
    const num = key === 'unit' || key === 'range' ? ' ei-num' : '';
    return `<div class="ei-line"><span class="ei-k">${label}</span><span class="ei-v${num}">${esc(value)}</span></div>`;
  }).join('');
  return `<p class="ei-panel-title">${esc(btn.dataset.eiLabel || '')}</p>${rows}`;
}

// Update the active item in an inspector without opening or closing its panel.
export function setInspectorActive(root, id) {
  if (!root) return;
  root.querySelectorAll('[data-ei-item]').forEach((b) => b.classList.toggle('is-active', b.dataset.eiItem === id));
}

let bound = false;

export function bindInspectorAll() {
  if (bound || typeof document === 'undefined') return;
  bound = true;
  function toggle(root, btn) {
    const panel = root.querySelector('[data-ei-panel]');
    if (!panel) return;
    const open = btn.getAttribute('aria-expanded') !== 'true';
    root.querySelectorAll('[data-ei-item]').forEach((b) => {
      const on = open && b === btn;
      b.classList.toggle('is-open', on);
      b.setAttribute('aria-expanded', String(on));
    });
    if (open) {
      panel.innerHTML = panelHtml(btn);
      panel.hidden = false;
      document.dispatchEvent(new CustomEvent('kleen:inspector', { detail: { id: btn.dataset.eiItem, root } }));
    } else {
      panel.hidden = true;
      panel.innerHTML = '';
    }
  }
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-ei-item]') : null;
    if (!btn) return;
    const root = btn.closest('[data-ei]');
    if (root) toggle(root, btn);
  });
  document.addEventListener('keydown', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-ei-item]') : null;
    if (!btn) return;
    const root = btn.closest('[data-ei]');
    if (!root) return;
    const items = [...root.querySelectorAll('[data-ei-item]')];
    const i = items.indexOf(btn);
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % items.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else if (e.key === 'Escape') {
      if (btn.getAttribute('aria-expanded') === 'true') { e.preventDefault(); toggle(root, btn); }
      return;
    }
    if (next < 0) return;
    e.preventDefault();
    items[next].focus();
  });
}
