import { roleBanner } from './shared.js';
import { esc } from '../format.js';
import { PLAN_RULES, can, canEdit, canInvite, canManageRoles, planRules, roleLabel, roleNote, seatsUsed } from '../plans.js';

function teamMembers(account, team) {
  const members = (team && Array.isArray(team.members)) ? team.members : [];
  const self = { id: 'self', email: account.email || 'Account', role: account.role, status: 'active', self: true };
  return [self, ...members];
}

export function viewTeam(state, account) {
  const head = `<div class="page-head">
    <p class="page-kicker"><span class="pk-sq" aria-hidden="true"></span>Workspace</p>
    <h1>Team</h1>
    <p class="lead">Members, roles and seats in this workspace.</p>
  </div>`;
  if (!can(account, 'teamDashboard')) {
    return `<div class="stack">${head}
      <section class="panel lock-box" aria-label="Team is locked on Business">
        <div class="lock-head"><h2 class="section-title">Team is locked on Business</h2><span class="pill pill-optional">Locked</span></div>
        <p class="lock-line mt8">Team holds a shared member list, roles and ${PLAN_RULES.business.seats} seats.</p>
        <p class="hint mt8">Business unlocks the team list, roles and ${PLAN_RULES.business.seats} seats. You are on ${esc(planRules(account).name)}.</p>
        <p class="mt12"><a class="btn btn-secondary btn-sm" href="#/billing">See Business plans</a></p>
      </section>
    </div>`;
  }
  const rules = planRules(account);
  const members = teamMembers(account, state.team);
  const used = seatsUsed(account, state.team);
  const seatLimit = rules.seats;
  const full = typeof seatLimit === 'number' && used >= seatLimit;
  const me = members[0];
  const owner = canManageRoles(account);
  const inviter = canInvite(account) && canEdit(account);
  const membersHtml = members.map((m) => {
    const isSelf = !!m.self;
    let roleCell;
    if (isSelf || !owner) roleCell = `<span class="role-tag">${esc(roleLabel(m.role))}</span>`;
    else roleCell = `<select class="input input-sm" data-role-for="${esc(m.id)}" aria-label="Role for ${esc(m.email)}">
        <option value="owner" ${m.role === 'owner' ? 'selected' : ''}>Owner</option>
        <option value="member" ${m.role === 'member' ? 'selected' : ''}>Member</option>
        <option value="viewer" ${m.role === 'viewer' ? 'selected' : ''}>Viewer</option>
      </select>`;
    return `<tr>
      <td class="stack-lead-a" data-label="Person"><span class="model-name">${esc(m.email)}</span>${isSelf ? '<span class="sub">You</span>' : ''}</td>
      <td class="stack-pair" data-label="Role"><span class="stack-val">${roleCell}</span></td>
      <td class="stack-pair" data-label="Status"><span class="stack-val"><span class="pill ${m.status === 'active' ? 'pill-connected' : 'pill-off'}">${m.status === 'active' ? 'Active' : 'In team list'}</span></span></td>
      <td class="r stack-action">${(!isSelf && owner) ? `<button type="button" class="btn btn-quiet btn-sm" data-action="team-remove" data-id="${esc(m.id)}" aria-label="Remove ${esc(m.email)}">Remove</button>` : ''}</td>
    </tr>`;
  }).join('');

  const seatLine = typeof seatLimit === 'number'
    ? `${used} of ${seatLimit} included ${seatLimit === 1 ? 'seat' : 'seats'} used.`
    : `${used} ${used === 1 ? 'seat' : 'seats'} used. Seats for ${esc(rules.name)} are set by custom terms.`;
  const f = state.fields || {};
  const inviteRole = f['team-role-select'] === 'viewer' ? 'viewer' : 'member';
  const inviteHtml = !canEdit(account)
    ? `<p class="hint">${esc(roleNote(account))}</p>`
    : !inviter
      ? `<p class="hint">${esc(roleNote(account) || 'Only owners and members can invite.')}</p>`
      : `<div class="invite-grid">
          <label><span class="field-label">Email</span><input class="input" id="team-email" data-field="team-email" type="email" inputmode="email" enterkeyhint="send" autocomplete="off" placeholder="name@company.com" value="${esc(f['team-email'] || '')}"></label>
          <label><span class="field-label">Role</span><select class="input" id="team-role-select" data-field="team-role-select">
            <option value="member" ${inviteRole === 'member' ? 'selected' : ''}>Member</option>
            <option value="viewer" ${inviteRole === 'viewer' ? 'selected' : ''}>Viewer</option>
          </select></label>
          <div class="invite-act"><button type="button" class="btn btn-primary" data-action="team-invite"${full ? ' disabled aria-disabled="true"' : ''}>Add to team list</button></div>
        </div>
        ${full ? `<p class="hint mt8">All included seats are in use.${typeof rules.seats === 'number' ? ' More seats are available on Enterprise.' : ''}</p>` : ''}`;

  return `<div class="stack">
    ${head}
    ${roleBanner(account)}
    <section class="panel" aria-label="Seats">
      <div class="panel-head"><h2 class="section-title">Seats</h2><span class="pill pill-measured">${esc(rules.name)}</span></div>
      <p class="hint">${seatLine}</p>
      <div class="meter mt12" role="img" aria-label="${used} of ${typeof seatLimit === 'number' ? seatLimit : 'custom'} seats used">
        <div class="meter-track"><span class="meter-fill" style="width:${typeof seatLimit === 'number' ? Math.min(100, Math.round(used / seatLimit * 100)) : (used > 0 ? 100 : 0)}%"></span></div>
        <div class="meter-meta"><span>${used} used</span><span>${typeof seatLimit === 'number' ? `${seatLimit} included` : 'Custom terms'}</span></div>
      </div>
    </section>
    <section class="panel" aria-label="View as role">
      <div class="panel-head"><h2 class="section-title">Your role</h2></div>
      <div class="period-row mt12">
        <div class="seg" role="group" aria-label="View as role">
          ${['owner', 'member', 'viewer'].map((r) => `<button type="button" data-action="set-role" data-role="${r}" aria-pressed="${account.role === r}">${roleLabel(r)}</button>`).join('')}
        </div>
      </div>
      ${roleNote(account) ? `<p class="hint mt8">${esc(roleNote(account))}</p>` : ''}
    </section>
    <section class="panel" aria-label="Members">
      <div class="panel-head"><h2 class="section-title">Members</h2><span class="pill pill-measured">${members.length}</span></div>
      <div class="table-wrap stack-wrap">
        <table class="table stack-table team-table">
          <caption class="sr-only">Team members</caption>
          <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${membersHtml}</tbody>
        </table>
      </div>
      ${state.teamMemberNote ? `<p class="hint mt8" role="status">${esc(state.teamMemberNote)}</p>` : ''}
    </section>
    <section class="panel" aria-label="Invite">
      <div class="panel-head"><h2 class="section-title">Add to team list</h2><span class="pill pill-optional">Team list</span></div>
      <div class="mt12">${inviteHtml}</div>
      ${state.teamInviteNote ? `<p class="hint mt8" role="status">${esc(state.teamInviteNote)}</p>` : ''}
    </section>
  </div>`;
}

// ------------------------------------------------------------------ Billing
