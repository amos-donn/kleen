import { CONFIDENCE_LABEL, RANGE_MULTIPLIERS } from '../src/constants.js';
import { addDays, esc, fmtPct, isValidISO, minISO, todayISO } from './format.js';
import { effectiveCustomRange } from './date-fields.js';
import { manualRowStatus } from './date-fields.js';
import { render } from './render.js';
import { engine } from './runtime.js';
import { saveLocation, state } from './store.js';

// ------------------------------------------------------------------ helpers
function lowerConf(a, b) {
  const rank = { low: 0, medium: 1, high: 2 };
  return rank[a] <= rank[b] ? a : b;
}

export function pill(kind, label, dot) {
  let mark = '';
  if (dot === 'half') {
    mark = '<svg width="9" height="9" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="3.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 .75a3.25 3.25 0 0 1 0 6.5z" fill="currentColor"/></svg>';
  } else if (dot === 'hollow') {
    mark = '<span class="dot hollow" aria-hidden="true"></span>';
  } else {
    mark = '<span class="dot fill" aria-hidden="true"></span>';
  }
  return `<span class="pill pill-${kind}">${mark}${esc(label)}</span>`;
}
export const measuredPill = () => pill('measured', 'Measured', 'fill');
export const tokenPill = (t) => (t.tokens.measured && t.tokens.entered)
  ? pill('optional', 'Entered + key', 'hollow')
  : t.tokens.measured ? measuredPill() : pill('optional', 'Entered by hand', 'hollow');
export const estimatedPill = () => pill('estimated', CONFIDENCE_LABEL, 'hollow');
export function confPill() {
  return pill('estimated', CONFIDENCE_LABEL, 'hollow');
}
export const gradeOf = (x) => x && (x.confidenceGrade || (['low', 'medium', 'high'].includes(x.confidence) ? x.confidence : 'medium'));
const xMul = (n) => `×${Number(n).toFixed(2)}`;
export const rangeMathText = (() => {
  const r = RANGE_MULTIPLIERS;
  return `Range arithmetic: mid × ${Number(r.modelEnergy.low).toFixed(2)} (low) or × ${Number(r.modelEnergy.high).toFixed(2)} (high) for model energy; then PUE ${xMul(r.pue.low)} to ${xMul(r.pue.high)}, WUE ${xMul(r.wue.low)} to ${xMul(r.wue.high)}, grid carbon ${xMul(r.gridCarbonIntensity.low)} to ${xMul(r.gridCarbonIntensity.high)}, grid water ${xMul(r.gridWaterIntensity.low)} to ${xMul(r.gridWaterIntensity.high)}.`;
})();

function earliestDay() {
  let min = null;
  for (const id of Object.keys(state.usage)) {
    const u = state.usage[id];
    for (const r of (u && u.rows) || []) if (r.day) min = minISO(min, r.day);
  }
  for (const m of state.manual) if (m.from && manualRowStatus(m).valid) min = minISO(min, m.from);
  return min;
}

export function periodRange() {
  const today = todayISO();
  const p = state.period;
  if (p.preset === 'all') {
    const from = earliestDay() || addDays(today, -29);
    return { from, to: today, all: true, preset: 'all' };
  }
  if (p.preset === 'custom') {
    const r = effectiveCustomRange(state, 'period', 'r-', today);
    return { from: r.from, to: r.to, preset: 'custom' };
  }
  const days = { '7d': 7, '30d': 30, '90d': 90, '365d': 365 }[p.preset] || 30;
  return { from: addDays(today, -(days - 1)), to: today, preset: p.preset };
}

export function wideFetchFrom() {
  const r = periodRange();
  const base = addDays(todayISO(), -364);
  const wf = isValidISO(r.from) && r.from < base ? r.from : base;
  return wf;
}

// ------------------------------------------------------------------ location helpers
export function hasCoords() {
  return typeof state.location.lat === 'number' && typeof state.location.lon === 'number';
}

function fmtNum(n) { return Number(n).toLocaleString('en-US'); }
export function fmtKm(km) { return `${Math.round(Number(km)).toLocaleString('en-US')} km`; }

export function userRegionLabel(res) {
  const ur = res && res.userRegion;
  if (!ur) return '';
  const s = [ur.state, ur.country].filter(Boolean).join(', ');
  return s;
}

// Format site water from the area profile (withdrawal and consumption where both exist).
export function siteWaterInfo(sw) {
  if (!sw) return null;
  let label = '';
  const unit = sw.unit || '';
  if (typeof sw.withdrawal === 'number') {
    label = `${fmtNum(sw.withdrawal)} ${unit}`.trim() + ' withdrawal';
    if (typeof sw.consumption === 'number') label += ` · ${fmtNum(sw.consumption)} ${unit} consumption`;
  } else if (typeof sw.withdrawalGalPerYear === 'number') {
    label = `${fmtNum(sw.withdrawalGalPerYear)} gal/yr`;
  } else if (typeof sw.withdrawalGalPerDay === 'number') {
    label = `${fmtNum(sw.withdrawalGalPerDay)} gal/day`;
  } else if (typeof sw.consumptionGalPerDay === 'number') {
    label = `${fmtNum(sw.consumptionGalPerDay)} gal/day consumption`;
  } else if (typeof sw.withdrawalM3PerDay === 'number') {
    label = `${fmtNum(sw.withdrawalM3PerDay)} m3/day`;
  } else if (typeof sw.maxM3PerDay === 'number') {
    label = `${fmtNum(sw.maxM3PerDay)} m3/day max`;
  } else if (typeof sw.consumption === 'number') {
    label = `${fmtNum(sw.consumption)} ${unit}`.trim();
  }
  if (!label) return null;
  const meta = [sw.year ? String(sw.year) : '', sw.source || ''].filter(Boolean).join(', ');
  return { label, meta, source: sw.source || null, title: sw.note || '' };
}

export function siteEnergyInfo(se) {
  if (!se || typeof se.mwh !== 'number') return null;
  const meta = [se.year ? String(se.year) : '', se.source || ''].filter(Boolean).join(', ');
  return { label: `${fmtNum(se.mwh)} MWh`, meta, source: se.source || null, title: '' };
}

// Small tag for a proxy or fallback figure, naming the row it came from.
function factorTagHtml(fig) {
  if (!fig) return '';
  const word = fig.kind === 'proxy' ? 'Proxy' : fig.kind === 'fallback' ? 'Fallback' : '';
  if (!word) return '';
  const from = fig.from ? ` <span class="from-name">${esc(fig.from)}</span>` : '';
  return ` <span class="pill pill-optional tag-pill">${word}</span>${from}`;
}

export function factorValueHtml(fig, unit = '') {
  if (!fig) return 'not published';
  const parts = [];
  if (fig.year) parts.push(esc(String(fig.year)));
  if (fig.sourceUrl) parts.push(`<a class="inline-link" href="${esc(fig.sourceUrl)}" target="_blank" rel="noopener noreferrer">source</a>`);
  else if (fig.source) parts.push(esc(fig.source));
  const meta = parts.length ? ` (${parts.join(', ')})` : '';
  return `${esc(fmtNum(fig.value))}${unit ? ' ' + esc(unit) : ''}${meta}${factorTagHtml(fig)}`;
}

// Compact provider-specific location answer from engine.resolveProviderLocation.
export function providerChainHtml() {
  const p = state.locProvider;
  if (!p) return '';
  const conf = p.confidence ? ' ' + confPill(p.confidence) : '';
  if (p.routingScope === 'country' && p.onlyCountry) {
    const site = p.likely ? ` Nearest provider site: ${esc(p.likely.site)} · ${esc(fmtKm(p.likely.distanceKm))}.` : '';
    return `<span class="pill pill-optional tag-pill">Country-only</span> Routes only within ${esc(p.onlyCountry.country)} (${esc(p.onlyCountry.countryCode)}).${site}${conf}`;
  }
  if (p.routingScope === 'multi-host') {
    const hosts = p.hosts || [];
    const top = hosts.slice(0, 2).map((h) => `${esc(h.provider)} ${fmtPct(h.routeShare)}`).join(', ');
    const site = p.likely ? `${esc(p.likely.site)}${p.likelyHost ? ` via ${esc(p.likelyHost)}` : ''}` : '—';
    return `${esc(p.providerLabel || 'OpenRouter')} · ${hosts.length} hosts · nearest ${site} · ${top}${hosts.length > 2 ? ` +${hosts.length - 2} more` : ''} (assumed shares)${conf}`;
  }
  if (p.likely) {
    return `${esc(p.providerLabel || p.provider)} likely: ${esc(p.likely.site)} · ${esc(p.likely.operator)} · ${esc(fmtKm(p.likely.distanceKm))}${conf}`;
  }
  return '';
}

export function placeText() {
  const loc = state.location;
  if (hasCoords()) {
    const res = state.locResolved;
    const ur = userRegionLabel(res);
    if (ur) return ur;
    if (loc.place) return loc.place;
    return `${loc.lat.toFixed(2)}, ${loc.lon.toFixed(2)}`;
  }
  if (loc.area) {
    const ar = state.areas.find((a) => a.id === loc.area);
    if (ar) return ar.site;
  }
  if (loc.country) return `${loc.country} (no area set)`;
  return '';
}

async function setCoordinateLocation(lat, lon, source, opts = {}) {
  const la = Math.round(lat * 1000) / 1000;
  const lo = Math.round(lon * 1000) / 1000;
  try {
    // engine.resolveLocation: nearest serving sites, user region (US state from outlines), providers per site
    const res = await engine.resolveLocation({ lat: la, lon: lo, limit: 5 });
    const n = res.nearest && res.nearest[0];
    const ur = res.userRegion;
    const covered = res.covered != null ? !!res.covered : !!(ur && ur.countryCode);
    state.locResolved = res;
    if (covered) {
      state.location = {
        country: (ur && ur.countryCode) || (n && n.countryCode) || '',
        area: n ? n.areaId : '',
        lat: la,
        lon: lo,
        source,
        place: userRegionLabel(res) || (n ? n.site : ''),
      };
      if (n) state.selectedCenter = n.areaId;
    } else {
      // A pin outside the covered regions has no data. Keep the pin only;
      // Results shows no estimate and one control to switch to the nearest region with data.
      state.location = { country: '', area: '', lat: la, lon: lo, source, place: `${la.toFixed(2)}, ${lo.toFixed(2)}` };
      state.selectedCenter = null;
    }
    state.geoMsg = '';
    state.locPromptDismissed = true;
    saveLocation();
  } catch (e) {
    state.geoMsg = 'Could not resolve that place. Try again.';
  }
  if (opts.render !== false) render({ keepFocus: opts.keepFocus !== false });
}

export function useMyLocation() {
  if (state.geoBusy) return;
  state.geoMsg = '';
  if (!navigator.geolocation) {
    state.geoMsg = 'This browser cannot get a location. Pick a country and area, or drop a pin on the map.';
    render({ keepFocus: true });
    return;
  }
  state.geoBusy = true;
  render({ keepFocus: true });
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.geoBusy = false;
      setCoordinateLocation(pos.coords.latitude, pos.coords.longitude, 'gps');
    },
    (err) => {
      state.geoBusy = false;
      state.geoMsg = err && err.code === 1
        ? 'Location permission was denied. Pick a country and area, or drop a pin on the map.'
        : 'Your browser could not get a location. Pick a country and area, or drop a pin on the map.';
      render({ keepFocus: true });
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
  );
}

export async function placeAtCoordinate(lat, lon) {
  await setCoordinateLocation(lat, lon, 'pin', { render: false });
  const n = state.locResolved && state.locResolved.nearest && state.locResolved.nearest[0];
  state.pinMode = false;
  state.pinDraft = null;
  if (n) state.selectedCenter = n.areaId;
  state.locPromptDismissed = true;
  saveLocation();
  render();
}

export function clearLocation() {
  state.location = { country: '', area: '', lat: null, lon: null, source: '', place: '' };
  state.locResolved = null;
  state.locProvider = null;
  state.geoMsg = '';
  state.pinDraft = null;
  state.pinMode = false;
  saveLocation();
  render({ keepFocus: true });
}

export function locationControls() {
  return `<div class="loc-actions">
      <button type="button" class="btn btn-secondary btn-sm" data-action="use-my-location" ${state.geoBusy ? 'aria-busy="true"' : ''}>${state.geoBusy ? 'Finding location…' : 'Use my location'}</button>
      ${(hasCoords() || state.location.country || state.location.area) ? `<button type="button" class="btn btn-secondary btn-sm" data-action="clear-location">Clear location</button>` : ''}
    </div>
    ${state.geoMsg ? `<p class="key-status error" role="alert">${esc(state.geoMsg)}</p>` : ''}
    ${resolvedBlock()}`;
}

export function resolvedBlock() {
  const loc = state.location;
  if (!hasCoords()) return '';
  const res = state.locResolved;
  const n = res && res.nearest && res.nearest[0];
  const ur = res && res.userRegion;
  const src = loc.source === 'gps' ? 'Browser location' : loc.source === 'pin' ? 'Map pin' : 'Coordinate';
  const rows = [];
  rows.push(`<div class="lr-line"><span class="lr-k">You</span><span class="lr-v">${esc(userRegionLabel(res) || loc.place || 'Placed point')} · ${esc(src)}${ur && ur.confidence ? ' ' + confPill(ur.confidence) : ''}</span></div>`);
  if (res && res.covered === false) {
    rows.push(`<div class="lr-line"><span class="lr-k">Estimate</span><span class="lr-v">No estimate for this location.</span></div>`);
  }
  if (n) {
    const nearLabel = res && res.covered === false ? 'Nearest region with data' : 'Nearest region';
    rows.push(`<div class="lr-line"><span class="lr-k">${nearLabel}</span><span class="lr-v">${esc(n.country)}</span></div>`);
    rows.push(`<div class="lr-line"><span class="lr-k">Data center</span><span class="lr-v">${esc(n.site)} · ${esc(n.operator)} ${confPill(n.confidence)}</span></div>`);
    rows.push(`<div class="lr-line"><span class="lr-k">Distance</span><span class="lr-v">${esc(fmtKm(n.distanceKm))}</span></div>`);
    if (n.providers && n.providers.length) {
      const labels = n.providers.map((p) => p.label || p.provider);
      const shown = labels.slice(0, 3).join(', ') + (labels.length > 3 ? ` +${labels.length - 3} more` : '');
      rows.push(`<div class="lr-line"><span class="lr-k">Provider routes</span><span class="lr-v" title="${esc(labels.join(', '))}">${esc(shown)}</span></div>`);
    }
  }
  const p = state.locProvider;
  if (p) {
    const scope = p.routingScope === 'country' ? ' <span class="pill pill-optional tag-pill">Country-only</span>' : '';
    rows.push(`<div class="lr-line"><span class="lr-k">Provider answer</span><span class="lr-v">${esc(p.providerLabel || p.provider || '')}${p.model ? ` · ${esc(p.model)}` : ''}${scope}${p.confidence ? ' ' + confPill(p.confidence) : ''}</span></div>`);
    if (p.routingScope === 'country' && p.onlyCountry) {
      rows.push(`<div class="lr-line"><span class="lr-k">Route rule</span><span class="lr-v">Routes only within ${esc(p.onlyCountry.country)} (${esc(p.onlyCountry.countryCode)}).${p.likely ? ` Nearest ${esc(p.likely.site)} · ${esc(fmtKm(p.likely.distanceKm))}.` : ''}</span></div>`);
    } else if (p.routingScope === 'multi-host') {
      const hs = (p.hosts || []);
      rows.push(`<div class="lr-line"><span class="lr-k">Likely host</span><span class="lr-v">${p.likely ? `${esc(p.likely.site)} · ${esc(p.likely.operator)} · ${esc(fmtKm(p.likely.distanceKm))}${p.likelyHost ? ` · via ${esc(p.likelyHost)}` : ''}` : '—'}</span></div>`);
      rows.push(`<div class="lr-line"><span class="lr-k">Hosts</span><span class="lr-v" title="${esc(hs.map((h) => `${h.provider} ${fmtPct(h.routeShare)}`).join(', '))}">${esc(hs.slice(0, 3).map((h) => `${h.provider} ${fmtPct(h.routeShare)}`).join(', ') + (hs.length > 3 ? ` +${hs.length - 3} more` : ''))} · assumed shares</span></div>`);
    } else if (p.likely) {
      rows.push(`<div class="lr-line"><span class="lr-k">Provider site</span><span class="lr-v">${esc(p.likely.site)} · ${esc(p.likely.operator)} · ${esc(fmtKm(p.likely.distanceKm))}</span></div>`);
    }
  }
  return `<div class="loc-resolved" role="status">
      ${rows.join('')}
    </div>`;
}
