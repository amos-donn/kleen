// Build the public pages from shared modules and write site/ and docs/.
import fs from 'node:fs';
import path from 'node:path';
import { PLAN_ORDER } from './site/app/plans.js';
import { mains as landingMains, buildChatMain } from './build/landing.mjs';
import { mains as planMains } from './build/pages-plans.mjs';
import { mains as devMains } from './build/pages-developers.mjs';
import { mains as appMains, ledgerMain } from './build/pages-app.mjs';
import { mains as carbonMains } from './build/pages-carbon.mjs';
import { mains as docMains, legalPages, legalMain, contactMain } from './build/pages-docs.mjs';
import { writeDocsOutput } from './build/docs-output.mjs';
import { PROJECT_ROOT, ROOT, SITE_URL, ledgerData } from './build/data.mjs';
import { siteUrl, COUNT, LEDGER } from './build/present.mjs';
import { pageHtml } from './build/shell.mjs';
import { pricingRedirect } from './build/page-pricing-redirect.mjs';
import { mockupsIndexMain } from './build/page-mockups.mjs';
import { notFoundMain } from './build/page-404.mjs';
import { docsMain } from './build/page-docs-index.mjs';

const mains = { ...landingMains, ...planMains, ...devMains, ...appMains, ...carbonMains, ...docMains };

/* ---------- write files ---------- */
function write(rel, html) {
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, html);
  console.log('wrote', 'site/' + rel);
}

const landingPages = [
  ['', { title: 'Estimate the footprint of AI use', desc: `Energy, water and CO2 for AI use, from ${COUNT.sources} public sources: ${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context.`, main: mains.home, scripts: ['/mockup/mockup.js'], bodyClass: 'landing-home' }],
  ['analyze', { title: 'Kleen Analyze', desc: `Energy, water and CO2 for ${COUNT.models} models in ${COUNT.countries} covered regions. One calculator, ranges and sources. No estimate where grid data is missing.`, main: mains.analyze, scripts: ['/mockup/mockup.js'] }],
  ['free', { title: 'Free plan', desc: 'Every estimate, no account. Enter tokens for energy, water and CO2 with a range, sources and stated assumptions.', main: mains.free, scripts: ['/mockup/mockup.js'] }],
  ['trial', { title: '14 day Trial', desc: '14 days of Personal: provider keys, exports and full history.', main: mains.trial }],
  ['personal', { title: 'Personal plan', desc: 'Personal plan: provider keys, exports and full history.', main: mains.personal }],
  ['business', { title: 'Business plan', desc: 'Business plan: 5 seats, roles, provider keys and exports.', main: mains.business }],
  ['enterprise', { title: 'Enterprise', desc: 'Enterprise plan: custom terms by agreement.', main: mains.enterprise }],
  ['government', { title: 'Government', desc: 'Energy and carbon figures tied to a public source and a clear method, for public agencies.', main: mains.government }],
  ['integrations', { title: 'Integrations', desc: 'Slack, Google Sheets and webhook settings.', main: mains.integrations, scripts: ['/mockup/live-tools.js'] }],
  ['developers', { title: 'Developer', desc: 'Kleen API and SDK preview: response shape, code examples and a local runner.', main: mains.developers }],
  ['developers/api', { title: 'API', desc: 'API response shape and a local preview.', main: mains.api, scripts: ['/mockup/live-tools.js'] }],
  ['developers/sdk', { title: 'SDK examples', desc: 'JavaScript and Python code examples for the Kleen response shape.', main: mains.sdk, scripts: ['/mockup/live-tools.js'] }],
  ['carbon', { title: 'Carbon', desc: `${COUNT.regionsWithData} regions with grid carbon, ${COUNT.sources} public sources, ${COUNT.providers} provider routing keys and ${COUNT.routedModels} models.`, main: mains.carbon }],
  ['carbon/credits', { title: 'Carbon test batches', desc: 'Estimate tCO2e test batches from AI use and try a test order. Not a registry credit.', main: mains.credits, scripts: ['/mockup/live-tools.js'] }],
  ['carbon/data-centers', { title: 'Data centers', desc: `${COUNT.regionsWithData} regions with grid carbon, ${COUNT.sourcedProviders} providers reviewed for PUE and WUE, ${COUNT.providers} provider routing keys, and ${COUNT.routedModels} models: ${COUNT.hostKnown} with known hosting, ${COUNT.hostUnknown} on vendor-average.`, main: mains['carbon/data-centers'] }],
  ['carbon/sources', { title: 'Sources', desc: `${COUNT.sources} public sources: ${COUNT.numericSources} numeric factor rows, ${COUNT.otherSources} routing and context, with title, publisher, date, factor, unit and range for each.`, main: mains['carbon/sources'] }],
  ['carbon/changelog', { title: 'Changelog', desc: 'Dated entries for changes to the Kleen engine, data and site, latest first.', main: mains['carbon/changelog'] }],
  ['pricing', { title: 'Plans and pricing', desc: 'Compare the six Kleen plans: Free, Trial, Personal, Business, Enterprise and Government.', main: mains.pricing, scripts: ['/mockup/pricing-compare.js'] }],
  ['method', { title: 'Method', desc: 'How Kleen counts energy, water and CO2. Formulas, ranges and confidence.', main: mains.method }],
  ['about', { title: 'About', desc: 'Kleen shows the energy, water and CO2 of AI use, with a range, sources and stated assumptions.', main: mains.about }],
];

for (const [slug, p] of landingPages) {
  const rel = `mockup/${slug ? slug + '/' : ''}`;
  write(`${rel}index.html`, pageHtml({ ...p, path: `/${rel}` }));
}
write('mockup/chat/index.html', pageHtml({
  title: 'Kleen Chat preview', desc: 'Kleen Chat preview with 24 model choices. Replies are scripted; carbon figures come from the Kleen engine.',
  path: '/mockup/chat/', image: 'chat', main: buildChatMain(), scripts: ['/mockup/chat.js'], rawMain: true,
}));

// /mockup/pricing/ is the standalone pricing page. /pricing/ redirects to it.
write('pricing/index.html', pricingRedirect);

for (const key of Object.keys(legalPages)) {
  write(`${key}/index.html`, pageHtml({
    title: legalPages[key].title, desc: legalPages[key].desc, path: `/${key}/`, main: legalMain(key),
  }));
}
const signinMain = fs.readFileSync(path.join(PROJECT_ROOT, 'landing-src/signin-main.raw.html'), 'utf8');
write('signin.html', pageHtml({
  title: 'Sign in or create an account', desc: 'Sign in to Kleen or create an account for Kleen Analyze. Kleen Chat is a preview.',
  path: '/signin', bodyClass: 'signin-body', rawMain: true, main: signinMain, scripts: ['/mockup/signin.js'],
}).replace('<link rel="stylesheet" href="/theme.css">', '<link rel="stylesheet" href="/mockup/signin.css">\n<link rel="stylesheet" href="/theme.css">'));
write('contact/index.html', pageHtml({
  title: 'Contact', desc: 'Contact Kleen. Messages save to your Inbox.',
  path: '/contact/', main: contactMain, scripts: ['/mockup/live-tools.js'],
}));
write('ledger/ledger-data.js', `window.KLEEN_LEDGER = ${JSON.stringify(ledgerData)};\nexport default window.KLEEN_LEDGER;\n`);
const pickFields = (obj, keys) => {
  const out = {};
  for (const key of keys) if (obj[key] !== undefined) out[key] = obj[key];
  return out;
};
const ledgerLean = {
  payments: ledgerData.payments.map((p) => pickFields(p, [
    'id', 'ts', 'status', 'covers', 'kg', 'paidOffKg', 'pendingKg', 'portfolio', 'portfolioName',
    'amountUsd', 'receiptId', 'referenceId', 'projectName', 'registryName', 'retirementDate',
  ])),
  entries: ledgerData.entries.map((e) => pickFields(e, [
    'id', 'ts', 'account', 'model', 'modelName', 'tokens', 'co2Kg', 'paidKg', 'pendingKg',
    'unretiredKg', 'confidence', 'paymentId', 'paymentIds',
  ])),
};
write('ledger/ledger-data-lean.js', `export default ${JSON.stringify(ledgerLean)};\n`);
const ledgerPaidPayments = ledgerData.payments
  .filter((p) => p.status === 'paid')
  .map((p) => pickFields(p, [
    'id', 'ts', 'status', 'portfolio', 'portfolioName', 'paidOffKg', 'kg',
    'referenceId', 'projectName', 'registryName', 'retirementDate',
  ]));
write('ledger/ledger-payments.js', `export default ${JSON.stringify(ledgerPaidPayments)};\n`);
write('ledger/index.html', pageHtml({
  title: 'Public ledger', desc: 'How much CO2 is in demo test batches, and the entries and payments recorded in the public ledger.',
  path: '/ledger/', main: ledgerMain,
}).replace('<link rel="stylesheet" href="/theme.css">', '<link rel="stylesheet" href="/ledger/ledger.css">\n<script type="module" src="/ledger/ledger.js"></script>\n<script>(function(){function f(){if(window.__kleenLedgerReady)return;var b=document.getElementById("ledger-boot-error");if(b)b.hidden=false;}window.__kleenLedgerBootTimer=setTimeout(f,8000);window.addEventListener("error",function(e){if(e&&e.target&&e.target.tagName==="SCRIPT")f();},true);})();</script>\n<link rel="stylesheet" href="/theme.css">'));
write('mockups/index.html', pageHtml({
  title: 'Mockups', desc: 'Four Kleen design mockup folders: carbon ledger, carbon payments, integrations and Kleen Chat.',
  path: '/mockups/', main: mockupsIndexMain,
}));

write('404.html', pageHtml({
  title: 'Page not found', desc: 'This page does not exist. Go to the landing page or open the app.',
  path: '/404.html', noindex: true, main: notFoundMain,
}));

write('docs/index.html', pageHtml({
  title: 'Developer docs', desc: 'Kleen developer docs: API preview, request and response shape, local preview keys and SDK examples.',
  path: '/docs/', main: docsMain,
}));

const PUBLIC_PATHS = [
  '/docs/',
  '/', '/signin',
  '/mockup/', '/mockup/analyze/', '/mockup/pricing/', '/mockup/free/', '/mockup/trial/', '/mockup/personal/', '/mockup/business/',
  '/mockup/enterprise/', '/mockup/government/', '/mockup/integrations/', '/mockup/developers/',
  '/mockup/developers/api/', '/mockup/developers/sdk/', '/mockup/carbon/', '/mockup/carbon/credits/', '/mockup/carbon/data-centers/',
  '/mockup/carbon/sources/', '/mockup/carbon/changelog/', '/mockup/method/', '/mockup/about/', '/mockup/chat/',
  '/ledger/', '/contact/', '/terms/', '/privacy/', '/cookies/', '/dpa/',
];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PUBLIC_PATHS.map((p) => `  <url>\n    <loc>${siteUrl(p)}</loc>\n  </url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('done. plans=' + PLAN_ORDER.length + ', ledger paid=' + LEDGER.paid + ', public paths=' + PUBLIC_PATHS.length);


writeDocsOutput();
