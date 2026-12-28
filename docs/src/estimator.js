// Kleen estimate engine. Plain ES module, no server, no Node APIs, no dependencies.
// It runs in a browser and in Node. Data comes from the three JSON files in /data.
//
// Chain (KLEEN-PLAN.md):
//   IT energy    = input tokens x input Wh/token + output tokens x output Wh/token
//   Total energy = IT energy x PUE
//   Direct water = IT energy x WUE            (litres per kWh, reported in mL)
//   Indirect water = total energy x grid water intensity
//   CO2          = total energy x grid carbon intensity
// A model row with basis "facility" already includes PUE and a training share
// (Greenpixie), so IT energy is derived as total energy / PUE.

import { CONFIDENCE_LABEL, RANGE_MULTIPLIERS } from './constants.js';

const CONF_RANK = { low: 0, medium: 1, high: 2 };
const CONF_ORDER = ['low', 'medium', 'high'];

function lowestConfidence(...levels) {
  let out = 'high';
  for (const c of levels) {
    if (c && CONF_RANK[c] < CONF_RANK[out]) out = c;
  }
  return out;
}

function rng(low, mid, high) {
  return { low, mid, high };
}

function scale(obj, k) {
  return { low: obj.low * k, mid: obj.mid * k, high: obj.high * k };
}

function sumRanges(list) {
  const out = rng(0, 0, 0);
  for (const r of list) {
    out.low += r.low;
    out.mid += r.mid;
    out.high += r.high;
  }
  return out;
}

function num(v, name) {
  if (typeof v !== 'number' || !Number.isFinite(v) || v < 0) {
    throw new TypeError(`${name} must be a non-negative number`);
  }
  return v;
}

// area-profile.json stores each area as a compact array; areaColumns lists the
// field name for each position. Expand rows to objects before use. Object rows
// are also accepted, so a pretty-printed profile works the same way.
function normalizeProfile(profile) {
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

export function createEngine(input) {
  const areaProfile = normalizeProfile(input && input.areaProfile);
  const { routingMap, modelEnergy } = input || {};
  if (!areaProfile || !Array.isArray(areaProfile.areas)) throw new TypeError('areaProfile.areas is required');
  if (!routingMap || !routingMap.providers) throw new TypeError('routingMap.providers is required');
  if (!modelEnergy || !Array.isArray(modelEnergy.models)) throw new TypeError('modelEnergy.models is required');

  const areas = new Map(areaProfile.areas.map((a) => [a.id, a]));
  const sources = areaProfile.sources || {};
  const fb = modelEnergy.fallbacks;
  const unc = RANGE_MULTIPLIERS;
  const models = modelEnergy.models;
  const genericModel = models.find((m) => m.id === 'generic') || models[models.length - 1];

  function matchModel(modelName) {
    const name = String(modelName || '');
    for (const m of models) {
      if (m.id === 'generic') continue;
      if (!new RegExp(m.match, 'i').test(name)) continue;
      if (m.exclude && new RegExp(m.exclude, 'i').test(name)) continue;
      return m;
    }
    return genericModel;
  }

  function providerAreas(providerName) {
    return (routingMap.providers[providerName] || routingMap.providers.unknown).areas;
  }

  // Pick model-level routes for a channel. provider: 'openai' | 'anthropic' |
  // 'google' | 'mistral' | 'openrouter' | another OpenRouter host | 'auto' | omitted.
  function pickModelRoutes(modelEntry, provider) {
    const familyRoute = routingMap.modelRouting.find((r) => r.family === modelEntry.family);
    const all = familyRoute ? familyRoute.routes : routingMap.defaultRoute;
    const p = String(provider || 'auto').toLowerCase();
    if (p === 'auto' || p === 'openrouter') {
      const or = all.filter((r) => r.mode === 'openrouter');
      return or.length ? or : all;
    }
    const direct = all.filter((r) => r.mode === 'direct' && r.provider.toLowerCase() === p);
    if (direct.length) return direct;
    const same = all.filter((r) => r.provider.toLowerCase() === p);
    if (same.length) return same;
    const or = all.filter((r) => r.mode === 'openrouter');
    return or.length ? or : all;
  }

  function resolveRoute(modelEntry, provider, forceAreas) {
    const notes = [];
    let entries = [];
    let routeConfidence = 'low';

    if (Array.isArray(forceAreas) && forceAreas.length) {
      const share = 1 / forceAreas.length;
      for (const areaId of forceAreas) {
        if (!areas.has(areaId)) throw new Error(`Unknown forced area: ${areaId}`);
        entries.push({ areaId, share, confidence: 'medium', routeConfidence: 'medium', routeSource: 'anchor' });
      }
      return { entries, routeConfidence: 'medium', notes: ['Route forced for validation: ' + forceAreas.join(', ')] };
    }

    const modelRoutes = pickModelRoutes(modelEntry, provider);
    for (const route of modelRoutes) {
      const pa = providerAreas(route.provider);
      const prov = routingMap.providers[route.provider] || routingMap.providers.unknown;
      for (const a of pa) {
        if (!areas.has(a.areaId)) throw new Error(`Route ${route.provider} points to unknown area ${a.areaId}`);
        entries.push({
          areaId: a.areaId,
          share: route.share * a.share,
          confidence: lowestConfidence(route.confidence, a.confidence, prov.confidence),
          routeConfidence: route.confidence,
          provider: route.provider,
          mode: route.mode || 'direct',
          routeSource: route.source || prov.source,
        });
      }
      routeConfidence = ['low', 'medium', 'high'].includes(route.confidence) && CONF_RANK[route.confidence] > CONF_RANK[routeConfidence]
        ? route.confidence : routeConfidence;
    }
    // merge duplicate area rows (e.g. same area reached through two providers)
    const merged = new Map();
    for (const e of entries) {
      if (merged.has(e.areaId)) {
        const m = merged.get(e.areaId);
        m.share += e.share;
        m.confidence = lowestConfidence(m.confidence, e.confidence);
      } else {
        merged.set(e.areaId, { ...e });
      }
    }
    return { entries: [...merged.values()], routeConfidence, notes };
  }

  function figureNotes(area, key, fig, notes) {
    if (!fig || typeof fig !== 'object') return;
    if (fig.proxy) notes.push(`${area.id}: ${key} is a proxy (${fig.proxy}).`);
    if (fig.note) notes.push(`${area.id}: ${key}: ${fig.note}`);
  }

  function areaFactors(area, notes) {
    figureNotes(area, 'pue', area.pue, notes);
    figureNotes(area, 'wue', area.wue, notes);
    figureNotes(area, 'gridCarbonIntensity', area.gridCarbonIntensity, notes);
    figureNotes(area, 'gridWaterIntensity', area.gridWaterIntensity, notes);
    let pue, pueLow, pueHigh, pueSrc, pueFallback = null;
    const op = (fb.operator && fb.operator[area.operator]) || {};
    if (area.pue) {
      pue = area.pue.value;
      pueLow = pue * unc.pue.low;
      pueHigh = pue * unc.pue.high;
      pueSrc = area.pue.source;
    } else if (op.pue) {
      pue = op.pue.value;
      pueLow = pue * unc.pue.low;
      pueHigh = pue * unc.pue.high;
      pueSrc = op.pue.source;
      pueFallback = 'operator fleet fallback';
      notes.push(`${area.id}: no site PUE; used operator fleet PUE ${pue} (${pueSrc}).`);
    } else {
      pue = fb.pue.value; pueLow = fb.pue.low; pueHigh = fb.pue.high; pueSrc = fb.pue.source;
      pueFallback = 'industry fallback';
      notes.push(`${area.id}: no published PUE; used industry fallback ${pue} (${pueSrc}).`);
    }

    let wue, wueLow, wueHigh, wueSrc, wueFallback = null;
    if (area.wue) {
      wue = area.wue.value;
      wueLow = wue * unc.wue.low;
      wueHigh = wue * unc.wue.high;
      wueSrc = area.wue.source;
    } else if (op.wue) {
      wue = op.wue.value;
      wueLow = wue * unc.wue.low;
      wueHigh = wue * unc.wue.high;
      wueSrc = op.wue.source;
      wueFallback = 'operator fleet fallback';
      notes.push(`${area.id}: no site WUE; used operator fleet WUE ${wue} L/kWh (${wueSrc}).`);
    } else {
      wue = fb.wue.value; wueLow = fb.wue.low; wueHigh = fb.wue.high; wueSrc = fb.wue.source;
      wueFallback = 'industry fallback';
      notes.push(`${area.id}: no published WUE; used industry fallback ${wue} L/kWh (${wueSrc}).`);
    }

    let ci, ciLow, ciHigh, ciSrc, ciFallback = null;
    if (area.gridCarbonIntensity) {
      ci = area.gridCarbonIntensity.value;
      ciLow = ci * unc.gridCarbonIntensity.low;
      ciHigh = ci * unc.gridCarbonIntensity.high;
      ciSrc = area.gridCarbonIntensity.source;
    } else {
      ci = fb.gridCarbonIntensity.value; ciLow = fb.gridCarbonIntensity.low; ciHigh = fb.gridCarbonIntensity.high;
      ciSrc = fb.gridCarbonIntensity.source;
      ciFallback = 'global fallback';
      notes.push(`${area.id}: no grid carbon value; used global fallback ${ci} g/kWh (${ciSrc}).`);
    }

    let gw, gwLow, gwHigh, gwSrc, gwFallback = null;
    if (area.gridWaterIntensity) {
      gw = area.gridWaterIntensity.value;
      gwLow = gw * unc.gridWaterIntensity.low;
      gwHigh = gw * unc.gridWaterIntensity.high;
      gwSrc = area.gridWaterIntensity.source;
    } else {
      gw = fb.gridWaterIntensity.value; gwLow = fb.gridWaterIntensity.low; gwHigh = fb.gridWaterIntensity.high;
      gwSrc = fb.gridWaterIntensity.source;
      gwFallback = 'global fallback';
      notes.push(`${area.id}: no grid water value; used global fallback ${gw} L/kWh (${gwSrc}).`);
    }

    return {
      pue: rng(pueLow, pue, pueHigh), pueSrc, pueFallback,
      wue: rng(wueLow, wue, wueHigh), wueSrc, wueFallback,
      ci: rng(ciLow, ci, ciHigh), ciSrc, ciFallback,
      gw: rng(gwLow, gw, gwHigh), gwSrc, gwFallback,
    };
  }

  function entryCalc(usage, options) {
    const input = num(usage.inputTokens ?? 0, 'inputTokens');
    const output = num(usage.outputTokens ?? 0, 'outputTokens');
    // Hard cap shared with the app, landing demo and API preview.
    if (input > 1e12 || output > 1e12) {
      throw new RangeError('Token counts cannot be more than 1,000,000,000,000 (10^12).');
    }
    const modelEntry = matchModel(usage.model);
    const notes = [];
    if (modelEntry.id === 'generic') notes.push(`Model "${usage.model}" is not in the table; used the generic fallback row.`);

    // Optional custom energy rate for an unknown model: Wh per 1,000 input and
    // output tokens. It replaces only the energy rate; routing stays generic.
    const ce = usage.customEnergy;
    const hasCustom = !!(ce && Number.isFinite(ce.inputWhPer1k) && Number.isFinite(ce.outputWhPer1k) && ce.inputWhPer1k >= 0 && ce.outputWhPer1k >= 0);
    const energyRate = hasCustom
      ? { inputWh: ce.inputWhPer1k / 1000, outputWh: ce.outputWhPer1k / 1000 }
      : modelEntry.energyPerToken;
    if (hasCustom) notes.push(`Custom energy rate used: ${ce.inputWhPer1k} Wh per 1k input tokens, ${ce.outputWhPer1k} Wh per 1k output tokens.`);

    const forceAreas = options.forceAreas;
    const route = resolveRoute(modelEntry, usage.provider, forceAreas);
    notes.push(...route.notes);

    const basis = modelEntry.energyPerToken.basis;
    const range = [RANGE_MULTIPLIERS.modelEnergy.low, RANGE_MULTIPLIERS.modelEnergy.high];
    const baseWh = input * energyRate.inputWh + output * energyRate.outputWh;
    const baseR = rng(baseWh * range[0], baseWh, baseWh * range[1]);

    const perArea = [];
    const factorSources = new Set();
    const sourceRoles = {
      modelEnergy: [...(modelEntry.sources || [])],
      pue: [], wue: [], gridCarbon: [], gridWater: [],
    };
    const fallbacks = [];
    const addRole = (role, sid) => {
      if (sid && !sourceRoles[role].includes(sid)) sourceRoles[role].push(sid);
    };
    const addFallback = (field, source, kind) => {
      if (!fallbacks.some((x) => x.field === field && x.source === source && x.kind === kind)) fallbacks.push({ field, source, kind });
    };
    if (modelEntry.id === 'generic') addFallback('Model energy', (modelEntry.sources && modelEntry.sources[0]) || '', 'generic fallback row');
    if (hasCustom) addFallback('Model energy', '', 'custom energy rate');
    for (const r of route.entries) {
      const area = areas.get(r.areaId);
      const f = areaFactors(area, notes);
      factorSources.add(f.pueSrc); factorSources.add(f.wueSrc); factorSources.add(f.ciSrc); factorSources.add(f.gwSrc);
      addRole('pue', f.pueSrc); addRole('wue', f.wueSrc); addRole('gridCarbon', f.ciSrc); addRole('gridWater', f.gwSrc);
      if (f.pueFallback) addFallback('PUE', f.pueSrc, f.pueFallback);
      if (f.wueFallback) addFallback('WUE', f.wueSrc, f.wueFallback);
      if (f.ciFallback) addFallback('Grid carbon', f.ciSrc, f.ciFallback);
      if (f.gwFallback) addFallback('Grid water', f.gwSrc, f.gwFallback);
      let it, total;
      if (basis === 'facility') {
        total = { ...baseR };
        it = rng(total.low / f.pue.low, total.mid / f.pue.mid, total.high / f.pue.high);
      } else {
        it = { ...baseR };
        total = rng(it.low * f.pue.low, it.mid * f.pue.mid, it.high * f.pue.high);
      }
      const direct = rng(it.low * f.wue.low, it.mid * f.wue.mid, it.high * f.wue.high);
      const indirect = rng(total.low * f.gw.low, total.mid * f.gw.mid, total.high * f.gw.high);
      // Wh x g/kWh x 0.001 = g CO2e
      const co2 = rng(total.low * f.ci.low / 1000, total.mid * f.ci.mid / 1000, total.high * f.ci.high / 1000);
      perArea.push({
        route: r, area, factors: f,
        it, total, direct, indirect, co2,
        water: rng(direct.low + indirect.low, direct.mid + indirect.mid, direct.high + indirect.high),
      });
    }

    const shareSum = route.entries.reduce((s, r) => s + r.share, 0) || 1;
    const pick = (fn) => sumRanges(perArea.map((p) => scale(fn(p), p.route.share / shareSum)));
    let energyWh = pick((p) => p.total);
    let itEnergyWh = pick((p) => p.it);
    const directWaterMl = pick((p) => p.direct);
    let indirectWaterMl = pick((p) => p.indirect);
    let totalWaterMl = pick((p) => p.water);
    let co2G = pick((p) => p.co2);

    // Optional embodied / upstream line. Only models with a published lifecycle total have it.
    let embodied = null;
    const up = modelEntry.upstreamPerResponse;
    if (up) {
      const k = up.tokens > 0 ? (input + output) / up.tokens : 0;
      embodied = {
        co2G: rng(up.co2G * k * 0.7, up.co2G * k, up.co2G * k * 1.4),
        waterMl: rng(up.waterMl * k * 0.7, up.waterMl * k, up.waterMl * k * 1.4),
        source: modelEntry.sources && modelEntry.sources[0],
        note: up.note,
      };
      if (k === 0) notes.push('Embodied/upstream values scale with tokens; zero tokens gives zero.');
    }
    if (options.includeEmbodied) {
      if (embodied) {
        co2G = rng(co2G.low + embodied.co2G.low, co2G.mid + embodied.co2G.mid, co2G.high + embodied.co2G.high);
        totalWaterMl = rng(totalWaterMl.low + embodied.waterMl.low, totalWaterMl.mid + embodied.waterMl.mid, totalWaterMl.high + embodied.waterMl.high);
        notes.push('includeEmbodied: added the upstream/embodied line to co2G and totalWaterMl.');
      } else {
        notes.push('includeEmbodied requested, but this model has no published embodied value; nothing added.');
      }
    } else if (embodied) {
      notes.push('Embodied/upstream values are reported separately in "embodied" and are NOT in co2G or totalWaterMl. Pass includeEmbodied: true to add them.');
    }

    // Optional training share, only where the provider published one.
    let trainingWh = null;
    if (modelEntry.trainingShareWhPerQuery != null) {
      if (options.includeTraining) {
        trainingWh = modelEntry.trainingShareWhPerQuery;
        notes.push('includeTraining: ' + modelEntry.trainingNote + (modelEntry.trainingSource ? ' Source: ' + modelEntry.trainingSource + '.' : ''));
      }
    }
    if (modelEntry.includesTraining) {
      notes.push('This model row (Greenpixie) already includes data centre overhead and a training share in its per-token energy.');
    }

    const regions = perArea.map((p) => ({
      areaId: p.area.id,
      name: p.area.site,
      operator: p.area.operator,
      country: p.area.country,
      state: p.area.state || null,
      lat: p.area.lat,
      lon: p.area.lon,
      siteWater: p.area.siteWater || null,
      siteEnergy: p.area.siteEnergy || null,
      share: p.route.share / shareSum,
      provider: p.route.provider,
      mode: p.route.mode,
      confidence: p.route.confidence,
      energyWh: { mid: p.total.mid * p.route.share / shareSum },
      co2G: { mid: p.co2.mid * p.route.share / shareSum },
      totalWaterMl: { mid: p.water.mid * p.route.share / shareSum },
    })).sort((a, b) => b.share - a.share);

    const sourceIds = new Set(modelEntry.sources || []);
    if (route.entries[0] && route.entries[0].routeSource && sources[route.entries[0].routeSource]) sourceIds.add(route.entries[0].routeSource);
    for (const s of factorSources) if (s) sourceIds.add(s);

    const confidence = lowestConfidence(modelEntry.confidence, routeConfidenceToOverall(route, perArea));

    return {
      date: usage.date ?? null,
      model: usage.model ?? modelEntry.id,
      modelId: modelEntry.id,
      family: modelEntry.family,
      routingRules: (routingMap.modelRouting.find((r) => r.family === modelEntry.family) || {}).routingRules || null,
      channel: usage.provider || 'auto',
      energyBasis: basis,
      confidence,
      energyWh,
      itEnergyWh,
      directWaterMl,
      indirectWaterMl,
      totalWaterMl,
      co2G,
      embodied,
      trainingWh,
      regions,
      sources: [...sourceIds],
      sourceRoles,
      fallbacks,
      notes,
    };
  }

  function routeConfidenceToOverall(route, perArea) {
    if (!perArea.length) return 'low';
    // overall route confidence: highest route confidence among selected routes, capped by the confidence of the share-weighted majority
    let c = 'low';
    for (const p of perArea) if (CONF_RANK[p.route.confidence] > CONF_RANK[c]) c = p.route.confidence;
    return c;
  }

  function estimateOne(usage, options = {}) {
    const opts = {
      includeEmbodied: options.includeEmbodied === true,
      includeTraining: options.includeTraining === true,
      // A usage row can carry its own forced area (model plus selected region).
      // No key or an empty list means the normal route for that row.
      forceAreas: Array.isArray(usage.forceAreas) ? usage.forceAreas : options.forceAreas,
    };
    return entryCalc(usage, opts);
  }

  function estimate(usageOrList, options = {}) {
    const list = Array.isArray(usageOrList) ? usageOrList : [usageOrList];
    if (!list.length) throw new TypeError('usage list is empty');
    const entries = list.map((u) => estimateOne(u, options));
    const totals = {
      energyWh: sumRanges(entries.map((e) => e.energyWh)),
      itEnergyWh: sumRanges(entries.map((e) => e.itEnergyWh)),
      directWaterMl: sumRanges(entries.map((e) => e.directWaterMl)),
      indirectWaterMl: sumRanges(entries.map((e) => e.indirectWaterMl)),
      totalWaterMl: sumRanges(entries.map((e) => e.totalWaterMl)),
      co2G: sumRanges(entries.map((e) => e.co2G)),
    };
    const emb = entries.map((e) => e.embodied).filter(Boolean);
    totals.embodied = emb.length
      ? { co2G: sumRanges(emb.map((e) => e.co2G)), waterMl: sumRanges(emb.map((e) => e.waterMl)) }
      : null;

    const regionMap = new Map();
    for (const e of entries) {
      for (const r of e.regions) {
        if (!regionMap.has(r.areaId)) {
          regionMap.set(r.areaId, { ...r, share: 0, energyWh: { mid: 0 }, co2G: { mid: 0 }, totalWaterMl: { mid: 0 } });
        }
        const agg = regionMap.get(r.areaId);
        agg.share += r.share / entries.length;
        agg.energyWh.mid += r.energyWh.mid;
        agg.co2G.mid += r.co2G.mid;
        agg.totalWaterMl.mid += r.totalWaterMl.mid;
        agg.confidence = lowestConfidence(agg.confidence, r.confidence);
      }
    }
    const regions = [...regionMap.values()].sort((a, b) => b.energyWh.mid - a.energyWh.mid);
    const confidenceGrade = entries.reduce((c, e) => lowestConfidence(c, e.confidence), 'high');
    const notes = [...new Set(entries.flatMap((e) => e.notes))];

    return { entries, totals, regions, confidence: CONFIDENCE_LABEL, confidenceGrade, notes };
  }

  // ---- Location resolution (deterministic, no network) ----
  const usStates = input && input.usStates && Array.isArray(input.usStates.states)
    ? input.usStates.states
    : (Array.isArray(input && input.usStates) ? input.usStates : null);

  const providersByArea = new Map();
  for (const [key, prov] of Object.entries(routingMap.providers)) {
    for (const a of prov.areas || []) {
      if (!providersByArea.has(a.areaId)) providersByArea.set(a.areaId, []);
      providersByArea.get(a.areaId).push({
        provider: key,
        label: prov.label || key,
        share: a.share,
        confidence: prov.confidence || 'low',
      });
    }
  }
  for (const list of providersByArea.values()) list.sort((a, b) => b.share - a.share || a.provider.localeCompare(b.provider));

  function checkCoord(lat, lon) {
    const la = Number(lat), lo = Number(lon);
    if (!Number.isFinite(la) || !Number.isFinite(lo) || la < -90 || la > 90 || lo < -180 || lo > 180) {
      throw new TypeError('lat and lon must be valid coordinates (lat -90..90, lon -180..180)');
    }
    return { lat: la, lon: lo };
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371.0088;
    const toRad = (d) => d * Math.PI / 180;
    const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  const regionGeo = input && input.regionGeo && input.regionGeo.regions ? input.regionGeo.regions : null;

  // True when the point lies inside one of the covered region outlines.
  // Natural Earth rings are flat [lon, lat, ...] arrays; even-odd handles holes.
  function coveredRegionAt(lat, lon) {
    if (!regionGeo) return null;
    for (const [code, entry] of Object.entries(regionGeo)) {
      let inside = false;
      for (const ring of (entry && entry.p) || []) {
        if (!Array.isArray(ring) || ring.length < 8) continue;
        for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
          const xi = Number(ring[i]), yi = Number(ring[i + 1]);
          const xj = Number(ring[j]), yj = Number(ring[j + 1]);
          if (!Number.isFinite(xi) || !Number.isFinite(yi) || !Number.isFinite(xj) || !Number.isFinite(yj)) continue;
          if (((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)) inside = !inside;
        }
      }
      if (inside) return { code, name: (entry && entry.n) || code };
    }
    return null;
  }

  function stateFromPolygons(lat, lon) {
    if (!usStates) return null;
    for (const entry of usStates) {
      if (!Array.isArray(entry)) continue;
      const [code, name, polys] = entry;
      for (const poly of polys || []) {
        let inside = false;
        for (const ring of poly || []) {
          for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
            const hit = ((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi);
            if (hit) inside = !inside;
          }
        }
        if (inside) return { code, name };
      }
    }
    return null;
  }

  function stateNameFromCode(code) {
    if (!usStates) return null;
    const hit = usStates.find((e) => Array.isArray(e) && e[0] === code);
    return hit ? hit[1] : null;
  }

  function resolveLocation(query = {}) {
    const { lat, lon } = checkCoord(query.lat, query.lon);
    const limit = Number.isFinite(query.limit) && query.limit > 0 ? Math.floor(query.limit) : 5;
    const located = [];
    for (const a of areas.values()) {
      if (a.kind === 'anchor' || typeof a.lat !== 'number' || typeof a.lon !== 'number') continue;
      located.push({ area: a, distanceKm: haversineKm(lat, lon, a.lat, a.lon) });
    }
    located.sort((x, y) => x.distanceKm - y.distanceKm || x.area.id.localeCompare(y.area.id));
    const nearest = located.slice(0, limit).map(({ area, distanceKm }) => ({
      areaId: area.id,
      site: area.site,
      operator: area.operator,
      region: area.cloudRegion || area.site,
      cloudRegion: area.cloudRegion || null,
      country: area.country,
      countryCode: area.countryCode,
      state: area.state || null,
      lat: area.lat,
      lon: area.lon,
      distanceKm: Math.round(distanceKm * 10) / 10,
      confidence: area.confidence,
      providers: (providersByArea.get(area.id) || []).map((p) => ({ ...p })),
      siteWater: area.siteWater || null,
      siteEnergy: area.siteEnergy || null,
    }));

    const usState = stateFromPolygons(lat, lon);
    const inside = coveredRegionAt(lat, lon);
    let userRegion;
    if (usState) {
      userRegion = {
        country: 'United States', countryCode: 'US', state: usState.name, stateCode: usState.code,
        method: 'point-in-polygon (simplified US state outlines)', confidence: 'medium',
      };
    } else if (inside) {
      userRegion = {
        country: inside.name, countryCode: inside.code, state: null, stateCode: null,
        method: 'point-in-polygon (covered region outlines)', confidence: 'medium',
      };
    } else if (located.length && !regionGeo) {
      const a = located[0].area;
      const isUS = a.countryCode === 'US';
      userRegion = {
        country: a.country, countryCode: a.countryCode,
        state: isUS ? (stateNameFromCode(a.state) || a.state || null) : (isUS ? (a.state || null) : null),
        stateCode: isUS ? (a.state || null) : null,
        method: 'nearest data center country (no covered region outlines)', confidence: 'low',
      };
    } else {
      userRegion = null;
    }
    return {
      query: { lat, lon }, userRegion, covered: !!userRegion,
      coveredRegion: inside || (usState ? { code: 'US', name: 'United States' } : null),
      nearest, nearestRegion: nearest[0] || null,
    };
  }

  function resolveProviderLocation(query = {}) {
    const { lat, lon } = checkCoord(query.lat, query.lon);
    const requested = query.provider ? String(query.provider).toLowerCase() : null;
    const modelName = query.model ? String(query.model) : null;
    const modelEntry = modelName ? matchModel(modelName) : null;
    const familyRoute = modelEntry ? routingMap.modelRouting.find((r) => r.family === modelEntry.family) : null;

    const nearestForProvider = (key) => {
      const prov = routingMap.providers[key];
      if (!prov) throw new Error(`Unknown provider: ${key}`);
      const cands = [];
      for (const a of prov.areas || []) {
        const area = areas.get(a.areaId);
        if (!area || typeof area.lat !== 'number' || typeof area.lon !== 'number') continue;
        cands.push({ area, share: a.share, distanceKm: haversineKm(lat, lon, area.lat, area.lon) });
      }
      if (!cands.length) throw new Error(`Provider ${key} has no located areas`);
      cands.sort((x, y) => x.distanceKm - y.distanceKm || y.share - x.share || x.area.id.localeCompare(y.area.id));
      const countries = new Set(prov.areas.map((a) => (areas.get(a.areaId) || {}).countryCode).filter(Boolean));
      const sameCountry = countries.size === 1;
      const first = cands[0];
      const pack = (c) => ({
        areaId: c.area.id, site: c.area.site, operator: c.area.operator,
        region: c.area.cloudRegion || c.area.site, cloudRegion: c.area.cloudRegion || null,
        country: c.area.country, countryCode: c.area.countryCode, state: c.area.state || null,
        lat: c.area.lat, lon: c.area.lon, distanceKm: Math.round(c.distanceKm * 10) / 10,
        share: c.share, confidence: lowestConfidence(prov.confidence || 'low', c.area.confidence),
      });
      const only = sameCountry ? [...countries][0] : null;
      return {
        provider: key, providerLabel: prov.label || key, providerConfidence: prov.confidence || 'low',
        routingScope: sameCountry ? 'country' : 'multi-site',
        onlyCountry: only ? { countryCode: only, country: first.area.country } : null,
        likely: pack(first),
        alternatives: cands.slice(1, 4).map(pack),
        areaCount: prov.areas.length,
      };
    };

    let effective = requested;
    if (!effective || effective === 'auto') {
      if (modelEntry && familyRoute) {
        const directRoutes = familyRoute.routes.filter((r) => r.mode === 'direct');
        effective = directRoutes.length ? directRoutes[0].provider : 'openrouter';
      } else {
        effective = 'openrouter';
      }
    }

    let result;
    if (effective === 'openrouter') {
      const routes = familyRoute ? familyRoute.routes.filter((r) => r.mode === 'openrouter') : routingMap.defaultRoute;
      const useRoutes = routes.length ? routes : routingMap.defaultRoute;
      const hosts = useRoutes.map((r) => {
        const base = nearestForProvider(r.provider);
        return { ...base, provider: r.provider, providerLabel: base.providerLabel, routeShare: r.share, routeSource: r.source || null };
      }).sort((x, y) => x.likely.distanceKm - y.likely.distanceKm || y.routeShare - x.routeShare || x.provider.localeCompare(y.provider));
      result = {
        provider: 'openrouter', providerLabel: 'OpenRouter', model: modelName, modelFamily: modelEntry ? modelEntry.family : null,
        routingScope: 'multi-host',
        rule: 'OpenRouter picks a host per request by price, speed, reliability and rate limits. Regional domains us.openrouter.ai and eu.openrouter.ai restrict hosts to that region and fail closed.',
        likely: hosts[0] ? hosts[0].likely : null,
        likelyHost: hosts[0] ? hosts[0].provider : null,
        hosts,
        confidence: 'low',
        notes: ['Host list and shares are assumed proxies; the actual host can change each request.'],
      };
    } else {
      const base = nearestForProvider(effective);
      const countryOnly = base.routingScope === 'country';
      result = {
        ...base,
        model: modelName,
        modelFamily: modelEntry ? modelEntry.family : null,
        rule: countryOnly
          ? `This provider routes only within ${base.onlyCountry.country} (${base.onlyCountry.countryCode}); the nearest provider site is ${base.likely.site}.`
          : `This provider uses ${base.areaCount} mapped sites or regions; the nearest to this point is ${base.likely.site}. The provider does not publish per-request region selection.`,
        confidence: base.likely.confidence,
        notes: countryOnly
          ? ['All mapped areas for this provider are in one country.']
          : ['Likely region is the nearest site this provider uses. It is deterministic and not a measured request route.'],
      };
    }
    result.query = { lat, lon };
    result.routingRules = familyRoute && familyRoute.routingRules ? familyRoute.routingRules : null;
    return result;
  }

  return {
    estimate,
    estimateOne,
    matchModel,
    resolveLocation,
    resolveProviderLocation,
    listAreas: () => [...areas.values()],
    getArea: (id) => areas.get(id),
    sources,
    meta: {
      profile: areaProfile.meta,
      modelEnergy: modelEnergy.meta,
      routing: routingMap.meta,
      anchors: modelEnergy.anchors,
      publishedTaskValues: modelEnergy.publishedTaskValues,
    },
  };
}

// Standalone exports. Pass the same data as createEngine, plus usStates:
//   resolveLocation({ lat, lon }, { areaProfile, routingMap, modelEnergy, usStates })
//   resolveProviderLocation({ lat, lon, provider, model }, { areaProfile, routingMap, modelEnergy, usStates })
export function resolveLocation(query, data) {
  return createEngine(data).resolveLocation(query);
}

export function resolveProviderLocation(query, data) {
  return createEngine(data).resolveProviderLocation(query);
}

export default createEngine;
