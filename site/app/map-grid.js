// Kleen map grid: level loading, ASCII painting and view transforms.
import { fetchTextTimeout } from '../src/base.js';
import { clamp, clampView, ensureLevel, LAT_SPAN, LAT_TOP, levelFor, LON_SPAN, MAP_DIMS, MAP_FILES, MAP_LEVELS, toScreen, viewBox, wrapLat, wrapLon, ZOOM_MAX } from './map-geometry.js';
import { applyRippleCells, ensureRippleFrame, prefersReduced, R, resetRippleState } from './map-ripple.js';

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

export function buildGrid(vp, dims) {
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

let viewRaf = 0

export function scheduleApply(ui) {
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

export function pointToLatLon(ui, vp, clientX, clientY) {
  const g = viewBox(ui);
  const r = vp.getBoundingClientRect();
  const fx = clamp((clientX - r.left - g.ox) / g.gridW, 0, 1);
  const fy = clamp((clientY - r.top - g.oy) / g.gridH, 0, 1);
  const lon = wrapLon(g.leftLon + fx * g.lonSpan);
  const lat = wrapLat(g.topLat - fy * g.latSpan);
  return { lat: Math.round(lat * 1000) / 1000, lon: Math.round(lon * 1000) / 1000 };
}

export function zoomAt(ui, px, py, factor) {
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

export function zoomBy(ui, factor) {
  const vp = document.getElementById('map-viewport');
  if (!vp) return;
  const g = viewBox(ui);
  zoomAt(ui, g.ox + g.gridW / 2, g.gridH / 2, factor);
}

export function panGrid(ui, dcol, drow) {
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

export function positionTip(ui, centerId) {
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

export function resetMapView(state) {
  state.mapView = { k: 1, lon: 0, lat: 12 };
  state._tipCenter = null;
  if (viewRaf) {
    cancelAnimationFrame(viewRaf);
    viewRaf = 0;
  }
  resetRippleState();
}
