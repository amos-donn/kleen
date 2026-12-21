# Kleen engine (backend only)

This repository holds the data and estimate engine for Kleen. It has no web page and no server. The UI chat can load these files directly.

## Files

| Path | What it is |
| --- | --- |
| `data/area-profile.json` | The area profile. One row per data center site or cloud region. Each figure has a value, a year and a source id that points into `sources` (title, publisher, URL). 82 rows: Microsoft Azure sites, AWS regions, Google campuses, Mistral/France, two undisclosed-host fallbacks, and two validation anchor rows. Rows are stored as compact arrays: `areaColumns` gives the field name for each position. The engine expands them to objects, so use `engine.listAreas()` or `getArea()` in UI code. |
| `data/model-energy.json` | Energy per token for each model family (input and output kept apart), model matching rules, published anchors, task values (TokWatt), fallbacks and uncertainty multipliers. |
| `data/routing-map.json` | Model family to provider routes, provider to areas with assumed traffic shares, OpenRouter host shares and confidence labels. |
| `src/estimator.js` | The engine. Plain ES module, no dependencies, no Node APIs. Runs in a browser and in Node. |
| `tests/anchors.test.mjs` | Checks the engine against the published anchors in the plan (OpenAI, Google, Mistral). |
| `tests/engine.test.mjs` | Checks the data files (sources, years, ids, shares) and engine behaviour. |
| `package.json` | Sets `"type": "module"` and the test script. No dependencies. |

## Run the tests

Needs Node 20 or newer. No install step.

```sh
node --test
# or
npm test
```

## Use the engine

```js
import { createEngine } from './src/estimator.js';

const engine = createEngine({
  areaProfile: await (await fetch('data/area-profile.json')).json(),
  routingMap: await (await fetch('data/routing-map.json')).json(),
  modelEnergy: await (await fetch('data/model-energy.json')).json(),
});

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
one.regions;          // [{ areaId, name, operator, country, state, lat, lon, share, provider, mode, confidence, energyWh, co2G, totalWaterMl }]
one.confidence;       // 'low' | 'medium' | 'high'
one.notes;            // what fallbacks were used, and why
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
| OpenAI indirect water | 0.91 mL | 0.915 mL | yes |
| OpenAI CO2 (US grid) | 0.15 g | 0.1508 g | yes |
| Google energy | 0.24 Wh | 0.2406 Wh | yes |
| Google on-site water | 0.26 mL | 0.2539 mL | yes (-2.4%) |
| Google CO2 | 0.03 g | 0.0301 g | yes |
| Mistral CO2 (lifecycle, upstream included) | 1.14 g | 1.14 g | yes |
| Mistral water (lifecycle, upstream included) | 45 mL | 45.0 mL | yes |

Why the routed numbers differ from the anchors (shown in the method page notes):

- **OpenAI routed (default, 9 areas):** energy 0.348 Wh mid, on-site water 0.141 mL, indirect water 0.736 mL, CO2 0.114 g. OpenAI's paper reports a median across actual hourly, regional grids and its own site mix. The default route uses annual eGRID subregion averages and Microsoft's published regional WUE (Americas 0.34 L/kWh), which is much higher than the 0.0071 L/kWh implied by OpenAI's tiny 0.002 mL on-site median. The anchor row `anchor-openai-us` uses factors derived from OpenAI's own medians to validate the formulas.
- **Google routed (28 areas):** energy 0.240 Wh, on-site water 0.254 mL, CO2 0.080 g. Google's 0.03 g uses a market-based emission factor and includes embodied hardware, while the routed figure uses location-based eGRID/Ember grid intensity. The anchor row `anchor-google-fleet` uses Google's 125 g/kWh implied factor.
- **Mistral:** operational only (France grid, fallback PUE 1.54 and WUE 1.9) is about 0.0125 g CO2e and 0.68 mL water. Mistral's published 1.14 g and 45 mL are a full lifecycle assessment that includes server manufacturing. The `embodied` line is the residual (published total minus the operational estimate, 1.1275 g and 44.3163 mL per 400-token response). It is **not** a split Mistral published; it is a calibration residual. Mistral publishes no Wh figure.

## What is an assumption, not a published number

- **Traffic shares per region.** Providers publish infrastructure and regions, not the share of calls each region serves. Shares in `routing-map.json` are assumed. Google campus shares are proportional to Google's published 2025 campus water withdrawal; other providers use fixed assumed weights.
- **OpenRouter shares.** OpenRouter routing is dynamic (price, speed, reliability, rate limits) and can change per request. Host shares use each provider's share of all OpenRouter tokens on 2026-12-12 (Vantage) as a proxy, normalised per model family. Every OpenRouter route is marked `low` confidence.
- **Model energy per token.** Only OpenAI (0.33 Wh per median query) and Google (0.24 Wh per median Gemini prompt) publish per-query figures. The frontier rows are calibrated to those figures for the 400+50 token fixture. Anthropic, Mistral, DeepSeek, Llama, Qwen, xAI and Flash-class rows are estimates marked low confidence. They are not measurements of any specific token.
- **Uncertainty multipliers** (model energy, PUE, WUE, grid carbon, grid water) are assumptions to produce low/high ranges, not published numbers.
- **Fallbacks** when a figure is missing: PUE 1.54 (Uptime Institute 2025 survey average), WUE 1.9 L/kWh (UNECE 2026 industry average), grid water 1.04 L/kWh (Patterns 2026, derived from IEA 2025; range 0.5-4.35), grid carbon 458 g/kWh (Ember 2025 global average). Each use is written into `notes` and lowers confidence.
- **Google per-campus WUE** is not published. Google rows use the fleet WUE from Google's method paper (1.15 L/kWh). The 2025 fleet WUE computed from the assurance letter (withdrawal 13,562 Mgal / electricity 42,415,800 MWh) is 1.21 L/kWh.
- **Microsoft PUE/WUE** are regional FY25 averages (Americas, EMEA, APAC), not site values.
- **AWS WUE** is missing for some regions (for example Mumbai, Osaka, Bahrain, UAE, Cape Town, Telangana/Hyderabad, Bangkok, Ningxia). Those rows leave WUE out and use the industry fallback. AWS Bahrain has no grid carbon row collected; the engine uses the global fallback.
- **Anthropic** publishes no per-query energy. Its routes cover AWS (including Project Rainier, mapped to AWS US East Ohio as a proxy), Google Cloud and Azure, with assumed shares. Project Rainier's Indiana/Mississippi grid is approximated by the Ohio region row.
- **OpenAI Stargate Abilene** publishes no PUE/WUE; the engine uses fallbacks.
- **Mistral** publishes no site, PUE or WUE; France is assumed.
- **OpenRouter host providers** (Together, Fireworks, DeepInfra, Groq, Meta, DeepSeek, Alibaba) publish no site, PUE or WUE. They route to the US or China undisclosed-host fallback rows with fallback factors.
- **Coordinates** are approximate city or region coordinates, not building positions.
- **Water stress** is WRI Aqueduct 4.0. US states in Datacenters on Map's top-15 list use the state score; other US states use the US country score (Medium-High). Singapore is Extremely High per WRI. Taiwan was not collected.
- **Grid values outside the US** are Ember 2025 national averages, not regional grid zones. Indirect water outside the US uses the global 1.04 L/kWh fallback because no country-level grid water factor was collected.
- **Training** is only published for OpenAI (2.43 Wh per query, October 2026) and Greenpixie rows already include a training share. OpenAI advises not to add its pretraining figure to inference; the engine reports it only as an optional separate value.

## Sources

All sources are listed with URL, publisher, date and notes in `data/area-profile.json` under `sources`. The source ids are:

| Id | Source |
| --- | --- |
| `aws-pue-wue` | AWS Cloud Region PUE and WUE CSV, 2025 data |
| `ms-efficiency` | Microsoft datacenter PUE/WUE, FY25 |
| `ms-factsheet` | Microsoft 2026 Environmental Data Fact Sheet, FY25 locations |
| `google-efficiency` | Google Data Centers PUE by campus (TTM Q4 2025) |
| `google-assurance` | Alphabet FY2025 environmental indicators assurance letter (electricity and site water) |
| `egrid-2024` | US EPA eGRID2024 total output emission rates (2026 GHG Emission Factors Hub) |
| `ember-2025` | Ember 2025 carbon intensity by country (via Our World in Data) |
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
| `openrouter-vantage` | OpenRouter provider token shares, Vantage snapshot 2026-12-12 |
| `openrouter-providers` | OpenRouter provider list |
| `openrouter-traffic-routing` | OpenRouter provider routing docs |
| `openrouter-rankings` | OpenRouter rankings |
| `anthropic-google-cloud` | Anthropic, Google Cloud TPUs expansion, Oct 2025 |
| `anthropic-amazon` | Anthropic/Amazon compute expansion and Project Rainier, Apr 2026 |
| `anthropic-regional` | Anthropic Claude regional compliance (Bedrock, Vertex, Foundry) |
| `openai-compute-campus` | OpenAI compute campuses (Stargate sites) |

## Not found or not covered

- No public per-site traffic shares from any provider.
- No public per-model provider split for OpenRouter.
- No published per-query energy from Anthropic, Mistral, DeepSeek, Meta, Alibaba or xAI.
- No published PUE/WUE for Mistral, OpenAI Stargate Abilene, Oracle, CoreWeave, Together, Fireworks, DeepInfra, Groq, Meta, DeepSeek or Alibaba.
- No Google site-level WUE; no Microsoft site-level PUE/WUE.
- No country-level grid water intensity outside the US (only the global fallback).
- Grid carbon for AWS Bahrain was not collected; Taiwan water stress was not collected.
- Project Rainier is approximated by the AWS US East (Ohio) row.
- Other Stargate sites (Shackelford, Milam County, Doña Ana, Lordstown, Port Washington, Saline Township) are not separate rows; they are not yet serving significant inference or lack public PUE/WUE/grid mapping. Abilene is included.
