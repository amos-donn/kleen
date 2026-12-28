// Map ripple state and frame loop. The map stays still in Pass 40 onward;
// these helpers keep the cursor state and clean resets used by map events.
import { MAP_DIMS, clamp, viewBox } from './map-geometry.js';

const RSEQ = ['@', '#', '%', '=', '+', ':', '.'];
const RLEN = RSEQ.length;
export const R = { active: false, mode: null, x: 0, y: 0, cursor: null, raf: 0, leaveStart: 0, leaveDur: 280 };

export function prefersReduced() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

export function resetRippleState() {
  if (R.raf) cancelAnimationFrame(R.raf);
  R.raf = 0;
  R.active = false;
  R.mode = null;
  R.cursor = null;
  R.leaveStart = 0;
}

export function clearRipple(ui) {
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

export function applyRippleCells(ui, now, reduce, strength, inner) {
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

export function ensureRippleFrame(ui) {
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

export function setRippleAt(ui, x, y, mode) {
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

export function startLeaveRipple(ui) {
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

export function initKeyCursor(ui) {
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
