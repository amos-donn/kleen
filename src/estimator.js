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
  const unc = modelEnergy.uncertainty;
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

  function areaFactors(area, notes) {
    let pue, pueLow, pueHigh, pueSrc;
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
      notes.push(`${area.id}: no site PUE; used operator fleet PUE ${pue} (${pueSrc}).`);
    } else {
      pue = fb.pue.value; pueLow = fb.pue.low; pueHigh = fb.pue.high; pueSrc = fb.pue.source;
      notes.push(`${area.id}: no published PUE; used industry fallback ${pue} (${pueSrc}).`);
    }

    let wue, wueLow, wueHigh, wueSrc;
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
      notes.push(`${area.id}: no site WUE; used operator fleet WUE ${wue} L/kWh (${wueSrc}).`);
    } else {
      wue = fb.wue.value; wueLow = fb.wue.low; wueHigh = fb.wue.high; wueSrc = fb.wue.source;
      notes.push(`${area.id}: no published WUE; used industry fallback ${wue} L/kWh (${wueSrc}).`);
    }

    let ci, ciLow, ciHigh, ciSrc;
    if (area.gridCarbonIntensity) {
      ci = area.gridCarbonIntensity.value;
      ciLow = ci * unc.gridCarbonIntensity.low;
      ciHigh = ci * unc.gridCarbonIntensity.high;
      ciSrc = area.gridCarbonIntensity.source;
    } else {
      ci = fb.gridCarbonIntensity.value; ciLow = fb.gridCarbonIntensity.low; ciHigh = fb.gridCarbonIntensity.high;
      ciSrc = fb.gridCarbonIntensity.source;
      notes.push(`${area.id}: no grid carbon value; used global fallback ${ci} g/kWh (${ciSrc}).`);
    }

    let gw, gwLow, gwHigh, gwSrc;
    if (area.gridWaterIntensity) {
      gw = area.gridWaterIntensity.value;
      gwLow = gw * unc.gridWaterIntensity.low;
      gwHigh = gw * unc.gridWaterIntensity.high;
      gwSrc = area.gridWaterIntensity.source;
    } else {
      gw = fb.gridWaterIntensity.value; gwLow = fb.gridWaterIntensity.low; gwHigh = fb.gridWaterIntensity.high;
      gwSrc = fb.gridWaterIntensity.source;
      notes.push(`${area.id}: no grid water value; used global fallback ${gw} L/kWh (${gwSrc}).`);
    }

    return {
      pue: rng(pueLow, pue, pueHigh), pueSrc,
      wue: rng(wueLow, wue, wueHigh), wueSrc,
      ci: rng(ciLow, ci, ciHigh), ciSrc,
      gw: rng(gwLow, gw, gwHigh), gwSrc,
    };
  }

  function entryCalc(usage, options) {
    const input = num(usage.inputTokens ?? 0, 'inputTokens');
    const output = num(usage.outputTokens ?? 0, 'outputTokens');
    const modelEntry = matchModel(usage.model);
    const notes = [];
    if (modelEntry.id === 'generic') notes.push(`Model "${usage.model}" is not in the table; used the generic fallback row.`);

    const forceAreas = options.forceAreas;
    const route = resolveRoute(modelEntry, usage.provider, forceAreas);
    notes.push(...route.notes);

    const basis = modelEntry.energyPerToken.basis;
    const range = modelEntry.rangeMultiplier || [modelEnergy.rangeMultipliers.low, modelEnergy.rangeMultipliers.high];
    const baseWh = input * modelEntry.energyPerToken.inputWh + output * modelEntry.energyPerToken.outputWh;
    const baseR = rng(baseWh * range[0], baseWh, baseWh * range[1]);

    const perArea = [];
    const factorSources = new Set();
    for (const r of route.entries) {
      const area = areas.get(r.areaId);
      const f = areaFactors(area, notes);
      factorSources.add(f.pueSrc); factorSources.add(f.wueSrc); factorSources.add(f.ciSrc); factorSources.add(f.gwSrc);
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
        notes.push('includeTraining: ' + modelEntry.trainingNote);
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
      share: p.route.share / shareSum,
      provider: p.route.provider,
      mode: p.route.mode,
      confidence: p.route.confidence,
      energyWh: { mid: p.total.mid * p.route.share / shareSum },
      co2G: { mid: p.co2.mid * p.route.share / shareSum },
      totalWaterMl: { mid: p.water.mid * p.route.share / shareSum },
    })).sort((a, b) => b.share - a.share);

    const sourceIds = new Set(modelEntry.sources || []);
    if (route.entries[0] && route.entries[0].routeSource) sourceIds.add(route.entries[0].routeSource);
    for (const s of factorSources) if (s) sourceIds.add(s);

    const confidence = lowestConfidence(modelEntry.confidence, routeConfidenceToOverall(route, perArea));

    return {
      date: usage.date ?? null,
      model: usage.model ?? modelEntry.id,
      modelId: modelEntry.id,
      family: modelEntry.family,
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
      forceAreas: options.forceAreas,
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
    const confidence = entries.reduce((c, e) => lowestConfidence(c, e.confidence), 'high');
    const notes = [...new Set(entries.flatMap((e) => e.notes))];

    return { entries, totals, regions, confidence, notes };
  }

  return {
    estimate,
    estimateOne,
    matchModel,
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

export default createEngine;
