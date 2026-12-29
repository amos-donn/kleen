// Regions explorer state, storage, URL and lazy geometry loading.
import { fetchJsonTimeout } from '../src/base.js';
import { METRICS, VIEWS, VOL_MAX } from './explorer-format.js';
import { buildRegionGeometry } from './region-hits.js';
import { sourcedRegions } from './explorer-data.js';

export const S = {
  ctx: null,
  visibleResults: undefined,
  loadSaved: undefined,
  clampHistoryRange: undefined,
  st: null,
  geo: null,
  geoPromise: null,
  cssPromise: null,
  base: null,
  model: null,
  estRegion: '',
  focusCode: null,
  pin: null,
  pinNoData: null,
  pinMode: false,
  pinMsg: '',
  pinBusy: false,
  geoBusy: false,
  geoMsg: '',
  geoAttempt: 0,
  redrawCount: 0,
  volTimer: 0,
  resizeTimer: 0,
  activeSeq: 0,
  listenersAttached: false,
  lastHover: null,
  lastTouchTapAt: 0,
  pendingMapTouchClick: false,
  lastPickCode: null,
  pickFilter: 'all',
  embedded: false,
  hitGeo: null,
  hitGeoRef: null,
  hitGeoKey: '',
  landView: null,
};

export const LS_KEY = 'kleen.regions.v1';

export const PIN_FAR_KM = 1500;

export function loadState() {
  const d = { metric: 'co2', view: 'map', inTok: null, outTok: null };
  try {
    const raw = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      if (METRICS.some((m) => m[0] === raw.metric)) d.metric = raw.metric;
      if (VIEWS.some((v) => v[0] === raw.view)) d.view = raw.view;
      for (const k of ['inTok', 'outTok']) {
        if (typeof raw[k] === 'number' && Number.isFinite(raw[k]) && raw[k] >= 0 && raw[k] <= VOL_MAX) d[k] = raw[k];
      }
    }
  } catch (e) { /* storage blocked or corrupt */ }
  return d;
}

export function saveState() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(S.st)); } catch (e) { /* storage blocked */ }
}

export function ensureCss() {
  if (S.cssPromise) return S.cssPromise;
  S.cssPromise = new Promise((resolve) => {
    if (document.querySelector('link[data-rg-css]')) { resolve(); return; }
    let left = 2;
    const done = () => { if (--left <= 0) resolve(); };
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = new URL('../assets/explorer.css', import.meta.url).href;
    l.dataset.rgCss = '1';
    l.onload = l.onerror = done;
    document.head.appendChild(l);
    const t = document.createElement('link');
    t.rel = 'stylesheet';
    t.href = new URL('../tablet.css', import.meta.url).href;
    t.dataset.tabletAfter = '1';
    t.onload = t.onerror = done;
    document.head.appendChild(t);
  });
  return S.cssPromise;
}

export function ensureGeo() {
  if (S.geo) return Promise.resolve(S.geo);
  if (!S.geoPromise) {
    S.geoPromise = fetchJsonTimeout(new URL('../assets/regions-geo.json', import.meta.url), { cache: 'force-cache' }, 8000)
      .then((g) => { S.geo = g; S.landView = null; return g; })
      .catch((err) => { S.geoPromise = null; throw err; });
  }
  return S.geoPromise;
}

export function tightLandView() {
  if (S.landView) return S.landView;
  const fallback = (S.geo && S.geo.view) || [-180, 78, 180, -58];
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  const add = (lon, lat) => {
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) return;
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  };
  for (const code of Object.keys((S.geo && S.geo.regions) || {})) {
    const entry = S.geo.regions[code] || {};
    for (const flat of entry.p || []) {
      for (let i = 0; i + 1 < flat.length; i += 2) add(Number(flat[i]), Number(flat[i + 1]));
    }
    if (Array.isArray(entry.d) && entry.d.length >= 2) add(Number(entry.d[0]), Number(entry.d[1]));
  }
  if (!Number.isFinite(minLon) || !Number.isFinite(maxLon) || maxLon <= minLon || maxLat <= minLat) return fallback;
  const padLon = 1.5, padLat = 1.5;
  S.landView = [minLon - padLon, maxLat + padLat, maxLon + padLon, minLat - padLat];
  return S.landView;
}

export function mapView() {
  return S.embedded ? tightLandView() : ((S.geo && S.geo.view) || [-180, 78, 180, -58]);
}

export function getHitGeometry() {
  if (!S.geo) return null;
  const view = mapView();
  const key = view.join(',');
  if (!S.hitGeo || S.hitGeoRef !== S.geo || S.hitGeoKey !== key) {
    S.hitGeo = buildRegionGeometry(S.geo, view);
    S.hitGeoRef = S.geo;
    S.hitGeoKey = key;
  }
  return S.hitGeo;
}

export function coveredRegionCodes() {
  const set = new Set();
  const src = sourcedRegions();
  if (src.length) for (const r of src) if (r && r.code) set.add(String(r.code).toUpperCase());
  for (const a of ((S.ctx && S.ctx.state && Array.isArray(S.ctx.state.areas)) ? S.ctx.state.areas : [])) {
    if (a && a.kind !== 'anchor' && a.countryCode) set.add(String(a.countryCode).toUpperCase());
  }
  if (S.geo && S.geo.regions) for (const c of Object.keys(S.geo.regions)) set.add(String(c).toUpperCase());
  return set;
}

export function regionCodeFromValue(raw) {
  const v = String(raw == null ? '' : raw).trim();
  if (!v) return '';
  const up = v.toUpperCase();
  if (coveredRegionCodes().has(up)) return up;
  const low = v.toLowerCase();
  const rows = ((S.ctx && S.ctx.state && Array.isArray(S.ctx.state.areas)) ? S.ctx.state.areas : []).filter((a) => a && a.kind !== 'anchor');
  const row = rows.find((a) => String(a.country || '').toLowerCase() === low || String(a.countryCode || '').toLowerCase() === low || (String(a.countryCode || '').toUpperCase() === 'HK' && low === 'hong kong'));
  if (row) return String(row.countryCode).toUpperCase();
  if (S.geo && S.geo.regions) {
    const hit = Object.keys(S.geo.regions).find((c) => String(S.geo.regions[c].n || '').toLowerCase() === low);
    if (hit) return String(hit).toUpperCase();
  }
  return '';
}

export function urlRegionParam() {
  try {
    const u = new URL(location.href);
    if (u.searchParams.has('region')) return u.searchParams.get('region');
    if (u.hash && u.hash.includes('?')) {
      const hp = new URLSearchParams(u.hash.slice(u.hash.indexOf('?') + 1));
      if (hp.has('region')) return hp.get('region');
    }
  } catch (e) { /* ignore */ }
  return null;
}

export function syncRegionUrl(code) {
  try {
    const u = new URL(location.href);
    const val = String(code || '').trim().toUpperCase();
    if (val) u.searchParams.set('region', val); else u.searchParams.delete('region');
    if (u.hash && u.hash.includes('?')) {
      const [baseHash, hq] = u.hash.split('?');
      const hp = new URLSearchParams(hq || '');
      if (hp.has('region')) {
        hp.delete('region');
        const q = hp.toString();
        u.hash = q ? `${baseHash}?${q}` : baseHash;
      }
    }
    const next = u.pathname + u.search + u.hash;
    if (next !== location.pathname + location.search + location.hash) history.replaceState(history.state, '', next);
  } catch (e) { /* ignore */ }
}

S.st = loadState();
