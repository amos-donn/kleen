// Carbon docs pages: data centers, sources and changelog.
import { area, routing, sourcedRegions, sourcedProviders, sourcedRouting, engine } from './data.mjs';
import { COUNT, COVERAGE, sourceUse, defaultSourceUse, esc, planLink } from './present.mjs';
import { closing, dcDate, hero, sectionHead, rows, stats } from './ui.mjs';

const mains = {};

function dcSourceLabel(url) {
  try {
    const h = new URL(url).hostname.replace(/^www\./, '');
    if (h === 'ourworldindata.org') return 'Our World in Data';
    if (h === 'files.ember-energy.org') return 'Ember';
    if (h === 'github.com') return 'Kleen routing map';
    if (h === 'developers.openai.com') return 'OpenAI docs';
    if (h === 'platform.claude.com') return 'Anthropic docs';
    if (h === 'docs.cloud.google.com') return 'Google Cloud docs';
    if (h === 'docs.grok.com') return 'xAI docs';
    if (h === 'docs.mistral.ai') return 'Mistral docs';
    if (h === 'openrouter.ai') return 'OpenRouter';
    if (h === 'datacenters.google' || h === 'services.google.com' || h === 'sustainability.google') return 'Google';
    if (h === 'sustainability.atmeta.com') return 'Meta';
    if (h === 'sustainability.aboutamazon.com') return 'AWS';
    if (h === 'datacenters.microsoft.com' || h === 'cdn-dynmedia-1.microsoft.com') return 'Microsoft';
    if (h === 'investor.digitalrealty.com' || h === 'go2.digitalrealty.com' || h === 'delivery-p112322-e1154416.adobeaemcloud.com') return 'Report';
    return h;
  } catch (e) { return 'Source'; }
}
function dcLink(url, label) {
  if (!url) return '';
  return `<a class="inline-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label || dcSourceLabel(url))}</a>`;
}
function dcWueInfo(note) {
  const raw = String(note || '');
  const ym = raw.match(/^(FY\d+|\d{4})/);
  const sm = raw.match(/source:\s*(https?:\/\/[^\s;]+)/);
  return { year: ym ? ym[1] : '', url: sm ? sm[1] : '' };
}
const dcNum = (v) => Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 });
const dcRegionRows = sourcedRegions.map((r) => `            <tr data-region-code="${esc(r.code)}">
              <th scope="row">${esc(r.name)} <span class="source-id">${esc(r.code)}</span></th>
              <td class="num" data-label="Grid carbon (g CO2e/kWh)">${esc(dcNum(r.gridCarbon))}</td>
              <td data-label="Year">${esc(String(r.gridYear))}</td>
              <td data-label="Source">${dcLink(r.gridSource, dcSourceLabel(r.gridSource))}</td>
            </tr>`).join('\n');
const dcProviderRows = sourcedProviders.map((p) => {
  const w = dcWueInfo(p.wueNote);
  const pue = p.pue == null ? '<span class="dim">not published</span>' : `${esc(dcNum(p.pue))} <span class="source-id">${esc(String(p.pueYear))}</span>`;
  const wue = p.wue == null ? '<span class="dim">not published</span>' : `${esc(dcNum(p.wue))} <span class="source-id">${esc(String(w.year))}</span>`;
  const links = [];
  if (p.pueSource) links.push(dcLink(p.pueSource, `PUE source · ${dcSourceLabel(p.pueSource)}`));
  if (w.url) links.push(dcLink(w.url, `WUE source · ${dcSourceLabel(w.url)}`));
  return `            <tr data-provider="${esc(p.name)}">
              <th scope="row">${esc(p.name)}</th>
              <td class="num" data-label="PUE">${pue}</td>
              <td class="num" data-label="WUE (L/kWh)">${wue}</td>
              <td data-label="Sources">${links.length ? links.join('<br>') : '<span class="dim">—</span>'}</td>
            </tr>`;
}).join('\n');
const dcRoutingRows = sourcedRouting.map((r) => {
  const known = r.hostKnown === 'yes';
  return `            <tr data-model="${esc(r.model)}" data-host-known="${known ? 'yes' : 'no'}">
              <th scope="row"><span class="mono">${esc(r.model)}</span></th>
              <td data-label="Provider">${esc(r.provider)}</td>
              <td data-label="Host">${known ? esc(r.provider) : '<span class="dim">Unknown</span>'}</td>
              <td data-label="Routing">${known ? esc(r.note) : 'Routing is unknown for this model.'}</td>
              <td data-label="Source">${dcLink(r.sourceUrl, dcSourceLabel(r.sourceUrl))}</td>
            </tr>`;
}).join('\n');

mains.carbon = `${hero({
  eyebrow: 'Carbon',
  title: 'Carbon, with the data shown.',
  lede: 'A test tonne is 1,000 kg CO2 in a demo test batch. It is not a registry credit.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}
  <section class="section" aria-labelledby="carbon-pages-title">
    <div class="wrap">
${sectionHead('Carbon pages', 'Four pages.')}
${rows([
  ['<a class="inline-link" href="/mockup/carbon/credits/">Carbon test batches</a>', 'Estimate test batches from AI use and try a test order.'],
  ['<a class="inline-link" href="/mockup/carbon/sources/">Sources</a>', `${COUNT.sources} public sources: ${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context.`],
  ['<a class="inline-link" href="/mockup/carbon/data-centers/">Data centers</a>', `${COVERAGE.regions}, ${COVERAGE.reviewed} and ${COVERAGE.routingModels}.`],
  ['<a class="inline-link" href="/mockup/carbon/changelog/">Changelog</a>', 'Dated changes to the engine, data and site.'],
])}
    </div>
  </section>
  <section class="section" aria-labelledby="grid-carbon-title">
    <div class="wrap">
${sectionHead('Grid carbon', 'The grid carbon figure in the data.')}
${rows([
  ['Grid carbon', `${COUNT.regionsWithData} of ${COUNT.regions} covered regions with grid carbon, each with a year and source.`],
  ['Providers', `${COVERAGE.reviewed}. ${COVERAGE.pue}.`],
  ['Model routing', `${COVERAGE.routingModels}.`],
])}
      <p class="note-line mt-16"><a class="inline-link" href="/mockup/carbon/data-centers/">Grid carbon details</a></p>
    </div>
  </section>
${closing({
  title: 'See where the estimates come from.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}`;

mains['carbon/data-centers'] = `${hero({
  eyebrow: 'Carbon &middot; Data centers',
  title: `${COUNT.regionsWithData} regions with grid carbon. ${COUNT.sourcedProviders} providers reviewed.`,
  lede: 'Grid carbon, PUE, WUE and model routing, each with its year and source.',
  actions: [
    { cls: 'btn-primary', href: '/#/', label: 'Open Kleen Analyze' },
    { cls: 'btn-secondary', href: '/mockup/carbon/sources/', label: 'See the sources' },
  ],
})}
  <section class="section" aria-labelledby="map-counts">
    <div class="wrap">
${sectionHead('Coverage', 'What the data covers.')}
${stats([[COUNT.regionsWithData, 'covered regions with grid carbon'], [COUNT.sourcedProviders, 'providers reviewed for PUE and WUE'], [COUNT.providersWithPueWue, 'publish PUE and WUE'], [COUNT.routedModels, 'models: 19 known hosting, 5 vendor-average']])}
      <p class="note-line mt-16">${COUNT.providers} provider routing keys: ${COUNT.sourcedProviders} reviewed for PUE and WUE, ${COUNT.providersWithPueWue} publish both, ${COUNT.sourcedProviders - COUNT.providersWithPueWue} publish neither; ${COUNT.providers - COUNT.sourcedProviders} have no PUE or WUE row. ${COUNT.sites} sites and cloud regions, with ${COUNT.anchors} anchor rows excluded.</p>
    </div>
  </section>
  <section class="section" aria-labelledby="dc-regions-title">
    <div class="wrap">
${sectionHead('Regions', `${COUNT.regionsWithData} of ${COUNT.regions} covered regions with grid carbon.`)}
      <details class="show-all">
        <summary><span class="show-all-open">Show all</span><span class="show-all-close">Show less</span></summary>
        <div class="table-wrap">
          <table class="ftable dc-table">
            <caption class="sr-only">Region grid carbon, year and source</caption>
            <thead><tr><th scope="col">Region</th><th scope="col">Grid carbon (g CO2e/kWh)</th><th scope="col">Year</th><th scope="col">Source</th></tr></thead>
            <tbody>
${dcRegionRows}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  </section>
  <section class="section" aria-labelledby="dc-providers-title">
    <div class="wrap">
${sectionHead('Providers', `${COUNT.sourcedProviders} providers. ${COUNT.providersWithPueWue} publish PUE and WUE.`)}
      <div class="table-wrap">
        <table class="ftable dc-table">
          <caption class="sr-only">Provider PUE, WUE, year and source</caption>
          <thead><tr><th scope="col">Provider</th><th scope="col">PUE</th><th scope="col">WUE (L/kWh)</th><th scope="col">Sources</th></tr></thead>
          <tbody>
${dcProviderRows}
          </tbody>
        </table>
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="dc-routing-title">
    <div class="wrap">
${sectionHead('Model routing', `${COUNT.routedModels} models: ${COUNT.hostKnown} with known hosting, ${COUNT.hostUnknown} on vendor-average.`)}
      <details class="show-all">
        <summary><span class="show-all-open">Show all</span><span class="show-all-close">Show less</span></summary>
        <div class="table-wrap">
          <table class="ftable dc-table">
            <caption class="sr-only">Model provider, host, routing note and source</caption>
            <thead><tr><th scope="col">Model</th><th scope="col">Provider</th><th scope="col">Host</th><th scope="col">Routing</th><th scope="col">Source</th></tr></thead>
            <tbody>
${dcRoutingRows}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  </section>
  <section class="section" aria-labelledby="map-rows">
    <div class="wrap">
${sectionHead('Details', 'What is in the file.')}
${rows([
  ['Providers', `${COVERAGE.reviewed}; ${COUNT.providersWithPueWue} with both PUE and WUE; ${COUNT.providers - COUNT.sourcedProviders} of ${COUNT.providers} routing keys have no PUE or WUE row.`],
  ['Models', `${COUNT.hostKnown} with known hosting, ${COUNT.hostUnknown} on vendor-average.`],
  ['Grid years', '2024 and 2025.'],
  ['Provider years', '2024 to FY25 (1 Jul 2024 to 30 Jun 2025).'],
  ['Data read', `${dcDate(COUNT.readDate)}.`],
])}
    </div>
  </section>
${closing({
  title: 'Price a request in the browser.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/carbon/sources/', label: 'See the sources' },
  ],
})}`;

const MONTHS_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_SHORT = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };
function formatSourceDate(value) {
  const raw = String(value || '').trim();
  if (!raw) return 'Date not listed';
  let m = raw.match(/^(\d{4})-(\d{2})-(\d{2})(.*)$/);
  if (m) return `${Number(m[3])} ${MONTHS_FULL[Number(m[2]) - 1]} ${m[1]}${m[4] || ''}`;
  m = raw.match(/^(\d{4})-(\d{2})$/);
  if (m) return `${MONTHS_FULL[Number(m[2]) - 1]} ${m[1]}`;
  if (/^Nov-Dec\s+2026$/.test(raw)) return 'November to December 2026';
  m = raw.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\.?\s+(\d{4})(.*)$/);
  if (m) {
    const mi = MONTHS_SHORT[m[2].toLowerCase().slice(0, 3)];
    if (mi !== undefined) return `${Number(m[1])} ${MONTHS_FULL[mi]} ${m[3]}${m[4] || ''}`;
  }
  m = raw.match(/^([A-Za-z]{3,9})\.?\s+(\d{4})$/);
  if (m) {
    const mi = MONTHS_SHORT[m[1].toLowerCase().slice(0, 3)];
    if (mi !== undefined) return `${MONTHS_FULL[mi]} ${m[2]}`;
  }
  return raw;
}
const sourceRowsHtml = Object.keys(area.sources)
  .map((id) => ({ id, s: area.sources[id], uses: sourceUse.get(id) || [defaultSourceUse(area.sources[id] || {})] }))
  .sort((a, b) => String(a.s.publisher || '').localeCompare(String(b.s.publisher || '')) || String(a.s.title || '').localeCompare(String(b.s.title || '')) || a.id.localeCompare(b.id))
  .map(({ id, s, uses }) => {
    const title = s.url ? `<a class="inline-link" href="${esc(s.url)}" rel="noopener">${esc(s.title)}</a>` : esc(s.title);
    const metaHtml = uses.map((u) => `            <div class="source-meta"><strong>Factor:</strong> ${esc(u.factor)} &middot; <strong>Unit:</strong> ${esc(u.unit)} &middot; <strong>Range:</strong> ${esc(u.range)}</div>`).join('\n');
    const statusHtml = s.status ? `\n            <div class="source-meta source-status"><strong>Status:</strong> ${esc(s.status)}</div>` : '';
    return `        <div class="row source-row" id="src-${esc(id)}" data-source-id="${esc(id)}">\n          <dt>${title}<span class="source-id">${esc(id)}</span></dt>\n          <dd>${esc(s.publisher || 'Publisher not listed')} &middot; ${esc(formatSourceDate(s.date))}\n${metaHtml}${statusHtml}\n          </dd>\n        </div>`;
  }).join('\n');
mains['carbon/sources'] = `${hero({
  eyebrow: 'Carbon &middot; Sources',
  title: `${COUNT.sources} sources: ${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context.`,
  lede: `Grid carbon, water, energy and routing. Read ${dcDate(COUNT.readDate)}.`,
  actions: [
    { cls: 'btn-primary', href: '/#/', label: 'Open Kleen Analyze' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}
  <section class="section" aria-labelledby="source-list">
    <div class="wrap">
${sectionHead('Source list', `${COUNT.sources} sources: ${COUNT.numericSources} numeric factor rows, ${COUNT.otherSources} routing and context.`)}
      <dl class="rows source-rows">
${sourceRowsHtml}
      </dl>
    </div>
  </section>
${closing({
  title: 'See where the estimates come from.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}`;

const changelogEntries = [
  ['26 December 2026', 'Data', `Sourced data in the engine: ${COUNT.regionsWithData} of ${COUNT.regions} covered regions with grid carbon, ${COUNT.sourcedProviders} providers reviewed for PUE and WUE (${COUNT.providersWithPueWue} publish both; ${COUNT.providers - COUNT.sourcedProviders} of ${COUNT.providers} routing keys have no PUE or WUE row), ${COUNT.routedModels} models with routing, and no silent region fallback.`],
  ['25 December 2026', 'Site', 'Clearer landing proof, a plan compare table and tighter wording.'],
  ['24 December 2026', 'Plans', 'Six Analyze plans. Kleen Chat opens as one preview.'],
  ['23 December 2026', 'Site', 'Landing pages rebuilt with an estimate calculator, a local API preview and a test checkout.'],
  ['21 December 2026', 'Data', `Area profile v1.1 read: ${COUNT.sites} sites and cloud regions (${COUNT.anchors} anchor rows excluded), ${COUNT.countries} covered regions with grid carbon, ${COUNT.sources} sources, ${COUNT.providers} provider routing keys, ${COUNT.models} models.`],
];
mains['carbon/changelog'] = `${hero({
  eyebrow: 'Carbon &middot; Changelog',
  title: 'What changed, and when.',
  lede: 'Dated entries for the engine, data and site.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}
  <section class="section" aria-labelledby="changelog-title">
    <div class="wrap">
${sectionHead('Changelog', 'Latest first.')}
${rows(changelogEntries.map(([d, tag, text]) => [`${d} &middot; <span class="badge">${tag}</span>`, text]))}
    </div>
  </section>
${closing({
  title: 'See the current numbers.',
  actions: [
    { cls: 'btn-primary', href: '/#/', label: 'Open Kleen Analyze' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}`;


export { mains };
