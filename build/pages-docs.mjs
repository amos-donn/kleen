// Content and legal pages: method, about, terms, privacy, cookies, DPA and contact.
import { area, routing, modelEnergy, sourced, engine, CONFIDENCE_LABEL, RANGE_MULTIPLIERS } from './data.mjs';
import { COUNT, xMulHtml, planLink } from './present.mjs';
import { modelListNoteHtml, closing, hero, sectionHead, cards, rows, dcDate } from './ui.mjs';

const mains = {};

mains.method = `${hero({
  eyebrow: 'Method',
  title: 'How Kleen counts energy, water and CO2.',
  lede: 'Tokens in, a range and a source out. Formulas match the engine.',
  actions: [
    { cls: 'btn-primary', href: '/#/', label: 'Open Kleen Analyze' },
    { cls: 'btn-secondary', href: '/mockup/carbon/sources/', label: 'See the sources' },
  ],
})}
  <section class="method-walk" aria-label="How an estimate travels">
    <div class="wrap">
      <ol class="measure-steps">
        <li class="measure-step">
          <span class="measure-no" aria-hidden="true">1</span>
          <span class="measure-body"><span class="measure-k">Token input</span><span class="measure-v">Input and output tokens.</span></span>
        </li>
        <li class="measure-step">
          <span class="measure-no" aria-hidden="true">2</span>
          <span class="measure-body"><span class="measure-k">Region grid</span><span class="measure-v">PUE, WUE and grid carbon.</span></span>
        </li>
        <li class="measure-step">
          <span class="measure-no" aria-hidden="true">3</span>
          <span class="measure-body"><span class="measure-k">Estimated grams</span><span class="measure-v">CO2, with a range.</span></span>
        </li>
      </ol>
    </div>
  </section>
  <section class="section" aria-labelledby="formulas-title">
    <div class="wrap">
${sectionHead('Formulas', 'Six steps.')}
${rows([
  ['IT energy', '<span class="mono">input tokens &times; input Wh/token + output tokens &times; output Wh/token</span> &middot; watt-hours on servers.'],
  ['Total energy', '<span class="mono">IT energy &times; PUE</span> &middot; adds cooling and losses.'],
  ['Direct water', '<span class="mono">IT energy (kWh) &times; WUE (L/kWh) &rarr; L</span> &middot; water evaporated on site.'],
  ['Indirect water', '<span class="mono">total energy (kWh) &times; grid water (L/kWh) &rarr; L</span> &middot; water used by the power plant.'],
  ['CO2', '<span class="mono">total energy (Wh) &times; grid carbon (g/kWh) &divide; 1000</span> &middot; CO2 from that electricity, in g.'],
  ['Range', '<span class="mono">low / mid / high</span> &middot; multipliers around the mid.'],
])}
    </div>
  </section>
  <section class="section" aria-labelledby="range-title">
    <div class="wrap">
${sectionHead('Ranges', 'Multipliers around the mid.')}
${rows([
  ['Model energy', `${xMulHtml(RANGE_MULTIPLIERS.modelEnergy.low)} to ${xMulHtml(RANGE_MULTIPLIERS.modelEnergy.high)} around the mid.`],
  ['PUE', `${xMulHtml(RANGE_MULTIPLIERS.pue.low)} to ${xMulHtml(RANGE_MULTIPLIERS.pue.high)} around the site value.`],
  ['WUE', `${xMulHtml(RANGE_MULTIPLIERS.wue.low)} to ${xMulHtml(RANGE_MULTIPLIERS.wue.high)} around the site value.`],
  ['Grid carbon', `${xMulHtml(RANGE_MULTIPLIERS.gridCarbonIntensity.low)} to ${xMulHtml(RANGE_MULTIPLIERS.gridCarbonIntensity.high)} around the grid intensity.`],
  ['Grid water', `${xMulHtml(RANGE_MULTIPLIERS.gridWaterIntensity.low)} to ${xMulHtml(RANGE_MULTIPLIERS.gridWaterIntensity.high)} around the grid factor.`],
])}
      <p class="note-line mt-16">Multipliers are assumptions, not published numbers.</p>
    </div>
  </section>
  <section class="section" aria-labelledby="conf-title">
    <div class="wrap">
${sectionHead('Confidence', `${CONFIDENCE_LABEL} in the app, local preview, export and ledger.`)}
${rows([
  ['Label', `${CONFIDENCE_LABEL}. Factor-based estimate from public data and stated assumptions.`],
  ['What raises confidence', 'A provider-reported figure instead of a factor-based estimate.'],
])}
    </div>
  </section>
  <section class="section" id="notes" aria-labelledby="notes-title">
    <div class="wrap">
${sectionHead('Notes', 'Limits and sourcing.')}
${rows([
  ['Browser storage', 'Accounts, plans, saved results, team lists, provider keys, integration settings, receipts and Inbox items stay in this browser.'],
  ['Payments', 'Paid plans and carbon test batches use a test checkout. No card is charged. Test orders do not retire anything or add rows to the public ledger.'],
  ['Kleen Chat', 'Replies are scripted. Connectors, files and web search are simulated. Carbon figures come from the Kleen engine.'],
  ['Model list', `${modelListNoteHtml}`],
  ['API and SDK', 'No hosted endpoint or published SDK packages. Preview keys, examples and requests run in this browser.'],
  ['Integrations and email', 'Integrations save settings in this browser. No app is linked and nothing is sent. Contact messages save to your Inbox; Kleen sends no email.'],
  ['Unavailable features', 'SSO, audit logs, invoicing, custom regions and signed DPAs are not offered. Trial runs for 14 days, then moves to Free.'],
  ['With data', 'A region is with data when the sourced file has a grid carbon value, a year and a source link for it.'],
  ['Data date', `Grid carbon years 2024-2025; provider PUE and WUE years 2024 to FY25. Taken ${dcDate(COUNT.readDate)}.`],
  ['Source lines', 'Each estimate keeps its low-to-high range; source ids list the inputs and stated assumptions. Source rows are on the <a class="inline-link" href="/mockup/carbon/sources/">Sources page</a>. Region and provider rows link their own source. Site water and site energy show only where the operator reports them. PUE, WUE and grid carbon show not published where the sourced file has no value. Per-request figure = yearly reported total ÷ requests served per year, which is not published.'],
  ['Routing and models', 'Host lines come from the sourced routing file; models with no known host show that routing is unknown and estimates use the vendor average. Nearest data center uses area-profile coordinates, not a provider routing report; unrouted centers show no share or impact. A pin outside the covered regions, or a region without grid carbon data, shows no estimate and one control to switch to the nearest region with data.'],
  ['Data centers', `The list includes ${COUNT.anchors} anchor rows for published medians.`],
  ['Manual rows', 'Manual rows that partly overlap a period are scaled by days.'],
  ['Comparisons', 'Bulb: Philips 8 W LED, one hour = 8 Wh. Bottle: Zephyrhills 500 mL. Car: 2026 Honda Pilot FWD, EPA combined mpg and CO2 per gallon from fueleconomy.gov. Odyssey: Samuel Butler translation, Project Gutenberg eBook #1727; token count from OpenAI tokenizer guidance and the Finxter tokenizer test.'],
  ['Ledger terms', 'Paid off = demo test batches with no registry record; not retired. Pending = payment processing. Unretired = CO2 entered − paid off − pending. The ledger is a fixed data set; the newest entry date is shown on the ledger.'],
  ['Wrapped definitions', 'Busiest day, top model and top region mean highest estimated energy. Regions are likely, from the routing map. Spend counts only dollar amounts returned by a provider.'],
  ['Estimates', 'Kleen does not certify emissions, offsets or compliance. Proxies and fallbacks use less certain data.'],
])}
    </div>
  </section>
${closing({
  title: 'See the current numbers.',
  actions: [
    { cls: 'btn-primary', href: '/#/', label: 'Open Kleen Analyze' },
    { cls: 'btn-secondary', href: '/mockup/carbon/sources/', label: 'See the sources' },
  ],
})}`;

mains.about = `${hero({
  eyebrow: 'About',
  title: 'Footprints should come with receipts.',
  lede: 'Kleen shows energy, water and CO2 for AI use, with a range and a public source.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}
  <section class="section" aria-labelledby="about-products">
    <div class="wrap">
${sectionHead('Products', 'What Kleen does.')}
${cards([
  ['Kleen Analyze', `Energy, water and CO2 for ${COUNT.models} models in ${COUNT.countries} covered regions. No estimate where grid data is missing.`, ['Open the Analyze page', '/mockup/analyze/']],
  ['Kleen Chat', '24 models. Carbon on every reply.', ['Open Kleen Chat preview', '/mockup/chat/']],
  ['API and SDK', 'Response shape, preview keys and code examples.', ['Read the API preview', '/mockup/developers/api/']],
  ['Carbon test batches', 'Estimate test batches and place a test order.', ['View carbon test batches', '/mockup/carbon/credits/']],
  ['Public ledger', 'Test batches and payments, in public. No registry record.', ['View the public ledger', '/ledger/']],
  ['Integrations', 'Preview: Slack, Google Sheets and webhooks.', ['View integrations', '/mockup/integrations/']],
])}
    </div>
  </section>
  <section class="section" aria-labelledby="about-principles">
    <div class="wrap">
${sectionHead('Principles', 'Five rules.')}
${rows([
  ['Sources and stated assumptions', 'With years and limits.'],
  ['Ranges before single numbers', 'Low, mid and high.'],
  ['Public rules, fallbacks and limits', 'On the <a class="inline-link" href="/mockup/method/">method page</a>.'],
  ['Keys stay in the browser', 'Never sent to Kleen.'],
  ['Estimates, not certifications', 'No emissions or offset certifications.'],
])}
    </div>
  </section>
${closing({
  title: 'Know your AI footprint.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/contact/', label: 'Contact Kleen' },
  ],
})}`;

/* ---------- root pages: legal + contact ---------- */
const legalPages = {
  terms: {
    title: 'Terms of use', desc: 'The terms for using Kleen: accounts, plans and payments, API use, estimates and acceptable use.',
    updated: '25 December 2026',
    body: `<p class="note-line">Last updated 25 December 2026.</p>
<h2>Using Kleen</h2>
<p>These terms cover Kleen Analyze, Kleen Chat, the API and SDK previews, carbon test batches and the public ledger. Using Kleen means you accept them; for an organization, you accept on its behalf.</p>
<h2>Accounts</h2>
<p>Paid plans need a local account. Kleen Chat is a preview and needs no account. Account, email and plan stay in this browser; passwords are stored only as a one-way hash. Signing out ends the session only. Clear browser data on shared devices.</p>
<h2>Plans and payments</h2>
<p>Prices are shown on the <a class="inline-link" href="/mockup/pricing/">Pricing page</a>. Paid plans and carbon test batches use a test checkout: no money moves and no card is charged. A paid plan starts after the test receipt. Trials run for 14 days, then move to Free. Billing dates and cancel controls are local; no billing runs. A downgrade shows its changes first; a locked export stays available for 30 days. Test credit orders add a receipt and Inbox item and never add rows to the <a class="inline-link" href="/ledger/">public ledger</a>. Kleen Chat is a preview. Enterprise and Government use custom terms. Contact messages save to your Inbox; no email is sent.</p>
<h2>API and SDK</h2>
<p>No hosted API endpoint or SDK packages are published. Preview keys and requests stay in this browser; nothing is sent to Kleen. Do not share keys in public code. Changes are recorded in the <a class="inline-link" href="/mockup/carbon/changelog/">changelog</a>.</p>
<h2>Estimates, not advice</h2>
<p>Every number is an estimate with a range, from public data and stated assumptions. It can be incomplete, out of date or wrong. Do not use it as a measurement, audit, legal or investment fact. Kleen does not certify emissions, offsets or compliance. Check the <a class="inline-link" href="/mockup/method/">method</a> and <a class="inline-link" href="/mockup/carbon/sources/">sources</a> before relying on a number.</p>
<h2>Acceptable use</h2>
<p>Do not break the law, misrepresent a result as a measurement or certification, interfere with the service, or attempt to reach systems or data that are not yours.</p>
<h2>Third-party services</h2>
<p>Provider keys stay in your browser and are not sent to Kleen. Your provider's terms and privacy policy apply to your key. Links to other sites are for reference only.</p>
<h2>Ending your use</h2>
<p>You can stop at any time, cancel renewal in Billing, delete saved results one at a time, clear browser data in Settings, or use Delete account to remove the account key and all Kleen account data in this browser. Your theme choice stays. We may suspend an account that breaks these terms or puts others at risk.</p>
<h2>Changes</h2>
<p>We may update these terms. The date at the top shows the latest version. Significant changes will appear in the app before they take effect.</p>
<h2>Contact</h2>
<p>Questions go through the <a class="inline-link" href="/contact/">contact page</a>. Messages save to your Inbox in this browser.</p>`,
  },
  privacy: {
    title: 'Privacy policy', desc: 'What stays in this browser, what is saved locally, and the choices you have.',
    updated: '25 December 2026',
    body: `<p class="note-line">Last updated 25 December 2026.</p>
<h2>Short version</h2>
<p>Kleen keeps your account, plan, saved results, receipts, Inbox items, API keys and integration settings in this browser. App data is not sent to Kleen.</p>
<h2>Account and plan</h2>
<p>Sign-in keeps one account in this browser: email, one-way password hash and plan. The password itself is not stored. Signing out ends the session only; the account and data return with the same email and password. A paid plan opens a test checkout; no card is charged.</p>
<h2>Saved results, Inbox and receipts</h2>
<p>Estimates, saved results, Inbox items, team list entries and receipts are stored in this browser only. A receipt shows order number, amount and date and is not a payment record. Only the last four card digits are kept.</p>
<h2>API keys and integrations</h2>
<p>Provider keys, preview API keys and integration targets stay in this browser. Saving a target or test note stores a local note and sends nothing; no app is linked. Provider-key requests go straight from your browser to the provider.</p>
<h2>Carbon test batches and the public ledger</h2>
<p>Carbon test batches are test orders in this browser. They add a receipt and Inbox item and never add rows to the <a class="inline-link" href="/ledger/">public ledger</a> or issue a registry credit.</p>
<h2>Cookies and analytics</h2>
<p>Kleen uses browser storage needed to run the app and no advertising cookies. See the <a class="inline-link" href="/cookies/">cookie policy</a>.</p>
<h2>Sharing</h2>
<p>Kleen does not receive or sell data stored in this browser. The static host receives standard request logs when your browser loads a page.</p>
<h2>Your choices</h2>
<p>You can delete one saved result at a time, export data on plans that allow exports, use Clear browser data in Settings to remove saved results, account, plan, receipts, Inbox items and settings, or use Delete account to remove the account key and all Kleen account data in this browser. Your theme choice stays. Clearing site data has the same effect. Contact messages save to your Inbox; they are not emailed.</p>
<h2>Contact</h2>
<p>Privacy questions go through the <a class="inline-link" href="/contact/">contact page</a>. Messages save to your Inbox.</p>`,
  },
  cookies: {
    title: 'Cookie policy', desc: 'How Kleen uses browser storage and cookies. Data stays in this browser; no advertising cookies.',
    updated: '25 December 2026',
    body: `<p class="note-line">Last updated 25 December 2026.</p>
<h2>What Kleen uses</h2>
<p>Kleen uses browser storage (localStorage) for your account and plan, sign-in session, saved results, receipts, Inbox items, workspace settings, API keys and integration targets. These entries stay in this browser and are not sent to Kleen.</p>
<h2>Session</h2>
<p>Signing out ends the session only. The account, plan, email and data return when you sign in with the same email and password.</p>
<h2>Analytics and advertising</h2>
<p>Kleen does not use advertising cookies, cross-site analytics or sell data to advertisers.</p>
<h2>Managing storage</h2>
<p>You can delete one saved result at a time, use Clear browser data in Settings to remove your local account, plan, saved results, receipts, Inbox items and settings, or use Delete account to remove the account key and all Kleen account data in this browser. Your theme choice stays. Clearing site data has the same effect.</p>
<h2>Contact</h2>
<p>Questions go through the <a class="inline-link" href="/contact/">contact page</a>. Messages save to your Inbox.</p>`,
  },
  dpa: {
    title: 'Data processing addendum', desc: 'Data processing addendum for organization agreements. Data stays in your browser.',
    updated: '25 December 2026',
    body: `<p class="note-line">Last updated 25 December 2026.</p>
<h2>Scope</h2>
<p>This addendum is a reference text for organization agreements. The app runs in your browser and sends no app data to Kleen.</p>
<h2>What Kleen processes</h2>
<p>Kleen does not receive app data. Account details, plan, saved estimates, receipts, Inbox items, API keys, integration targets and carbon orders stay in your browser.</p>
<h2>Purpose</h2>
<p>Local data is used only to run the app. Kleen does not use it for advertising or sell it.</p>
<h2>Subprocessors</h2>
<p>The app is served by a static hosting provider. Test checkout runs in your browser and contacts no payment processor. Kleen sends no email. Kleen uses no carbon registry or retirement service, and places no carbon orders or retirements.</p>
<h2>Security</h2>
<p>Access controls on your browser and device protect local data. Kleen does not receive it.</p>
<h2>Data location</h2>
<p>Data stays on the device where you use the browser.</p>
<h2>Deletion and return</h2>
<p>Delete one saved result at a time, use Clear browser data in Settings to remove saved results, account, plan, receipts, Inbox items and settings, or use Delete account to remove the account key and all Kleen account data in this browser. Your theme choice stays.</p>
<h2>Signing</h2>
<p>A signed copy is not offered. Save a DPA request through the <a class="inline-link" href="/contact/">contact page</a> with the DPA topic; it is stored in your Inbox and no email is sent.</p>`,
  },
};

function legalMain(key) {
  const p = legalPages[key];
  const updated = p.updated || '24 December 2026';
  return `${hero({ eyebrow: 'Legal', title: p.title, lede: `Last updated ${updated}.`, cls: 'page-hero' })}
  <section class="section">
    <div class="wrap legal">
      <div class="prose">
${p.body.replace(/<p class="note-line">Last updated [^<]+\.<\/p>\n/, '')}
      </div>
    </div>
  </section>`;
}

const contactMain = `${hero({
  eyebrow: 'Support',
  title: 'Contact Kleen.',
  lede: 'Messages save to your Inbox.',
})}
  <section class="section">
    <div class="wrap">
      <div class="split">
        <form class="panel tool-form" data-tool="contact" novalidate>
          <div class="field">
            <label class="field-label" for="c-name">Name</label>
            <input class="input" id="c-name" name="name" type="text" autocomplete="name" enterkeyhint="next" placeholder="Your name" required>
            <p class="field-err" id="c-name-err" role="alert" hidden></p>
          </div>
          <div class="field">
            <label class="field-label" for="c-email">Email</label>
            <input class="input" id="c-email" name="email" type="email" autocomplete="email" inputmode="email" enterkeyhint="next" placeholder="name@company.com" required>
            <p class="field-err" id="c-email-err" role="alert" hidden></p>
          </div>
          <div class="field">
            <label class="field-label" for="c-topic">Topic</label>
            <select class="input select" id="c-topic" name="topic">
              <option value="Account">Account and sign-in</option>
              <option value="Billing">Billing and plans</option>
              <option value="API">API and SDK</option>
              <option value="Integrations">Integrations</option>
              <option value="Carbon">Carbon test batches and ledger</option>
              <option value="DPA">DPA and legal</option>
              <option value="Other">Something else</option>
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="c-msg">Message</label>
            <textarea class="input" id="c-msg" name="message" rows="6" maxlength="4000" autocomplete="off" enterkeyhint="send" placeholder="How can we help?" required></textarea>
            <p class="field-err" id="c-msg-err" role="alert" hidden></p>
          </div>
          <div class="tool-actions">
            <button class="btn btn-primary" type="submit">Save message to Inbox</button>
            <a class="btn btn-quiet" href="/mockup/pricing/">See plans</a>
          </div>
          <p class="tool-result" data-contact-result role="status"></p>
        </form>
        <div>
          <p class="eyebrow">Inbox</p>
          <h2>Messages save to your Inbox.</h2>
          <p class="hint mt8">Stored in this browser.</p>
        </div>
      </div>
    </div>
  </section>`;


export { mains, legalPages, legalMain, contactMain };
