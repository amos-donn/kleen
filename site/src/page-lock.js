// Shared page-scroll lock. Panels that cover the page call lockPage(owner)
// while open and unlockPage(owner) when they close. Owners are independent,
// so closing one panel does not unlock the page while another is still open.
const owners = new Set();
let saved = null;

export function lockPage(owner = 'page') {
  if (!owner) owner = 'page';
  if (owners.has(owner)) return;
  owners.add(owner);
  if (owners.size > 1) return;
  const html = document.documentElement;
  const body = document.body;
  if (!html || !body) return;
  saved = { htmlOverflow: html.style.overflow, bodyOverflow: body.style.overflow };
  html.style.overflow = 'hidden';
  body.style.overflow = 'hidden';
}

export function unlockPage(owner = 'page') {
  if (!owner) owner = 'page';
  if (!owners.delete(owner)) return;
  if (owners.size) return;
  const html = document.documentElement;
  const body = document.body;
  if (html && body && saved) {
    html.style.overflow = saved.htmlOverflow;
    body.style.overflow = saved.bodyOverflow;
  }
  saved = null;
}

export function isPageLocked() {
  return owners.size > 0;
}
