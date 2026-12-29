import { inboxIcon, inboxTime, inboxUnread, loadInbox, resultSummaryLine } from '../inbox.js';
import { loadSaved } from '../analytics.js';
import { esc } from '../format.js';
import { emptyWalkthroughHtml } from '../empty-walkthrough.js';

// Keep each separator with the text that follows it, so a line never ends on a dot.
function inboxBody(text) {
  return String(text == null ? '' : text)
    .replace(/\s*·\s*/g, ' ·\u00a0')
    .replace(/^[ \t]+/, '')
    .replace(/·\u00a0+$/, '');
}

export function viewInbox(state) {
  const store = loadInbox();
  const items = store.items;
  const unread = inboxUnread(store);
  const head = `<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Inbox</h1>
    <p class="lead">App notifications, newest first.</p>
  </div>`;
  if (!items.length) {
    return `<div class="stack">
      ${head}
      <section class="panel empty-state walk-host" aria-label="No notifications">
        ${emptyWalkthroughHtml({
          titleId: 'inbox-empty-title',
          title: 'No notifications yet.',
          lede: 'Inbox shows saved results, plan notes and trial reminders. Start with one request.',
          steps: [
            ['Enter use', 'Enter tokens by hand. Provider keys open on Trial and Personal.'],
            ['Choose region', 'Keep default routing, or pick a country.'],
            ['Compare', 'Read the range, then save the result for Inbox.'],
          ],
          ctaHtml: '<a class="btn btn-primary" href="#/">Run your first calculation</a>',
        })}
      </section>
    </div>`;
  }
  const saved = loadSaved();
  const rows = items.map((n) => {
    const unreadItem = !n.read;
    let body = n.text;
    if (n.kind === 'saved' && /Saved one result|Region:|Model routing:|No region selected/.test(n.text)) {
      const m = /^Result saved for (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/.exec(n.title);
      const rec = m ? saved.find((r) => r.range && r.range.from === m[1] && r.range.to === m[2] && r.result && r.result.totals) : null;
      const line = rec ? resultSummaryLine(rec.result) : '';
      if (line) body = line;
    }
    let actionHtml = '';
    if (n.action && n.action.href) {
      actionHtml = `<a class="linkbtn" href="${esc(n.action.href)}" data-action="inbox-open-link" data-id="${esc(n.id)}">${esc(n.action.label)}</a>`;
    } else if (n.action && n.action.action) {
      actionHtml = `<button type="button" class="linkbtn" data-action="${esc(n.action.action)}" data-id="${esc(n.id)}">${esc(n.action.label)}</button>`;
    }
    const readHtml = unreadItem
      ? `<button type="button" class="linkbtn" data-action="inbox-read" data-id="${esc(n.id)}">Mark read</button>`
      : '<span class="inbox-read-state">Read</span>';
    return `<li class="inbox-item${unreadItem ? ' is-unread' : ''}">
      <span class="inbox-ico" aria-hidden="true">${inboxIcon(n.kind)}</span>
      <div class="inbox-main">
        <div class="inbox-top">
          <h3 class="inbox-title">${esc(n.title)}</h3>
          ${unreadItem ? '<span class="inbox-unread"><span class="inbox-dot" aria-hidden="true"></span>Unread</span>' : ''}
        </div>
        <p class="inbox-text">${esc(inboxBody(body))}</p>
        <div class="inbox-meta">
          <time datetime="${esc(n.at)}">${esc(inboxTime(n.at))}</time>
          <span class="inbox-actions">${actionHtml}${readHtml}</span>
        </div>
      </div>
    </li>`;
  }).join('');
  return `<div class="stack">
    ${head}
    <section class="panel" aria-label="Notifications">
      <div class="panel-head">
        <h2 class="section-title">Notifications</h2>
        <div class="inbox-tools">
          <span class="pill ${unread ? 'pill-measured' : 'pill-optional'}">${unread ? `${unread} unread` : 'All read'}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="inbox-read-all"${unread ? '' : ' disabled aria-disabled="true"'}>Mark all read</button>
        </div>
      </div>
      ${state && state.inboxNote ? `<p class="hint inbox-note" role="status">${esc(state.inboxNote)}</p>` : ''}
      <ul class="inbox-list" role="list">${rows}</ul>
    </section>
  </div>`;
}
