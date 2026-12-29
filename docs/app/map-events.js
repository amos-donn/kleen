// Kleen map events: pointer, touch and keyboard interactions.
import { esc, fmtPct } from './format.js';
import { clamp, clampView, LAT_BOT, LAT_SPAN, LAT_TOP, LON_SPAN, viewBox, ZOOM_MAX } from './map-geometry.js';
import { applyRippleCells, ensureRippleFrame, initKeyCursor, prefersReduced, R, setRippleAt, startLeaveRipple } from './map-ripple.js';
import { applyView, panGrid, pointToLatLon, positionTip, scheduleApply, zoomAt, zoomBy } from './map-grid.js';
import { PIN_PREVIEW, setPinListOpen } from './map-render.js';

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

let drag = null

let pinch = null

let pinchMoved = false

const ptrs = new Map()

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) || 1

const touchDist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1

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
