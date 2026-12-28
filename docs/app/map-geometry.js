// Geometry, projection and level data for the ASCII world map.
export const MAP_DIMS = { wide: { cols: 120, rows: 24 }, small: { cols: 64, rows: 16 } };
export const MAP_LEVELS = [
  { id: '110m', scale: 1 },
  { id: '50m', scale: 3 },
  { id: '10m', scale: 6 },
];
export const LAT_TOP = 84;
export const LAT_BOT = -60;
export const LAT_SPAN = LAT_TOP - LAT_BOT;
export const LON_SPAN = 360;
export const ZOOM_MAX = 6;

export const MAP_FILES = {
  'wide-110m': 'assets/map-wide-110m.txt',
  'wide-50m': 'assets/map-wide-50m.txt',
  'wide-10m': 'assets/map-wide-10m.txt',
  'small-110m': 'assets/map-small-110m.txt',
  'small-50m': 'assets/map-small-50m.txt',
  'small-10m': 'assets/map-small-10m.txt',
};
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const wrapLon = (lon) => ((((lon + 180) % 360) + 360) % 360) - 180;
export const wrapLat = (lat) => LAT_BOT + ((((lat - LAT_BOT) % LAT_SPAN) + LAT_SPAN) % LAT_SPAN);
export const wrapDelta = (d, period) => ((((d + period / 2) % period) + period) % period) - period / 2;

export function levelFor(k) {
  if (k <= 1.02) return '110m';
  if (k < 3) return '50m';
  return '10m';
}

export function ensureLevel(lv) {
  if (!lv || lv.wrows) return lv;
  if (!lv.lines) lv.lines = String(lv.text || '').replace(/\n$/, '').split('\n');
  const { cols, rows, lines } = lv;
  const w = new Array(rows);
  for (let r = 0; r < rows; r++) {
    const line = lines[r] || '';
    const row = new Uint8Array(cols);
    for (let c = 0; c < cols; c++) {
      const ch = line.charCodeAt(c);
      row[c] = ch === 35 ? 100 : ch === 46 ? 60 : ch === 58 ? 25 : 0; // # . :
    }
    w[r] = row;
  }
  lv.wrows = w;
  lv.text = null;
  return lv;
}

export function geometry(ui) {
  const dims = ui.state.isWide ? MAP_DIMS.wide : MAP_DIMS.small;
  const fs = ui.state.mapFs || 10;
  const charW = fs * 0.6;
  const lineH = fs * 1.18;
  const gridW = dims.cols * charW;
  const gridH = dims.rows * lineH;
  const vp = document.getElementById('map-viewport');
  const vw = vp ? vp.clientWidth : gridW;
  const ox = Math.max(0, (vw - gridW) / 2);
  return { dims, fs, charW, lineH, gridW, gridH, ox, oy: 0 };
}

export function clampView(st, dims) {
  const cur = st.mapView || {};
  let k = clamp(Number(cur.k) || 1, 1, ZOOM_MAX);
  if (k < 1.02) k = 1;
  // The world repeats in both directions, so panning is free at every zoom.
  const lon = wrapLon(Number.isFinite(cur.lon) ? cur.lon : 0);
  const lat = wrapLat(Number.isFinite(cur.lat) ? cur.lat : 12);
  st.mapView = { k, lon, lat };
  return st.mapView;
}

// Screen view: g.k, g.leftLon, g.topLat, spans, plus pixel geometry.
export function viewBox(ui) {
  const g = geometry(ui);
  const v = clampView(ui.state, g.dims);
  const k = v.k;
  const lonSpan = LON_SPAN / k;
  const latSpan = LAT_SPAN / k;
  const leftLon = v.lon - lonSpan / 2;
  const topLat = v.lat + latSpan / 2;
  return { ...g, k, lonSpan, latSpan, leftLon, topLat, centerLon: v.lon, centerLat: v.lat };
}

export function toScreen(g, lat, lon) {
  // Project a coordinate to its repeat nearest the view centre.
  const dLon = wrapDelta(lon - g.centerLon, LON_SPAN);
  const dLat = wrapDelta(lat - g.centerLat, LAT_SPAN);
  return {
    x: g.ox + g.gridW / 2 + (dLon / g.lonSpan) * g.gridW,
    y: g.gridH / 2 - (dLat / g.latSpan) * g.gridH,
  };
}
