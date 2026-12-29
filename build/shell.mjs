// Page shell: navigation, header, footer, share metadata and page wrapper.
import { SITE_URL, routing } from './data.mjs';
import { siteUrl, SHARE_IMAGES, FAVICON_LINKS, COUNT, esc, planLink } from './present.mjs';
import { ICON, cards } from './ui.mjs';

/* ---------- shared shell ---------- */
const NAV_SECTIONS = [
  {
    id: 'mega-panel', btn: 'mega-btn', label: 'Product',
    cols: [
      { title: 'KLEEN ANALYZE', items: [
        { href: '/mockup/analyze/', title: 'Kleen Analyze', desc: `Energy, water and CO2 for ${COUNT.models} models in ${COUNT.countries} covered regions.`, ico: 'analyze' },
      ] },
      { title: 'KLEEN CHAT', items: [
        { href: '/mockup/chat/', title: 'Kleen Chat preview', desc: '24 models. Carbon on every reply.', ico: 'chat' },
      ] },
    ],
  },
  {
    id: 'dev-menu', btn: 'dev-btn', label: 'Developer',
    cols: [
      { title: 'DEVELOPER', items: [
        { href: '/mockup/developers/', title: 'Overview', desc: 'API, SDK and local runner.', ico: 'dev' },
        { href: '/mockup/developers/api/', title: 'API', desc: 'Request and response shape.', ico: 'api' },
        { href: '/mockup/developers/sdk/', title: 'SDK', desc: 'JavaScript and Python examples.', ico: 'sdk' },
      ] },
      { title: 'CONNECT', items: [
        { href: '/mockup/integrations/', title: 'Integrations', desc: 'Preview: Slack, Sheets and webhooks.', ico: 'integrations' },
        { href: '/contact/', title: 'Contact', desc: 'Send a message.', ico: 'contact' },
      ] },
    ],
  },
  {
    id: 'carbon-menu', btn: 'carbon-btn', label: 'Carbon',
    cols: [
      { title: 'CARBON', items: [
        { href: '/ledger/', title: 'Ledger', desc: 'Test batches and payments.', ico: 'ledger' },
        { href: '/mockup/carbon/credits/', title: 'Carbon test batches', desc: 'Estimate tCO2e test batches and test orders.', ico: 'credits' },
      ] },
      { title: 'DATA', items: [
        { href: '/mockup/carbon/data-centers/', title: 'Data centers', desc: `${COUNT.sites} sites · ${COUNT.countries} covered regions · ${COUNT.providers} routing providers.`, ico: 'centers' },
        { href: '/mockup/carbon/sources/', title: 'Sources', desc: `${COUNT.sources} public sources: ${COUNT.numericSources} numeric, ${COUNT.otherSources} routing and context.`, ico: 'sources' },
        { href: '/mockup/carbon/changelog/', title: 'Changelog', desc: 'Site and data updates.', ico: 'changelog' },
      ] },
    ],
  },
];

function menuCard(item) {
  return `            <a class="menu-card" href="${item.href}">
              <span class="menu-text">
                <span class="menu-title">${esc(item.title)}</span>
                <span class="menu-desc">${esc(item.desc)}</span>
              </span>
              <span class="menu-ico" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[item.ico]}</svg></span>
              <span class="menu-go" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></span>
            </a>`;
}

function navPanel(sec) {
  return `  <div class="nav-panel" id="${sec.id}" hidden>
    <div class="nav-panel-grid">
${sec.cols.map((c) => `      <div class="nav-sec">
        <p class="menu-sec-title">${esc(c.title)}</p>
${c.items.map(menuCard).join('\n')}
      </div>`).join('\n')}
    </div>
  </div>`;
}

function headerHtml() {
  const navBtn = (label, btn, panel, icon = '') => `      <div class="nav-item">
        <button class="navlink navbtn" id="${btn}" type="button" aria-expanded="false" aria-controls="${panel}">
          ${label}<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>`;
  return `<header class="topbar" id="topbar">
  <div class="topbar-in">
    <a class="brand" href="/mockup/" aria-label="Kleen home"><span class="mark" aria-hidden="true"></span>Kleen</a>

    <nav class="topnav" aria-label="Main">
${navBtn('Product', 'mega-btn', 'mega-panel')}
      <a class="navlink" href="/mockup/method/">Method</a>
${navBtn('Developer', 'dev-btn', 'dev-menu')}
      <a class="navlink" href="/mockup/about/">About</a>
${navBtn('Carbon', 'carbon-btn', 'carbon-menu')}
    </nav>

    <div class="topbar-right">
      <button type="button" class="theme-toggle" data-theme-toggle aria-label="Switch to light theme" title="Switch to light theme" aria-pressed="false">
        <svg class="ico-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>
        <svg class="ico-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>
      </button>
      <a class="btn btn-primary btn-sm top-cta" id="cta-start" href="${planLink('Free')}">Start free</a>
      <a class="btn btn-quiet btn-sm top-signin" id="cta-signin" href="/signin?plan=Free">Sign in</a>
      <button class="account-btn" id="account-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="account-menu" hidden>
        <span class="avatar" id="account-avatar" aria-hidden="true">K</span>
        <span class="account-label" id="account-label">Account</span>
        <span class="plan-chip" id="account-chip">Free</span>
      </button>
      <button class="btn btn-quiet btn-icon menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-panel" aria-label="Open menu">
        <svg class="ico-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <svg class="ico-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </div>
  </div>

  <!-- Top bar panels: Product, Developer and Carbon share one panel style; site.js places each under its own button. -->
${NAV_SECTIONS.slice(0, 1).map(navPanel).join('\n')}
${NAV_SECTIONS.slice(1).map(navPanel).join('\n')}

  <div class="menu account-menu" id="account-menu" role="region" aria-label="Account menu" hidden>
    <div class="acc-head">
      <span class="avatar avatar-lg" id="acc-avatar" aria-hidden="true">K</span>
      <span class="acc-id">
        <strong id="acc-name">Account</strong>
        <small id="acc-email">Browser only</small>
      </span>
    </div>
    <hr class="hairline">
    <p class="menu-label" id="acc-plan-label">Plan</p>
    <hr class="hairline">
    <button class="btn btn-quiet btn-block acc-signout" id="signout-btn" type="button">Sign out</button>
  </div>

  <!-- Mobile menu: shown under 900px. -->
  <div class="mobile-panel" id="mobile-panel" hidden>
    <nav class="mobile-nav" aria-label="Mobile">
      <div class="mobile-group">
        <p class="menu-label">Product</p>
        <div class="mobile-cards" id="mobile-cards"></div>
      </div>
      <div class="mobile-group">
        <p class="menu-label">Developer</p>
        <div class="mobile-cards" id="mobile-dev"></div>
      </div>
      <div class="mobile-group">
        <p class="menu-label">Carbon</p>
        <div class="mobile-cards" id="mobile-carbon"></div>
      </div>
      <div class="mobile-group">
        <a class="mobile-link" href="/mockup/method/">Method</a>
        <a class="mobile-link" href="/mockup/about/">About</a>
        <a class="mobile-link" href="/contact/">Contact</a>
      </div>
      <div class="mobile-group mobile-account" id="mobile-account">
        <a class="btn btn-primary btn-block" href="${planLink('Free')}">Start free</a>
        <a class="btn btn-quiet btn-block" href="/signin?plan=Free">Sign in</a>
      </div>
    </nav>
  </div>
</header>`;
}

function footerHtml() {
  return `<footer class="footer site-footer">
  <div class="wrap footer-in">
    <h2 class="sr-only">Footer links</h2>
    <div class="footer-brand">
      <a class="brand" href="/mockup/" aria-label="Kleen home"><span class="mark" aria-hidden="true"></span>Kleen</a>
      <p class="footer-line">Sourced numbers for AI use.</p>
    </div>
    <nav class="footer-nav" aria-label="Footer">
      <div class="footer-col">
        <h3>Product</h3>
        <a href="/mockup/analyze/">Kleen Analyze</a>
        <a href="/mockup/chat/">Kleen Chat preview</a>
        <a href="/mockup/pricing/">Analyze plans</a>
        <a href="/mockup/pricing/">Plans</a>
        <a href="/#/">Open the app</a>
        <a class="linkbtn" href="/signin?plan=Free">Sign in</a>
      </div>
      <div class="footer-col">
        <h3>Developer</h3>
        <a href="/mockup/developers/">Overview</a>
        <a href="/mockup/developers/api/">API</a>
        <a href="/mockup/developers/sdk/">SDK</a>
        <a href="/docs/">Docs</a>
        <a href="/mockup/integrations/">Integrations</a>
        <a href="/mockup/method/">Method</a>
      </div>
      <div class="footer-col">
        <h3>Carbon</h3>
        <a href="/ledger/">Public ledger</a>
        <a href="/mockup/carbon/credits/">Carbon test batches</a>
        <a href="/mockup/carbon/data-centers/">Data centers</a>
        <a href="/mockup/carbon/sources/">Sources</a>
        <a href="/mockup/carbon/changelog/">Changelog</a>
      </div>
      <div class="footer-col">
        <h3>Kleen</h3>
        <a href="/mockup/about/">About</a>
        <a href="/contact/">Contact</a>
        <a href="/terms/">Terms</a>
        <a href="/privacy/">Privacy</a>
        <a href="/cookies/">Cookies</a>
        <a href="/dpa/">DPA</a>
      </div>
    </nav>
  </div>
  <div class="wrap footer-base">
    <span>Kleen shows the energy, water and CO2 behind AI use.</span>
          <span class="footer-contact"><a href="/contact/">Contact Kleen</a></span>
    <span class="footer-legal">Kleen is a project by amos-donn. &copy; 2026 Kleen.</span>
  </div>
</footer>
<p class="sr-only" id="live-status" role="status" aria-live="polite"></p>`;
}

function shareHead({ title, desc, canonical, image = 'site' }) {
  const img = SHARE_IMAGES[image] || SHARE_IMAGES.site;
  const imageUrl = SITE_URL + img.path;
  const fullTitle = `${title} · Kleen`;
  return `<meta property="og:type" content="website">
<meta property="og:site_name" content="Kleen">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(img.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${imageUrl}">
<meta name="twitter:image:alt" content="${esc(img.alt)}">`;
}
function ensureSectionLabels(html) {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  return html.replace(/<section\b([^>]*)>([\s\S]*?)<\/section>/g, (full, attrs, inner) => {
    const lm = attrs.match(/\baria-labelledby="([^"]+)"/);
    if (!lm) return full;
    const id = lm[1];
    if (ids.has(id)) return full;
    const hm = inner.match(/<(h[1-6])\b([^>]*)>/);
    if (!hm) return full;
    const open = hm[0].endsWith('/>') ? hm[0] : hm[0].slice(0, -1) + ` id="${id}">`;
    ids.add(id);
    return `<section${attrs}>${inner.slice(0, hm.index)}${open}${inner.slice(hm.index + hm[0].length)}</section>`;
  });
}
function pageHtml({ title, desc, path: pagePath = '/', image = 'site', noindex = false, main, scripts = [], bodyClass = '', rawMain = false }) {
  const canonical = siteUrl(pagePath);
  return ensureSectionLabels(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark light">
<script>try{if(localStorage.getItem('kleen.theme.v1')==='light')document.documentElement.dataset.theme='light'}catch(e){}</script>
<meta name="description" content="${esc(desc)}">
<title>${esc(title)} · Kleen</title>
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${canonical}">
${shareHead({ title, desc, canonical, image })}
${FAVICON_LINKS}
<link rel="preload" href="/assets/fonts/Inter.Wght400-700.UsedChars.7cfb80d1.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/InstrumentSerif.Regular.UsedChars.85cfed1c.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/buttons.css">
<link rel="stylesheet" href="/mockup/mockup.css">
<link rel="stylesheet" href="/mockup/pages.css">
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="/mockup/site.js"></script>
${scripts.map((s) => `<script type="module" src="${s}"></script>`).join('\n')}
<link rel="stylesheet" href="/theme.css">
<link rel="stylesheet" href="/mobile.css">
<link rel="stylesheet" href="/tablet.css">
<script src="/theme.js" defer></script>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''} id="top">
<a class="skip" href="#main">Skip to content</a>

${headerHtml()}

${rawMain ? main : `<main id="main" tabindex="-1">\n${main}\n</main>`}

${footerHtml()}
</body>
</html>
`);
}


export { NAV_SECTIONS, menuCard, navPanel, headerHtml, footerHtml, shareHead, ensureSectionLabels, pageHtml };
