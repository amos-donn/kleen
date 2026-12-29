// Kleen app forms: date fields, model input, workspace and integration fields.
import { filterModelOptions, modelPicker, openModelList, setActiveModelOption, visibleModelOptions } from './connect.js';
import { todayISO } from './format.js';
import { datePairErrors, isRealISO } from './date-rules.js';
import { captureDateBaseline, clearDateBaseline, dateFieldInputValue, dateGroupFor as dateGroupModel, invalidCustomRange, setDateBaseline, setDateFieldError } from './date-fields.js';
import { can, canEdit, canManageRoles, lockNote, roleLabel, roleNote } from './plans.js';
import { render } from './render.js';
import { app } from './runtime.js';
import { account, saveDash, saveLocation, savePeriod, saveTeam, state, updateModelRoutingSummary } from './store.js';

export function registerFormEvents() {
  function syncWorkspaceSave(el) {
    const input = el && el.id === 'ws-input' ? el : document.getElementById('ws-input');
    const btn = document.querySelector('[data-action="save-workspace"]');
    if (!input || !btn) return;
    const dirty = !input.disabled && String(input.value || '').trim() !== String(input.dataset.wsValue || '').trim();
    btn.hidden = !dirty;
    btn.disabled = !dirty;
    btn.setAttribute('aria-disabled', dirty ? 'false' : 'true');
    btn.classList.toggle('btn-primary', dirty);
    btn.classList.remove('btn-quiet');
  }

  function syncIntegrationRow(el) {
    const row = el && el.closest ? el.closest('.int-row') : null;
    if (!row) return;
    const target = row.querySelector('input[id^="int-"]');
    const btn = row.querySelector('[data-action="int-connect"]');
    if (!target || !btn) return;
    const dirty = String(target.value || '').trim() !== '';
    row.dataset.status = dirty ? 'dirty' : 'not saved';
    const st = row.querySelector('.int-state');
    if (st) st.textContent = dirty ? 'Unsaved changes' : 'Not saved';
    btn.disabled = !dirty;
    btn.setAttribute('aria-disabled', dirty ? 'false' : 'true');
    btn.classList.toggle('btn-primary', dirty);
    btn.classList.toggle('btn-secondary', !dirty);
    btn.classList.remove('btn-quiet');
  }

  function syncDateNative(id, value) {
    const native = document.getElementById(`${id}-native`);
    if (!native) return;
    const today = todayISO();
    native.max = today;
    native.value = isRealISO(value) && value <= today ? value : '';
  }

  function setDateMessage(id, msg) {
    setDateFieldError(state, id, msg);
    const input = document.getElementById(id);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    const el = document.getElementById(`${id}-msg`);
    if (el) { el.textContent = msg; el.hidden = !msg; }
  }

  function validateDateGroup(g) {
    const today = todayISO();
    const fromVal = dateFieldInputValue(state, g.from, g.defaults.from);
    const toVal = dateFieldInputValue(state, g.to, g.defaults.to);
    const { fromErr, toErr, valid } = datePairErrors(fromVal, toVal, today);
    setDateMessage(g.from, fromErr);
    setDateMessage(g.to, toErr);
    syncDateNative(g.from, fromVal);
    syncDateNative(g.to, toVal);
    return { fromVal, toVal, fromErr, toErr, valid };
  }

  function handleDateTextChange(el) {
    const g = dateGroupModel(state, el.id, todayISO());
    if (!g) return;
    const today = todayISO();
    const prefix = g.kind === 'period' ? g.prefix : '';
    const hadError = !!(state.dateErrors[g.from] || state.dateErrors[g.to]);
    if (g.kind === 'period' || g.kind === 'dash') captureDateBaseline(state, g.kind, prefix, today);
    state.fields[el.id] = el.value;
    const r = validateDateGroup(g);
    if (!r.valid) {
      if (g.kind === 'manual') state.manualError = '';
      render({ keepFocus: true, focusSel: '#' + el.id });
      return;
    }
    if (g.kind === 'period') {
      state.openResultId = null;
      state.saveNote = '';
      state.period.from = r.fromVal;
      state.period.to = r.toVal;
      savePeriod();
      if (hadError) setDateBaseline(state, 'period', prefix, { from: r.fromVal, to: r.toVal });
    } else if (g.kind === 'dash') {
      state.dash.from = r.fromVal;
      state.dash.to = r.toVal;
      saveDash();
      if (hadError) setDateBaseline(state, 'dash', '', { from: r.fromVal, to: r.toVal });
    } else if (g.kind === 'manual' && state.manualError) {
      state.manualError = '';
    }
    render({ keepFocus: true, focusSel: '#' + el.id });
  }

  app.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-date-pick]') : null;
    if (!btn) return;
    e.preventDefault();
    const id = btn.dataset.datePick;
    const text = document.getElementById(id);
    const native = document.getElementById(`${id}-native`);
    if (!text || !native) return;
    const val = String(text.value || '').trim();
    const today = todayISO();
    native.max = today;
    native.value = isRealISO(val) && val <= today ? val : '';
    try {
      if (typeof native.showPicker === 'function') native.showPicker();
      else { native.focus(); native.click(); }
    } catch (err) {
      try { native.focus(); native.click(); } catch (err2) { /* picker unavailable */ }
    }
  });

  app.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'm-model' && el.getAttribute('role') === 'combobox') {
      state.modelQuery = el.value;
      modelPicker.query = el.value;
      if (state.fields['m-model']) {
        state.fields['m-model'] = '';
        const rf = document.getElementById('m-rate-fields');
        if (rf) rf.hidden = true;
        document.querySelectorAll('#m-model-listbox .combo-opt[aria-selected="true"]').forEach((o) => o.setAttribute('aria-selected', 'false'));
        updateModelRoutingSummary('');
      }
      const list = document.getElementById('m-model-listbox');
      if (!list) return;
      if (list.hidden) openModelList(el, false);
      filterModelOptions(el.value);
      const vis = visibleModelOptions();
      setActiveModelOption(vis[0] ? vis[0].id : null, true);
      return;
    }
    if (el.dataset.draft) {
      state.drafts[el.dataset.draft] = el.value;
    }
    if (el.dataset.field) {
      state.fields[el.dataset.field] = el.value;
    }
    if (el.matches && el.matches('input.date-iso')) {
      state.fields[el.id] = el.value;
      if (state.dateErrors[el.id]) setDateMessage(el.id, '');
      syncDateNative(el.id, el.value);
    }
    if (el.id === 'ws-input') syncWorkspaceSave(el);
    if (el.closest && el.closest('.int-row')) syncIntegrationRow(el);
  });

  app.addEventListener('focusout', (e) => {
    const el = e.target;
    if (!el || !el.matches || !el.matches('input.date-iso')) return;
    const g = dateGroupModel(state, el.id, todayISO());
    if (!g || !['period', 'dash'].includes(g.kind)) return;
    const group = el.closest('.custom-dates');
    const next = e.relatedTarget;
    if (group && next && group.contains(next)) return;
    const prefix = g.kind === 'period' ? g.prefix : '';
    if (!invalidCustomRange(state, g.kind, prefix, todayISO())) clearDateBaseline(state, g.kind, prefix);
  });

  function syncPlanCompare(el) {
    const root = el.closest('[data-compare-m]');
    const desktop = root && root.closest('section') && root.closest('section').querySelector('table.matrix-table, table.compare');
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
        dst.setAttribute('data-compare-cell', key);
      });
    });
  }

  app.addEventListener('change', (e) => {
    const el = e.target;
    if (el.matches && el.matches('[data-compare-select]')) { syncPlanCompare(el); return; }
    if (el.id === 'm-rate-split') {
      state.rateSplit = el.checked;
      render({ keepFocus: true });
      return;
    }
    if (el.dataset.dateNative) {
      const text = document.getElementById(el.dataset.dateNative);
      if (text && el.value) {
        text.value = el.value;
        state.fields[text.id] = el.value;
        text.dispatchEvent(new Event('input', { bubbles: true }));
        text.dispatchEvent(new Event('change', { bubbles: true }));
      }
      return;
    }
    if (el.id === 'm-from' || el.id === 'm-to' || el.dataset.dashDate || el.dataset.periodDate) {
      if (el.dataset.field) state.fields[el.dataset.field] = el.value;
      handleDateTextChange(el);
      return;
    }
    if (el.dataset.draft) state.drafts[el.dataset.draft] = el.value;
    if (el.dataset.field) {
      state.fields[el.dataset.field] = el.value;
    }
    if (el.id === 'ws-input') syncWorkspaceSave(el);
    if (el.closest && el.closest('.int-row')) syncIntegrationRow(el);
    if (el.dataset.roleFor) {
      if (!canEdit(account) || !canManageRoles(account)) { state.flash = roleNote(account) || 'Only an owner can change roles.'; render({ keepFocus: true }); return; }
      if (!can(account, 'teamDashboard')) { state.flash = lockNote(account, 'teamDashboard').text; render({ keepFocus: true }); return; }
      const m = state.team.members.find((x) => x.id === el.dataset.roleFor);
      if (m) {
        m.role = ['owner', 'member', 'viewer'].includes(el.value) ? el.value : 'member';
        saveTeam();
        state.flash = '';
        state.teamMemberNote = `Role for ${m.email} set to ${roleLabel(m.role)}.`;
        render({ keepFocus: true });
      }
      return;
    }
    if (el.dataset.setting === 'region-country' || el.dataset.setting === 'region-area') {
      if (!canEdit(account)) { state.flash = roleNote(account) || 'You can view only.'; render({ keepFocus: true }); return; }
      if (el.dataset.setting === 'region-country') {
        state.location = { country: el.value, area: '', lat: null, lon: null, source: '', place: '' };
      } else {
        state.location = { country: state.location.country, area: el.value, lat: null, lon: null, source: '', place: '' };
      }
      state.locResolved = null;
      state.geoMsg = '';
      const locOk = saveLocation();
      state.settingsNote = locOk ? 'Default region saved.' : 'Kleen could not save the default region because browser storage is full or blocked. It applies for this visit only.';
      state.noteAt = 'region';
      render({ keepFocus: true });
      return;
    }
    if (el.dataset.location === 'country') {
      state.location = { country: el.value, area: '', lat: null, lon: null, source: '', place: '' };
      state.locResolved = null;
      state.geoMsg = '';
      saveLocation();
      render({ keepFocus: true });
    } else if (el.dataset.location === 'area') {
      state.location = { country: state.location.country, area: el.value, lat: null, lon: null, source: '', place: '' };
      state.locResolved = null;
      state.geoMsg = '';
      saveLocation();
      render({ keepFocus: true });
    }
  });
}
