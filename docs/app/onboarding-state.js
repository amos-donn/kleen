// Kleen onboarding state: storage, saved profile, options and shared tour state.
import { safeRemove, safeSet } from '../src/storage-safe.js';
import { MAP_FILES } from './map-geometry.js';

export const ONBOARDING_DONE_KEY = 'kleen.onboarding.done.v1'

export const PENDING_KEY = 'kleen.onboarding.pending.v1'

const PROFILE_KEY = 'kleen.onboarding.profile.v1'

export const MAP_URL = new URL(`../${MAP_FILES['wide-50m']}`, import.meta.url).href

export const TEAM_OPTIONS = [
  { value: '1', label: 'Just me', hint: 'One account.' },
  { value: '2-10', label: '2 to 10', hint: 'Invites on Business.' },
  { value: '11-50', label: '11 to 50', hint: 'Team seats on Business.' },
  { value: '51-200', label: '51 to 200', hint: 'Roles on Business.' },
  { value: '201+', label: '201+', hint: 'Custom seats on Enterprise.' },
]

export const REGION_OPTIONS = [
  { id: 'us-east', label: 'US East', areaId: 'aws-us-east-1', site: 'N. Virginia (Ashburn)', operator: 'Amazon Web Services', country: 'United States', countryCode: 'US', cloudRegion: 'us-east-1', lat: 39.04, lon: -77.49 },
  { id: 'us-west', label: 'US West', areaId: 'aws-us-west-2', site: 'Oregon (The Dalles)', operator: 'Amazon Web Services', country: 'United States', countryCode: 'US', cloudRegion: 'us-west-2', lat: 45.59, lon: -121.18 },
  { id: 'canada', label: 'Canada', areaId: 'aws-ca-central-1', site: 'Canada (Central, Montreal)', operator: 'Amazon Web Services', country: 'Canada', countryCode: 'CA', cloudRegion: 'ca-central-1', lat: 45.5, lon: -73.57 },
  { id: 'uk', label: 'United Kingdom', areaId: 'aws-eu-west-2', site: 'London', operator: 'Amazon Web Services', country: 'United Kingdom', countryCode: 'GB', cloudRegion: 'eu-west-2', lat: 51.51, lon: -0.13 },
  { id: 'west-europe', label: 'Western Europe', areaId: 'ms-westeurope', site: 'Hollands Kroon / Amsterdam, NL', operator: 'Microsoft Azure', country: 'Netherlands', countryCode: 'NL', cloudRegion: 'West Europe', lat: 52.87, lon: 4.85 },
  { id: 'central-europe', label: 'Central Europe', areaId: 'aws-eu-central-1', site: 'Frankfurt', operator: 'Amazon Web Services', country: 'Germany', countryCode: 'DE', cloudRegion: 'eu-central-1', lat: 50.11, lon: 8.68 },
  { id: 'nordics', label: 'Nordics', areaId: 'aws-eu-north-1', site: 'Stockholm', operator: 'Amazon Web Services', country: 'Sweden', countryCode: 'SE', cloudRegion: 'eu-north-1', lat: 59.33, lon: 18.07 },
  { id: 'middle-east', label: 'Middle East', areaId: 'aws-me-central-1', site: 'UAE (Dubai)', operator: 'Amazon Web Services', country: 'United Arab Emirates', countryCode: 'AE', cloudRegion: 'me-central-1', lat: 25.2, lon: 55.27 },
  { id: 'india', label: 'India', areaId: 'aws-ap-south-1', site: 'Mumbai', operator: 'Amazon Web Services', country: 'India', countryCode: 'IN', cloudRegion: 'ap-south-1', lat: 19.08, lon: 72.88 },
  { id: 'singapore', label: 'Southeast Asia', areaId: 'aws-ap-southeast-1', site: 'Singapore', operator: 'Amazon Web Services', country: 'Singapore', countryCode: 'SG', cloudRegion: 'ap-southeast-1', lat: 1.35, lon: 103.82 },
  { id: 'japan', label: 'Japan', areaId: 'aws-ap-northeast-1', site: 'Tokyo', operator: 'Amazon Web Services', country: 'Japan', countryCode: 'JP', cloudRegion: 'ap-northeast-1', lat: 35.68, lon: 139.69 },
  { id: 'australia', label: 'Australia', areaId: 'aws-ap-southeast-2', site: 'Sydney', operator: 'Amazon Web Services', country: 'Australia', countryCode: 'AU', cloudRegion: 'ap-southeast-2', lat: -33.87, lon: 151.21 },
  { id: 'south-america', label: 'South America', areaId: 'aws-sa-east-1', site: 'Sao Paulo', operator: 'Amazon Web Services', country: 'Brazil', countryCode: 'BR', cloudRegion: 'sa-east-1', lat: -23.55, lon: -46.63 },
  { id: 'africa', label: 'Africa', areaId: 'aws-af-south-1', site: 'Cape Town', operator: 'Amazon Web Services', country: 'South Africa', countryCode: 'ZA', cloudRegion: 'af-south-1', lat: -33.92, lon: 18.42 },
]

export const KEY_META = {
  openai: { label: 'OpenAI admin key', placeholder: 'sk-admin-...' },
  anthropic: { label: 'Anthropic admin key', placeholder: 'sk-ant-admin...' },
  openrouter: { label: 'OpenRouter management key', placeholder: 'sk-or-v1-...' },
}

export const INT_META = {
  slack: { label: 'Slack channel', placeholder: '#ai-usage', defaultTarget: '#ai-usage', hint: 'Saved in this browser.' },
  sheets: { label: 'Spreadsheet name', placeholder: 'Kleen usage', defaultTarget: 'Kleen usage', hint: 'Saved in this browser.' },
  webhook: { label: 'Endpoint URL', placeholder: 'https://example.com/kleen', defaultTarget: '', hint: 'https:// URL. Saved in this browser.' },
}

export const MAP_BOUNDS = { lonW: -180, lonE: 180, latN: 84, latS: -60 }

export const MAP_COLS = 120

export const MAP_ROWS = 36

export const MAP_W = 360

export const MAP_H = 144

export const STEP_COUNT = 4

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

export function writeLS(key, value) {
  return safeSet('local', key, JSON.stringify(value));
}

export function removeLS(key) {
  return safeRemove('local', key);
}

export function isOnboardingDone() {
  const v = readLS(ONBOARDING_DONE_KEY, null);
  return !!(v && typeof v === 'object' && v.done === true);
}

export function hasPending() {
  const p = readLS(PENDING_KEY, null);
  return !!(p && typeof p === 'object' && !isOnboardingDone());
}

export function loadProfile() {
  const p = readLS(PROFILE_KEY, null);
  return p && typeof p === 'object' ? p : {};
}

export function saveProfile(patch) {
  writeLS(PROFILE_KEY, { ...loadProfile(), ...patch });
}

export function teamHint(value) {
  const hit = TEAM_OPTIONS.find((o) => o.value === value);
  return hit ? hit.hint : TEAM_OPTIONS[0].hint;
}

export function teamLabel(value) {
  const hit = TEAM_OPTIONS.find((o) => o.value === value);
  return hit ? hit.label : 'Just me';
}

export function regionFromLocation(loc, areas) {
  if (!loc || typeof loc !== 'object') return null;
  const list = Array.isArray(areas) ? areas : [];
  const area = loc.area ? list.find((a) => a.id === loc.area) || null : null;
  const opt = area ? REGION_OPTIONS.find((o) => o.areaId === area.id) || null : null;
  if (area) {
    return {
      key: opt ? opt.id : 'saved',
      label: opt ? opt.label : (loc.place || area.site || 'Saved region'),
      areaId: area.id,
      site: area.site || loc.place || '',
      operator: area.operator || '',
      country: area.country || '',
      countryCode: loc.country || area.countryCode || '',
      cloudRegion: area.cloudRegion || '',
      lat: typeof loc.lat === 'number' ? loc.lat : (opt ? opt.lat : null),
      lon: typeof loc.lon === 'number' ? loc.lon : (opt ? opt.lon : null),
      source: loc.source || 'saved',
    };
  }
  if (typeof loc.lat === 'number' && typeof loc.lon === 'number') {
    let best = null;
    let bestD = Infinity;
    for (const o of REGION_OPTIONS) {
      const dLon = ((((o.lon - loc.lon + 540) % 360) - 180));
      const d = (o.lat - loc.lat) * (o.lat - loc.lat) + dLon * dLon;
      if (d < bestD) { bestD = d; best = o; }
    }
    return {
      key: 'map',
      label: (best && bestD < 9) ? best.label : (loc.place || 'Map point'),
      areaId: best ? best.areaId : '',
      site: loc.place || (best ? best.site : ''),
      operator: best ? best.operator : '',
      country: best ? best.country : '',
      countryCode: loc.country || (best ? best.countryCode : ''),
      cloudRegion: best ? best.cloudRegion : '',
      lat: loc.lat,
      lon: loc.lon,
      source: loc.source || 'pin',
    };
  }
  return null;
}

export const S = {
  ctx: null,
  open: false,
  tour: null,
  opener: null,
  mapLines: null,
  mapPromise: null,
  globalKeyHandler: null,
  themeListenerBound: false,
  lastNextAt: 0,
};
