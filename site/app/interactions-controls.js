// Kleen app controls: model combobox, search, menus, keyboard and pressed states.
import { closeModelList, modelPicker, openModelList, pickModel, setActiveModelOption, visibleModelOptions } from './connect.js';
import { findModel, modelFieldLabel } from './models.js';
import { app } from './runtime.js';
import { closeSearch, closeSearchPanel, renderSearchPanel, setAccountMenu, setDrawer } from './shell.js';
import { state } from './store.js';

export function registerControlEvents() {
  app.addEventListener('click', (e) => {
    const input = e.target && e.target.id === 'm-model' ? e.target : null;
    if (!input) return;
    const list = document.getElementById('m-model-listbox');
    if (!list || !list.hidden) return;
    const selected = findModel(state.fields['m-model'] || '');
    if (selected && input.value === modelFieldLabel(selected)) {
      input.select();
      openModelList(input, true);
    } else {
      modelPicker.query = input.value;
      openModelList(input, false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.repeat) {
      const t = e.target;
      const el = t && t.closest && t.closest('button, [role="button"], [data-action]');
      if (el) { e.preventDefault(); e.stopImmediatePropagation(); }
    }
  }, true);

  app.addEventListener('keydown', (e) => {
    if (!e.target || e.target.id !== 'm-model' || e.target.getAttribute('role') !== 'combobox') return;
    const input = e.target;
    const list = document.getElementById('m-model-listbox');
    if (!list) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (list.hidden) {
        const selected = findModel(state.fields['m-model'] || '');
        modelPicker.query = selected && input.value === modelFieldLabel(selected) ? '' : input.value;
        openModelList(input, false);
        return;
      }
      const vis = visibleModelOptions();
      if (!vis.length) return;
      let idx = vis.findIndex((o) => o.id === modelPicker.activeId);
      if (idx < 0) idx = e.key === 'ArrowDown' ? 0 : vis.length - 1;
      else idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + vis.length) % vis.length;
      setActiveModelOption(vis[idx].id, true);
    } else if (e.key === 'Enter') {
      if (!list.hidden) {
        e.preventDefault();
        const active = modelPicker.activeId ? document.getElementById(modelPicker.activeId) : null;
        if (active && !active.hidden) pickModel(active.dataset.modelId);
      }
    } else if (e.key === 'Escape') {
      if (!list.hidden) {
        e.preventDefault();
        const selected = findModel(state.fields['m-model'] || '');
        if (selected) input.value = modelFieldLabel(selected);
        closeModelList(input);
      }
    } else if (e.key === 'Tab') {
      if (!list.hidden) closeModelList(input);
    }
  });

  app.addEventListener('focusout', (e) => {
    if (!e.target || e.target.id !== 'm-model') return;
    const to = e.relatedTarget;
    if (to && to.closest && to.closest('#m-model-listbox')) return;
    setTimeout(() => {
      const a = document.getElementById('m-model');
      const list = document.getElementById('m-model-listbox');
      if (a && list && !list.hidden && document.activeElement !== a) closeModelList(a);
    }, 160);
  });

  const searchInput = document.getElementById('global-search');

  if (searchInput) {
    searchInput.addEventListener('input', renderSearchPanel);
    searchInput.addEventListener('click', () => {
      const panel = document.getElementById('search-panel');
      if (panel && panel.hidden) renderSearchPanel();
    });
    searchInput.addEventListener('keydown', (e) => {
      const panel = document.getElementById('search-panel');
      if (e.key === 'Escape') { e.preventDefault(); closeSearch(); searchInput.focus(); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (panel && panel.hidden) { renderSearchPanel(); return; }
        const items = [...document.querySelectorAll('#search-panel .search-item')];
        if (items.length) (e.key === 'ArrowDown' ? items[0] : items[items.length - 1]).focus();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (panel && panel.hidden) renderSearchPanel();
        const first = document.querySelector('#search-panel .search-item');
        if (first) first.click();
      }
    });
  }

  const searchPanelEl = document.getElementById('search-panel');

  if (searchPanelEl) {
    searchPanelEl.setAttribute('aria-label', 'Search results');
    searchPanelEl.addEventListener('keydown', (e) => {
      const items = [...searchPanelEl.querySelectorAll('.search-item')];
      const idx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' && idx >= 0) { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp' && idx >= 0) { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Home' && idx >= 0) { e.preventDefault(); items[0].focus(); }
      else if (e.key === 'End' && idx >= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSearchPanel(); if (searchInput) searchInput.focus(); }
    });
  }

  app.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || !e.target) return;
    if (e.target.id === 'ws-input') {
      e.preventDefault();
      const b = document.querySelector('[data-action="save-workspace"]');
      if (b && !b.disabled) b.click();
    } else if (e.target.id === 'team-email') {
      e.preventDefault();
      const b = document.querySelector('[data-action="team-invite"]');
      if (b && !b.disabled) b.click();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.top-search')) closeSearchPanel();
    if (!e.target.closest('#account-menu') && !e.target.closest('#avatar-btn')) setAccountMenu(false);
    if (e.target.closest('#sidebar a')) setDrawer(false);
    if (state.drawerOpen && !e.target.closest('#sidebar') && !e.target.closest('#menu-btn')) setDrawer(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !state.drawerOpen) return;
    const sb = document.getElementById('sidebar');
    if (!sb) return;
    const items = [...sb.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (state.drawerOpen) {
      setDrawer(false);
      const mb = document.getElementById('menu-btn');
      if (mb) mb.focus();
    }
    const menu = document.getElementById('account-menu');
    if (menu && !menu.hidden) {
      setAccountMenu(false);
      const ab = document.getElementById('avatar-btn');
      if (ab) ab.focus();
    }
    const sp = document.getElementById('search-panel');
    if (sp && !sp.hidden) closeSearchPanel();
  });

  document.addEventListener('keydown', (e) => {
    const ab = document.getElementById('avatar-btn');
    if (!ab || document.activeElement !== ab || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const open = document.getElementById('account-menu');
    if (!open || !open.hidden) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    setAccountMenu(true);
    const items = [...open.querySelectorAll('button:not([disabled]), a[href]')];
    if (items.length) items[e.key === 'ArrowDown' ? 0 : items.length - 1].focus();
  });

  document.addEventListener('keydown', (e) => {
    const menu = document.getElementById('account-menu');
    if (!menu || menu.hidden) return;
    const items = [...menu.querySelectorAll('button:not([disabled]), a[href]')];
    if (!items.length) return;
    const active = document.getElementById('avatar-btn');
    const cur = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (cur === -1) {
        if (document.activeElement === active) { e.preventDefault(); items[e.key === 'ArrowDown' ? 0 : items.length - 1].focus(); }
      } else {
        e.preventDefault();
        items[(cur + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
      }
    } else if (e.key === 'Home' && cur >= 0) { e.preventDefault(); items[0].focus(); }
    else if (e.key === 'End' && cur >= 0) { e.preventDefault(); items[items.length - 1].focus(); }
    else if (e.key === 'Tab') {
      setTimeout(() => {
        const m = document.getElementById('account-menu');
        if (m && !m.hidden && !m.contains(document.activeElement) && document.activeElement !== active) setAccountMenu(false);
      }, 0);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
      const el = e.target.closest && e.target.closest('button, [role="button"]');
      if (el) el.classList.add('is-pressed');
    }
  });

  document.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      document.querySelectorAll('.is-pressed').forEach((el) => el.classList.remove('is-pressed'));
    }
  });

  document.addEventListener('focusout', () => {
    document.querySelectorAll('.is-pressed').forEach((el) => el.classList.remove('is-pressed'));
  });
}
