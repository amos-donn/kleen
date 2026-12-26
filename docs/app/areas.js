import { fetchJsonTimeout } from '../src/base.js';
// First-paint engine data: the area profile and the compact routing map (for
// model hosting lines in the picker and the estimate). Model energy and US
// state outlines load with the Results route.
let profilePromise = null;
let routingPromise = null;

// A host page that already loaded the engine data can pass it in, so the app
// engine uses the same in-memory copy instead of fetching the files again.
export function primeAreaData({ areaProfile, routingMap } = {}) {
  if (areaProfile && !profilePromise) profilePromise = Promise.resolve(normalizeProfile(areaProfile));
  if (routingMap && !routingPromise) routingPromise = Promise.resolve(routingMap);
}

export function normalizeProfile(profile) {
  if (!profile || !Array.isArray(profile.areas) || !Array.isArray(profile.areaColumns)) return profile;
  if (!profile.areas.some((r) => Array.isArray(r))) return profile;
  const cols = profile.areaColumns;
  return {
    ...profile,
    areas: profile.areas.map((row) => {
      if (!Array.isArray(row)) return row;
      const o = {};
      for (let i = 0; i < cols.length; i++) {
        if (row[i] !== null && row[i] !== undefined) o[cols[i]] = row[i];
      }
      return o;
    }),
  };
}

export function loadAreaProfile() {
  if (!profilePromise) {
    profilePromise = fetchJsonTimeout(new URL('data/area-profile.json', document.baseURI), {}, 8000)
      .then(normalizeProfile)
      .catch((err) => {
        profilePromise = null;
        throw err;
      });
  }
  return profilePromise;
}

export function loadRoutingMap() {
  if (!routingPromise) {
    routingPromise = fetchJsonTimeout(new URL('data/routing-map.json', document.baseURI), {}, 8000)
      .catch((err) => {
        routingPromise = null;
        throw err;
      });
  }
  return routingPromise;
}
