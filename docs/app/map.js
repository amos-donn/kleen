// Kleen ASCII world map.
// Land masks from Natural Earth (public domain), bundled in assets/map-<bp>-<level>.txt:
//   110m at 1x (base cols x rows), 50m at 3x base (shown from just above 1x to 3x),
//   10m at 6x base (shown from 3x to 6x). The world window is lon -180..180, lat 84..-60.
// Zoom changes the data level and the visible crop, not the character size: the grid is
// always cols x rows characters on screen and is redrawn from the finer level as you zoom.
// Pins are real inline SVG teardrops placed over the grid.
// A ripple effect rewrites land characters near the pointer, touch or keyboard cursor.
import { esc, fmtPct } from './format.js';
import { fetchTextTimeout } from '../src/base.js';
import { CONFIDENCE_LABEL } from '../src/constants.js';

export const MAP_DIMS = { wide: { cols: 120, rows: 24 }, small: { cols: 64, rows: 16 } };
export const MAP_LEVELS = [
  { id: '110m', scale: 1 },
  { id: '50m', scale: 3 },
  { id: '10m', scale: 6 },
];
const LAT_TOP = 84;
const LAT_BOT = -60;
const LAT_SPAN = LAT_TOP - LAT_BOT;
const LON_SPAN = 360;
const ZOOM_MAX = 6;
const PIN_PREVIEW = 5;

const SVG_PIN = '<svg class="pin-ico" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1.6C6.3 1.6 1.6 6.3 1.6 12c0 7.7 10.4 18.4 10.4 18.4S22.4 19.7 22.4 12C22.4 6.3 17.7 1.6 12 1.6Z"/><circle cx="12" cy="11.8" r="4.3"/></svg>';

const MAP_FILES = {
  'wide-110m': 'assets/map-wide-110m.txt',
  'wide-50m': 'assets/map-wide-50m.txt',
  'wide-10m': 'assets/map-wide-10m.txt',
  'small-110m': 'assets/map-small-110m.txt',
  'small-50m': 'assets/map-small-50m.txt',
  'small-10m': 'assets/map-small-10m.txt',
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrapLon = (lon) => ((((lon + 180) % 360) + 360) % 360) - 180;
const wrapLat = (lat) => LAT_BOT + ((((lat - LAT_BOT) % LAT_SPAN) + LAT_SPAN) % LAT_SPAN);
const wrapDelta = (d, period) => ((((d + period / 2) % period) + period) % period) - period / 2;

// ------------------------------------------------------------------ levels + geometry
function levelFor(k) {
  if (k <= 1.02) return '110m';
  if (k < 3) return '50m';
  return '10m';
}

function ensureLevel(lv) {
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

// Load one map level for one breakpoint, at most once. The base 110m level is
// requested first; when it arrives the next likely level (50m) is preloaded.
// Deeper levels are requested only by paintGrid when the user zooms toward them.
export function loadMapLevel(state, bp, lvId, ui) {
  if (!state.mapData) state.mapData = { wide: {}, small: {} };
  if (!state.mapData[bp]) state.mapData[bp] = {};
  const have = state.mapData[bp][lvId];
  if (have) return Promise.resolve(have);
  if (!state._mapLoading) state._mapLoading = new Map();
  const key = bp + '-' + lvId;
  if (state._mapLoading.has(key)) return state._mapLoading.get(key);
  if (!MAP_FILES[key]) return Promise.resolve(null);
  const lv = MAP_LEVELS.find((x) => x.id === lvId);
  const p = fetchTextTimeout(new URL(MAP_FILES[key], document.baseURI), {}, 8000)
    .then((text) => {
      state.mapData[bp][lvId] = { cols: MAP_DIMS[bp].cols * lv.scale, rows: MAP_DIMS[bp].rows * lv.scale, text };
      if (lvId === '110m') loadMapLevel(state, bp, '50m', ui);
      state.mapError = '';
      const errEl = document.getElementById('map-error');
      if (errEl) errEl.hidden = true;
      const active = state._mapUi || ui;
      if (active) applyView(active);
      return state.mapData[bp][lvId];
    })
    .catch(() => {
      state._mapLoading.delete(key);
      state.mapError = 'The map could not load. Check your connection, then press Retry.';
      const errEl = document.getElementById('map-error');
      if (errEl) errEl.hidden = false;
      return null;
    });
  state._mapLoading.set(key, p);
  return p;
}

function geometry(ui) {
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

function clampView(st, dims) {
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
function viewBox(ui) {
  const g = geometry(ui);
  const v = clampView(ui.state, g.dims);
  const k = v.k;
  const lonSpan = LON_SPAN / k;
  const latSpan = LAT_SPAN / k;
  const leftLon = v.lon - lonSpan / 2;
  const topLat = v.lat + latSpan / 2;
  return { ...g, k, lonSpan, latSpan, leftLon, topLat, centerLon: v.lon, centerLat: v.lat };
}

function toScreen(g, lat, lon) {
  // Project a coordinate to its repeat nearest the view centre.
  const dLon = wrapDelta(lon - g.centerLon, LON_SPAN);
  const dLat = wrapDelta(lat - g.centerLat, LAT_SPAN);
  return {
    x: g.ox + g.gridW / 2 + (dLon / g.lonSpan) * g.gridW,
    y: g.gridH / 2 - (dLat / g.latSpan) * g.gridH,
  };
}

// ------------------------------------------------------------------ grid DOM + painting
function buildGrid(vp, dims) {
  const grid = vp.querySelector('#map-grid');
  if (!grid) return;
  const n = dims.cols * dims.rows;
  let html = '';
  for (let r = 0; r < dims.rows; r++) {
    if (r) html += '\n';
    for (let c = 0; c < dims.cols; c++) html += '<span class="m-s"> </span>';
  }
  grid.innerHTML = html;
  const spans = Array.from(grid.querySelectorAll('span'));
  vp._grid = { spans, chars: new Array(n).fill(' '), cols: dims.cols, rows: dims.rows, rippled: new Set() };
  resetRippleState();
}

function paintGrid(ui, g) {
  const vp = document.getElementById('map-viewport');
  if (!vp || !vp._grid) return;
  const G = vp._grid;
  const { spans, chars, cols, rows } = G;
  const bp = ui.state.isWide ? 'wide' : 'small';
  const desiredId = levelFor(g.k);
  const data = ui.state.mapData && ui.state.mapData[bp] ? ui.state.mapData[bp] : null;
  const desired = data ? data[desiredId] : null;
  if (!desired) loadMapLevel(ui.state, bp, desiredId, ui);
  // While a zoomed level is still loading, paint the best loaded level instead of a blank map.
  let lvl = desired;
  if (!lvl && data) {
    for (const id of MAP_LEVELS) {
      if (data[id.id]) { lvl = data[id.id]; break; }
    }
  }
  if (desiredId === '50m' && g.k >= 2.2 && data && !data['10m']) loadMapLevel(ui.state, bp, '10m', ui);
  lvl = ensureLevel(lvl);
  if (!lvl) return;
  const arows = lvl.rows;
  const acols = lvl.cols;
  const W = lvl.wrows;

  // asset cell index ranges covered by each screen column / row; indices wrap
  // around the world in both directions so copies repeat past every edge.
  const colA = new Int16Array(cols);
  const colB = new Int16Array(cols);
  const dU = (g.lonSpan / cols / LON_SPAN) * acols;
  const baseU = ((g.leftLon + 180) / LON_SPAN) * acols;
  for (let c = 0; c < cols; c++) {
    let a0 = Math.floor(baseU + c * dU + 1e-6);
    let a1 = Math.ceil(baseU + (c + 1) * dU - 1e-6) - 1;
    if (a1 < a0) a1 = a0;
    colA[c] = a0;
    colB[c] = a1;
  }
  const rowA = new Int16Array(rows);
  const rowB = new Int16Array(rows);
  const dV = (g.latSpan / rows / LAT_SPAN) * arows;
  const baseV = ((LAT_TOP - g.topLat) / LAT_SPAN) * arows;
  for (let r = 0; r < rows; r++) {
    let b0 = Math.floor(baseV + r * dV + 1e-6);
    let b1 = Math.ceil(baseV + (r + 1) * dV - 1e-6) - 1;
    if (b1 < b0) b1 = b0;
    rowA[r] = b0;
    rowB[r] = b1;
  }

  for (let r = 0; r < rows; r++) {
    const b0 = rowA[r];
    const b1 = rowB[r];
    let idx = r * cols;
    for (let c = 0; c < cols; c++, idx++) {
      const a0 = colA[c];
      const a1 = colB[c];
      let sum = 0;
      let count = 0;
      for (let b = b0; b <= b1; b++) {
        const row = W[((b % arows) + arows) % arows];
        for (let a = a0; a <= a1; a++) {
          sum += row[((a % acols) + acols) % acols];
          count++;
        }
      }
      const f = sum / (count * 100);
      const ch = f >= 0.74 ? '#' : f >= 0.34 ? '.' : f >= 0.06 ? ':' : ' ';
      if (chars[idx] !== ch) {
        chars[idx] = ch;
        spans[idx].textContent = ch;
        spans[idx].className = ch === '#' ? 'm-i' : ch === '.' ? 'm-l' : ch === ':' ? 'm-c' : 'm-s';
      }
    }
  }
}

// ------------------------------------------------------------------ ripple effect
const RSEQ = ['@', '#', '%', '=', '+', ':', '.'];
const RLEN = RSEQ.length;
const R = { active: false, mode: null, x: 0, y: 0, cursor: null, raf: 0, leaveStart: 0, leaveDur: 280 };

function prefersReduced() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function resetRippleState() {
  if (R.raf) cancelAnimationFrame(R.raf);
  R.raf = 0;
  R.active = false;
  R.mode = null;
  R.cursor = null;
  R.leaveStart = 0;
}

function clearRipple(ui) {
  const vp = document.getElementById('map-viewport');
  if (vp && vp._grid) {
    const G = vp._grid;
    for (const idx of G.rippled) {
      const sp = G.spans[idx];
      if (sp) {
        sp.textContent = G.chars[idx];
        sp.style.color = '';
      }
    }
    G.rippled.clear();
  }
  resetRippleState();
}

function rippleColor(mix, alpha) {
  const m = clamp(mix, 0, 1);
  const r = Math.round(172 - 138 * m);
  const g = Math.round(255 - 112 * m);
  const b = Math.round(202 - 128 * m);
  return `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
}

function applyRippleCells(ui, now, reduce, strength, inner) {
  // Pass 40: the map stays still. No character ripple or ambient motion.
  return;
  const vp = document.getElementById('map-viewport');
  if (!vp || !vp._grid) return;
  const G = vp._grid;
  const dims = ui.state.isWide ? MAP_DIMS.wide : MAP_DIMS.small;
  const fs = ui.state.mapFs || 10;
  const charW = fs * 0.6;
  const lineH = fs * 1.18;
  const ox = Math.max(0, (vp.clientWidth - dims.cols * charW) / 2);
  const Rpx = Math.max(32, charW * 8.5);
  const cols = G.cols;
  const rows = G.rows;
  const c0 = Math.max(0, Math.floor((R.x - Rpx - ox) / charW));
  const c1 = Math.min(cols - 1, Math.ceil((R.x + Rpx - ox) / charW));
  const r0 = Math.max(0, Math.floor((R.y - Rpx) / lineH));
  const r1 = Math.min(rows - 1, Math.ceil((R.y + Rpx) / lineH));
  const t = now / 1000;
  const next = new Set();
  for (let r = r0; r <= r1; r++) {
    const cy = (r + 0.5) * lineH;
    for (let c = c0; c <= c1; c++) {
      const idx = r * cols + c;
      if (G.chars[idx] === ' ') continue;
      const cx = ox + (c + 0.5) * charW;
      const dx = cx - R.x;
      const dy = cy - R.y;
      const d = Math.hypot(dx, dy);
      if (d > Rpx) continue;
      const u = d / Rpx;
      if (u <= inner) continue;
      let ch;
      let color;
      if (reduce) {
        const si = Math.min(RLEN - 1, Math.floor(u * RLEN));
        ch = RSEQ[si];
        color = rippleColor(u, 0.9 - 0.4 * u);
      } else {
        const wave = (((u - t * 0.55) % 1) + 1) % 1;
        let si = Math.floor(u * 4.6 + wave * 2.4);
        if (si > RLEN - 1) si = RLEN - 1;
        ch = RSEQ[si];
        const mix = si / (RLEN - 1) * 0.55 + u * 0.45;
        const alpha = clamp((0.95 - 0.5 * u) * (0.35 + 0.65 * strength), 0, 1);
        color = rippleColor(mix, alpha);
      }
      const sp = G.spans[idx];
      if (!sp) continue;
      if (sp.textContent !== ch) sp.textContent = ch;
      sp.style.color = color;
      next.add(idx);
    }
  }
  for (const idx of G.rippled) {
    if (!next.has(idx)) {
      const sp = G.spans[idx];
      if (sp) {
        sp.textContent = G.chars[idx];
        sp.style.color = '';
      }
    }
  }
  G.rippled = next;
}

function ensureRippleFrame(ui) {
  if (R.raf) return;
  R.raf = requestAnimationFrame(() => rippleFrame(ui));
}

function rippleFrame(ui) {
  R.raf = 0;
  return;
  const vp = document.getElementById('map-viewport');
  if (!vp || !vp._grid) {
    resetRippleState();
    return;
  }
  const now = performance.now();
  const reduce = prefersReduced();
  if (R.mode === 'leaving') {
    const e = clamp((now - R.leaveStart) / R.leaveDur, 0, 1);
    if (e >= 1) {
      clearRipple(ui);
      return;
    }
    applyRippleCells(ui, now, reduce, 1 - e, e);
    R.raf = requestAnimationFrame(() => rippleFrame(ui));
    return;
  }
  if (!R.active) return;
  applyRippleCells(ui, now, reduce, 1, 0);
  if (!reduce) R.raf = requestAnimationFrame(() => rippleFrame(ui));
}

function setRippleAt(ui, x, y, mode) {
  R.active = true;
  R.mode = mode;
  R.x = x;
  R.y = y;
  R.leaveStart = 0;
  if (prefersReduced()) {
    applyRippleCells(ui, 0, true, 1, 0);
  } else {
    ensureRippleFrame(ui);
  }
}

function startLeaveRipple(ui) {
  if (!R.active || R.mode === 'leaving') return;
  if (prefersReduced()) {
    clearRipple(ui);
    return;
  }
  R.mode = 'leaving';
  R.cursor = null;
  R.leaveStart = performance.now();
  R.leaveDur = 280;
  ensureRippleFrame(ui);
}

function initKeyCursor(ui) {
  const g = viewBox(ui);
  R.cursor = { col: Math.floor(g.dims.cols / 2), row: Math.floor(g.dims.rows / 2) };
  R.active = true;
  R.mode = 'key';
  R.x = g.ox + (R.cursor.col + 0.5) * g.charW;
  R.y = (R.cursor.row + 0.5) * g.lineH;
  R.leaveStart = 0;
  if (prefersReduced()) applyRippleCells(ui, 0, true, 1, 0);
  else ensureRippleFrame(ui);
}

// ------------------------------------------------------------------ view apply
let viewRaf = 0;
function scheduleApply(ui) {
  if (viewRaf) return;
  viewRaf = requestAnimationFrame(() => {
    viewRaf = 0;
    applyView(ui);
  });
}

function updateSeams(g, vp) {
  const box = document.getElementById('map-seams');
  if (!box) return;
  const vLine = box.querySelector('.map-seam-v');
  const hLine = box.querySelector('.map-seam-h');
  const atRest = g.k === 1 && Math.abs(g.centerLon) < 1e-6 && Math.abs(g.centerLat - 12) < 1e-6;
  const vw = vp.clientWidth;
  const vh = vp.clientHeight;
  let showV = false;
  let showH = false;
  if (!atRest) {
    // Vertical seams: longitude 180 + 360n. Horizontal seams: latitude 84 + 144m.
    // Draw only a seam that is inside the map, not one on the outer edge at rest.
    const rawX = ((180 - g.leftLon) / g.lonSpan) * g.gridW + g.ox;
    const periodX = (LON_SPAN / g.lonSpan) * g.gridW;
    const x = ((rawX % periodX) + periodX) % periodX;
    if (x > 0.5 && x < vw - 0.5) {
      vLine.style.left = `${Math.round(x)}px`;
      showV = true;
    }
    const rawY = ((g.topLat - LAT_TOP) / g.latSpan) * g.gridH + g.oy;
    const periodY = (LAT_SPAN / g.latSpan) * g.gridH;
    const y = ((rawY % periodY) + periodY) % periodY;
    if (y > 0.5 && y < vh - 0.5) {
      hLine.style.top = `${Math.round(y)}px`;
      showH = true;
    }
  }
  vLine.hidden = !showV;
  hLine.hidden = !showH;
  box.hidden = !(showV || showH);
}

export function applyView(ui) {
  const st = ui.state;
  const vp = document.getElementById('map-viewport');
  if (!vp) return;
  const g = viewBox(ui);
  const layer = document.getElementById('map-layer');
  if (layer) layer.style.transform = `translate(${g.ox.toFixed(2)}px, 0px)`;
  paintGrid(ui, g);
  updateSeams(g, vp);
  vp.dataset.level = levelFor(g.k);
  vp.dataset.zoom = g.k.toFixed(2);
  if (R.mode === 'key' && R.cursor) {
    R.x = g.ox + (R.cursor.col + 0.5) * g.charW;
    R.y = (R.cursor.row + 0.5) * g.lineH;
  }
  const toScr = (lat, lon) => toScreen(g, lat, lon);
  vp._toScreen = toScr;

  const mapPins = [...vp.querySelectorAll('#map-overlay .map-pin')];
  const placedBoxes = [];
  const vw = vp.clientWidth, vh = vp.clientHeight;
  const overlaps = (box, gap = 2) => placedBoxes.some((b) => !(box.r + gap <= b.l || box.l - gap >= b.r || box.b + gap <= b.t || box.t - gap >= b.b));
  // Use the real target box: 44x44 at phone widths (site/mobile.css), 26x35 on
  // desktop. On small maps place pins on an evenly spaced grid of full targets
  // so every target stays inside the frame and no target covers another.
  const firstPin = mapPins[0];
  const pinCs = firstPin ? getComputedStyle(firstPin) : null;
  const narrowTarget = !!(firstPin && parseFloat(pinCs.width) >= 44 && parseFloat(pinCs.height) >= 44);
  const w = firstPin ? (parseFloat(pinCs.width) || 26) : 26;
  const h = firstPin ? (parseFloat(pinCs.height) || 35) : 35;
  const gap = 2;
  let gridPlaced = false;
  if (mapPins.length && narrowTarget) {
    const cols = Math.max(1, Math.floor((vw - 2 + gap) / (w + gap)));
    const rows = Math.max(1, Math.ceil(mapPins.length / cols));
    const gridW = cols * w + (cols - 1) * gap;
    const gridH = rows * h + (rows - 1) * gap;
    if (gridW <= vw - 2 && gridH <= vh - 2) {
      const startX = Math.max(1, (vw - gridW) / 2);
      const startY = Math.max(1, (vh - gridH) / 2);
      const slots = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const box = { l: startX + c * (w + gap), r: startX + c * (w + gap) + w, t: startY + r * (h + gap), b: startY + r * (h + gap) + h };
        slots.push({ box, used: false });
      }
      mapPins.forEach((el) => {
        const base = toScr(Number(el.dataset.mapLat), Number(el.dataset.mapLon));
        let best = null;
        for (const slot of slots) {
          if (slot.used) continue;
          const box = slot.box;
          const d = Math.hypot(box.l + w / 2 - base.x, box.t + h / 2 - base.y);
          if (!best || d < best.d) best = { slot, box, d };
        }
        if (!best) return;
        best.slot.used = true;
        placedBoxes.push(best.box);
        const x = best.box.l + w / 2;
        const y = best.box.b;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      });
      gridPlaced = placedBoxes.length === mapPins.length;
    }
  }
  if (!gridPlaced) {
    // Desktop and larger maps: offset pins around their geographic point until a
    // full target box fits inside the map without touching an earlier target.
    const pinOffsets = [];
    for (let ring = 0; ring <= 18; ring++) {
      const ringItems = [];
      for (let ix = -ring; ix <= ring; ix++) for (let iy = -ring; iy <= ring; iy++) {
        if (Math.max(Math.abs(ix), Math.abs(iy)) !== ring) continue;
        ringItems.push([ix * (w + gap), iy * (h + gap)]);
      }
      ringItems.sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]));
      pinOffsets.push(...ringItems);
    }
    mapPins.forEach((el) => {
      const base = toScr(Number(el.dataset.mapLat), Number(el.dataset.mapLon));
      let chosen = null;
      for (const [dx, dy] of pinOffsets) {
        const x = base.x + dx, y = base.y + dy;
        const box = { l: x - w / 2, r: x + w / 2, t: y - h, b: y };
        if (box.l < 1 || box.r > vw - 1 || box.t < 1 || box.b > vh - 1) continue;
        if (overlaps(box)) continue;
        chosen = { x, y, box };
        break;
      }
      if (!chosen) {
        let best = null;
        const sx = Math.max(2, w + gap), sy = Math.max(2, h + gap);
        for (let y = h + 1; y <= vh - 1; y += 2) {
          for (let x = w / 2 + 1; x <= vw - w / 2 - 1; x += 2) {
            const box = { l: x - w / 2, r: x + w / 2, t: y - h, b: y };
            if (overlaps(box)) continue;
            const d = Math.hypot(x - base.x, y - base.y);
            if (!best || d < best.d) best = { x, y, box, d };
          }
        }
        if (!best) {
          for (let y = h + 1; y <= vh - 1; y += sy) {
            for (let x = w / 2 + 1; x <= vw - w / 2 - 1; x += sx) {
              const box = { l: x - w / 2, r: x + w / 2, t: y - h, b: y };
              if (overlaps(box)) continue;
              const d = Math.hypot(x - base.x, y - base.y);
              if (!best || d < best.d) best = { x, y, box, d };
            }
          }
        }
        if (best) chosen = best;
      }
      if (!chosen) {
        const x = clamp(base.x, w / 2 + 1, Math.max(w / 2 + 1, vw - w / 2 - 1));
        const y = clamp(base.y, h + 1, Math.max(h + 1, vh - 1));
        chosen = { x, y, box: { l: x - w / 2, r: x + w / 2, t: y - h, b: y } };
      }
      placedBoxes.push(chosen.box);
      el.style.transform = `translate(${chosen.x.toFixed(1)}px, ${chosen.y.toFixed(1)}px) translate(-50%, -100%)`;
    });
  }
  vp.querySelectorAll('#map-overlay .map-you, #map-overlay .map-me').forEach((el) => {
    const p = toScr(Number(el.dataset.mapLat), Number(el.dataset.mapLon));
    el.style.transform = el.classList.contains('map-you')
      ? `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -50%)`
      : `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -100%)`;
  });

  // route curve from you (or the place marker) to the selected pin, or to the nearest
  // serving data center when it has no pin in this period's routed centers
  const path = document.getElementById('map-route-path');
  const dot = document.getElementById('map-route-dot');
  const fromEl = document.getElementById('map-me') || document.getElementById('map-you');
  const targetEl = vp.querySelector('.map-pin[aria-pressed="true"]');
  const near = st.locResolved && st.locResolved.nearest && st.locResolved.nearest[0];
  let tgt = null;
  if (targetEl) tgt = { lat: Number(targetEl.dataset.mapLat), lon: Number(targetEl.dataset.mapLon), lift: 22 };
  else if (near && ui.hasCoords() && st.location.source) tgt = { lat: near.lat, lon: near.lon, lift: 5 };
  if (path) {
    if (fromEl && tgt) {
      const p1 = toScr(Number(fromEl.dataset.mapLat), Number(fromEl.dataset.mapLon));
      const p2 = toScr(tgt.lat, tgt.lon);
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const bow = Math.min(46, len * 0.2);
      const ex = p2.x;
      const ey = p2.y - tgt.lift;
      const mx = (p1.x + ex) / 2 - (dy / len) * bow;
      const my = (p1.y + ey) / 2 + (dx / len) * bow - Math.min(14, len * 0.08);
      path.setAttribute('d', `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
      path.style.display = '';
      if (dot) {
        dot.setAttribute('cx', p2.x.toFixed(1));
        dot.setAttribute('cy', p2.y.toFixed(1));
        dot.setAttribute('visibility', targetEl ? 'hidden' : 'visible');
      }
    } else {
      path.style.display = 'none';
      path.setAttribute('d', '');
      if (dot) dot.setAttribute('visibility', 'hidden');
    }
  }
  if (st._tipCenter) positionTip(ui, st._tipCenter);

  if (R.active && R.mode !== 'leaving') {
    if (prefersReduced()) applyRippleCells(ui, 0, true, 1, 0);
    else ensureRippleFrame(ui);
  }
}

function pointToLatLon(ui, vp, clientX, clientY) {
  const g = viewBox(ui);
  const r = vp.getBoundingClientRect();
  const fx = clamp((clientX - r.left - g.ox) / g.gridW, 0, 1);
  const fy = clamp((clientY - r.top - g.oy) / g.gridH, 0, 1);
  const lon = wrapLon(g.leftLon + fx * g.lonSpan);
  const lat = wrapLat(g.topLat - fy * g.latSpan);
  return { lat: Math.round(lat * 1000) / 1000, lon: Math.round(lon * 1000) / 1000 };
}

function zoomAt(ui, px, py, factor) {
  const vp = document.getElementById('map-viewport');
  if (!vp) return;
  const g = viewBox(ui);
  const k0 = g.k;
  const k1 = clamp(k0 * factor, 1, ZOOM_MAX);
  if (k1 === k0) return;
  const fx = clamp((px - g.ox) / g.gridW, 0, 1);
  const fy = clamp((py - g.oy) / g.gridH, 0, 1);
  const lonP = g.leftLon + fx * g.lonSpan;
  const latP = g.topLat - fy * g.latSpan;
  const lonSpan1 = LON_SPAN / k1;
  const latSpan1 = LAT_SPAN / k1;
  ui.state.mapView = {
    k: k1,
    lon: lonP - fx * lonSpan1 + lonSpan1 / 2,
    lat: latP + fy * latSpan1 - latSpan1 / 2,
  };
  clampView(ui.state, g.dims);
  scheduleApply(ui);
}

function zoomBy(ui, factor) {
  const vp = document.getElementById('map-viewport');
  if (!vp) return;
  const g = viewBox(ui);
  zoomAt(ui, g.ox + g.gridW / 2, g.gridH / 2, factor);
}

function panGrid(ui, dcol, drow) {
  const vp = document.getElementById('map-viewport');
  if (!vp) return;
  const g = viewBox(ui);
  const dims = g.dims;
  const cellLon = g.lonSpan / dims.cols;
  const cellLat = g.latSpan / dims.rows;
  ui.state.mapView = {
    k: g.k,
    lon: ui.state.mapView.lon + dcol * cellLon,
    lat: ui.state.mapView.lat - drow * cellLat,
  };
  clampView(ui.state, dims);
  applyView(ui);
}

// ------------------------------------------------------------------ pins / groups
function lowerConf(a, b) {
  const rank = { low: 0, medium: 1, high: 2 };
  return rank[a] <= rank[b] ? a : b;
}
const gradeOf = (x) => x && (x.confidenceGrade || (['low', 'medium', 'high'].includes(x.confidence) ? x.confidence : 'medium'));

function buildGroups(centers, dims, wide) {
  const groups = [];
  for (const c of centers) {
    if (c.lat == null || c.lon == null) continue;
    const col = Math.round(((clamp(c.lon, -180, 180) + 180) / 360) * (dims.cols - 1));
    const row = Math.round(((LAT_TOP - clamp(c.lat, LAT_BOT, LAT_TOP)) / (LAT_TOP - LAT_BOT)) * (dims.rows - 1));
    let g = groups.find((x) => (wide ? (x.col === col && x.row === row) : (Math.abs(x.col - col) <= 1 && Math.abs(x.row - row) <= 1)));
    if (!g) {
      g = { id: '', col, row, centers: [], share: 0, confidenceGrade: 'high', lat: c.lat, lon: c.lon };
      groups.push(g);
    }
    g.centers.push(c);
    g.share += c.share;
    g.confidenceGrade = lowerConf(g.confidenceGrade, gradeOf(c));
  }
  for (const g of groups) {
    g.centers.sort((a, b) => b.share - a.share);
    g.id = g.centers.map((c) => c.id).join('+');
    g.lat = g.centers[0].lat;
    g.lon = g.centers[0].lon;
  }
  return groups.sort((a, b) => b.share - a.share);
}

function pinAria(group) {
  const pct = Math.round(group.share * 100);
  if (group.centers.length === 1) {
    const c = group.centers[0];
    return `${c.name}, ${c.operator}, ${pct} percent of tokens, confidence ${CONFIDENCE_LABEL}`;
  }
  const names = group.centers.map((c) => c.name);
  const joined = names.length === 2 ? `${names[0]} and ${names[1]}` : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
  return `${joined}, ${pct} percent of tokens, confidence ${CONFIDENCE_LABEL}`;
}

// ------------------------------------------------------------------ render
export function renderMapSection(result, ui) {
  const st = ui.state;
  const wide = st.isWide;
  const dims = wide ? MAP_DIMS.wide : MAP_DIMS.small;
  const groups = buildGroups(result.centers, dims, wide);
  const selCenter = result.centers.find((c) => c.id === st.selectedCenter) || null;
  const selGroup = selCenter ? groups.find((g) => g.centers.some((c) => c.id === selCenter.id)) || null : null;
  const placeMode = st.pinMode;
  const userLat = ui.hasCoords() ? st.location.lat : (selCenter ? selCenter.areaLat : null);
  const userLon = ui.hasCoords() ? st.location.lon : (selCenter ? selCenter.areaLon : null);

  const pinHtml = groups.map((g) => {
    const selected = selGroup && g.id === selGroup.id;
    return `<button type="button" class="map-pin conf-${gradeOf(g)}" id="pin-${esc(g.id)}" data-action="select-pin" data-group="${esc(g.id)}" data-center="${esc(g.centers[0].id)}" data-centers="${esc(g.centers.map((c) => c.id).join(','))}" data-share="${g.share}" data-map-lat="${g.lat}" data-map-lon="${g.lon}" data-focus="pin-${esc(g.id)}" aria-pressed="${selected ? 'true' : 'false'}" aria-label="${esc(pinAria(g))}">${SVG_PIN}</button>`;
  }).join('');

  let marker = '';
  if (placeMode) {
    const draft = st.pinDraft || (userLat != null && userLon != null ? { lat: userLat, lon: userLon } : { lat: 25, lon: 0 });
    st.pinDraft = draft;
    marker = `<button type="button" class="map-me" id="map-me" data-action="place-marker" data-focus="map-me" data-map-lat="${draft.lat}" data-map-lon="${draft.lon}" aria-label="Your position marker at ${draft.lat.toFixed(1)} latitude, ${draft.lon.toFixed(1)} longitude. Arrow keys move it. Enter places it.">${SVG_PIN}</button>`;
  } else if (userLat != null && userLon != null) {
    marker = `<div class="map-you" id="map-you" data-map-lat="${userLat}" data-map-lon="${userLon}" aria-hidden="true"><span class="you-dot"></span><span class="you-label">You</span></div>`;
  }

  const viewport = `<div class="map-viewport${placeMode ? ' is-placing' : ''}" id="map-viewport" tabindex="0" data-focus="map-viewport" role="group" aria-label="World map with data center pins" aria-describedby="map-help">
      <div class="map-layer" id="map-layer"><pre class="map-grid" id="map-grid" aria-hidden="true"></pre></div>
      <svg class="map-screen" id="map-screen" aria-hidden="true"><path id="map-route-path" d=""/><circle id="map-route-dot" r="4" cx="0" cy="0" visibility="hidden"/></svg>
      <div class="map-seams" id="map-seams" aria-hidden="true" hidden><div class="map-seam-v" hidden></div><div class="map-seam-h" hidden></div></div>
      <div class="map-error" id="map-error" role="alert"${st.mapError ? '' : ' hidden'}><span>${esc(st.mapError || 'The map could not load. Check your connection, then press Retry.')}</span> <button type="button" class="btn btn-secondary btn-sm" data-action="map-retry">Retry</button></div>
      <div class="map-overlay" id="map-overlay">
        ${placeMode ? '' : pinHtml}
        ${marker}
        <div class="map-tip" id="map-tip" role="tooltip" hidden></div>
      </div>
    </div>`;

  const toolbar = `<div class="map-tools">
      <div class="seg" role="group" aria-label="Map mode">
        <button type="button" data-action="map-mode" data-value="view" data-focus="map-mode-view" aria-pressed="${!placeMode}">View pins</button>
        <button type="button" data-action="map-mode" data-value="place" data-focus="map-mode-place" aria-pressed="${placeMode}">Place marker</button>
      </div>
      <div class="map-zoom" role="group" aria-label="Map zoom">
        <button type="button" class="btn btn-secondary btn-icon" data-action="map-zoom" data-value="out" aria-label="Zoom out">−</button>
        <button type="button" class="btn btn-secondary btn-icon" data-action="map-zoom" data-value="in" aria-label="Zoom in">+</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="map-reset" aria-label="Reset map view">Reset</button>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-action="use-my-location" data-focus="map-use-my-location" ${st.geoBusy ? 'aria-busy="true"' : ''}>${st.geoBusy ? 'Finding location…' : 'Use my location'}</button>
    </div>
    <p class="hint map-help" id="map-help">Select a pin on the map, or use the place list below. Arrow keys pan the map.</p>
    ${placeMode ? `<p class="hint place-hint" role="status">Click the map or drag the marker. Escape views pins.</p>` : ''}
    ${st.geoMsg ? `<p class="key-status error" role="alert">${esc(st.geoMsg)}</p>` : ''}`;

  const samplePin = (cls) => `<span class="pin-sample ${cls}">${SVG_PIN}</span>`;
  const legend = `<div class="legend" aria-label="Map legend">
    <div class="legend-row conf-key" aria-label="Pin colour shows site data coverage">
      <span class="lg key-name">Pin colour: data quality</span>
      <span class="lg">${samplePin('conf-high')} Site data</span>
      <span class="lg">${samplePin('conf-medium')} Mixed data</span>
      <span class="lg">${samplePin('conf-low')} Fallback data</span>
    </div>
    <div class="legend-row">
      <span class="lg">${samplePin('is-selected')} Selected</span>
      <span class="lg"><span class="you-dot small"></span> you</span>
      <span class="lg"><svg width="18" height="8" viewBox="0 0 18 8" aria-hidden="true"><path d="M1 6 Q9 0 17 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg> route</span>
    </div>
  </div>`;

  const centers = result.centers;
  const selIdx = centers.findIndex((c) => c.id === st.selectedCenter);
  if (selIdx >= PIN_PREVIEW) st.pinListOpen = true;
  const listOpen = !!st.pinListOpen;
  const pinList = centers.length ? `<div class="pin-list-wrap">
    <div class="pin-list${listOpen ? '' : ' is-collapsed'}" id="pin-list-rows" aria-label="Data centers on the map">
    ${centers.map((c) => {
      const selected = st.selectedCenter === c.id;
      return `<button type="button" class="pin-row conf-${gradeOf(c)}" data-action="select-center" data-center="${esc(c.id)}" data-focus="row-c-${esc(c.id)}" aria-pressed="${selected ? 'true' : 'false'}">
        <span class="pr-ico">${SVG_PIN}</span>
        <span class="pc-name">${esc(c.name)}</span>
        <span class="pc-region">${esc(c.region || c.country)} · ${esc(c.operator)}</span>
        <span class="pc-share">${fmtPct(c.share)}</span>
        <span class="pill-cell">${ui.confPill(c.confidence)}</span>
      </button>`;
    }).join('')}
    </div>
    ${centers.length > PIN_PREVIEW ? `<button type="button" class="btn btn-quiet btn-sm pin-list-toggle" id="pin-list-toggle" data-action="pin-list-toggle" data-focus="pin-list-toggle" data-total="${centers.length}" aria-expanded="${listOpen ? 'true' : 'false'}" aria-controls="pin-list-rows"><span class="pin-list-toggle-label">${listOpen ? 'Show fewer' : `Show all ${centers.length} places`}</span><svg class="pin-list-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>` : ''}
  </div>` : '';

  let panel;
  if (selCenter && selGroup) {
    panel = ui.chainPanel(selCenter, selGroup, result);
  } else {
    const near = nearestPanel(ui, result);
    panel = near || `<div class="chain-panel" aria-live="polite" aria-label="Selected data center"><p class="empty">Select a pin.</p></div>`;
  }

  let prompt = '';
  if (result.areaUnknown && !st.locPromptDismissed) {
    prompt = `<div class="loc-prompt">
      <p class="loc-prompt-text">Add your location to sharpen the map.</p>
      ${st.locFormOpen ? `<div class="loc-prompt-fields">${ui.locationFields()}</div>` : ''}
      <div class="loc-prompt-actions">
        ${st.locFormOpen ? `<button type="button" class="btn btn-secondary btn-sm" data-action="close-inline-location">Close</button>` : `<button type="button" class="btn btn-secondary btn-sm" data-action="open-inline-location">Set location</button>`}
        <button type="button" class="btn btn-quiet btn-sm" data-action="dismiss-location">Dismiss</button>
      </div>
    </div>`;
  }

  return `<section aria-label="Routing map">
    <h2 class="section-title">Where it runs</h2>
    <div class="map-layout mt12">
      <div class="map-main">
        ${toolbar}
        ${result.centers.length || placeMode || ui.hasCoords() ? viewport : `<p class="centers-empty">No data center matches these models and location.</p>`}
        ${result.centers.length ? legend : ''}
        ${placeMode ? '' : pinList}
      </div>
      <div class="map-side">
        ${ui.resolvedBlock()}
        ${prompt}
        ${placeMode ? `<div class="chain-panel"><p class="empty">Place your marker.</p></div>` : panel}
      </div>
    </div>
  </section>`;
}

// Chain panel for the nearest serving center found from your coordinates (browser or pin).
// If that center is one of the routed centers, show its full chain and numbers.
function nearestPanel(ui, result) {
  const st = ui.state;
  const res = st.locResolved;
  const n = res && res.nearest && res.nearest[0];
  if (!n || !ui.hasCoords()) return '';
  const routed = result.centers.find((c) => c.id === n.areaId);
  if (routed) return ui.chainPanel(routed, { centers: [routed] }, result);
  const src = st.location.source === 'gps' ? 'browser location' : 'map pin';
  const sw = ui.siteWaterInfo(n.siteWater);
  const se = ui.siteEnergyInfo(n.siteEnergy);
  const provHtml = ui.providerChainHtml();
  const routeLabels = (n.providers || []).map((p) => p.label || p.provider);
  const routes = routeLabels.length
    ? `<div class="chain-line"><span class="cl">Routes</span><span class="cv" title="${esc(routeLabels.join(', '))}">${esc(routeLabels.slice(0, 3).join(', ') + (routeLabels.length > 3 ? ` +${routeLabels.length - 3} more` : ''))}</span></div>`
    : '';
  const swLine = sw ? `<div class="chain-line"><span class="cl">Site water</span><span class="cv">${esc(sw.label)} (${esc(sw.meta)})</span></div>` : '';
  const seLine = se ? `<div class="chain-line"><span class="cl">Site energy</span><span class="cv">${esc(se.label)} (${esc(se.meta)})</span></div>` : '';
  const provLine = provHtml ? `<div class="chain-line"><span class="cl">Provider</span><span class="cv">${provHtml}</span></div>` : '';
  return `<section class="chain-panel" aria-live="polite" aria-label="Nearest data center">
    <div class="chain-head">
      <div>
        <h3>${esc(n.site)}</h3>
        <span class="sub">${esc(n.operator)} · ${esc(n.region || n.site)} · ${esc(n.country)}</span>
      </div>
      ${ui.confPill(n.confidence)}
    </div>
    <div class="chain-block">
      <h4>The chain</h4>
      <div class="chain-lines">
        <div class="chain-line"><span class="cl">You</span><span class="cv">${esc(ui.placeText())} <span class="dim">· ${esc(src)}</span></span></div>
        <div class="chain-line"><span class="cl">Region</span><span class="cv">${esc(n.region)}, ${esc(n.country)}${n.state ? ` (${esc(n.state)})` : ''}</span></div>
        <div class="chain-line"><span class="cl">Center</span><span class="cv">${esc(n.site)} · ${esc(n.operator)}</span></div>
        <div class="chain-line"><span class="cl">Distance</span><span class="cv">${esc(ui.fmtKm(n.distanceKm))}</span></div>
        ${routes}
        ${provLine}
        ${swLine}
        ${seLine}
      </div>
      <p class="chain-note">Nearest data center. ${ui.pill('estimated', 'Estimated', 'hollow')}</p>
    </div>
  </section>`;
}

// ------------------------------------------------------------------ layout
export function layoutMap(ui) {
  const st = ui.state;
  const vp = document.getElementById('map-viewport');
  if (!vp) return;
  const dims = st.isWide ? MAP_DIMS.wide : MAP_DIMS.small;
  const vw = vp.clientWidth;
  if (!vw) return;
  const want = vw / (dims.cols * 0.6);
  st.mapFs = Math.round(clamp(Math.min(st.isWide ? 12.5 : 11.5, want), 5, 12.5) * 10) / 10;
  const g = geometry(ui);
  vp.style.height = `${Math.ceil(g.gridH)}px`;
  const layer = document.getElementById('map-layer');
  if (layer) {
    layer.style.fontSize = `${st.mapFs}px`;
    layer.style.lineHeight = '1.18';
    layer.style.width = `${g.gridW}px`;
    layer.style.height = `${g.gridH}px`;
  }
  if (!vp._grid || vp._grid.cols !== dims.cols || vp._grid.rows !== dims.rows) {
    buildGrid(vp, dims);
  }
  st._mapUi = ui;
  const bp = st.isWide ? 'wide' : 'small';
  if (!st.mapData || !st.mapData[bp] || !st.mapData[bp]['110m']) loadMapLevel(st, bp, '110m', ui);
  if (st.mapViewReset) {
    st.mapView = { k: 1, lon: 0, lat: 12 };
    st.mapViewReset = false;
    clearRipple(ui);
  }
  clampView(st, dims);
  applyView(ui);
}

function setPinListOpen(ui, open) {
  const list = document.getElementById('pin-list-rows');
  const btn = document.getElementById('pin-list-toggle');
  if (!list || !btn) return;
  ui.state.pinListOpen = !!open;
  list.classList.toggle('is-collapsed', !open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  const label = btn.querySelector('.pin-list-toggle-label');
  if (label) label.textContent = open ? 'Show fewer' : `Show all ${btn.dataset.total || 0} places`;
}

// ------------------------------------------------------------------ hover + tooltip
function setHover(ui, centerId) {
  const st = ui.state;
  document.querySelectorAll('.is-hover').forEach((el) => el.classList.remove('is-hover'));
  st._tipCenter = centerId || null;
  if (centerId && !st.pinListOpen && performance.now() > (st._pinListCollapsedAt || 0) + 350) {
    const rows = [...document.querySelectorAll('#pin-list-rows .pin-row')];
    if (rows.findIndex((r) => r.dataset.center === centerId) >= PIN_PREVIEW) setPinListOpen(ui, true);
  }
  const tip = document.getElementById('map-tip');
  if (!centerId) {
    if (tip) tip.hidden = true;
    return;
  }
  document.querySelectorAll('#map-overlay .map-pin').forEach((p) => {
    if ((p.dataset.centers || '').split(',').includes(centerId)) p.classList.add('is-hover');
  });
  document.querySelectorAll('.pin-row, .route-row').forEach((row) => {
    if (row.dataset.center === centerId) row.classList.add('is-hover');
  });
  const info = centerInfo(ui, centerId);
  if (!tip || !info) return;
  const extra = info.count > 1 ? ` · ${info.count} centers in this pin` : '';
  tip.innerHTML = `<strong>${esc(info.c.name)}</strong><span class="tip-meta">${esc(info.c.operator)}</span><span class="tip-meta">${fmtPct(info.share)} of tokens · confidence ${esc(info.c.confidence)}${extra}</span>`;
  tip.hidden = false;
  positionTip(ui, centerId);
}

function centerInfo(ui, centerId) {
  const r = ui.getResult();
  if (!r) return null;
  const c = r.centers.find((x) => x.id === centerId);
  if (!c) return null;
  const pin = [...document.querySelectorAll('#map-overlay .map-pin')].find((p) => (p.dataset.centers || '').split(',').includes(centerId));
  let share = c.share;
  let count = 1;
  if (pin) {
    const ids = (pin.dataset.centers || '').split(',');
    count = ids.length;
    if (count > 1) share = Number(pin.dataset.share) || share;
  }
  return { c, share, count };
}

function positionTip(ui, centerId) {
  const vp = document.getElementById('map-viewport');
  const tip = document.getElementById('map-tip');
  if (!vp || !tip || tip.hidden) return;
  const pin = [...vp.querySelectorAll('.map-pin')].find((p) => (p.dataset.centers || '').split(',').includes(centerId));
  if (!pin || !vp._toScreen) {
    tip.hidden = true;
    return;
  }
  const p = vp._toScreen(Number(pin.dataset.mapLat), Number(pin.dataset.mapLon));
  const fs = ui.state.mapFs || 10;
  const tw = tip.offsetWidth || 160;
  const th = tip.offsetHeight || 48;
  // hide when the pin is panned out of the viewport
  if (p.x < -2 || p.x > vp.clientWidth + 2 || p.y < -2 || p.y > vp.clientHeight + 2) {
    tip.hidden = true;
    return;
  }
  const x = clamp(p.x, tw / 2 + 6, Math.max(tw / 2 + 6, vp.clientWidth - tw / 2 - 6));
  const y = Math.max(th + 6, p.y - fs * 3.4 - 4);
  tip.style.left = `${x}px`;
  tip.style.top = `${y}px`;
}

// ------------------------------------------------------------------ interactions
let drag = null;
let pinch = null;
let pinchMoved = false;
const ptrs = new Map();
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) || 1;
const touchDist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;

// Pinch uses touch events, not pointer events: WebKit can send pointercancel and
// take over the gesture for page zoom even with touch-action: none. Touch events
// stay reliable once touchmove calls preventDefault.
function beginPinch(ui, vp, touches) {
  const a = touches[0];
  const b = touches[1];
  if (!a || !b || !vp) { pinch = null; return; }
  const r = vp.getBoundingClientRect();
  const mx = (a.clientX + b.clientX) / 2 - r.left;
  const my = (a.clientY + b.clientY) / 2 - r.top;
  const g = viewBox(ui);
  pinch = {
    dist: touchDist(a, b),
    k: g.k,
    lon: g.leftLon + ((mx - g.ox) / g.gridW) * g.lonSpan,
    lat: g.topLat - ((my - g.oy) / g.gridH) * g.latSpan,
    g,
  };
  pinchMoved = false;
  drag = null;
}

function movePinch(ui, vp, touches) {
  if (!vp) return;
  if (!pinch) beginPinch(ui, vp, touches);
  if (!pinch) return;
  const a = touches[0];
  const b = touches[1];
  if (!a || !b) return;
  const st = ui.state;
  const d = touchDist(a, b);
  const r = vp.getBoundingClientRect();
  const mx = (a.clientX + b.clientX) / 2 - r.left;
  const my = (a.clientY + b.clientY) / 2 - r.top;
  const newK = clamp(pinch.k * (d / pinch.dist), 1, ZOOM_MAX);
  const lonSpan = LON_SPAN / newK;
  const latSpan = LAT_SPAN / newK;
  const g = pinch.g;
  st.mapView = {
    k: newK,
    lon: pinch.lon - ((mx - g.ox) / g.gridW) * lonSpan + lonSpan / 2,
    lat: pinch.lat + ((my - g.oy) / g.gridH) * latSpan - latSpan / 2,
  };
  clampView(st, g.dims);
  if (R.mode === 'key' && R.cursor) {
    R.x = g.ox + (R.cursor.col + 0.5) * g.charW;
    R.y = (R.cursor.row + 0.5) * g.lineH;
  }
  pinchMoved = true;
  scheduleApply(ui);
}

function endPinch(ui, touches) {
  if (touches && touches.length >= 2) return;
  if (pinch && pinchMoved) ui.state._suppressClickUntil = performance.now() + 250;
  pinch = null;
  pinchMoved = false;
}

function commitDraftAt(ui, pos) {
  if (pos) ui.state.pinDraft = pos;
  const p = ui.state.pinDraft;
  if (p) ui.placeAt(p.lat, p.lon);
}

export function attachMap(ui) {
  const app = document.getElementById('app');

  // clicks for map controls (pin and row selection stay in main.js)
  app.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;
    const st = ui.state;
    if (act === 'map-mode') {
      const place = btn.dataset.value === 'place';
      st.pinMode = place;
      if (place) {
        const res = ui.getResult();
        const sel = res && st.selectedCenter ? res.centers.find((c) => c.id === st.selectedCenter) : null;
        st.pinDraft = ui.hasCoords() ? { lat: st.location.lat, lon: st.location.lon } : (sel && sel.lat != null ? { lat: sel.lat, lon: sel.lon } : { lat: 25, lon: 0 });
      } else {
        st.pinDraft = null;
      }
      ui.render({ keepFocus: false });
      if (place) requestAnimationFrame(() => { const m = document.getElementById('map-me'); if (m) m.focus(); });
    } else if (act === 'map-zoom') {
      zoomBy(ui, btn.dataset.value === 'in' ? 1.4 : 1 / 1.4);
    } else if (act === 'map-reset') {
      st.mapView = { k: 1, lon: 0, lat: 12 };
      if (R.mode === 'key' && R.cursor) {
        const g = viewBox(ui);
        R.x = g.ox + (R.cursor.col + 0.5) * g.charW;
        R.y = (R.cursor.row + 0.5) * g.lineH;
      }
      applyView(ui);
    } else if (act === 'place-marker') {
      if (performance.now() > (st._justDragged || 0)) commitDraftAt(ui, null);
    } else if (act === 'pin-list-toggle') {
      if (st.pinListOpen) st._pinListCollapsedAt = performance.now();
      setPinListOpen(ui, !st.pinListOpen);
    } else if (act === 'select-pin' || act === 'select-center') {
      st.pinMode = false;
      st.pinDraft = null;
    }
  }, true);

  // suppress pin click right after a drag
  app.addEventListener('click', (e) => {
    if (performance.now() < (ui.state._suppressClickUntil || 0) && e.target.closest && (e.target.closest('.map-pin') || e.target.closest('.map-me'))) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);

  app.addEventListener('pointerdown', (e) => {
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (!vp) return;
    const st = ui.state;
    const r = vp.getBoundingClientRect();
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (e.pointerType !== 'mouse') {
      setRippleAt(ui, clamp(e.clientX - r.left, 0, r.width), clamp(e.clientY - r.top, 0, r.height), 'touch');
    }
    if (ptrs.size >= 2) {
      drag = null;
      return;
    }
    const me = e.target.closest('#map-me');
    const pin = e.target.closest('.map-pin');
    const g = viewBox(ui);
    drag = {
      pointerId: e.pointerId,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      startLon: g.lonSpan ? st.mapView.lon : st.mapView.lon,
      startLat: st.mapView.lat,
      k: g.k,
      g,
      moved: false,
      vp,
      me,
      pin,
    };
    if (me) { try { me.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } }
  });

  // ripple follows the pointer (mouse hover and drag) and touch points
  app.addEventListener('pointermove', (e) => {
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (!vp) return;
    if (e.pointerType === 'mouse') {
      const r = vp.getBoundingClientRect();
      setRippleAt(ui, clamp(e.clientX - r.left, 0, r.width), clamp(e.clientY - r.top, 0, r.height), 'pointer');
    } else if (ptrs.has(e.pointerId)) {
      const r = vp.getBoundingClientRect();
      setRippleAt(ui, clamp(e.clientX - r.left, 0, r.width), clamp(e.clientY - r.top, 0, r.height), 'touch');
    }
  });

  app.addEventListener('pointerout', (e) => {
    if (e.pointerType !== 'mouse') return;
    const vp = document.getElementById('map-viewport');
    if (!vp || !vp.contains(e.target)) return;
    const to = e.relatedTarget;
    if (to && vp.contains(to)) return;
    if (R.active && R.mode === 'pointer') startLeaveRipple(ui);
  });

  app.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const st = ui.state;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    if (drag.me) {
      const pos = pointToLatLon(ui, drag.vp, e.clientX, e.clientY);
      if (pos) {
        st.pinDraft = pos;
        const m = document.getElementById('map-me');
        if (m) {
          m.dataset.mapLat = pos.lat;
          m.dataset.mapLon = pos.lon;
          applyView(ui);
        }
      }
      return;
    }
    const dg = drag.g;
    st.mapView = {
      k: drag.k,
      lon: drag.startLon - (dx / dg.gridW) * (LON_SPAN / drag.k),
      lat: drag.startLat + (dy / dg.gridH) * (LAT_SPAN / drag.k),
    };
    clampView(st, dg.dims);
    scheduleApply(ui);
  });

  function endPointer(e) {
    const st = ui.state;
    ptrs.delete(e.pointerId);
    if (e.pointerType !== 'mouse' && ptrs.size === 0 && R.active && R.mode === 'touch') {
      startLeaveRipple(ui);
    }
    if (!drag || drag.pointerId !== e.pointerId) return;
    const d = drag;
    drag = null;
    if (d.me) {
      if (d.moved) {
        st._justDragged = performance.now();
        commitDraftAt(ui, null);
      }
      return;
    }
    if (d.moved) {
      st._suppressClickUntil = performance.now() + 180;
      return;
    }
    if (st.pinMode && !d.pin && !d.me && e.type === 'pointerup') {
      const pos = pointToLatLon(ui, d.vp, e.clientX, e.clientY);
      if (pos) commitDraftAt(ui, pos);
    }
  }
  app.addEventListener('pointerup', endPointer);
  app.addEventListener('pointercancel', endPointer);

  // Touch pinch. Non-passive touchmove also stops Safari page scroll and page zoom.
  app.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 2) return;
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (!vp) return;
    beginPinch(ui, vp, e.touches);
  }, { passive: true });

  app.addEventListener('touchmove', (e) => {
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (!vp) return;
    if (e.cancelable) e.preventDefault();
    if (e.touches.length >= 2) movePinch(ui, vp, e.touches);
  }, { passive: false });

  app.addEventListener('touchend', (e) => {
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (!vp && !pinch) return;
    endPinch(ui, e.touches);
  });
  app.addEventListener('touchcancel', (e) => {
    endPinch(ui, e.touches);
  });

  // Safari gesture events drive page pinch zoom; block them over the map.
  for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
    app.addEventListener(type, (e) => {
      const vp = e.target.closest && e.target.closest('#map-viewport');
      if (vp && e.cancelable) e.preventDefault();
    }, { passive: false });
  }

  app.addEventListener('wheel', (e) => {
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (!vp) return;
    e.preventDefault();
    const r = vp.getBoundingClientRect();
    zoomAt(ui, e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.0015));
  }, { passive: false });

  app.addEventListener('keydown', (e) => {
    const st = ui.state;
    const me = e.target.closest && e.target.closest('#map-me');
    if (me) {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        const g = viewBox(ui);
        const p = st.pinDraft || { lat: 25, lon: 0 };
        const step = e.shiftKey ? 4 : 1;
        const dLat = g.latSpan / (g.dims.rows - 1);
        const dLon = g.lonSpan / (g.dims.cols - 1);
        let lat = p.lat;
        let lon = p.lon;
        if (e.key === 'ArrowLeft') lon -= dLon * step;
        if (e.key === 'ArrowRight') lon += dLon * step;
        if (e.key === 'ArrowUp') lat += dLat * step;
        if (e.key === 'ArrowDown') lat -= dLat * step;
        lon = (((lon + 180) % 360) + 360) % 360 - 180;
        lat = clamp(lat, LAT_BOT, LAT_TOP);
        st.pinDraft = { lat: Math.round(lat * 1000) / 1000, lon: Math.round(lon * 1000) / 1000 };
        me.dataset.mapLat = st.pinDraft.lat;
        me.dataset.mapLon = st.pinDraft.lon;
        me.setAttribute('aria-label', `Your position marker at ${st.pinDraft.lat.toFixed(1)} latitude, ${st.pinDraft.lon.toFixed(1)} longitude. Arrow keys move it. Enter places it.`);
        applyView(ui);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        st.pinMode = false;
        st.pinDraft = null;
        ui.render({ keepFocus: false });
      }
      return;
    }
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (!vp) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      const g = viewBox(ui);
      if (R.mode !== 'key' || !R.cursor) initKeyCursor(ui);
      let c = R.cursor.col;
      let r = R.cursor.row;
      let dc = 0;
      let dr = 0;
      if (e.key === 'ArrowLeft') dc = -1;
      if (e.key === 'ArrowRight') dc = 1;
      if (e.key === 'ArrowUp') dr = -1;
      if (e.key === 'ArrowDown') dr = 1;
      const cols = g.dims.cols;
      const rows = g.dims.rows;
      let panned = false;
      if (dc) {
        c += dc;
        if (c < 0) { panGrid(ui, -1, 0); c = 0; panned = true; }
        else if (c >= cols) { panGrid(ui, 1, 0); c = cols - 1; panned = true; }
      }
      if (dr) {
        r += dr;
        if (r < 0) { panGrid(ui, 0, -1); r = 0; panned = true; }
        else if (r >= rows) { panGrid(ui, 0, 1); r = rows - 1; panned = true; }
      }
      R.cursor = { col: c, row: r };
      const gg = viewBox(ui);
      R.x = gg.ox + (c + 0.5) * gg.charW;
      R.y = (r + 0.5) * gg.lineH;
      R.active = true;
      R.mode = 'key';
      R.leaveStart = 0;
      if (prefersReduced()) applyRippleCells(ui, 0, true, 1, 0);
      else ensureRippleFrame(ui);
      if (panned) applyView(ui);
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      zoomBy(ui, 1.4);
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      zoomBy(ui, 1 / 1.4);
    } else if (e.key === '0' || e.key === 'Home') {
      e.preventDefault();
      st.mapView = { k: 1, lon: 0, lat: 12 };
      if (R.mode === 'key' && R.cursor) {
        const g = viewBox(ui);
        R.x = g.ox + (R.cursor.col + 0.5) * g.charW;
        R.y = (R.cursor.row + 0.5) * g.lineH;
      }
      applyView(ui);
    } else if (e.key === 'Escape') {
      if (R.mode === 'key' && R.cursor) {
        e.preventDefault();
        R.cursor = null;
        startLeaveRipple(ui);
      } else if (st.selectedCenter) {
        e.preventDefault();
        st.selectedCenter = null;
        ui.render({ keepFocus: true });
      }
    }
  });

  // hover + focus sync between pins, list rows and routing grid rows
  app.addEventListener('mouseover', (e) => {
    const el = e.target.closest && e.target.closest('.map-pin, .pin-row, .route-row');
    if (!el || !el.dataset.center) return;
    if (el.classList.contains('map-pin') && performance.now() < (ui.state._suppressClickUntil || 0)) return;
    setHover(ui, el.dataset.center);
  });
  app.addEventListener('mouseout', (e) => {
    const el = e.target.closest && e.target.closest('.map-pin, .pin-row, .route-row');
    if (!el) return;
    const to = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.map-pin, .pin-row, .route-row');
    if (!to) setHover(ui, null);
  });
  app.addEventListener('focusin', (e) => {
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (vp && e.target === vp) {
      // show the keyboard cursor only for keyboard focus, not mouse clicks
      setTimeout(() => {
        const v = document.getElementById('map-viewport');
        if (v && v.matches(':focus-visible') && R.mode !== 'pointer' && R.mode !== 'touch') initKeyCursor(ui);
      }, 0);
    }
    const el = e.target.closest && e.target.closest('.map-pin');
    if (el && el.dataset.center) setHover(ui, el.dataset.center);
  });
  app.addEventListener('focusout', (e) => {
    const vp = e.target.closest && e.target.closest('#map-viewport');
    if (vp && e.target === vp && R.mode === 'key') {
      R.cursor = null;
      startLeaveRipple(ui);
    }
    if (e.target.closest && e.target.closest('.map-pin')) setHover(ui, null);
  });
}

export function resetMapView(state) {
  state.mapView = { k: 1, lon: 0, lat: 12 };
  state._tipCenter = null;
  if (viewRaf) {
    cancelAnimationFrame(viewRaf);
    viewRaf = 0;
  }
  resetRippleState();
}
