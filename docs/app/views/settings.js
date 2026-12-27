import { fmtDay, roleBanner } from './shared.js';
import { esc } from '../format.js';
import { canEdit, exportGraceActive, isOwner, lockNote, planRules, workspaceLabel } from '../plans.js';

export function viewSettings(state, account) {
  const rules = planRules(account);
  const owner = isOwner(account);
  const editor = canEdit(account);
  const wsEditable = rules.workspace && owner && editor;
  const wsLock = rules.workspace ? null : lockNote(account, 'workspace');
  const wsNote = !rules.workspace
    ? ''
    : !owner
      ? 'Only an owner can rename the workspace.'
      : '';
  const wsValue = workspaceLabel(account);
  const f = state.fields || {};
  const wsDraft = f['ws-name'] !== undefined ? f['ws-name'] : wsValue;
  const wsDirty = wsEditable && wsDraft.trim() !== wsValue.trim();

  const loc = state.location || {};
  const countries = new Map();
  for (const a of (state.areas || [])) {
    if (a.kind === 'anchor') continue;
    if (a.countryCode && a.country) countries.set(a.countryCode, a.country);
  }
  const countryList = [...countries.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const countryOpts = `<option value="">No country selected</option>` + countryList.map(([code, name]) => `<option value="${esc(code)}" ${loc.country === code ? 'selected' : ''}>${esc(name)}</option>`).join('');
  let areaField = '';
  if (loc.country) {
    const areas = (state.areas || []).filter((a) => a.countryCode === loc.country && a.kind !== 'anchor');
    if (areas.length) {
      areaField = `<label><span class="field-label">Area</span><select class="input" id="set-area" data-setting="region-area">
        <option value="">Default area for this country</option>
        ${areas.map((a) => `<option value="${esc(a.id)}" ${loc.area === a.id ? 'selected' : ''}>${esc(a.site)}</option>`).join('')}
      </select></label>`;
    }
  }
  const regionCountryName = loc.country ? (countryList.find(([code]) => code === loc.country)?.[1] || loc.country) : '';
  const regionNow = loc.place || (loc.area && (state.areas || []).find((a) => a.id === loc.area)?.site) || regionCountryName || 'Not set';
  const canExportAll = rules.exports;
  const exportsGrace = exportGraceActive(account);
  const exportLock = canExportAll ? null : lockNote(account, 'exports');
  const exportNote = canExportAll
    ? 'JSON. Saved keys are left out.'
    : (exportsGrace ? `Last export available until ${fmtDay(account.exportGraceUntil)}.` : '');
  const clearAllowed = isOwner(account) && editor;
  const clearNote = clearAllowed ? '' : 'Only an owner can clear browser data.';
  const hasAccount = !!(account.email || account.name || account.plan !== 'free' || account.chatPlan);
  const deleteAllowed = hasAccount && isOwner(account) && editor;
  const note = (key) => (state.settingsNote && state.noteAt === key ? `<p class="hint mt8" role="status">${esc(state.settingsNote)}</p>` : '');

  return `<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Account</p>
      <h1>Settings</h1>
      <p class="lead">Workspace, region, units and stored data.</p>
    </div>
    ${roleBanner(account)}
    <section class="panel" aria-label="Tour">
      <div class="panel-head"><h2 class="section-title">Tour</h2><span class="pill pill-optional">4 steps</span></div>
      <p class="hint">Name, region, first estimate and connections.</p>
      <p class="mt12"><button type="button" class="btn btn-secondary" id="show-tour-btn" data-action="show-tour">Show the tour</button></p>
    </section>
    <section class="panel" aria-label="Workspace">
      <div class="panel-head"><h2 class="section-title">Workspace</h2>${wsLock ? `<span class="pill pill-optional">Locked</span><span class="lock-short">${esc(wsLock.short)}</span>` : `<span class="pill pill-optional">${esc(rules.name)}</span>`}</div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Workspace name</span><input class="input" id="ws-input" data-field="ws-name" data-ws-value="${esc(wsValue)}" type="text" maxlength="60" autocomplete="off" enterkeyhint="done" value="${esc(wsDraft)}"${wsEditable ? '' : ' disabled'}></label>
        <button type="button" class="btn btn-primary" data-action="save-workspace"${wsDirty ? '' : ' hidden disabled aria-disabled="true"'}>Save name</button>
      </div>
      ${wsLock ? `<div class="row-actions mt8"><a class="btn btn-secondary btn-sm" href="#/billing">${esc(wsLock.ctaLabel)}</a></div>` : ''}
      ${wsNote ? `<p class="hint mt8">${wsNote}</p>` : (wsLock ? '' : '<p class="hint mt8">Shown in the top bar.</p>')}
      ${note('workspace')}
    </section>
    <section class="panel" aria-label="Default region">
      <div class="panel-head"><h2 class="section-title">Default region</h2><span class="pill ${regionNow === 'Not set' ? 'pill-optional' : 'pill-measured'}">${esc(regionNow)}</span></div>
      <p class="hint">Sets the region for Results and Regions.</p>
      <div class="location-grid mt12">
        <label><span class="field-label">Country</span><select class="input" id="set-country" data-setting="region-country"${editor ? '' : ' disabled'}>${countryOpts}</select></label>
        ${areaField}
      </div>
      ${note('region')}
    </section>
    <section class="panel" aria-label="Units">
      <div class="panel-head"><h2 class="section-title">Display units</h2><span class="pill pill-optional">Metric</span></div>
      <div class="setting-row">
        <label class="grow"><span class="field-label">Units</span><select class="input" id="set-units" disabled aria-disabled="true"><option value="metric">Metric: kWh, L, kg CO2</option></select></label>
      </div>
      <p class="hint mt8">Wh or kWh, mL or L, g or kg.</p>
    </section>
    <section class="panel" aria-label="Export all data">
      <div class="panel-head"><h2 class="section-title">Export all data</h2><span class="pill ${canExportAll ? 'pill-measured' : 'pill-optional'}">${canExportAll ? 'Included' : 'Locked'}</span>${exportLock ? `<span class="lock-short">${esc(exportLock.short)}</span>` : ''}</div>
      ${exportNote ? `<p class="hint">${esc(exportNote)}</p>` : ''}
      <div class="row-actions mt12">
        <button type="button" class="btn btn-secondary" data-action="export-all"${canExportAll ? '' : ' disabled aria-disabled="true"'}>Export all data (JSON)</button>
        ${exportLock ? `<a class="btn btn-secondary" href="#/billing">${exportsGrace ? 'Open Billing' : esc(exportLock.ctaLabel)}</a>` : ''}
      </div>
      ${note('export')}
    </section>
    <section class="panel" aria-label="Clear browser data">
      <div class="panel-head"><h2 class="section-title">Clear browser data</h2><span class="pill pill-rejected">Cannot be undone</span></div>
      <p class="hint">Removes saved results, keys, plan, receipts, Inbox items and settings. Opens in a clean Free state.</p>
      ${clearAllowed && state.confirmClear
        ? `<div class="confirm-row mt12"><p class="hint grow">Clear everything stored by Kleen in this browser?</p>${canExportAll ? '<button type="button" class="btn btn-secondary" data-action="export-all">Export all data first (JSON)</button>' : ''}<button type="button" class="btn btn-danger" data-action="clear-confirm">Clear everything</button><button type="button" class="btn btn-secondary" data-action="clear-cancel">Cancel</button></div>`
        : `<p class="mt12"><button type="button" class="btn btn-danger" data-action="clear-ask"${clearAllowed ? '' : ' disabled aria-disabled="true"'}>Clear browser data</button></p>`}
      ${clearNote ? `<p class="hint mt8">${esc(clearNote)}</p>` : ''}
    </section>
    <section class="panel" aria-label="Delete account">
      <div class="panel-head"><h2 class="section-title">Delete account</h2>${hasAccount ? '<span class="pill pill-rejected">Cannot be undone</span>' : '<span class="pill pill-optional">None</span>'}</div>
      ${!hasAccount
        ? '<p class="hint">No account is stored in this browser.</p>'
        : `<p class="hint">Deletes ${esc(account.email || 'this account')} and all Kleen data in this browser. Theme choice stays.</p>
          ${deleteAllowed
            ? (state.confirmDelete
              ? `<div class="confirm-row mt12"><p class="hint grow">Delete this account and all Kleen account data in this browser? This cannot be undone.</p><button type="button" class="btn btn-danger" data-action="delete-account-confirm">Delete account and data</button><button type="button" class="btn btn-secondary" data-action="delete-account-cancel">Cancel</button></div>`
              : `<p class="mt12"><button type="button" class="btn btn-danger" data-action="delete-account-ask">Delete account</button></p>`)
            : '<p class="hint mt8">Only an owner can delete the account.</p>'}`}
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Inbox
