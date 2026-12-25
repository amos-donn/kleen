// First-paint engine data: the area profile only. The rest of the engine data
// (routing, model energy, US state outlines) loads with the Results route.
let profilePromise = null;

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
    profilePromise = fetch(new URL('data/area-profile.json', document.baseURI))
      .then((res) => {
        if (!res.ok) throw new Error(`Could not load data/area-profile.json (${res.status})`);
        return res.json();
      })
      .then(normalizeProfile)
      .catch((err) => {
        profilePromise = null;
        throw err;
      });
  }
  return profilePromise;
}
