// Map hit layer for the region explorer and the Analyze embed.
// Pass 29: one transparent target layer replaces the old marker circles and
// the Pass 28 44 px rectangles. The same projected shape geometry drives the
// tablet aim rule: inside a real shape, then nearest shape point within the
// target reach, then nearest centre. The target layer is aria-hidden; the
// visible land paths, markers and map size do not change.

export const HIT_TARGET_PX = 44.1;
// A 44 px target has a 22.05 px radius. Rule (b) reaches this far from the
// real shape edge; rule (c) uses the same 44 x 44 px target footprint.
export const HIT_REACH_PX = HIT_TARGET_PX / 2;
export const MARKER_RADIUS_SVG = 6;
export const MARKER_TARGET_HALF_SVG = 13;

export function isTabletWidth() {
  return !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(min-width: 521px) and (max-width: 899px)').matches);
}

function xmlEsc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function projectionFor(view) {
  const W = 1000;
  const H = Math.round(W * (view[1] - view[3]) / (view[2] - view[0]));
  const project = (lon, lat) => [
    Math.round((((lon - view[0]) / (view[2] - view[0])) * W) * 10) / 10,
    Math.round((((view[1] - lat) / (view[1] - view[3])) * H) * 10) / 10,
  ];
  return { W, H, project };
}

function polygonBBox(pts) {
  let x1 = Infinity, x2 = -Infinity, y1 = Infinity, y2 = -Infinity;
  for (const p of pts) {
    if (p[0] < x1) x1 = p[0];
    if (p[0] > x2) x2 = p[0];
    if (p[1] < y1) y1 = p[1];
    if (p[1] > y2) y2 = p[1];
  }
  return { x1, x2, y1, y2 };
}

function pointInPolygon(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], yi = pts[i][1];
    const xj = pts[j][0], yj = pts[j][1];
    if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}

function segmentDistSq(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0;
  if (t < 0) t = 0; else if (t > 1) t = 1;
  const qx = ax + t * dx, qy = ay + t * dy;
  return (px - qx) * (px - qx) + (py - qy) * (py - qy);
}

// Project every region once per view. Polygons match pathFor(): they use the
// same 0.1 user-unit rounding and skip the same tiny rings. Marker regions
// also include the visible 6-unit dot as part of their real shape.
export function buildRegionGeometry(geo, view) {
  const { W, H, project } = projectionFor(view);
  const shapes = {};
  const regions = (geo && geo.regions) || {};
  for (const code of Object.keys(regions)) {
    const entry = regions[code] || {};
    const polys = [];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const flat of entry.p || []) {
      if (!Array.isArray(flat) || flat.length < 8) continue;
      const pts = [];
      for (let i = 0; i + 1 < flat.length; i += 2) {
        const lon = Number(flat[i]), lat = Number(flat[i + 1]);
        if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
        const p = project(lon, lat);
        if (!Number.isFinite(p[0]) || !Number.isFinite(p[1])) continue;
        pts.push(p);
      }
      if (pts.length < 2) continue;
      const b = polygonBBox(pts);
      polys.push({ pts, ...b });
      if (b.x1 < minX) minX = b.x1; if (b.x2 > maxX) maxX = b.x2;
      if (b.y1 < minY) minY = b.y1; if (b.y2 > maxY) maxY = b.y2;
    }
    let marker = null;
    if (Array.isArray(entry.d) && entry.d.length >= 2) {
      const lon = Number(entry.d[0]), lat = Number(entry.d[1]);
      if (Number.isFinite(lon) && Number.isFinite(lat)) {
        const p = project(lon, lat);
        if (Number.isFinite(p[0]) && Number.isFinite(p[1])) {
          marker = { x: p[0], y: p[1] };
          minX = Math.min(minX, marker.x - MARKER_RADIUS_SVG);
          maxX = Math.max(maxX, marker.x + MARKER_RADIUS_SVG);
          minY = Math.min(minY, marker.y - MARKER_RADIUS_SVG);
          maxY = Math.max(maxY, marker.y + MARKER_RADIUS_SVG);
        }
      }
    }
    if (!Number.isFinite(minX) || !Number.isFinite(maxX)) continue;
    let center = null;
    if (marker) center = { x: marker.x, y: marker.y };
    else {
      let best = null;
      for (const p of polys) {
        const area = (p.x2 - p.x1) * (p.y2 - p.y1);
        if (!best || area > best.area) {
          best = { area, x: Math.round(((p.x1 + p.x2) / 2) * 10) / 10, y: Math.round(((p.y1 + p.y2) / 2) * 10) / 10 };
        }
      }
      if (best) center = { x: best.x, y: best.y };
    }
    if (!center) continue;
    shapes[code] = { code, polys, marker, center, minX, maxX, minY, maxY };
  }
  return { W, H, shapes };
}

function insideShape(x, y, sh) {
  if (sh.marker) {
    const dx = x - sh.marker.x, dy = y - sh.marker.y;
    if (dx * dx + dy * dy <= MARKER_RADIUS_SVG * MARKER_RADIUS_SVG) return true;
  }
  for (const p of sh.polys) {
    if (x < p.x1 || x > p.x2 || y < p.y1 || y > p.y2) continue;
    if (pointInPolygon(x, y, p.pts)) return true;
  }
  return false;
}

// Distance from an outside point to the shape edge (not the centre).
function boundaryDistSq(x, y, sh) {
  let best = Infinity;
  if (sh.marker) {
    const d = Math.hypot(x - sh.marker.x, y - sh.marker.y) - MARKER_RADIUS_SVG;
    if (d > 0) best = d * d;
    else return 0;
  }
  for (const p of sh.polys) {
    const dx = x < p.x1 ? p.x1 - x : x > p.x2 ? x - p.x2 : 0;
    const dy = y < p.y1 ? p.y1 - y : y > p.y2 ? y - p.y2 : 0;
    if (dx * dx + dy * dy >= best) continue;
    const pts = p.pts;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const d2 = segmentDistSq(x, y, pts[j][0], pts[j][1], pts[i][0], pts[i][1]);
      if (d2 < best) best = d2;
    }
  }
  return best;
}

function bboxDistSq(x, y, sh) {
  const dx = x < sh.minX ? sh.minX - x : x > sh.maxX ? x - sh.maxX : 0;
  const dy = y < sh.minY ? sh.minY - y : y > sh.maxY ? y - sh.maxY : 0;
  return dx * dx + dy * dy;
}

function centreDistSq(x, y, sh) {
  const dx = x - sh.center.x, dy = y - sh.center.y;
  return dx * dx + dy * dy;
}

function clientPointToSvg(svg, clientX, clientY) {
  const vb = svg.viewBox && svg.viewBox.baseVal;
  const vw = vb && vb.width ? vb.width : 1000;
  const vh = vb && vb.height ? vb.height : 396;
  try {
    const ctm = svg.getScreenCTM && svg.getScreenCTM();
    if (ctm && ctm.inverse) {
      let p = null;
      if (typeof DOMPoint === 'function') p = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
      else {
        const sp = svg.createSVGPoint();
        sp.x = clientX; sp.y = clientY;
        p = sp.matrixTransform(ctm.inverse());
      }
      const scale = Math.hypot(ctm.a, ctm.b) || 1;
      if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) return { x: p.x, y: p.y, scale };
    }
  } catch (e) { /* use the box fallback below */ }
  const r = svg.getBoundingClientRect();
  const scale = Math.min(r.width / vw, r.height / vh) || 1;
  const ox = r.left + (r.width - vw * scale) / 2;
  const oy = r.top + (r.height - vh * scale) / 2;
  return { x: (clientX - ox) / scale, y: (clientY - oy) / scale, scale };
}

// Pass 29 aim rule, in order:
//   (a) pointer inside a real region shape -> the closest-centre containing shape
//   (b) else nearest point on any shape, when that distance is within HIT_REACH_PX
//   (c) else nearest region centre whose 44 px target box contains the pointer
// Null means open water outside every target; callers keep the current region.
export function resolveHit(geometry, svg, clientX, clientY) {
  if (!geometry || !svg || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return null;
  const pt = clientPointToSvg(svg, clientX, clientY);
  if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y) || !(pt.scale > 0)) return null;
  const { x, y, scale } = pt;
  const codes = Object.keys(geometry.shapes);
  let insideBest = null;
  for (const code of codes) {
    const sh = geometry.shapes[code];
    if (!insideShape(x, y, sh)) continue;
    const d2 = centreDistSq(x, y, sh);
    if (!insideBest || d2 < insideBest.d2 || (d2 === insideBest.d2 && code < insideBest.code)) insideBest = { code, d2 };
  }
  if (insideBest) return { code: insideBest.code, reason: 'shape', distancePx: 0 };
  const reach = HIT_REACH_PX / scale;
  const reach2 = reach * reach;
  let nearBest = null;
  for (const code of codes) {
    const sh = geometry.shapes[code];
    if (bboxDistSq(x, y, sh) > reach2) continue;
    const d2 = boundaryDistSq(x, y, sh);
    if (d2 > reach2) continue;
    const c2 = centreDistSq(x, y, sh);
    if (!nearBest || d2 < nearBest.d2 || (d2 === nearBest.d2 && (c2 < nearBest.c2 || (c2 === nearBest.c2 && code < nearBest.code)))) {
      nearBest = { code, d2, c2 };
    }
  }
  if (nearBest) return { code: nearBest.code, reason: 'nearest-shape', distancePx: Math.sqrt(nearBest.d2) * scale };
  const half = HIT_TARGET_PX / 2;
  let centreBest = null;
  for (const code of codes) {
    const sh = geometry.shapes[code];
    const dx = (x - sh.center.x) * scale, dy = (y - sh.center.y) * scale;
    if (Math.abs(dx) > half || Math.abs(dy) > half) continue;
    const d2 = dx * dx + dy * dy;
    if (!centreBest || d2 < centreBest.d2 || (d2 === centreBest.d2 && code < centreBest.code)) centreBest = { code, d2 };
  }
  if (centreBest) return { code: centreBest.code, reason: 'nearest-centre', distancePx: Math.sqrt(centreBest.d2) };
  return null;
}

export function hitRegionAt(geometry, svg, clientX, clientY) {
  const hit = resolveHit(geometry, svg, clientX, clientY);
  return hit ? hit.code : null;
}

// One target layer for every map. At tablet width it carries all 40 regions so
// a tap within a 44 px target never falls through to a covered path. At other
// widths it carries only the marker regions (the old .rg-hit-top role), and
// normal region paths handle the rest. The group is aria-hidden.
export function hitLayerHtml(geometry, order, allRegions) {
  const targets = [];
  for (const code of order) {
    const sh = geometry.shapes[code];
    if (!sh || !sh.center) continue;
    const marker = !!sh.marker;
    if (!allRegions && !marker) continue;
    const cx = sh.center.x, cy = sh.center.y;
    if (marker && !allRegions) {
      // Phone/desktop marker target keeps the old r=13 circle exactly.
      targets.push(`<circle class="rg-hit-target is-marker" data-rg-hit="${xmlEsc(code)}" data-rg-cx="${cx}" data-rg-cy="${cy}" cx="${cx}" cy="${cy}" r="${MARKER_TARGET_HALF_SVG}"/>`);
    } else {
      const half = HIT_TARGET_PX * 1.4;
      targets.push(`<rect class="rg-hit-target${marker ? ' is-marker' : ''}" data-rg-hit="${xmlEsc(code)}" data-rg-cx="${cx}" data-rg-cy="${cy}" x="${(cx - half).toFixed(1)}" y="${(cy - half).toFixed(1)}" width="${(half * 2).toFixed(1)}" height="${(half * 2).toFixed(1)}"/>`);
    }
  }
  return targets.join('');
}

// Tablet: every target is HIT_TARGET_PX CSS px across, in viewBox user units
// scaled by the live SVG width. Elsewhere marker targets keep the old 13-unit
// radius (26 units across) so desktop and phone marker picking is unchanged.
export function layoutHitLayer(svg) {
  if (!svg) return;
  const targets = [...svg.querySelectorAll('.rg-hit-target')];
  if (!targets.length) return;
  const width = svg.getBoundingClientRect().width;
  const vb = svg.viewBox && svg.viewBox.baseVal;
  const vw = vb && vb.width ? vb.width : 1000;
  const hasRegionTargets = targets.some((t) => !t.classList.contains('is-marker'));
  const tablet = isTabletWidth() && !!(svg.closest && svg.closest('.rg-embed')) && hasRegionTargets;
  for (const r of targets) {
    const marker = r.classList.contains('is-marker');
    const cx = Number(r.dataset.rgCx), cy = Number(r.dataset.rgCy);
    if (!Number.isFinite(cx) || !Number.isFinite(cy)) continue;
    if (String(r.tagName).toLowerCase() === 'circle') {
      if (!marker) continue;
      if (tablet) {
        if (!(width > 0)) continue;
        r.setAttribute('r', ((HIT_TARGET_PX * vw) / (2 * width)).toFixed(3));
      } else {
        r.setAttribute('r', String(MARKER_TARGET_HALF_SVG));
      }
      continue;
    }
    let size;
    if (tablet) {
      if (!(width > 0)) continue;
      size = (HIT_TARGET_PX * vw) / width;
    } else if (marker) {
      size = MARKER_TARGET_HALF_SVG * 2;
    } else {
      continue;
    }
    r.setAttribute('x', (cx - size / 2).toFixed(tablet ? 3 : 1));
    r.setAttribute('y', (cy - size / 2).toFixed(tablet ? 3 : 1));
    r.setAttribute('width', size.toFixed(tablet ? 3 : 1));
    r.setAttribute('height', size.toFixed(tablet ? 3 : 1));
  }
}
