# Kleen

This repository holds the Kleen site, data and estimate engine. The site is built from source in this repository and served from `docs/` at https://amos-donn.github.io/kleen/.

## Site build

`build-pages.mjs` and `build/` write `site/` and `docs/` from the raw sources in `site/`, `landing-src/`, `data/`, `src/` and the text inputs in `perf/`. `optimize-docs.mjs` bundles and optimizes the Pages output in `docs/`.

```sh
npm install
npm run browser   # once, to install Chromium for the route checks
npm test
npm run regression
```

`npm run regression` builds the site, compares every rendered HTML page with `tests/pages-baseline.json`, checks internal links and status codes, and loads each route in Chromium at 390 px. After an intended page change, update the baseline with `node check-regression.mjs --update`.

## Files

| Path | What it is |
| --- | --- |
| `data/area-profile.json` | The area profile. One row per data center site or cloud region. Each figure has a value, a year and a source id that points into `sources` (title, publisher, URL). **276 rows, 78 sources.** Rows are stored as compact arrays: `areaColumns` gives the field name for each position. The engine expands them to objects, so use `engine.listAreas()` or `getArea()` in UI code. |
| `data/model-energy.json` | Energy per token for each model family (input and output kept apart), model matching rules, published anchors, task values (TokWatt), fallbacks (including operator fleet PUE/WUE) and uncertainty multipliers. 19 model rows. |
| `data/routing-map.json` | Model family to provider routes, provider to areas with assumed traffic shares, routing rules (residency endpoints, tiers, platforms) and confidence labels. 26 providers, 12 model families. |
| `data/us-states.json` | Simplified US state outlines (tolerance 0.15 degrees) for deterministic state lookup in `resolveLocation`. Used only for location resolution. |
| `src/estimator.js` | The engine. Plain ES module, no dependencies, no Node APIs. Runs in a browser and in Node. Exports `createEngine`, `resolveLocation` and `resolveProviderLocation`. |
| `tests/anchors.test.mjs` | Checks the engine against the published anchors (OpenAI, Google, Mistral). |
| `tests/engine.test.mjs` | Checks the data files (sources, years, ids, shares) and engine behaviour. |
| `tests/location.test.mjs` | Checks `resolveLocation` and `resolveProviderLocation` for Tahoe, New York, London, Tokyo and Sydney, plus OpenRouter hosts and country-only providers. |
| `package.json` | Sets `"type": "module"`, the test script and the regression script. Development dependencies: esbuild and Playwright. |
| `build-pages.mjs` | Builds the public pages into `site/` and `docs/`. |
| `check-regression.mjs` | Regression net: baseline page hashes, link crawl and route checks in Chromium. |
| `tests/pages-baseline.json` | SHA-256 baseline for every rendered HTML page. |

## Run the tests

Needs Node 20 or newer. No install step.

```sh
node --test
# or
npm test
```

28 tests: the 18 original tests and 10 location resolution tests.

## Use the engine

```js
import { createEngine, resolveLocation, resolveProviderLocation } from './src/estimator.js';

const data = {
  areaProfile: await (await fetch('data/area-profile.json')).json(),
  routingMap: await (await fetch('data/routing-map.json')).json(),
  modelEnergy: await (await fetch('data/model-energy.json')).json(),
  usStates: await (await fetch('data/us-states.json')).json(), // optional, for US state lookup
};
const engine = createEngine(data);

// One model, one day. Input and output tokens stay apart.
const one = engine.estimateOne({
  model: 'gpt-5',
  provider: 'openai',          // 'openai' | 'anthropic' | 'google' | 'mistral' | 'openrouter' | another OpenRouter host | 'auto'
  inputTokens: 50,
  outputTokens: 400,
  date: '2026-12-01',
});

// Many rows (for example a month of usage by model and day).
const month = engine.estimate([
  { model: 'gpt-5', provider: 'openai', inputTokens: 5000, outputTokens: 40000, date: '2026-12-01' },
  { model: 'gemini-pro', provider: 'google', inputTokens: 2000, outputTokens: 15000, date: '2026-12-02' },
]);

one.energyWh;         // { low, mid, high } total facility energy in Wh
one.itEnergyWh;       // { low, mid, high } IT (server) energy in Wh
one.directWaterMl;    // { low, mid, high } on-site cooling water in mL
one.indirectWaterMl;  // { low, mid, high } water used to make the electricity in mL
one.totalWaterMl;     // { low, mid, high } direct + indirect (+ embodied if includeEmbodied)
one.co2G;             // { low, mid, high } grams CO2e
one.embodied;         // separate optional value, or null (currently only Mistral has a published lifecycle total)
one.trainingWh;       // separate optional value, or null (currently only OpenAI frontier)
one.routingRules;     // published rules for the model family (residency, tiers, platforms, sources), or null
one.regions;          // [{ areaId, name, operator, country, state, lat, lon, siteWater, siteEnergy, share, provider, mode, confidence, energyWh, co2G, totalWaterMl }]
one.confidence;       // 'low' | 'medium' | 'high'
one.notes;            // what fallbacks, proxies and notes were used, and why
one.sources;          // source ids used for this estimate

month.entries;        // per-row results
month.totals;         // summed low/mid/high for energyWh, itEnergyWh, directWaterMl, indirectWaterMl, totalWaterMl, co2G, embodied
month.regions;        // merged areas, sized by energy
month.confidence;
```

Options for `estimate` / `estimateOne`:

- `includeEmbodied: true` adds the separate embodied/upstream line into `co2G` and `totalWaterMl`. Default is `false`.
- `includeTraining: true` fills `trainingWh` where the provider published an amortized training figure (OpenAI 2.43 Wh per query). It is never added to inference totals. Default is `false`.
- `forceAreas: ['anchor-openai-us']` overrides the route for validation. Not for normal use.

### Location resolution

Both helpers are deterministic and make no network call. They are methods on the engine and also named exports. The named exports need the full data object shown above.

```js
// 1. Nearest serving data centers for a coordinate.
const near = engine.resolveLocation({ lat: 39.0968, lon: -120.0324, limit: 5 });
// or: resolveLocation({ lat, lon }, data)

near.query;        // { lat, lon }
near.userRegion;   // { country, countryCode, state, stateCode, method, confidence }
                   // Tahoe: United States / CA / California
                   // Non-US points: country from the nearest data center row
near.nearest;      // up to `limit` rows (default 5), sorted by distance
near.nearest[0];   // { areaId, site, operator, region, cloudRegion, country, countryCode, state,
                   //   lat, lon, distanceKm, confidence, providers, siteWater, siteEnergy }
near.nearest[0].providers; // [{ provider, label, share, confidence }] = provider routes that use this area
near.nearestRegion;        // same object as nearest[0], or null
```

Inputs for `resolveLocation`:

- `lat`, `lon` (numbers, required). Throws `TypeError` when they are not valid coordinates.
- `limit` (optional, default 5). Maximum number of nearest rows.
- `usStates` (optional, passed to `createEngine` or the data object). When present, a US coordinate is checked against simplified state outlines by point-in-polygon. Without it, `userRegion.state` is null and only the country is returned.

Rows with `kind: "anchor"` are left out because they are validation rows, not physical sites.

```js
// 2. A provider's likely region for a coordinate (provider or model).
const g = engine.resolveProviderLocation({ lat: 39.0968, lon: -120.0324, provider: 'google' });
// or: resolveProviderLocation({ lat, lon, provider, model }, data)

g.provider;        // 'google'
g.providerLabel;   // 'Google (Gemini API, AI Studio, Vertex)'
g.modelFamily;     // model family when `model` is given
g.routingScope;    // 'multi-site' | 'country' | 'multi-host'
g.onlyCountry;     // { countryCode, country } when every mapped area is in one country, else null
g.likely;          // { areaId, site, operator, region, country, countryCode, state, lat, lon, distanceKm, share, confidence }
g.alternatives;    // next 3 nearest areas this provider uses
g.rule;            // plain text rule, including "routes only within <country>" for country-only providers
g.confidence;      // lowest of provider confidence and area confidence
g.notes;           // assumptions
g.routingRules;    // published rules for the model family, or null
```

How the provider helper picks the region:

- If `provider` is given, use that provider's mapped areas. Pick the nearest area by great-circle distance; tie-break by share and id.
- If only `model` is given (or `provider: 'auto'`), use the first direct provider route for that model family. If the family has no direct route, use OpenRouter.
- If the provider maps only to one country (for example Mistral -> France, DeepSeek -> China), `routingScope` is `'country'`, `onlyCountry` gives the country, and `rule` says so.
- If `provider: 'openrouter'`, `hosts` lists every OpenRouter host that can serve the model family, each with its own nearest area, route share and confidence. `likely` is the nearest host area overall.
- The likely region is the nearest mapped site. Providers do not publish per-request region selection, so this is a deterministic geometric answer, not a measured route.

Examples checked by the tests:

| Point | `resolveLocation` user region | Nearest site | Google likely | OpenAI likely |
| --- | --- | --- | --- | --- |
| Tahoe (39.0968, -120.0324) | US, CA | Storey County, NV (~50 km) | Storey County, NV (US West) | West US 2, WA |
| New York (40.7128, -74.0060) | US, NY | Weehawken, NJ (~7 km) | Sterling, VA (US East) | East US, VA |
| London (51.5074, -0.1278) | GB | London rows (~0.3 km) | London, GB | West Europe, NL |
| Tokyo (35.6762, 139.6503) | JP | Tokyo rows (~4 km) | Inzai, JP | Japan East, JP |
| Sydney (-33.8688, 151.2093) | AU | Sydney rows (~0.1 km) | Sydney, AU | Singapore (nearest OpenAI region) |

Mistral from New York returns `routingScope: 'country'`, `onlyCountry: { countryCode: 'FR', country: 'France' }`. OpenRouter for `deepseek-chat` returns all DeepSeek host families with assumed shares.

## The chain

For each area in the route, weighted by its share:

- IT energy = input tokens x input Wh/token + output tokens x output Wh/token
- Total energy = IT energy x PUE
- Direct water (mL) = IT energy (Wh) x WUE (L/kWh)  *(unit identity: 0.001 kWh x 1 L/kWh = 1 mL)*
- Indirect water (mL) = total energy (Wh) x grid water intensity (L/kWh)
- CO2 (g) = total energy (Wh) x grid carbon intensity (g/kWh) / 1000
- Ranges: low/high come from the model energy range, operator/site PUE, WUE, grid carbon and grid water multipliers. A weighted sum of per-area lows/highs is reported, so the range is wide by design.

Model rows with `basis: "facility"` (Greenpixie's GPT-6 Luna and Astra rows) already include data center overhead and a training share. The engine treats that energy as total facility energy and derives IT energy as total / PUE.

## Anchor results (the numbers the tests check)

Short-chat fixture: 400 output + 50 input tokens (Mistral: 350 output + 50 input = 400 tokens).

| Anchor | Published | Engine mid | In range? |
| --- | --- | --- | --- |
| OpenAI energy | 0.33 Wh | 0.3317 Wh | yes (0.177-0.627) |
| OpenAI on-site water | 0.002 mL | 0.0020 mL | yes |
| OpenAI indirect water | 0.91 mL | 0.9148 mL | yes |
| OpenAI CO2 (US grid) | 0.15 g | 0.1508 g | yes |
| Google energy | 0.24 Wh | 0.2406 Wh | yes |
| Google on-site water | 0.26 mL | 0.2539 mL | yes (-2.4%) |
| Google CO2 | 0.03 g | 0.0301 g | yes |
| Mistral CO2 (lifecycle, upstream included) | 1.14 g | 1.14 g | yes |
| Mistral water (lifecycle, upstream included) | 45 mL | 45.0 mL | yes |

Why the routed numbers differ from the anchors:

- **OpenAI routed (default, 19 areas):** energy 0.354 Wh mid, on-site water 0.146 mL, indirect water 0.825 mL, CO2 0.115 g. OpenAI's paper reports a median across actual hourly, regional grids and its own site mix. The default route now includes the other Stargate sites with assumed shares and Crusoe's design PUE for Abilene. The anchor row `anchor-openai-us` uses factors derived from OpenAI's own medians to validate the formulas.
- **Google routed (43 areas):** energy 0.241 Wh, on-site water 0.254 mL, CO2 0.081 g. Google's 0.03 g uses a market-based emission factor and includes embodied hardware, while the routed figure uses location-based eGRID/Ember grid intensity. The anchor row `anchor-google-fleet` uses Google's 125 g/kWh implied factor.
- **Mistral:** operational only (France grid, fallback PUE 1.54 and WUE 1.9) is about 0.0125 g CO2e and 0.68 mL water. Mistral's published 1.14 g and 45 mL are a full lifecycle assessment that includes server manufacturing. The `embodied` line is the residual (published total minus the operational estimate, 1.1275 g and 44.3163 mL per 400-token response). It is **not** a split Mistral published; it is a calibration residual. Mistral publishes no Wh figure.

## What this research run added

Coverage before -> after:

| Item | Before | After |
| --- | --- | --- |
| Area rows | 82 | 276 |
| Sources | 27 | 78 |
| Providers in routing map | 18 | 26 |
| Model families in `modelRouting` | 8 | 12 |
| Model rows in `model-energy.json` | 14 | 19 |
| Area rows with PUE / WUE | 76 / 40 | 190 / 116 |
| Area rows with stored site water or energy | 0 | 56 |
| Tests | 18 | 28 |

By operator (area rows): Google 43, Amazon Web Services 37 (+2 Project Rainier), Meta 33, Microsoft Azure 32, Oracle Cloud Infrastructure 24, CoreWeave 15, Fireworks AI 13, Groq 12, Nebius 10, Together AI 10, OpenAI / Stargate 11, Lambda 7, Crusoe 7, DeepInfra 6, xAI / SpaceXAI 4, Mistral AI 3, Alibaba Cloud 3, unidentified hosts 2, anchor rows 2.

### 1. Efficiency and water per site

- **Google:** 43 campuses/rows. PUE for 2025 from the Google 2026 Environmental Report and Q1 2026 efficiency report. 2025 water withdrawal, discharge and consumption for 31 Google locations from the report and EY assurance schedule (stored in `siteWater`, unit Mgal). New rows include Storey County NV, Red Oak TX, New Haven IN, London, Changhua TW, Singapore 2nd facility, Frankfurt, Hanau, Sterling VA, Middenmeer, Winschoten, Pflugerville, Wilmer, Phoenix and San Bernardo. Google publishes no per-site electricity, so no per-site WUE can be derived; rows use the Google fleet WUE 1.15 L/kWh as operator fallback. Derived fleet WUE from 2025 totals is 0.94 L/kWh consumption or 1.21 L/kWh withdrawal; this is our division, not a Google figure.
- **AWS:** all 27 regions in the CSV updated to 2025 PUE/WUE. The 10 regions where AWS publishes N/A for WUE (Paris, Osaka, Mumbai, Hyderabad, Bangkok, Tel Aviv, Bahrain, Dubai, Cape Town, Ningxia) now have WUE 0 with the AWS note "no water used to cool data centers". Bahrain grid carbon filled from Ember. 10 newer AWS regions added (Malaysia, New Zealand, Hong Kong, Taipei, Seoul, Beijing, Milan, Zurich, Mexico, Chile) with geographic-average AWS PUE/WUE proxies, labelled as proxies.
- **Microsoft:** 11 more FY25 locations added (Auckland, Busan, Jakarta, Kuala Lumpur, Melbourne, Taipei, Copenhagen, Malmo, Milan, Vienna, Warsaw) using the published regional PUE/WUE. Per-location energy and water added for Ashburn (828,925 MWh, 239 ML), Singapore (338,845 MWh, 423 ML) and Dublin (1,308,581 MWh) from the FY25 data fact sheet. Microsoft publishes no site PUE/WUE.
- **Meta:** 33 data center sites added with fleet PUE 1.08 and WUE 0.14 (2025, consumption basis). Per-facility water withdrawal/consumption for 11 sites (for example Altoona 54/35 Mgal, Huntsville 93/85, Fort Worth 61/48, Clonee 144/37) from the 2026 Sustainability Report. Meta publishes no per-site PUE/WUE.
- **Equinix and Digital Realty:** fleet values added to `fallbacks.operator` (Equinix PUE 1.37, WUE 0.91; Digital Realty PUE 1.38, WUE 0.59). Both publish no site values.
- **Oracle:** 24 OCI regions added. PUE is set to the company claim "as low as 1.15", labelled as a proxy because it is not a site measurement or fleet average. Oracle publishes no WUE.
- **New sites:** Stargate Abilene (Crusoe design PUE 1.31, design WUE 0.00016 L/kWh, labelled design proxies), and new rows for Shackelford, Milam, Dona Ana (Project Jupiter water: ~168,000 gal/yr ongoing non-potable), Lordstown, Port Washington, Saline Township (~20,000 gal/day anticipated), Piketon (PORTS-Pike), Effingham (Project Camellia), Stargate UAE and Stargate Norway. Project Rainier Indiana and Mississippi rows use AWS US East (Ohio) PUE/WUE as proxies. xAI Colossus 1 and 2, Southaven and Atlanta added; Colossus 1 carries the company figure ~820,000 gal/day. Mistral Bruyeres-le-Chatel and Les Ulis added; the existing `mistral-france` row is kept unchanged for the anchor test.
- **OpenRouter hosts and neoclouds:** CoreWeave (15 sites), Lambda (7), Nebius (10), Crusoe (7), Together AI (10), Fireworks AI (13), DeepInfra (6), Groq (12), Alibaba Cloud (3). Published values: Nebius Finland-1 PUE 1.20, France-1 PUE 1.23, Finland-1 WUE 0.018 L/kWh; Lambda Quebec PUE 1.2 guarantee and no process water for server cooling; Crusoe design PUE 1.31 and design cooling WUE 0.00016. CoreWeave, Together, Fireworks, DeepInfra and Groq publish no PUE/WUE. Unpublished sites use documented fallbacks and lower confidence.
- **Proxies and fallbacks:** every proxy figure carries a `proxy` field naming the row or average it came from; every note is copied into `result.notes` when the row is used. There are 61 rows with a proxy PUE or WUE.

### 2. Where each model routes

- `modelRouting` now has 12 families: OpenAI, OpenAI gpt-oss, Anthropic, Google, Mistral, DeepSeek, Meta, xAI, Alibaba/Qwen, Moonshot Kimi, Z.ai GLM and MiniMax.
- Each family lists direct provider routes and every OpenRouter host that can serve it, with assumed shares and low confidence. For example DeepSeek lists deepseek, deepinfra, together, fireworks, crusoe, nebius and alibaba; Grok lists xai, amazon-bedrock, google-vertex, deepinfra, together and fireworks; Claude lists Anthropic API, Claude Platform on AWS, Amazon Bedrock, Google Vertex and Azure.
- New providers: CoreWeave, Lambda, Nebius, Crusoe, Oracle, Moonshot AI, Z.ai, MiniMax (26 total). Existing host providers now point to their real published sites instead of a single US fallback row.
- New model rows: gpt-oss, Claude Fable/Mythos, Kimi, GLM, MiniMax. These are low-confidence energy estimates; no per-token energy is published for them.
- `routingRules` on every family carries the published rules with source ids:
  - OpenAI: data residency US, Europe, Australia, India, Japan, UAE; inference residency US, Europe, UAE; tiers standard, batch, flex, fast/priority, ultrafast, scale/reserved. Azure hosts stateless API calls; Stargate adds compute.
  - Anthropic: `inference_geo` global or US (US costs 1.1x, Claude 4.6+); Bedrock profiles global, us, eu, jp, au (Fable/Mythos global and us only); Vertex APAC/Europe/US; Foundry US; Claude Platform on AWS US/global.
  - Google: global endpoint with no residency guarantee; US and EU multi-region; in-country processing list; Gemini 3 and newer only on jurisdictional endpoints; priority tier global only.
  - Mistral: global endpoint (no location commitment), EU endpoint and US endpoint (+10%), default EU/France.
  - xAI: global endpoint; US regional endpoint for grok-4.7 and grok-4.6 (1.1x); Grok 4.7 served by Bedrock, Vertex and xAI on OpenRouter.
  - DeepSeek: 36 of 39 V4.1 Flash OpenRouter endpoints run by providers with no declared China HQ or datacenter; eligible for US In-Region Routing.
  - Meta: Meta Model API hosts Muse; Muse Spark Open / Glimmer and Llama run on third-party hosts.
  - OpenRouter: in-region domains `us.openrouter.ai` and `eu.openrouter.ai`, fail closed, global profiles not eligible; routing options such as order, only, ignore, quantizations, sort, ZDR, service tiers flex/priority/ultrafast.
- Shares are still assumptions. Where a Vantage 2026-12-12 token share existed it is used as a proxy; for new hosts and families the shares are estimated. Every OpenRouter route has `shareBasis: "assumed"` and confidence low.

### 3. Location resolution

- `resolveLocation({ lat, lon, limit })` returns `userRegion` and the nearest serving data centers with distance in km, site, operator, region, country/state, the provider routes that use it, confidence and stored site water/energy.
- `resolveProviderLocation({ lat, lon, provider, model })` returns that provider's likely region for the point. It reports `routingScope` (`multi-site` or `country`), flags country-only providers, and for OpenRouter returns every candidate host.
- `data/us-states.json` gives deterministic US state lookup by point-in-polygon. No network calls, no random order, stable tie-breaks.
- Inputs and outputs are documented above.

## What is an assumption, not a published number

- **Traffic shares per region.** Providers publish infrastructure and regions, not the share of calls each region serves. All shares in `routing-map.json` are assumed unless marked measured. Google campus shares are proportional to Google 2025 campus water withdrawal; Meta site shares are equal; other providers use fixed assumed weights.
- **OpenRouter shares.** OpenRouter routing is dynamic (price, speed, reliability, rate limits) and can change per request. Host shares use each provider's share of OpenRouter tokens where a snapshot exists as a proxy, normalised per family; new hosts use estimated shares. All OpenRouter routes are marked `low` confidence and `shareBasis: "assumed"`.
- **Model energy per token.** Only OpenAI (0.33 Wh per median query) and Google (0.24 Wh per median Gemini prompt) publish per-query figures. Frontier rows are calibrated to those figures for the 400+50 token fixture. Anthropic, Mistral, DeepSeek, Llama, Qwen, Kimi, GLM, MiniMax, gpt-oss, xAI and Flash-class rows are estimates marked low confidence. They are not measurements of any specific token.
- **Uncertainty multipliers** (model energy, PUE, WUE, grid carbon, grid water) are assumptions to produce low/high ranges, not published numbers.
- **Fallbacks** when a figure is missing: PUE 1.54 (Uptime Institute 2025 survey average), WUE 1.9 L/kWh (UNECE 2026 industry average), grid water 1.04 L/kWh (Patterns 2026, derived from IEA 2025; range 0.5-4.35), grid carbon 458 g/kWh (Ember 2025 global average). Each use is written into `notes` and lowers confidence.
- **Operator fallbacks** in `model-energy.json`: Google (PUE 1.09, WUE 1.15), Meta (1.08, 0.14), Equinix (1.37, 0.91), Digital Realty (1.38, 0.59), Oracle (PUE 1.15 claim only), Nebius (PUE 1.25), Crusoe (design 1.31, 0.00016), Lambda (PUE 1.2). They cover operators' fleet values or claims when a site row has no figure.
- **Google per-site WUE** cannot be derived because Google publishes no per-site electricity. Google rows use the fleet WUE 1.15 L/kWh from Google's method paper. The 2025 fleet WUE from the assurance totals (10,523 Mgal consumption / 42,415,800 MWh) is 0.94 L/kWh consumption; our derivation.
- **Microsoft PUE/WUE** are regional FY25 averages (Americas 1.16/0.34, EMEA 1.16/0.03, APAC 1.28/0.25) and fleet 1.17/0.27, not site values.
- **AWS proxies** for newer regions are geographic averages (Asia Pacific 1.25/1.10, Europe 1.11/0.05, North America 1.14/0.08, Central/South America 1.14/0.09). Rainier and several neocloud sites use proxy rows; each is labelled.
- **Oracle PUE 1.15** is an "as low as" claim with no year, boundary or fleet average; treated as a proxy with low confidence.
- **Stargate and neocloud PUE/WUE** are design values or guarantees where published (Crusoe Abilene, Lambda Quebec), not measured annual averages. Most Stargate sites publish nothing.
- **Project Rainier** maps to AWS US East (Ohio) PUE/WUE as a proxy; Indiana/Mississippi grid and site factors are not published.
- **Coordinates** are approximate city or region coordinates, not building positions.
- **US state outlines** are simplified to 0.15 degrees. State lookup is approximate near borders. Points outside the US use the nearest data center country.
- **Water stress** is WRI Aqueduct 4.0. US states in Datacenters on Map's top-15 list use the state score; other US states use the US country score (Medium-High). Singapore is Extremely High per WRI. Several new countries leave water stress empty.
- **Grid values outside the US** are Ember 2025 national averages (2024 where 2025 is missing), not regional grid zones. New US states without a collected eGRID/LBNL value use the US national average row as a labelled proxy. Indirect water outside the US uses the global 1.04 L/kWh fallback.
- **Anthropic** publishes no per-query energy and no site split. Routes cover AWS, Google Cloud, Azure and xAI Colossus capacity with assumed shares.
- **Training** is only published for OpenAI (2.43 Wh per query, October 2026) and Greenpixie rows already include a training share. OpenAI advises not to add its pretraining figure to inference; the engine reports it only as an optional separate value.

## Sources

All sources are listed with URL, publisher, date and notes in `data/area-profile.json` under `sources`. Source ids:

| Id | Source |
| --- | --- |
| `aws-pue-wue` | AWS Cloud Region PUE and WUE CSV, 2022-2025 |
| `aws-factsheet-apac` | AWS fact sheets Malaysia / New Zealand (Asia Pacific average) |
| `aws-factsheet-indiana` | AWS fact sheet Indiana (Rainier cooling) |
| `aws-factsheet-mexico` | AWS fact sheet Mexico |
| `aws-regions` | AWS Regions and Availability Zones |
| `ms-efficiency` | Microsoft datacenter PUE/WUE, FY25 regional and fleet |
| `ms-factsheet` | Microsoft 2026 Environmental Data Fact Sheet, FY25 locations |
| `google-efficiency` | Google Data Centers PUE by campus (Q1 2026 and TTM Q4 2025) |
| `google-env-2026` | Google 2026 Environmental Report (FY2025 PUE and water by location) |
| `google-assurance` | Alphabet FY2025 environmental indicators assurance letter |
| `google-locations` | Google data center locations |
| `meta-sustainability-2026` | Meta 2026 Sustainability Report (PUE/WUE, per-facility water) |
| `meta-locations-2026` | Meta data center locations |
| `meta-us-locations` | Meta United States data centers |
| `equinix-2025` | Equinix 2025 Sustainability Report and Data Summary |
| `digitalrealty-2025` | Digital Realty 2025 Impact Report |
| `oracle-pue` | Oracle PUE "as low as 1.15" claim |
| `oracle-regions` | Oracle Cloud Infrastructure regions |
| `oracle-jupiter-water` | Oracle Project Jupiter water use |
| `nebius-2025` | Nebius 2025 Sustainability Report |
| `lambda-quebec-2026` | Lambda Quebec PUE guarantee and water claim |
| `crusoe-impact-2025` | Crusoe 2025 Impact Report |
| `crusoe-climate-2025` | Crusoe 2025 Climate Risk Report (Abilene design values) |
| `coreweave-regions` | CoreWeave data center regions |
| `coreweave-10k` | CoreWeave Form 10-K FY2025 |
| `together-locations` | Together AI data center locations |
| `fireworks-regions` | Fireworks AI deployment regions |
| `deepinfra-toronto` | DeepInfra Toronto deployment |
| `groq-cloud` | Groq Cloud platform and data centers |
| `alibaba-cloud` | Alibaba Cloud global locations |
| `openai-stargate-sites` | OpenAI five new Stargate sites |
| `openai-stargate-michigan` | Stargate Michigan |
| `openai-ports-pike` | PORTS-Pike project |
| `openai-project-camellia` | Project Camellia |
| `openai-stargate-uae` | Stargate UAE |
| `openai-compute-campus` | OpenAI compute campuses |
| `stargate-tracker-2026` | Stargate tracker December 2026 |
| `vantage-port-washington` | Vantage Port Washington site |
| `salinetownship-records` | Saline Township site records |
| `rainier-amazon` | Amazon Project Rainier opening |
| `rainier-mississippi` | Mississippi Amazon expansion |
| `xai-memphis` | xAI Memphis commitment and water figure |
| `xai-colossus` | xAI Memphis updates |
| `anthropic-xai-2026` | Anthropic and xAI compute agreement (secondary) |
| `mistral-bruyeres` | Mistral Bruyeres-le-Chatel site (tracker) |
| `mistral-regional-inference` | Mistral regional inference endpoints |
| `mistral-cloud` | Mistral Compute and inference cloud |
| `openai-data-residency` | OpenAI API data residency |
| `openai-subprocessors` | OpenAI sub-processor list |
| `anthropic-data-residency` | Claude data residency and inference_geo |
| `anthropic-bedrock-regions` | Claude models and regions on Amazon Bedrock |
| `anthropic-google-cloud` | Anthropic Google Cloud TPUs expansion |
| `anthropic-amazon` | Anthropic/Amazon compute expansion and Project Rainier |
| `anthropic-regional` | Claude regional compliance |
| `google-data-residency` | Gemini and Vertex AI data residency |
| `xai-regions` | xAI API regions |
| `deepseek-openrouter` | OpenRouter: DeepSeek on US and EU servers |
| `openrouter-state-2026` | OpenRouter State of AI 2026 |
| `openrouter-in-region` | OpenRouter In-Region Routing |
| `meta-model-api` | Meta Model API and Muse model family |
| `openrouter-vantage` | OpenRouter provider token shares, Vantage 2026-12-12 |
| `openrouter-providers` | OpenRouter provider list |
| `openrouter-traffic-routing` | OpenRouter provider routing docs |
| `openrouter-rankings` | OpenRouter rankings |
| `egrid-2024` | US EPA eGRID2024 total output emission rates (2026 GHG Emission Factors Hub) |
| `ember-2025` | Ember yearly electricity data: carbon intensity by country (via Our World in Data) |
| `lbnl-water-impact` | LBNL Water IMPACT 2022 water consumption intensity by US state |
| `wri-aqueduct` | WRI Aqueduct 4.0 baseline water stress |
| `openai-inference` | OpenAI, Inference Water and Energy Use, 9 Dec 2026 |
| `google-inference` | Google, Measuring the environmental impact of delivering AI at Google Scale, Aug 2025 |
| `mistral-lca` | Mistral AI, contribution to a global environmental standard for AI, Jul 2025 |
| `greenpixie-ai` | Greenpixie AI Energy Consumption / GPX AI per-token methodology, 2026 |
| `tokwatt` | TokWatt database, arXiv:2610.39846, Oct 2026 |
| `joule-2026` | Joule, Energy use of AI inference, 2026 |
| `iea-2025` | IEA, Energy and AI, Apr 2025 |
| `patterns-2026` | Patterns, carbon and water footprints of data centers, Jan 2026 |
| `unece-2026` | UNECE data centres water report, Oct 2026 |
| `uptime-2025` | Uptime Institute 2025 survey PUE 1.54 (as cited by Datacenters on Map) |

## Not found or not covered

- No public per-site traffic shares from any provider; no public per-model provider split for OpenRouter.
- No published per-query energy from Anthropic, Mistral, DeepSeek, Meta, Alibaba, xAI, Moonshot, Z.ai or MiniMax.
- Google publishes no per-site electricity and no per-site WUE; Microsoft publishes no site PUE/WUE; Meta publishes no site PUE/WUE; Equinix and Digital Realty publish no site PUE/WUE; Oracle publishes no WUE; AWS does not publish region values for its newer regions (only geographic averages) and marks WUE N/A for 10 regions.
- No published PUE/WUE for CoreWeave, Together AI, Fireworks AI, DeepInfra or Groq. IREN figures come from an earnings call and are not included; Applied Digital figures are design projections and are not included.
- Most Stargate sites (Shackelford, Milam, Dona Ana, Lordstown, Port Washington, Saline, Piketon, Effingham, UAE, Norway) publish no PUE or WUE. Abilene has Crusoe design values only.
- No PUE/WUE for Project Rainier, xAI Colossus 1/2 or Mistral sites. xAI publishes no PUE, WUE or total energy.
- No per-site water for Meta sites beyond the 11 with published withdrawal/consumption; no per-site electricity for Meta sites.
- Grid carbon for a few new countries (for example Hong Kong, Saudi Arabia where Ember has no 2025 value) may be missing or use a 2024 value; country-level grid water intensity outside the US is still the global fallback.
- Water stress for several new countries and US states is not collected and left empty or uses the US country score.
- Coordinates are approximate; exact parcel coordinates are not published by providers. Project Rainier Mississippi is linked to Rainier by trackers, not confirmed by Amazon.
