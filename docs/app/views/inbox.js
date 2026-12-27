import { inboxIcon, inboxTime, inboxUnread, loadInbox } from '../inbox.js';
import { esc } from '../format.js';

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
      <section class="panel empty-state" aria-label="No notifications">
        <h2 class="panel-title">No notifications yet.</h2>
        <p class="mt16"><a class="btn btn-primary" href="#/">Run your first calculation</a></p>
      </section>
    </div>`;
  }
  const rows = items.map((n) => {
    const unreadItem = !n.read;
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
        <p class="inbox-text">${esc(n.text)}</p>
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
