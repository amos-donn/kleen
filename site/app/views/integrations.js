import { esc } from '../format.js';

export async function viewIntegrations(state, account) {
  const apps = (state.integrations && state.integrations.apps) || {};
  const f = state.fields || {};
  const defs = [
    { id: 'slack', name: 'Slack', label: 'Channel', def: '#ai-footprint', opts: [['daily', 'Daily summary'], ['weekly', 'Weekly summary']] },
    { id: 'sheets', name: 'Google Sheets', label: 'Spreadsheet', def: 'AI footprint', opts: [['save', 'On save'], ['daily', 'Daily']] },
    { id: 'webhook', name: 'Webhook', label: 'Endpoint URL', def: 'https://hooks.myteam.dev/kleen', opts: [['save', 'On save'], ['daily', 'Daily']] },
  ];
  const testSaved = state.intTestSaved || {};
  const cardsHtml = defs.map((d) => {
    const st = apps[d.id];
    const on = !!(st && st.connected);
    const draft = on ? '' : String(f[`int-${d.id}-target`] || '');
    const dirty = !on && draft.trim() !== '';
    const val = on ? st.target : draft;
    const when = on ? (st.when || d.opts[0][0]) : (f[`int-${d.id}-when`] || d.opts[0][0]);
    const noteHere = state.integrationSaved && state.integrationSaved.app === d.id ? state.integrationsNote : '';
    const status = on ? 'saved' : dirty ? 'dirty' : 'not saved';
    return `<section class="int-row" aria-label="${esc(d.name)}" data-status="${status}">
        <div class="int-id">
          <h2 class="int-name">${esc(d.name)}</h2><span class="int-state">${on ? 'Saved' : dirty ? 'Unsaved changes' : 'Not saved'}</span>
        </div>
        <div class="int-form">
          <label><span class="field-label">${esc(d.label)}</span><input class="input" id="int-${d.id}-target" data-field="int-${d.id}-target" type="${d.id === 'webhook' ? 'url' : 'text'}" inputmode="${d.id === 'webhook' ? 'url' : 'text'}" enterkeyhint="done" value="${esc(val)}" placeholder="Example: ${esc(d.def)}" autocomplete="off"${on ? ' disabled' : ''}></label>
          <label><span class="field-label">When</span><select class="input" id="int-${d.id}-when" data-field="int-${d.id}-when"${on ? ' disabled' : ''}>${d.opts.map(([v, l]) => `<option value="${v}"${when === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
        </div>
        <div class="int-act">
          <p class="row-actions">${on
            ? `<button type="button" class="btn btn-secondary btn-sm${testSaved[d.id] ? ' btn-wrap' : ''}" data-action="int-test" data-id="${d.id}">${testSaved[d.id] ? 'Saved to Inbox' : 'Save test to Inbox'}</button><button type="button" class="btn btn-quiet btn-sm" data-action="int-disconnect" data-id="${d.id}">Remove</button>`
            : dirty
              ? `<button type="button" class="btn btn-primary btn-sm" data-action="int-connect" data-id="${d.id}">Save in browser</button>`
              : `<button type="button" class="btn btn-secondary btn-sm" data-action="int-connect" data-id="${d.id}" disabled aria-disabled="true">Save in browser</button>`}</p>
          ${noteHere ? `<p class="hint mt8" data-int-result role="status">${esc(noteHere)}</p>` : ''}
        </div>
      </section>`;
  }).join('');
  return `<div class="stack">
    <div class="page-head">
      <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
      <h1>Integrations</h1>
      <p class="lead"><span class="pill pill-optional">Preview</span> Slack, Google Sheets and webhook settings.</p>
    </div>
    <div class="int-list">${cardsHtml}</div>
  </div>`;
}

// ------------------------------------------------------------------ Carbon
