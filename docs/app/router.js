

export function activeRoute() {
  const raw = (location.hash || '#/').replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '', params };
}
