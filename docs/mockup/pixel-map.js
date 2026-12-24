// Kleen pixel map: one canvas, one loop. Shared by the homepage hero and the /signin page.
// Land mask: Natural Earth 50m (assets/map-wide-50m.txt, 360 x 72).
// Movement drives a dithered mint wake that trails the pointer along its path. There are no rings.
// Paused when the map is off screen, in a hidden tab, or when reduced motion is on.

const SITES = [
  [39.04, -77.49], [36.67, -78.39], [37.35, -121.96], [45.59, -121.18],
  [53.35, -6.26], [50.11, 8.68], [1.35, 103.82], [35.68, 139.69],
  [-33.87, 151.21], [-23.55, -46.63], [-26.20, 28.05], [19.07, 72.88],
];

const DARK_COLORS = {
  ocean: '#08090A', land: '#343A40', edge: '#4A545C', pin: '#3AE374',
  trail: '#3AE374', mint: '#A6FAC2',
};
const LIGHT_COLORS = {
  ocean: '#F5F5F1', land: '#C6CEC4', edge: '#DCE1D8', pin: '#16A34A',
  trail: '#12813F', mint: '#0B7A3A',
};
function colors() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? LIGHT_COLORS : DARK_COLORS;
}
const CELL = 8;
const BASE_COLS = 360, BASE_ROWS = 72;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/* Wake stamps: each pointer move lays down a directional smear behind the path.
   Speed sets length, width and brightness. A stop settles back to base in under half a second. */
const WAKE_LIFE = 450;
const WAKE_STAMP_MS = 26;
const MAX_WAKES = 18;
const WAKE_MIN_TAIL = 3.2;
const WAKE_TAIL_RANGE = 16;
const WAKE_MIN_W = 2.6;
const WAKE_W_RANGE = 3.4;
const WAKE_MIN_SPEED = 0.002; // cells per ms, slow drift
const WAKE_MAX_SPEED = 0.1; // cells per ms, quick sweep
const TAP_LIFE = 320;
const TAP_RADIUS = 3.4;
const MAX_TAPS = 4;
const MINT_LEVEL = 85; // brightness (0..255) where the sparse green fringe turns mint
const IDLE_TICK_MS = 80;
const IDLE_PERIOD = 7000; // ms for one slow pin breathe

/* Whole world, Natural Earth framing: lon -180..180, lat 84..-60. */
export const WORLD_BOUNDS = { lonW: -180, lonE: 180, latN: 84, latS: -60 };
/* North America crop used on the sign-in page: lon -132..-60, lat 76..-8. */
export const NORTH_AMERICA_BOUNDS = { lonW: -132, lonE: -60, latN: 76, latS: -8 };

/*
  options:
    bounds        lon/lat box to show (default North America crop)
    panel         element that receives pointer events and sets the size (default canvas parent)
    fit           'fit' = fit the panel width and keep the true map aspect (hero); default = cover the panel (sign-in)
    average       true = area-average the mask when downscaling (clean world map); default = one sample per cell
    dedupePins    true = skip a pin whose 2x2 block would touch an earlier one (coarse grids)
    captureTouch  false = let touch scroll the page instead of capturing the pointer (hero on phones)
*/
export function initPixelMap(canvas, options = {}) {
  if (!canvas) return;
  const panel = options.panel || canvas.parentElement;
  if (!panel) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const bounds = options.bounds || NORTH_AMERICA_BOUNDS;
  const LON_W = bounds.lonW, LON_E = bounds.lonE, LAT_N = bounds.latN, LAT_S = bounds.latS;
  const fit = options.fit === 'fit';
  const average = options.average === true;
  const dedupePins = options.dedupePins === true;
  const captureTouch = options.captureTouch !== false;
  const MAP_URL = new URL('../assets/map-wide-50m.txt', import.meta.url).href;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let raw = null;
  let loading = false;
  let cols = 0, rows = 0, cellPx = CELL;
  let terrain = null;
  let fx = null;
  let pins = [];
  let baseCanvas = null;
  let baseCtx = null;
  let wakes = [];
  let taps = [];
  let pointerDown = false;
  const track = { x: 0, y: 0, t: 0, has: false };
  const stamp = { x: 0, y: 0, t: 0, has: false };
  let rafId = 0;
  let sleepTimer = 0;
  let onScreen = true;
  let resizeRaf = 0;

  function sizeFor(W) {
    if (fit) {
      const c = Math.max(1, Math.floor(W / CELL));
      const r = Math.max(1, Math.round(c * ((LAT_N - LAT_S) / (LON_E - LON_W))));
      return { cols: c, rows: r };
    }
    const H = panel.clientHeight;
    return { cols: Math.ceil(W / CELL), rows: Math.ceil(H / CELL) };
  }
  function canMeasure() {
    return panel.clientWidth > 0 && (fit || panel.clientHeight > 0);
  }
  function shouldRun() {
    return !reduce.matches && onScreen && !document.hidden && cols > 0;
  }
  function drawBase() {
    if (!baseCanvas) return;
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;
    ctx.drawImage(baseCanvas, 0, 0);
  }
  function clearEffects() {
    wakes = [];
    taps = [];
    track.has = false;
    stamp.has = false;
    pointerDown = false;
  }
  function cancelLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    if (sleepTimer) clearTimeout(sleepTimer);
    sleepTimer = 0;
  }
  function ensureLoop() {
    if (sleepTimer) { clearTimeout(sleepTimer); sleepTimer = 0; }
    if (!rafId && shouldRun()) rafId = requestAnimationFrame(frame);
  }
  function pauseAnimation() {
    cancelLoop();
    clearEffects();
    drawBase();
  }
  function resumeAnimation() {
    if (!shouldRun()) return;
    clearEffects();
    ensureLoop();
  }

  function ensureMap() {
    if (raw || loading) return;
    loading = true;
    fetch(MAP_URL)
      .then((res) => { if (!res.ok) throw new Error('map'); return res.text(); })
      .then((text) => {
        raw = text.replace(/\n+$/, '').split('\n').map((r) => r.padEnd(BASE_COLS, ' '));
        loading = false;
        if (canMeasure()) rebuild();
      })
      .catch(() => { loading = false; });
  }

  function mark(col, row, t) {
    terrain[row * cols + col] = t;
    if (t) {
      baseCtx.fillStyle = t === 1 ? colors().land : colors().edge;
      baseCtx.fillRect(col * cellPx, row * cellPx, cellPx, cellPx);
    }
  }

  function rebuild() {
    const W = panel.clientWidth;
    if (!W || !raw) return;
    if (!fit && !panel.clientHeight) return;
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    const size = sizeFor(W);
    cols = size.cols;
    rows = size.rows;
    cellPx = Math.max(1, Math.round(CELL * dpr));

    canvas.width = cols * cellPx;
    canvas.height = rows * cellPx;
    canvas.style.width = (cols * CELL) + 'px';
    canvas.style.height = (rows * CELL) + 'px';
    if (fit) panel.style.height = (rows * CELL) + 'px';
    ctx.imageSmoothingEnabled = false;

    baseCanvas = document.createElement('canvas');
    baseCanvas.width = canvas.width;
    baseCanvas.height = canvas.height;
    baseCtx = baseCanvas.getContext('2d', { alpha: false });
    baseCtx.imageSmoothingEnabled = false;
    baseCtx.fillStyle = colors().ocean;
    baseCtx.fillRect(0, 0, baseCanvas.width, baseCanvas.height);

    terrain = new Uint8Array(cols * rows);
    if (!average) {
      // One sample per cell (native crop on the sign-in page).
      for (let r = 0; r < rows; r++) {
        const lat = LAT_N - ((r + 0.5) / rows) * (LAT_N - LAT_S);
        const sy = Math.max(0, Math.min(BASE_ROWS - 1, Math.round(((84 - lat) / 144) * BASE_ROWS)));
        const line = raw[sy] || '';
        for (let c = 0; c < cols; c++) {
          const lon = LON_W + ((c + 0.5) / cols) * (LON_E - LON_W);
          const sx = Math.max(0, Math.min(BASE_COLS - 1, Math.round(((lon + 180) / 360) * BASE_COLS)));
          const ch = line[sx] || ' ';
          let t = 0;
          if (ch === '#') t = 1;
          else if (ch === ':' || ch === '.') t = 2;
          mark(c, r, t);
        }
      }
    } else {
      // Area average of the 50m mask under each cell, so continents read clean and coasts stay light.
      // Source cells: 1 degree of longitude by 2 degrees of latitude. '#' full land, '.' half, ':' thin coast.
      for (let r = 0; r < rows; r++) {
        const latTop = LAT_N - (r / rows) * (LAT_N - LAT_S);
        const latBot = LAT_N - ((r + 1) / rows) * (LAT_N - LAT_S);
        let sy0 = Math.max(0, Math.min(BASE_ROWS - 1, Math.floor(((84 - latTop) / 144) * BASE_ROWS)));
        let sy1 = Math.max(0, Math.min(BASE_ROWS - 1, Math.ceil(((84 - latBot) / 144) * BASE_ROWS) - 1));
        if (sy1 < sy0) sy1 = sy0;
        for (let c = 0; c < cols; c++) {
          const lonL = LON_W + (c / cols) * (LON_E - LON_W);
          const lonR = LON_W + ((c + 1) / cols) * (LON_E - LON_W);
          let sx0 = Math.max(0, Math.min(BASE_COLS - 1, Math.floor(lonL + 180)));
          let sx1 = Math.max(0, Math.min(BASE_COLS - 1, Math.ceil(lonR + 180) - 1));
          if (sx1 < sx0) sx1 = sx0;
          let sum = 0, n = 0;
          for (let sy = sy0; sy <= sy1; sy++) {
            const line = raw[sy] || '';
            for (let sx = sx0; sx <= sx1; sx++) {
              const ch = line[sx] || ' ';
              if (ch === '#') sum += 1;
              else if (ch === '.') sum += 0.5;
              else if (ch === ':') sum += 0.15;
              n++;
            }
          }
          const avg = n ? sum / n : 0;
          mark(c, r, avg >= 0.5 ? 1 : avg >= 0.12 ? 2 : 0);
        }
      }
    }

    // Bright green 2x2 pixel pins for the data centers inside this crop, ordered west to east.
    pins = [];
    const sorted = [...SITES].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    for (const [lat, lon] of sorted) {
      if (lon < LON_W || lon > LON_E || lat < LAT_S || lat > LAT_N) continue;
      const fxCell = ((lon - LON_W) / (LON_E - LON_W)) * cols;
      const fyCell = ((LAT_N - lat) / (LAT_N - LAT_S)) * rows;
      const c0 = Math.max(0, Math.min(cols - 2, Math.floor(fxCell - 1)));
      const r0 = Math.max(0, Math.min(rows - 2, Math.floor(fyCell - 1)));
      if (dedupePins && pins.some((p) => Math.abs((p.col - 1) - c0) <= 2 && Math.abs((p.row - 1) - r0) <= 2)) continue;
      baseCtx.fillStyle = colors().pin;
      for (let dr = 0; dr < 2; dr++) {
        for (let dc = 0; dc < 2; dc++) {
          baseCtx.fillRect((c0 + dc) * cellPx, (r0 + dr) * cellPx, cellPx, cellPx);
        }
      }
      pins.push({ col: c0 + 1, row: r0 + 1 });
    }

    fx = new Uint8Array(cols * rows);
    clearEffects();
    drawBase();
    if (reduce.matches || !onScreen || document.hidden) return;
    ensureLoop();
  }

  function cellFromEvent(e) {
    const r = panel.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(cols - 0.001, (e.clientX - r.left) / CELL)),
      y: Math.max(0, Math.min(rows - 0.001, (e.clientY - r.top) / CELL)),
    };
  }
  function addWake(x0, y0, x1, y1, now, speed, touch) {
    const sx = x1 - x0, sy = y1 - y0;
    const dist = Math.hypot(sx, sy);
    if (dist < 0.01) return;
    const ux = sx / dist, uy = sy / dist;
    let n = (speed - WAKE_MIN_SPEED) / (WAKE_MAX_SPEED - WAKE_MIN_SPEED);
    if (n < 0) n = 0; else if (n > 1) n = 1;
    const width = (WAKE_MIN_W + n * WAKE_W_RANGE) * (touch ? 0.85 : 1);
    const tail = dist + (WAKE_MIN_TAIL + n * WAKE_TAIL_RANGE) * (touch ? 0.8 : 1);
    wakes.push({
      x: x1, y: y1, ux, uy,
      tail,
      head: 0.5 + n * 1.3,
      w: width,
      power: 0.64 + 0.36 * Math.pow(n, 0.6),
      start: now,
    });
    if (wakes.length > MAX_WAKES) wakes.shift();
  }
  function addTap(x, y, now, touch) {
    taps.push({ x, y, start: now, r: touch ? TAP_RADIUS : TAP_RADIUS - 0.5 });
    if (taps.length > MAX_TAPS) taps.shift();
  }
  function onPointerMove(e) {
    if (reduce.matches || !cols) return;
    if (e.pointerType === 'touch' && !pointerDown) return;
    const { x, y } = cellFromEvent(e);
    const now = performance.now();
    if (!track.has) {
      track.x = x; track.y = y; track.t = now; track.has = true;
      stamp.x = x; stamp.y = y; stamp.t = now; stamp.has = true;
      return;
    }
    const evDist = Math.hypot(x - track.x, y - track.y);
    const dt = Math.max(1, Math.min(64, now - track.t));
    const speed = evDist / dt;
    track.x = x; track.y = y; track.t = now;
    const moved = Math.hypot(x - stamp.x, y - stamp.y);
    if (moved >= 0.3 && (now - stamp.t >= WAKE_STAMP_MS || moved >= 3.2)) {
      addWake(stamp.x, stamp.y, x, y, now, speed, e.pointerType === 'touch');
      stamp.x = x; stamp.y = y; stamp.t = now;
      ensureLoop();
    }
  }
  function onPointerEnter(e) {
    if (reduce.matches || !cols || e.pointerType === 'touch') return;
    const { x, y } = cellFromEvent(e);
    const now = performance.now();
    track.x = x; track.y = y; track.t = now; track.has = true;
    stamp.x = x; stamp.y = y; stamp.t = now; stamp.has = true;
  }
  function onPointerDown(e) {
    if (reduce.matches || !cols) return;
    pointerDown = true;
    const { x, y } = cellFromEvent(e);
    const now = performance.now();
    track.x = x; track.y = y; track.t = now; track.has = true;
    stamp.x = x; stamp.y = y; stamp.t = now; stamp.has = true;
    if (e.pointerType === 'touch' && captureTouch) {
      try { panel.setPointerCapture(e.pointerId); } catch (err) { /* capture not available */ }
    }
    addTap(x, y, now, e.pointerType === 'touch');
    ensureLoop();
  }
  function releasePointer(e, clear) {
    pointerDown = false;
    if (e && e.pointerType === 'touch' && captureTouch) {
      try { panel.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    if (clear) { track.has = false; stamp.has = false; }
    if (wakes.length || taps.length) ensureLoop();
  }
  function onPointerLeave(e) {
    if (e.pointerType === 'touch') return;
    track.has = false;
    stamp.has = false;
  }

  function computeEffects(now) {
    fx.fill(0);

    // Directional wake stamps: a mint core near the pointer, green dither in the fading tail.
    for (let i = 0; i < wakes.length; i++) {
      const s = wakes[i];
      const age = now - s.start;
      if (age >= WAKE_LIFE) continue;
      const q = 1 - age / WAKE_LIFE;
      const strength = s.power * q * Math.sqrt(q);
      if (strength <= 0.02) continue;
      const ax = s.x + s.ux * s.head, ay = s.y + s.uy * s.head;
      const bx = s.x - s.ux * s.tail, by = s.y - s.uy * s.tail;
      const pad = s.w + 1;
      const c0 = Math.max(0, Math.floor(Math.min(ax, bx) - pad));
      const c1 = Math.min(cols - 1, Math.ceil(Math.max(ax, bx) + pad));
      const r0 = Math.max(0, Math.floor(Math.min(ay, by) - pad));
      const r1 = Math.min(rows - 1, Math.ceil(Math.max(ay, by) + pad));
      for (let r = r0; r <= r1; r++) {
        const ry = r + 0.5 - s.y;
        const rowBase = r * cols;
        for (let c = c0; c <= c1; c++) {
          const rx = c + 0.5 - s.x;
          const along = rx * s.ux + ry * s.uy;
          let f, hw;
          if (along >= 0) {
            if (along >= s.head) continue;
            const t = along / s.head;
            f = 1 - t * t;
            hw = s.w;
          } else {
            const behind = -along;
            if (behind >= s.tail) continue;
            const u = behind / s.tail;
            const k = 1 - u;
            f = k * (0.35 + 0.65 * k);
            hw = s.w * (0.38 + 0.62 * k);
          }
          let lat = rx * s.uy - ry * s.ux;
          if (lat < 0) lat = -lat;
          if (lat >= hw) continue;
          const gl = 1 - lat / hw;
          const g = gl * gl * (3 - 2 * gl);
          const b = strength * f * g;
          if (b <= 0.03) continue;
          const b8 = b >= 1 ? 255 : (b * 255) | 0;
          const idx = rowBase + c;
          if (b8 > fx[idx]) fx[idx] = b8;
        }
      }
    }

    // A tap or click leaves a small dithered dot that fades in place. It does not expand.
    for (let i = 0; i < taps.length; i++) {
      const t = taps[i];
      const age = now - t.start;
      if (age >= TAP_LIFE) continue;
      const q = 1 - age / TAP_LIFE;
      const strength = 1.05 * q * (0.45 + 0.55 * q);
      const rad = t.r;
      const c0 = Math.max(0, Math.floor(t.x - rad));
      const c1 = Math.min(cols - 1, Math.ceil(t.x + rad));
      const r0 = Math.max(0, Math.floor(t.y - rad));
      const r1 = Math.min(rows - 1, Math.ceil(t.y + rad));
      for (let r = r0; r <= r1; r++) {
        const dy = r + 0.5 - t.y;
        const rowBase = r * cols;
        for (let c = c0; c <= c1; c++) {
          const dx = c + 0.5 - t.x;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d >= rad) continue;
          const k = 1 - d / rad;
          const g = k * k * (3 - 2 * k);
          const b = strength * g;
          if (b <= 0.03) continue;
          const b8 = b >= 1 ? 255 : (b * 255) | 0;
          const idx = rowBase + c;
          if (b8 > fx[idx]) fx[idx] = b8;
        }
      }
    }
  }

  function renderEffects(now) {
    drawBase();
    drawPinPulse(now);
    if (!fx) return;
    ctx.imageSmoothingEnabled = false;
    let style = '';
    for (let idx = 0; idx < fx.length; idx++) {
      const v = fx[idx];
      if (!v) continue;
      const c = idx % cols;
      const r = (idx / cols) | 0;
      const threshold = ((BAYER[((r & 3) << 2) | (c & 3)] + 0.5) / 16) * 255;
      if (v <= threshold) continue;
      const mint = v >= MINT_LEVEL;
      const styleNow = mint ? colors().mint : colors().trail;
      if (styleNow !== style) { ctx.fillStyle = styleNow; style = styleNow; }
      const b = v / 255;
      let a = (mint ? 0.86 : 0.62) * (0.55 + 0.45 * b);
      if (terrain[idx] === 0) a *= mint ? 0.58 : 0.46;
      if (a < 0.012) continue;
      ctx.globalAlpha = a;
      ctx.fillRect(c * cellPx, r * cellPx, cellPx, cellPx);
    }
    ctx.globalAlpha = 1;
  }

  // Very low idle life: the 2x2 pin blocks breathe slowly, one after the other. No rings, no noise.
  function drawPinPulse(now) {
    if (!pins.length) return;
    ctx.fillStyle = colors().mint;
    for (let i = 0; i < pins.length; i++) {
      const s = 0.5 + 0.5 * Math.sin((now / IDLE_PERIOD) * Math.PI * 2 + i * 1.7);
      const k = s * s * (3 - 2 * s);
      const a = 0.16 * k;
      if (a < 0.012) continue;
      const pin = pins[i];
      ctx.globalAlpha = a;
      ctx.fillRect((pin.col - 1) * cellPx, (pin.row - 1) * cellPx, cellPx, cellPx);
      ctx.fillRect(pin.col * cellPx, (pin.row - 1) * cellPx, cellPx, cellPx);
      ctx.fillRect((pin.col - 1) * cellPx, pin.row * cellPx, cellPx, cellPx);
      ctx.fillRect(pin.col * cellPx, pin.row * cellPx, cellPx, cellPx);
    }
    ctx.globalAlpha = 1;
  }

  function idleTick() {
    sleepTimer = 0;
    if (!shouldRun() || rafId) return;
    drawBase();
    drawPinPulse(performance.now());
    sleepTimer = window.setTimeout(idleTick, IDLE_TICK_MS);
  }

  function frame() {
    rafId = 0;
    if (!shouldRun()) return;
    const now = performance.now();

    if (wakes.length) wakes = wakes.filter((s) => now - s.start < WAKE_LIFE);
    if (taps.length) taps = taps.filter((t) => now - t.start < TAP_LIFE);

    if (wakes.length || taps.length) {
      computeEffects(now);
      renderEffects(now);
      rafId = requestAnimationFrame(frame);
    } else {
      drawBase();
      drawPinPulse(now);
      sleepTimer = window.setTimeout(idleTick, IDLE_TICK_MS);
    }
  }

  panel.addEventListener('pointerenter', onPointerEnter);
  panel.addEventListener('pointermove', onPointerMove);
  panel.addEventListener('pointerdown', onPointerDown);
  panel.addEventListener('pointerup', (e) => releasePointer(e, e.pointerType !== 'mouse'));
  panel.addEventListener('pointercancel', (e) => releasePointer(e, true));
  panel.addEventListener('pointerleave', onPointerLeave);
  window.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse' && pointerDown) releasePointer(e, true); });

  const ro = new ResizeObserver(() => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      const W = panel.clientWidth;
      if (!W || (!fit && !panel.clientHeight)) { pauseAnimation(); return; }
      if (!raw) { ensureMap(); return; }
      const size = sizeFor(W);
      if (size.cols !== cols || size.rows !== rows) rebuild();
    });
  });
  ro.observe(panel);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      onScreen = entries[0].isIntersecting;
      if (onScreen) resumeAnimation(); else pauseAnimation();
    }, { threshold: 0.01 }).observe(panel);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelLoop();
      clearEffects();
      drawBase();
    } else resumeAnimation();
  });
  window.addEventListener('kleentheme', () => { if (raw) rebuild(); });
  const onReduce = () => {
    if (reduce.matches) pauseAnimation(); else resumeAnimation();
  };
  if (reduce.addEventListener) reduce.addEventListener('change', onReduce);
  else if (reduce.addListener) reduce.addListener(onReduce);

  // Reserve the exact map height before the mask loads (fit mode), so the hero does not jump on load.
  if (fit && panel.clientWidth) {
    const reserve = sizeFor(panel.clientWidth);
    panel.style.height = (reserve.rows * CELL) + 'px';
  }
  if (canMeasure()) ensureMap();
}
