// Kleen Wrapped runtime: playback, controls and lifecycle for the story view.
// ------------------------------------------------------------------ runtime
const WR_ICON = {
  pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 5v14"/><path d="M16 5v14"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 5l12 7-12 7V5Z"/></svg>',
};

export function initWrapped(root) {
  if (!root) return { destroy() {} };
  const slides = [...root.querySelectorAll('[data-wr-slide]')];
  if (!slides.length) {
    const onEmptyKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); location.hash = '#/dashboard'; }
    };
    document.addEventListener('keydown', onEmptyKey);
    return { destroy() { document.removeEventListener('keydown', onEmptyKey); } };
  }

  const deck = root;
  const stage = root.querySelector('[data-wr-stage]') || root;
  const segs = [...root.querySelectorAll('.wr-seg')];
  const toggleBtn = root.querySelector('[data-wr-toggle]');
  const toggleIcon = toggleBtn ? toggleBtn.querySelector('.wr-toggle-icon') : null;
  const toggleLabel = toggleBtn ? toggleBtn.querySelector('.wr-toggle-label') : null;
  const countEl = root.querySelector('[data-wr-count]');
  const prevBtn = root.querySelector('[data-wr-prev]');
  const nextBtn = root.querySelector('[data-wr-next]');
  const holdEl = root.querySelector('[data-wr-hold]');
  const statusEl = root.querySelector('[data-wr-status]');
  const dataEl = root.querySelector('#wr-data');
  let shareData = null;
  try { shareData = dataEl ? JSON.parse(dataEl.textContent || 'null') : null; } catch (e) { shareData = null; }

  let reduceQuery = null;
  let reduced = false;
  try { reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)'); reduced = !!reduceQuery.matches; } catch (e) { reduceQuery = null; reduced = false; }

  let idx = -1;
  let manualPaused = reduced;
  let atEnd = false;
  let waiting = false;
  let holding = false;
  let hidden = typeof document !== 'undefined' ? !!document.hidden : false;
  let elapsed = 0;
  let lastTs = 0;
  let rafId = 0;
  let destroyed = false;
  let countRafs = [];
  let holdTimer = 0;
  let pointer = null;
  let suppressClickUntil = 0;

  const durations = slides.map((s) => {
    const k = s.dataset.wrKind;
    if (k === 'open') return 6000;
    if (k === 'guess') return 9000;
    if (k === 'close') return 0;
    return 8000;
  });

  function fmtSigLocal(v, n = 3) {
    if (typeof v !== 'number' || !Number.isFinite(v)) return '0';
    if (v === 0) return '0';
    const abs = Math.abs(v);
    const p = Math.floor(Math.log10(abs));
    const decimals = Math.max(0, Math.min(12, n - 1 - p));
    const rounded = Number(v.toFixed(decimals));
    return rounded.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: 0 });
  }

  function formatCount(v, fmt) {
    if (!Number.isFinite(v)) return String(v);
    if (fmt === 'tokens') {
      const abs = Math.abs(v);
      if (abs >= 1e9) return `${fmtSigLocal(v / 1e9, 3)}B`;
      if (abs >= 1e6) return `${fmtSigLocal(v / 1e6, 3)}M`;
      if (abs >= 1e4) return `${fmtSigLocal(v / 1e3, 3)}K`;
      return Math.round(v).toLocaleString('en-US');
    }
    if (fmt === 'sig') return fmtSigLocal(v, 3);
    if (fmt === 'eq') {
      const abs = Math.abs(v);
      if (abs >= 100) return Math.round(v).toLocaleString('en-US');
      if (abs >= 10) return Number(v.toFixed(1)).toLocaleString('en-US');
      return Number(v.toFixed(2)).toLocaleString('en-US');
    }
    if (fmt === 'usd') return v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
    return Math.round(v).toLocaleString('en-US');
  }

  function cancelCounts() {
    countRafs.forEach((id) => cancelAnimationFrame(id));
    countRafs = [];
  }

  function runCounts(slide) {
    cancelCounts();
    const els = [...slide.querySelectorAll('[data-count]')];
    for (const el of els) {
      if (el.dataset.wrFinal == null) el.dataset.wrFinal = el.textContent;
      // Pass 40: figures show their final value immediately. No count-up.
      el.textContent = el.dataset.wrFinal;
    }
  }

  function updateProgress() {
    const n = slides.length;
    const activeKind = idx >= 0 && slides[idx] ? slides[idx].dataset.wrKind : '';
    const dur = idx >= 0 ? (durations[idx] || 8000) : 8000;
    let p = 0;
    if (idx === n - 1) p = 1;
    else if (waiting) p = 0;
    else if (reduced) p = 1;
    else p = Math.max(0, Math.min(1, elapsed / dur));
    segs.forEach((seg, i) => {
      const fill = seg.querySelector('.wr-seg-fill');
      const value = i < idx ? 1 : i === idx ? p : 0;
      if (fill) fill.style.transform = `scaleX(${value.toFixed(4)})`;
      seg.classList.toggle('is-current', i === idx);
      if (i === idx) seg.setAttribute('aria-current', 'step');
      else seg.removeAttribute('aria-current');
    });
    if (countEl) countEl.textContent = `${idx + 1} / ${n}`;
    deck.dataset.wrActive = activeKind;
  }

  function updateControls() {
    deck.classList.toggle('is-holding', holding);
    if (!toggleBtn) return;
    if (reduced) {
      toggleBtn.disabled = true;
      toggleBtn.setAttribute('aria-pressed', 'true');
      toggleBtn.setAttribute('aria-label', 'Autoplay off because reduced motion is on');
      if (toggleLabel) toggleLabel.textContent = 'Autoplay off';
      if (toggleIcon) toggleIcon.innerHTML = WR_ICON.pause;
    } else {
      toggleBtn.disabled = false;
      const playing = !manualPaused && !atEnd;
      toggleBtn.setAttribute('aria-pressed', playing ? 'false' : 'true');
      toggleBtn.setAttribute('aria-label', playing ? 'Pause autoplay' : (atEnd ? 'Play again from the start' : 'Play autoplay'));
      if (toggleLabel) toggleLabel.textContent = playing ? 'Pause' : 'Play';
      if (toggleIcon) toggleIcon.innerHTML = playing ? WR_ICON.pause : WR_ICON.play;
    }
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= slides.length - 1;
  }

  function announce(text) {
    if (!statusEl) return;
    statusEl.textContent = '';
    setTimeout(() => { if (!destroyed) statusEl.textContent = text; }, 60);
  }

  function resetLeaving(slide) {
    if (!slide) return;
    slide.classList.remove('is-active', 'is-pre', 'is-leaving-next', 'is-leaving-prev', 'is-reset-below');
  }

  function go(target, dir, initial = false) {
    if (target < 0) return;
    if (target >= slides.length) target = slides.length - 1;
    if (!initial && target === idx) return;
    const prevIdx = idx;
    const prev = prevIdx >= 0 ? slides[prevIdx] : null;
    const next = slides[target];
    if (!next) return;
    // Pass 40: slide changes switch at once. No slide, rise, or fade transition.
    if (prev && prev !== next) resetLeaving(prev);
    slides.forEach((s) => {
      if (s !== next) resetLeaving(s);
      // Only the active slide is focusable and exposed to screen readers.
      const on = s === next;
      if (on) {
        s.removeAttribute('aria-hidden');
        s.inert = false;
      } else {
        s.setAttribute('aria-hidden', 'true');
        s.inert = true;
      }
    });
    resetLeaving(next);
    next.classList.add('is-active');
    idx = target;
    elapsed = 0;
    const done = next.dataset.wrDone === 'true';
    waiting = next.dataset.wrWait === 'true' && !done && !reduced;
    atEnd = idx === slides.length - 1;
    if (atEnd) elapsed = durations[idx] || 8000;
    deck.classList.toggle('is-waiting', !!waiting);
    cancelCounts();
    runCounts(next);
    updateProgress();
    updateControls();
    announce(`Slide ${idx + 1} of ${slides.length}: ${next.dataset.wrTitle || next.getAttribute('aria-label') || ''}`);
  }

  function next() {
    if (idx >= slides.length - 1) return;
    go(idx + 1, 1);
  }

  function prev() {
    if (idx <= 0) return;
    go(idx - 1, -1);
  }

  function toggleAutoplay() {
    if (reduced) return;
    if (atEnd) { replay(); return; }
    manualPaused = !manualPaused;
    lastTs = 0;
    updateControls();
    announce(manualPaused ? 'Autoplay paused.' : 'Autoplay playing.');
  }

  function toggleFlip(btn) {
    const on = btn.classList.toggle('is-flipped');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    const front = btn.querySelector('.wr-flip-front');
    const back = btn.querySelector('.wr-flip-back');
    if (front) front.setAttribute('aria-hidden', on ? 'true' : 'false');
    if (back) back.setAttribute('aria-hidden', on ? 'false' : 'true');
    const frontLabel = btn.dataset.wrLabelFront || 'Water card. Showing bottles. Flip for range and source.';
    const backLabel = btn.dataset.wrLabelBack || 'Water card. Showing range and source. Flip for bottles.';
    btn.setAttribute('aria-label', on ? backLabel : frontLabel);
    const slide = btn.closest('[data-wr-slide]');
    if (!slide) return;
    slide.dataset.wrDone = 'true';
    if (slide === slides[idx]) {
      waiting = false;
      elapsed = 0;
      deck.classList.remove('is-waiting');
      updateProgress();
      updateControls();
      if (!reduced) announce(on ? 'Card flipped to range and source.' : 'Card flipped back to bottles.');
    }
  }

  function handleGuess(btn) {
    const slide = btn.closest('[data-wr-slide]');
    if (!slide || slide.dataset.wrDone === 'true') return;
    const options = [...slide.querySelectorAll('[data-wr-guess]')];
    const correctBtn = options.find((b) => b.dataset.wrCorrect === 'true');
    const tie = slide.dataset.wrTie === 'true';
    const answerLabel = slide.dataset.wrAnswerLabel || '';
    const answerDetail = slide.dataset.wrAnswerDetail || '';
    options.forEach((b) => {
      b.disabled = true;
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      if (tie) b.classList.add('is-correct');
      else if (b === correctBtn) b.classList.add('is-correct');
      else if (b === btn) b.classList.add('is-wrong');
    });
    const got = !tie && btn === correctBtn;
    const result = slide.querySelector('[data-wr-guess-result]');
    const detail = slide.querySelector('[data-wr-guess-detail]');
    if (result) result.textContent = tie ? `It was a tie. ${answerLabel}.` : got ? `You got it. ${answerLabel}.` : `Good guess. The answer was ${answerLabel}.`;
    if (detail) detail.textContent = answerDetail;
    const reveal = slide.querySelector('[data-wr-reveal]');
    if (reveal) reveal.hidden = false;
    slide.classList.add('is-revealed');
    slide.dataset.wrDone = 'true';
    if (slide === slides[idx]) {
      waiting = false;
      elapsed = 0;
      deck.classList.remove('is-waiting');
      updateProgress();
      updateControls();
    }
  }

  function drawFittedText(ctx, text, x, y, maxWidth, maxSize, minSize, weight) {
    let size = maxSize;
    const setFont = () => { ctx.font = `${weight} ${size}px Inter, system-ui, -apple-system, "Segoe UI", sans-serif`; };
    setFont();
    while (size > minSize && ctx.measureText(text).width > maxWidth) {
      size -= 1;
      setFont();
    }
    let out = text;
    if (ctx.measureText(out).width > maxWidth) {
      while (out.length > 1 && ctx.measureText(`${out}...`).width > maxWidth) out = out.slice(0, -1);
      out = `${out.trimEnd()}...`;
    }
    ctx.fillText(out, x, y);
  }

  function drawShareCard(ctx, data, W, H) {
    const green = '#3AE374';
    const mint = '#A6FAC2';
    const text = '#E8EAED';
    const text2 = '#9BA1A8';
    const line = '#2B3036';
    ctx.fillStyle = '#08090A';
    ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = green;
    ctx.fillRect(72, 68, 26, 26);
    ctx.fillStyle = text;
    ctx.font = '600 36px Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText('Kleen', 114, 92);
    ctx.font = '600 22px Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillStyle = text2;
    ctx.textAlign = 'right';
    ctx.fillText('WRAPPED', 1008, 90);
    ctx.textAlign = 'left';
    ctx.fillStyle = line;
    ctx.fillRect(72, 140, 936, 2);
    ctx.fillStyle = green;
    ctx.font = '600 176px Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(String(data && data.year ? data.year : ''), 64, 338);
    ctx.fillStyle = text;
    ctx.font = '600 44px Inter, system-ui, sans-serif';
    ctx.fillText('Your year in AI use.', 72, 424);
    ctx.fillStyle = text2;
    ctx.font = '400 26px Inter, system-ui, sans-serif';
    ctx.fillText('From saved results.', 72, 470);
    const stats = data && Array.isArray(data.stats) ? data.stats.slice(0, 6) : [];
    const startY = 560;
    const rowH = 170;
    stats.forEach((s, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 72 + col * 486;
      const y = startY + row * rowH;
      ctx.fillStyle = text2;
      ctx.font = '500 20px Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
      ctx.fillText(String(s.k || '').toUpperCase(), x, y);
      ctx.fillStyle = text;
      drawFittedText(ctx, String(s.v || ''), x, y + 66, 440, 46, 22, 600);
      ctx.fillStyle = '#1C2024';
      ctx.fillRect(x, y + 96, 440, 1);
    });
    ctx.fillStyle = line;
    ctx.fillRect(72, 1200, 936, 2);
    ctx.fillStyle = mint;
    ctx.font = '500 26px Inter, system-ui, sans-serif';
    ctx.fillText(data && data.plan ? `${data.plan} plan` : '', 72, 1258);
    ctx.fillStyle = green;
    ctx.fillRect(72, 1300, 60, 6);
  }

  function downloadShareCard() {
    const status = root.querySelector('[data-wr-share-status]');
    const data = shareData || { year: '', plan: '', stats: [] };
    let canvas;
    try {
      canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
    } catch (e) {
      if (status) status.textContent = 'Could not make the PNG in this browser.';
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      if (status) status.textContent = 'Could not make the PNG in this browser.';
      return;
    }
    try {
      drawShareCard(ctx, data, canvas.width, canvas.height);
    } catch (e) {
      if (status) status.textContent = 'Could not make the PNG in this browser.';
      return;
    }
    const filename = `kleen-wrapped-${data.year || '2026'}.png`;
    const trigger = (url, revoke) => {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (revoke) setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 2000);
      if (status) status.textContent = `Saved ${filename}.`;
      announce(`Share card saved as ${filename}.`);
    };
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) {
          if (status) status.textContent = 'Could not make the PNG in this browser.';
          return;
        }
        trigger(URL.createObjectURL(blob), true);
      }, 'image/png');
    } else {
      trigger(canvas.toDataURL('image/png'), false);
    }
  }

  function resetInteractive() {
    slides.forEach((s) => {
      delete s.dataset.wrDone;
      s.classList.remove('is-revealed');
      s.querySelectorAll('[data-wr-guess]').forEach((b) => {
        b.disabled = false;
        b.classList.remove('is-correct', 'is-wrong');
        b.removeAttribute('aria-pressed');
      });
      const reveal = s.querySelector('[data-wr-reveal]');
      if (reveal) reveal.hidden = true;
      const result = s.querySelector('[data-wr-guess-result]');
      if (result) result.textContent = '';
      const detail = s.querySelector('[data-wr-guess-detail]');
      if (detail) detail.textContent = '';
      const flip = s.querySelector('[data-wr-flip]');
      if (flip) {
        flip.classList.remove('is-flipped');
        flip.setAttribute('aria-pressed', 'false');
        const front = flip.querySelector('.wr-flip-front');
        const back = flip.querySelector('.wr-flip-back');
        if (front) front.setAttribute('aria-hidden', 'false');
        if (back) back.setAttribute('aria-hidden', 'true');
        if (flip.dataset.wrLabelFront) flip.setAttribute('aria-label', flip.dataset.wrLabelFront);
      }
    });
  }

  function replay() {
    resetInteractive();
    const status = root.querySelector('[data-wr-share-status]');
    if (status) status.textContent = '';
    manualPaused = reduced;
    atEnd = false;
    waiting = false;
    elapsed = 0;
    lastTs = 0;
    deck.classList.remove('is-waiting');
    if (idx === 0) {
      cancelCounts();
      runCounts(slides[0]);
      updateProgress();
      updateControls();
      announce(`Slide 1 of ${slides.length} again.`);
    } else {
      go(0, 1);
    }
  }

  function onClick(e) {
    if (destroyed) return;
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const prevEl = target.closest('[data-wr-prev]');
    if (prevEl) { e.preventDefault(); prev(); return; }
    const nextEl = target.closest('[data-wr-next]');
    if (nextEl) { e.preventDefault(); next(); return; }
    const toggleEl = target.closest('[data-wr-toggle]');
    if (toggleEl) { e.preventDefault(); toggleAutoplay(); return; }
    const replayEl = target.closest('[data-wr-replay]');
    if (replayEl) { e.preventDefault(); replay(); return; }
    const downloadEl = target.closest('[data-wr-download]');
    if (downloadEl) { e.preventDefault(); downloadShareCard(); return; }
    const segEl = target.closest('[data-wr-goto]');
    if (segEl) {
      e.preventDefault();
      const to = parseInt(segEl.dataset.wrGoto, 10);
      if (Number.isFinite(to)) go(to, to >= idx ? 1 : -1);
      return;
    }
    const flipEl = target.closest('[data-wr-flip]');
    if (flipEl) { e.preventDefault(); toggleFlip(flipEl); return; }
    const guessEl = target.closest('[data-wr-guess]');
    if (guessEl) { e.preventDefault(); handleGuess(guessEl); return; }
    if (target.closest('a, button, input, select, textarea, [role="button"]')) return;
    if (performance.now() < suppressClickUntil) return;
    if (!stage.contains(target)) return;
    next();
  }

  function onKey(e) {
    if (destroyed) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target instanceof Element ? e.target : null;
    if (target && target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const onControl = target && target.closest('button, a');
    if ((e.key === ' ' || e.key === 'Enter') && onControl) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      prev();
    } else if (e.key === ' ') {
      e.preventDefault();
      toggleAutoplay();
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0, -1);
    } else if (e.key === 'End') {
      e.preventDefault();
      go(slides.length - 1, 1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      location.hash = '#/dashboard';
    }
  }

  function onPointerDown(e) {
    if (destroyed) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    if (target.closest('button, a, input, select, textarea, [role="button"], [data-wr-flip]')) return;
    if (pointer) return;
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false, held: false };
    holding = true;
    lastTs = 0;
    holdTimer = setTimeout(() => {
      if (pointer) {
        pointer.held = true;
        deck.classList.add('is-holding');
        if (holdEl) holdEl.textContent = 'Paused. Release to continue.';
      }
    }, 240);
    try { if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }

  function endPointer(commit) {
    if (!pointer) return;
    const p = pointer;
    pointer = null;
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
    holding = false;
    deck.classList.remove('is-holding');
    lastTs = 0;
    if (!commit) return;
    const dx = (p._lastX != null ? p._lastX : p.x) - p.x;
    const dy = (p._lastY != null ? p._lastY : p.y) - p.y;
    const dur = performance.now() - p.t;
    if (p.moved) {
      suppressClickUntil = performance.now() + 400;
      if (Math.abs(dy) >= 40 && Math.abs(dy) >= Math.abs(dx)) {
        if (dy < 0) next();
        else prev();
      }
      return;
    }
    if (p.held || dur >= 380) {
      suppressClickUntil = performance.now() + 400;
    }
  }

  function onPointerMove(e) {
    if (!pointer || e.pointerId !== pointer.id) return;
    const dy = Math.abs(e.clientY - pointer.y);
    const dx = Math.abs(e.clientX - pointer.x);
    pointer._lastX = e.clientX;
    pointer._lastY = e.clientY;
    if (dy > 10 || dx > 10) pointer.moved = true;
    if (pointer.moved && holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = 0;
      deck.classList.remove('is-holding');
    }
  }

  function onPointerUp(e) {
    if (!pointer || e.pointerId !== pointer.id) return;
    pointer._lastX = e.clientX;
    pointer._lastY = e.clientY;
    endPointer(true);
  }

  function onPointerCancel(e) {
    if (!pointer || e.pointerId !== pointer.id) return;
    endPointer(false);
  }

  function onVisibility() {
    hidden = !!document.hidden;
    if (hidden) {
      holding = false;
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
      deck.classList.remove('is-holding');
    }
    lastTs = 0;
  }

  function onMotionChange(e) {
    reduced = !!e.matches;
    manualPaused = reduced;
    waiting = false;
    deck.classList.remove('is-waiting');
    lastTs = 0;
    slides.forEach((s) => {
      if (reduced) {
        s.querySelectorAll('[data-count]').forEach((el) => {
          if (el.dataset.wrFinal != null) el.textContent = el.dataset.wrFinal;
        });
      }
    });
    if (slides[idx]) {
      cancelCounts();
      runCounts(slides[idx]);
      const done = slides[idx].dataset.wrDone === 'true';
      waiting = slides[idx].dataset.wrWait === 'true' && !done && !reduced;
      deck.classList.toggle('is-waiting', !!waiting);
    }
    updateProgress();
    updateControls();
  }

  function frame(ts) {
    if (destroyed) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.max(0, Math.min(100, ts - lastTs));
    lastTs = ts;
    if (idx >= 0) {
      const autoOn = !reduced && !manualPaused && !holding && !hidden && !atEnd && !waiting;
      if (autoOn) {
        elapsed += dt;
        const dur = durations[idx] || 8000;
        if (elapsed >= dur) {
          elapsed = dur;
          go(idx + 1, 1);
        }
      }
      updateProgress();
    }
    rafId = requestAnimationFrame(frame);
  }

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onVisibility);
  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointercancel', onPointerCancel);
  if (reduceQuery) {
    if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onMotionChange);
    else if (reduceQuery.addListener) reduceQuery.addListener(onMotionChange);
  }

  go(0, 1, true);
  lastTs = 0;
  rafId = requestAnimationFrame(frame);
  if (document.activeElement === document.body || document.activeElement === document.getElementById('main')) {
    try { root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      cancelAnimationFrame(rafId);
      cancelCounts();
      if (holdTimer) clearTimeout(holdTimer);
      root.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerCancel);
      if (reduceQuery) {
        if (reduceQuery.removeEventListener) reduceQuery.removeEventListener('change', onMotionChange);
        else if (reduceQuery.removeListener) reduceQuery.removeListener(onMotionChange);
      }
      slides.forEach((s) => { if (s._wrLeaveTimer) clearTimeout(s._wrLeaveTimer); });
    },
  };
}
