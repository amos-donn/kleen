// Landing page and Chat preview markup. All demo figures come from the engine.
import fs from 'node:fs';
import path from 'node:path';
import { PLAN_PRICES } from '../site/app/prices.js';
import { CHAT_DEFAULT_EFFORT, CHAT_SAMPLE_MODEL, CHAT_SAMPLE_TEXT, chatInputTokens, chatOutputTokens } from '../site/src/chat-sample.js';
import { PROJECT_ROOT, routing, sourcedProviders, engine, providerForModel } from './data.mjs';
import { COUNT, COVERAGE, LEDGER, HOME_DEMO, HOME_WORKLOADS, esc, planLink, fmtRange, sig } from './present.mjs';
import { inspectorHtml, factorInspectorItems } from '../site/app/inspector.js';
import { ARROW_NE, chatPreviewPanel, estimateSection, closing, hero, sectionHead, cards, rows, stats } from './ui.mjs';

/* ---------- chat page: honest preview markup over the interactive composer ---------- */
function buildChatMain() {
  let m = fs.readFileSync(path.join(PROJECT_ROOT, 'landing-src/chat-main.raw.html'), 'utf8');
  // The raw file holds a placeholder; the shared Chat sample rule fills it.
  const SAMPLE_TOKEN = '{{CHAT_SAMPLE_TEXT}}';
  if (!m.includes(SAMPLE_TOKEN)) throw new Error('chat: sample prompt placeholder missing');
  m = m.split(SAMPLE_TOKEN).join(esc(CHAT_SAMPLE_TEXT));
  const sample = engine.estimate([{ model: CHAT_SAMPLE_MODEL, provider: providerForModel(CHAT_SAMPLE_MODEL), inputTokens: chatInputTokens(CHAT_SAMPLE_TEXT), outputTokens: chatOutputTokens(CHAT_DEFAULT_EFFORT) }]);
  const st = sample.totals;
  const toKwh = (r) => ({ low: r.low / 1000, mid: r.mid / 1000, high: r.high / 1000 });
  const sampleFigs = [`CO2 ${fmtRange(st.co2G, 'co2').range}`, fmtRange(toKwh(st.energyWh), 'energy').range, fmtRange(toKwh(st.totalWaterMl), 'water').range];
  let sampleIdx = 0;
  m = m.replace(/(<span class="chat-carbon-fig">)[^<]*(<\/span>)/g, (all, open, close) => (sampleIdx < sampleFigs.length ? open + esc(sampleFigs[sampleIdx++]) + close : all));
  m = m.replace('<main id="main" tabindex="-1">', `<main id="main" tabindex="-1">
  <div class="wrap chat-account-note-wrap"><div class="chat-account-note" id="chat-account-note" hidden><span id="chat-account-note-text">Signed in to Kleen Chat.</span><a class="btn btn-primary btn-sm" href="#chat-live-sec">Open the composer</a></div></div>`);
  const swap = (from, to) => { if (m.includes(from)) m = m.split(from).join(to); };
  // Structural ids for the interactive composer. All copy lives in the raw file.
  for (const [a, b] of [['id="chat-demo-sec"','id="chat-live-sec"'],['aria-labelledby="chat-demo-title"','aria-labelledby="chat-live-title"'],['id="chat-demo-title"','id="chat-live-title"'],['id="chat-demo-status"','id="chat-status"'],['data-chat-demo','data-chat-live'],['class="chat-demo app-mock"','class="chat-live app-mock"'],['aria-label="Chat demo sidebar"', 'aria-label="Chat sidebar"']]) swap(a, b);

  // Drop the long walkthrough section; the preview above already shows the composer.
  const tourRe = /  <section class="section" aria-labelledby="chat-tour-title">[\s\S]*?<!-- Carbon included -->/;
  if (!tourRe.test(m)) throw new Error('chat: tour section missing');
  m = m.replace(tourRe, '  <!-- Carbon included -->');
  return m;
}


const mains = {};

function sigWalk(id, title, steps) {
  return `            <div class="sig-walk" data-sig-walk role="group" aria-label="${esc(title)} walkthrough">
              <ol class="sig-steps">
${steps.map((s, i) => `                <li class="sig-step-li"><button type="button" class="sig-step" data-sig-step="${s.id}"${i === 0 ? ' aria-current="step"' : ''} tabindex="${i === 0 ? '0' : '-1'}"><span class="sig-step-no">${s.no}</span><span class="sig-step-label">${esc(s.label)}</span></button></li>`).join('\n')}
              </ol>
            </div>`;
}
function homeSignatureHtml() {
  const total = LEDGER.co2Kg || 1;
  const pct = (kg) => ((Number(kg) / total) * 100).toFixed(2);
  const regionTiles = Array.from({ length: COUNT.regionsWithData }, () => '<i class="is-on"></i>').join('');
  const rows = [
    { id: 'estimate', no: '01', title: 'Estimate a workload', line: 'A range, with sources.' },
    { id: 'fleet', no: '02', title: 'Estimate a fleet', line: 'Saved results, one total.' },
    { id: 'ledger', no: '03', title: 'Estimate credits', line: 'Convert tokens to test tonnes (demo only).' },
  ];
  const tabs = rows.map((r, i) => `        <button type="button" class="sig-row${i === 0 ? ' is-active' : ''}" role="tab" id="sig-tab-${r.id}" aria-selected="${i === 0 ? 'true' : 'false'}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-controls="sig-panel-${r.id}" tabindex="${i === 0 ? '0' : '-1'}" data-sig-tab="${r.id}">
          <span class="sig-row-no">${r.no}</span>
          <span class="sig-row-body"><span class="sig-row-title">${r.title}</span><span class="sig-row-line">${r.line}</span></span>
          <span class="sig-row-go" aria-hidden="true">&rarr;</span>
        </button>`).join('\n');
  return `  <section class="section sig-section" id="signature" aria-label="What Kleen does">
    <div class="wrap">
${sectionHead('What Kleen does', 'From token to test tonne.', '')}
      <div class="sig-layout" data-sig>
        <div class="sig-rows" role="tablist" aria-label="What Kleen does" aria-orientation="vertical">
${tabs}
        </div>
        <div class="sig-panels">
          <section class="sig-panel is-active" id="sig-panel-estimate" role="tabpanel" aria-labelledby="sig-tab-estimate" data-sig-panel="estimate" tabindex="0">
            <div class="sig-panel-head"><span class="index-label">Large workload &middot; 4M tokens</span><span class="sig-panel-tag" data-sig-part="model">GPT-5 &middot; default routing</span></div>
            <p class="sig-big" data-sig-part="result">${HOME_DEMO.co2Mid} <span class="sig-unit">g</span></p>
            <p class="sig-sub" data-sig-part="result">CO2 &middot; range ${HOME_DEMO.co2Range} g</p>
            <div class="sig-metrics">
              <div class="sig-metric"><span>Energy &middot; ${HOME_DEMO.energyRange} kWh range</span><strong>${HOME_DEMO.energyMid}</strong></div>
              <div class="sig-metric"><span>Water &middot; ${HOME_DEMO.waterRange} L range</span><strong>${HOME_DEMO.waterMid}</strong></div>
              <div class="sig-metric"><span>Grid carbon &middot; routing-weighted</span><strong>${HOME_DEMO.gridCarbon}</strong></div>
            </div>
${sigWalk('estimate', 'Estimate a workload', [{ id: 'model', no: '01', label: 'Model' }, { id: 'tokens', no: '02', label: 'Tokens' }, { id: 'result', no: '03', label: 'Result' }])}
            <div class="sig-panel-foot"><span class="sig-foot-note" data-sig-part="tokens">${HOME_DEMO.inputTokens.toLocaleString('en-US')} in &middot; ${HOME_DEMO.outputTokens.toLocaleString('en-US')} out tokens</span><a class="btn btn-secondary btn-sm" href="/mockup/analyze/?model=gpt-5#estimate">Open the Analyze page ${ARROW_NE}</a></div>
          </section>
          <section class="sig-panel" id="sig-panel-fleet" role="tabpanel" aria-labelledby="sig-tab-fleet" data-sig-panel="fleet" tabindex="0" hidden>
            <div class="sig-panel-head"><span class="index-label">One fleet</span><span class="sig-panel-tag">${COUNT.models} models &middot; ${COUNT.providers} routing providers</span></div>
            <p class="sig-big" data-sig-part="regions">${COUNT.regionsWithData}</p>
            <p class="sig-sub" data-sig-part="regions">covered regions with grid carbon</p>
            <div class="sig-region-grid" data-sig-part="regions" aria-hidden="true">${regionTiles}</div>
            <div class="sig-metrics">
              <div class="sig-metric" data-sig-part="models"><span>Models</span><strong>${COUNT.models}</strong></div>
              <div class="sig-metric" data-sig-part="sources"><span>Sources</span><strong>${COUNT.sources}: ${COUNT.numericSources} numeric, ${COUNT.otherSources} context</strong></div>
            </div>
${sigWalk('fleet', 'Estimate a fleet', [{ id: 'regions', no: '01', label: 'Regions' }, { id: 'models', no: '02', label: 'Models' }, { id: 'sources', no: '03', label: 'Sources' }])}
            <div class="sig-panel-foot"><a class="btn btn-secondary btn-sm" href="/#/regions">Open Regions ${ARROW_NE}</a></div>
          </section>
          <section class="sig-panel" id="sig-panel-ledger" role="tabpanel" aria-labelledby="sig-tab-ledger" data-sig-panel="ledger" tabindex="0" hidden>
            <div class="sig-panel-head"><span class="index-label">Public ledger</span><span class="sig-panel-tag">Fixed data set</span></div>
            <p class="sig-big" data-sig-part="paid">${LEDGER.paid.replace(/ kg$/, '')} <span class="sig-unit">kg</span></p>
            <p class="sig-sub" data-sig-part="paid">CO2 paid off · demo test batches, no registry record</p>
            <div class="sig-ledger-bar" aria-hidden="true">
              <i class="is-paid" data-sig-part="paid" style="width:${pct(LEDGER.paidKg)}%"></i>
              <i class="is-pending" data-sig-part="pending" style="width:${pct(LEDGER.pendingKg)}%"></i>
              <i class="is-unretired" data-sig-part="unretired" style="width:${pct(LEDGER.unretiredKg)}%"></i>
            </div>
            <div class="sig-metrics sig-ledger-list">
              <div class="sig-metric" data-sig-part="paid"><span><i class="sig-dot is-paid" aria-hidden="true"></i>Paid off</span><strong>${LEDGER.paid}</strong></div>
              <div class="sig-metric" data-sig-part="pending"><span><i class="sig-dot is-pending" aria-hidden="true"></i>Pending</span><strong>${LEDGER.pending}</strong></div>
              <div class="sig-metric" data-sig-part="unretired"><span><i class="sig-dot is-unretired" aria-hidden="true"></i>Unretired</span><strong>${LEDGER.unretired}</strong></div>
            </div>
${sigWalk('ledger', 'Estimate credits', [{ id: 'paid', no: '01', label: 'Paid off' }, { id: 'pending', no: '02', label: 'Pending' }, { id: 'unretired', no: '03', label: 'Unretired' }])}
            <div class="sig-panel-foot"><span class="sig-foot-note">${LEDGER.co2} CO2 entered</span><a class="btn btn-secondary btn-sm" href="/ledger/">View the public ledger ${ARROW_NE}</a></div>
          </section>
        </div>
      </div>
    </div>
  </section>`;
}
function homeDiagramsHtml() {
  const hubCards = [
    { label: 'Model', value: 'GPT-5', title: 'Model: GPT-5', detail: 'Energy per token.' },
    { label: 'Routing', value: 'Default routing', title: 'Routing: default routing', detail: 'Default provider routing split.' },
    { label: 'Sources', value: `${COUNT.numericSources} numeric, ${COUNT.otherSources} routing`, title: `${COUNT.sources} public sources: ${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context`, detail: `${COUNT.numericSources} numeric factor rows; ${COUNT.otherSources} routing or context.` },
    { label: 'Range', value: HOME_DEMO.hubRange, title: `Range: ${HOME_DEMO.hubRange}`, detail: 'Low to high estimate.' },
  ];
  const hubPattern = ['1....', '1.2..', '12...', '1.2..', '1..2.'];
  const pixels = hubPattern.join('').split('').map((c) => `<i${c === '1' ? ' class="on"' : c === '2' ? ' class="mint"' : ''}></i>`).join('');
  const hubLines = ['M12.5 0 C12.5 58 43 58 49.3 100', 'M37.5 0 C37.5 58 47 62 49.8 100', 'M62.5 0 C62.5 58 53 62 50.2 100', 'M87.5 0 C87.5 58 57 58 50.7 100'];
  const hubHref = '/mockup/analyze/?model=gpt-5#estimate';
  const hubCells = hubCards.map((c, i) => `          <div class="hub-card-cell${i === 0 ? ' is-active' : ''}">
            <button type="button" class="hub-card${i === 0 ? ' is-active' : ''}" data-hub-card data-index="${i}" data-title="${esc(c.title)}" data-detail="${esc(c.detail)}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="${esc(c.title)}">
              <span class="hub-card-k">${esc(c.label)}</span>
              <span class="hub-card-v">${esc(c.value)}</span>
            </button>
          </div>`).join('\n');
  const factorItems = factorInspectorItems(HOME_DEMO.sourceRoles);
  const sourcesText = (ids) => (ids && ids.length ? ids.join(', ') : 'Not listed');
  const hubItems = [
    { id: '0', label: 'Model', factor: 'Model energy', unit: 'Wh/token', range: factorItems[0].range, source: sourcesText(HOME_DEMO.sourceRoles.modelEnergy), used: factorItems[0].used },
    { id: '1', label: 'Routing', factor: 'Routing share', unit: 'share of tokens', range: 'Assumed 0 to 100%', source: 'Kleen routing map', used: `Provider and region split for default routing: ${HOME_DEMO.routingRegions} routing regions.` },
    { id: '2', label: 'Sources', factor: 'Public sources', unit: `${COUNT.sources} source rows`, range: `${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context`, source: 'Public source list with publisher, date and link', used: 'Every factor row links to its source and date.' },
    { id: '3', label: 'Range', factor: 'Low to high range', unit: 'around each mid value', range: `${factorItems[0].range} for model energy; ${factorItems[1].range} for PUE; ${factorItems[2].range} for WUE; ${factorItems[3].range} for grid carbon`, source: 'Method: ranges', used: `Range shown on this estimate: ${HOME_DEMO.hubRange}.` },
  ];
  const flowSteps = [
    { label: 'Entered', display: LEDGER.co2, kg: LEDGER.co2Kg },
    { label: 'Paid off', display: LEDGER.paid, kg: LEDGER.paidKg },
    { label: 'Pending', display: LEDGER.pending, kg: LEDGER.pendingKg },
    { label: 'Unretired', display: LEDGER.unretired, kg: LEDGER.unretiredKg },
  ];
  const flowItems = flowSteps.map((s, i) => `          <li class="flow-step${i === 0 ? ' is-active' : ''}" data-flow-step data-value="${esc(String(s.kg))}">
            <button type="button" class="flow-step-btn" data-flow-btn aria-pressed="${i === 0 ? 'true' : 'false'}">
              <span class="flow-step-k">${esc(s.label)}</span>
              <span class="flow-step-v"><span data-flow-num>${esc(s.display.replace(/ kg$/, ''))}</span><span class="flow-step-unit">kg</span></span>
            </button>
          </li>`).join('\n');
  const hubAlt = `How a request is counted. Four inputs connect by dotted lines into the Kleen engine in the center: Model: GPT-5; Routing: default routing; ${COUNT.sources} public sources: ${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context; Range: ${HOME_DEMO.hubRange}. The active card is highlighted, its connector is green, and the line below the hub describes the active card.`;
  const flowAlt = `The ledger flow. Entered ${LEDGER.co2}. Paid off ${LEDGER.paid}. Pending ${LEDGER.pending}. Unretired ${LEDGER.unretired}. Entered = paid off + pending + unretired.`;
  return `  <section class="section diagrams-section" id="diagrams" aria-labelledby="diagrams-title">
    <div class="wrap">
${sectionHead('Diagrams', 'How the numbers add up.', '<a class="inline-link" href="/mockup/method/">Read the method</a>')}
      <article class="diagram diagram-hub" data-diagram="hub" aria-labelledby="hub-diagram-title">
        <header class="diagram-head">
          <div>
            <p class="index-label">Request inputs</p>
            <h3 id="hub-diagram-title">How a request is counted.</h3>
          </div>
        </header>
        <div class="hub-stage" data-hub>
          <div class="hub-cards" role="group" aria-label="Parts of a request">
${hubCells}
          </div>
          <svg class="hub-connectors" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
${hubLines.map((d, i) => `              <mask id="hub-mask-${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><path class="hub-mask-path" d="${d}" /></mask>`).join('\n')}
            </defs>
${hubLines.map((d, i) => `            <path class="hub-line${i === 0 ? ' is-on' : ''}" data-hub-line="${i}" d="${d}" mask="url(#hub-mask-${i})" />`).join('\n')}
          </svg>
          <div class="hub-engine-wrap">
            <div class="hub-engine-link" data-hub-engine>
              <span class="hub-engine" aria-hidden="true">
                <span class="hub-pixels">${pixels}</span>
                <span class="hub-engine-name"><span class="sq"></span>Kleen engine</span>
              </span>
            </div>
            <p class="hub-readout" aria-hidden="true"><strong data-hub-readout-title>${esc(hubCards[0].title)}</strong><span data-hub-readout-detail>${esc(hubCards[0].detail)}</span></p>
          </div>
        </div>
        ${inspectorHtml(hubItems, { id: 'hub-inspector', label: 'Estimate inspector: request inputs' })}
        <div class="hub-foot"><a class="btn btn-secondary btn-sm" href="${hubHref}">Open the Analyze page ${ARROW_NE}</a></div>
        <p class="diagram-alt sr-only">${esc(hubAlt)}</p>
      </article>
      <article class="diagram diagram-flow" data-diagram="flow" aria-labelledby="flow-diagram-title">
        <header class="diagram-head">
          <div>
            <p class="index-label">Public ledger · demo test batches · no registry record</p>
            <h3 id="flow-diagram-title">The ledger flow.</h3>
          </div>
        </header>
        <ol class="flow-steps" aria-label="Public ledger flow">
${flowItems}
        </ol>
        <p class="diagram-alt sr-only">${esc(flowAlt)}</p>
      </article>
      ${homeTickerHtml()}
    </div>
  </section>`;
}
function homeTickerHtml() {
  const items = [
    [`${LEDGER.co2}`, 'CO2 entered', false],
    [`${LEDGER.paid}`, 'paid off · demo test batches', true],
    [`${LEDGER.pending}`, 'pending', false],
    [`${LEDGER.unretired}`, 'unretired', false],
    [`${COUNT.sources}`, `public sources · ${COUNT.numericSources} numeric, ${COUNT.otherSources} context`, false],
    [`${COUNT.countries}`, 'covered regions with grid carbon', false],
  ];
  return `<div class="ticker-band" data-reveal aria-label="Public ledger figures">
      <ul class="ticker-group" role="list">
${items.map(([value, label, paid]) => `        <li class="ticker-item${paid ? ' is-paid' : ''}"><strong>${esc(value)}</strong><span>${esc(label)}</span></li>`).join('\n')}
      </ul>
  </div>`;
}
function homeStatsHtml() {
  const blocks = Array.from({ length: 48 }, (_, i) => {
    const x = i % 12, y = Math.floor(i / 12);
    const on = [[2, 1], [4, 1], [6, 2], [7, 1], [9, 2], [10, 1], [3, 3], [5, 2], [8, 3], [1, 2], [11, 2], [4, 3]].some(([px, py]) => px === x && py === y);
    return `<i${on ? ' class="on"' : ''}></i>`;
  }).join('');
  const items = [
    [LEDGER.paid.replace(' kg', ''), 'kg CO2 paid off · demo test batches'],
    [LEDGER.pending.replace(' kg', ''), 'kg CO2 pending'],
    [String(COUNT.countries), 'covered regions with grid carbon'],
    [String(COUNT.sources), `public sources: ${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context`],
  ];
  return `<section class="home-stats" id="home-stats" aria-labelledby="home-stats-title">
    <div class="wrap">
      <div class="sec-head" data-reveal>
        <p class="eyebrow"><span class="sq" aria-hidden="true"></span>Kleen</p>
        <h2 id="home-stats-title">Sourced numbers for AI use.</h2>
      </div>
      <div class="stats-stage" data-reveal>
        <div class="stats-pixels" aria-hidden="true">${blocks}</div>
        <div class="stats-grid">
${items.map(([n, label]) => `          <div class="stat-item"><span class="stat-big-num">${n}</span><span class="stat-cap">${label}</span></div>`).join('\n')}
        </div>
      </div>
    </div>
  </section>`;
}

function heroWorkHtml() {
  const def = HOME_WORKLOADS.find((w) => w.id === '4m') || HOME_WORKLOADS[1];
  const buttons = HOME_WORKLOADS.map((w) => `              <button type="button" class="hero-work-btn${w.id === def.id ? ' is-active' : ''}" data-hero-work="${w.id}" data-co2="${esc(w.co2)}" data-co2-range="${esc(w.co2Range)} g" data-energy="${esc(w.energy)}" data-water="${esc(w.water)}" aria-pressed="${w.id === def.id}" aria-label="${esc(w.label)} tokens">${esc(w.label)}</button>`).join('\n');
  return `        <div class="hero-work" data-hero-work-root>
          <div class="hero-work-head">
            <span class="index-label">Workload</span>
            <div class="hero-work-control">
              <div class="hero-work-opts" role="group" aria-label="Workload tokens">
${buttons}
              </div>
              <span class="hero-work-unit" aria-hidden="true">tokens</span>
            </div>
          </div>
          <div class="hero-figure" data-hero-figure aria-live="polite">
            <span class="hero-figure-main"><strong data-hero-co2>${esc(def.co2)}</strong><span class="hero-figure-unit">g CO2</span></span>
            <span class="hero-figure-range">range <span data-hero-range>${esc(def.co2Range)} g</span></span>
          </div>
          <div class="hero-figure-meta">
            <span>Energy <strong data-hero-energy>${esc(def.energy)}</strong></span>
            <span>Water <strong data-hero-water>${esc(def.water)}</strong></span>
          </div>
        </div>`;
}

mains.home = `  <section class="hero hero-lg hero-craft" id="hero" aria-labelledby="hero-title">
    <div class="wrap">
      <p class="eyebrow" data-reveal><span class="sq" aria-hidden="true"></span>Kleen</p>
      <h1 id="hero-title" data-reveal><span class="hero-line">Estimate the <em>footprint</em></span><span class="hero-line">of AI use.</span></h1>
      <div class="hero-grid">
        <div class="hero-copy" data-reveal>
          <p class="lede">Energy, water and CO2 for AI use, from ${COUNT.sources} public sources: ${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context.</p>
          <div class="actions">
            <a class="btn btn-primary btn-lg btn-arrow" href="${planLink('Free')}">Analyze a request ${ARROW_NE}</a>
            <a class="btn btn-quiet btn-lg" href="/ledger/">See the ledger</a>
          </div>
          <div class="hero-proof-line">
            <span class="hero-proof-label">Demo test batches · no registry record</span>
            <span class="hero-proof-num"><strong>${LEDGER.paid}</strong> CO2</span>
            <span class="hero-proof-sep" aria-hidden="true">·</span>
            <span class="hero-proof-regions"><strong>${COUNT.countries}</strong> covered regions with grid carbon</span>
            <a class="hero-proof-go" href="/ledger/">View the public ledger <span aria-hidden="true">&rarr;</span></a>
            <a class="hero-method-link" href="/mockup/method/">Read the method</a>
          </div>
        </div>
        <div class="hero-side" data-reveal>
${heroWorkHtml()}
          <figure class="hero-art hero-art-lg" id="hero-art" role="img" aria-label="Pixel map of the world with 12 green data center pins: Ashburn, Boydton, Santa Clara, Oregon (The Dalles), Dublin, Frankfurt, Singapore, Tokyo, Sydney, Sao Paulo, Johannesburg and Mumbai.">
            <div class="map-stage" id="map-stage">
              <canvas class="pixel-canvas hero-canvas" id="hero-map" width="360" height="72" aria-hidden="true"></canvas>
            </div>
          </figure>
        </div>
      </div>
    </div>
  </section>
  <section class="proof-band" aria-labelledby="proof-title">
    <div class="wrap">
      <div class="proof-head" data-reveal>
        <p class="eyebrow"><span class="sq" aria-hidden="true"></span>Public ledger &middot; 23 December 2026</p>
        <h2 id="proof-title">Every test kilogram reconciled.</h2>
        <p class="proof-demo"><span class="badge badge-accent">Demo ledger</span> Fixed test data · no registry record</p>
      </div>
      <p class="proof-eq" data-reveal aria-label="${LEDGER.co2} CO2 entered equals ${LEDGER.paid} paid off plus ${LEDGER.pending} pending plus ${LEDGER.unretired} unretired.">
        <span class="proof-term"><strong>${LEDGER.co2}</strong><span>CO2 entered</span></span>
        <span class="proof-pair"><span class="proof-op" aria-hidden="true">=</span><span class="proof-term is-paid"><strong>${LEDGER.paid}</strong><span>paid off</span></span></span>
        <span class="proof-pair"><span class="proof-op" aria-hidden="true">+</span><span class="proof-term"><strong>${LEDGER.pending}</strong><span>pending</span></span></span>
        <span class="proof-pair"><span class="proof-op" aria-hidden="true">+</span><span class="proof-term"><strong>${LEDGER.unretired}</strong><span>unretired</span></span></span>
      </p>
      <div class="proof-foot" data-reveal>
        <div class="actions">
          <a class="btn btn-primary" href="/ledger/">View the public ledger</a>
          <a class="btn btn-secondary" href="/mockup/carbon/sources/">View the sources</a>
        </div>
      </div>
    </div>
  </section>
  ${homeSignatureHtml()}
  ${homeDiagramsHtml()}
${estimateSection()}
  <section class="section" id="plans-teaser" aria-labelledby="plans-teaser-title">
    <div class="wrap">
${sectionHead('Kleen Analyze plans', 'Six plans, from Free to Government.', `Free $${PLAN_PRICES.free} &middot; Personal $${PLAN_PRICES.personal} a month. Demo price: test checkout.`)}
      <div class="actions">
        <a class="btn btn-primary" href="/mockup/pricing/">See plans</a>
      </div>
    </div>
  </section>
  <section class="section" id="chat-plans" aria-label="Kleen Chat preview">
    <div class="wrap">
${sectionHead('Kleen Chat', 'Preview Kleen Chat.')}
      ${chatPreviewPanel()}
    </div>
  </section>
  ${homeStatsHtml()}
${closing({
  title: 'Start with one request.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/chat/', label: 'Open Kleen Chat preview' },
  ],
})}`;


export { buildChatMain, mains };
