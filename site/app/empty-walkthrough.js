// Shared first-run walkthrough for empty Regions and Inbox states.
// Flat hairline component: three steps on a dotted line, with the action inside.

import { esc } from './format.js';

export function emptyWalkthroughHtml({ titleId, eyebrow = 'First run', title, lede = '', steps = [], ctaHtml = '' }) {
  const list = steps.map(([stepTitle, body], i) => `<li class="walk-step">
        <span class="walk-num" aria-hidden="true">${i + 1}</span>
        <div class="walk-step-body"><h3>${esc(stepTitle)}</h3><p>${esc(body)}</p></div>
      </li>`).join('\n');
  return `<div class="walk" aria-labelledby="${esc(titleId)}">
      <div class="walk-head">
        <p class="walk-eyebrow">${esc(eyebrow)}</p>
        <h2 class="walk-title" id="${esc(titleId)}">${esc(title)}</h2>
        ${lede ? `<p class="walk-lede">${esc(lede)}</p>` : ''}
      </div>
      <ol class="walk-steps">
${list}
      </ol>
      ${ctaHtml ? `<div class="walk-cta">${ctaHtml}</div>` : ''}
    </div>`;
}
