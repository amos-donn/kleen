// Subpath support. GitHub Pages serves the site at /kleen/; local previews serve
// it at the root. The deployed HTML sets <meta name="kleen-base" content="/kleen">.
const meta = typeof document !== 'undefined' && document.querySelector
  ? document.querySelector('meta[name="kleen-base"]')
  : null;
export const BASE_PATH = meta ? String(meta.getAttribute('content') || '').replace(/\/+$/, '') : '';

export function withBase(path) {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) return path;
  if (!BASE_PATH) return path;
  if (path === BASE_PATH || path.startsWith(BASE_PATH + '/')) return path;
  return BASE_PATH + path;
}

export function signinHref(plan, returnPath = '/#/billing') {
  const ret = withBase(returnPath);
  return withBase(`/signin?plan=${encodeURIComponent(plan)}&return=${encodeURIComponent(ret)}`);
}
