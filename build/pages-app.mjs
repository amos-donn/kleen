// App pages: Analyze, Integrations, carbon test batches and the public ledger.
import { PLAN_RULES } from '../site/app/plans.js';
import { ledgerData } from './data.mjs';
import { COUNT, ledgerNewestEntryLabel, LEDGER } from './present.mjs';
import { modelOptions, estimateSection, regionsPanelSection, closing, hero, sectionHead, cards, rows } from './ui.mjs';

const mains = {};

mains.analyze = `  <section class="page-hero page-hero-analyze" id="hero" aria-labelledby="hero-title">
    <div class="wrap">
      <p class="eyebrow" data-reveal><span class="sq" aria-hidden="true"></span>Kleen Analyze</p>
      <h1 id="hero-title" data-reveal>Know the energy, water and CO2 of ${COUNT.models} models in ${COUNT.countries} covered regions.</h1>
      <p class="lede" data-reveal>A range, sources and stated assumptions. No estimate where grid data is missing.</p>
    </div>
  </section>
${estimateSection({ region: true })}
${regionsPanelSection()}
  <section class="section analyze-features" id="features" aria-labelledby="features-title">
    <div class="wrap">
${sectionHead('Features', 'Everything in one calculator.')}
${cards([
  ['24 models', 'OpenAI, Anthropic, Google, Meta, Mistral, DeepSeek and more.'],
  ['Ranges with sources', 'Low, mid and high for energy, water and CO2.'],
  ['Provider keys', 'OpenAI, Anthropic and OpenRouter.'],
  ['API and SDK', 'Preview keys and code examples.', ['Read the API preview', '/mockup/developers/api/']],
  ['JSON and CSV exports', 'Download saved results and usage.'],
  ['Team workspace', `${PLAN_RULES.business.seats} seats, roles and a team dashboard.`],
])}
    </div>
  </section>
  <section class="section analyze-plans-row" id="plans" aria-label="Plans">
    <div class="wrap">
      <p><strong>Six plans, from Free to Government.</strong> Demo price · test checkout.</p>
      <a class="arrow-link" href="/mockup/pricing/">See plans <span class="arrow" aria-hidden="true">→</span></a>
    </div>
  </section>`;


mains.integrations = `${hero({
  eyebrow: 'Integrations &middot; Preview',
  title: 'Slack, Sheets and webhook settings.',
  lede: 'Preview: save a target and add a test note to your Inbox.',
  actions: [
    { cls: 'btn-primary', href: '#connect', label: 'Save an app setting' },
    { cls: 'btn-secondary', href: '/#/', label: 'Open Kleen Analyze' },
  ],
})}
  <section class="section" id="connect" aria-labelledby="connect-title">
    <div class="wrap">
${sectionHead('Save a target', 'Three apps.')}
      <div class="grid-3 index-panels" data-tool="integrations">
        <article class="panel tool-panel" data-int="slack">
          <div class="card-head"><h3>Slack</h3><span class="badge" data-int-status>Not saved</span></div>
          <label class="field"><span class="field-label">Channel</span><input class="input" data-int-field="target" type="text" value="#ai-footprint" autocomplete="off" enterkeyhint="done"></label>
          <label class="field"><span class="field-label">Schedule</span><select class="input select" data-int-field="when"><option value="daily">Daily summary</option><option value="weekly">Weekly summary</option></select></label>
          <div class="tool-actions">
            <button type="button" class="btn btn-primary btn-sm" data-int-action="connect">Save in browser</button>
            <button type="button" class="btn btn-secondary btn-sm" data-int-action="test" hidden>Save test to Inbox</button>
            <button type="button" class="btn btn-quiet btn-sm" data-int-action="disconnect" hidden>Remove</button>
          </div>
          <p class="tool-result" data-int-result role="status"></p>
        </article>
        <article class="panel tool-panel" data-int="sheets">
          <div class="card-head"><h3>Google Sheets</h3><span class="badge" data-int-status>Not saved</span></div>
          <label class="field"><span class="field-label">Spreadsheet</span><input class="input" data-int-field="target" type="text" value="AI footprint" autocomplete="off" enterkeyhint="done"></label>
          <label class="field"><span class="field-label">When</span><select class="input select" data-int-field="when"><option value="save">On save</option><option value="daily">Daily</option></select></label>
          <div class="tool-actions">
            <button type="button" class="btn btn-primary btn-sm" data-int-action="connect">Save in browser</button>
            <button type="button" class="btn btn-secondary btn-sm" data-int-action="test" hidden>Save test to Inbox</button>
            <button type="button" class="btn btn-quiet btn-sm" data-int-action="disconnect" hidden>Remove</button>
          </div>
          <p class="tool-result" data-int-result role="status"></p>
        </article>
        <article class="panel tool-panel" data-int="webhook">
          <div class="card-head"><h3>Webhook</h3><span class="badge" data-int-status>Not saved</span></div>
          <label class="field"><span class="field-label">Endpoint URL</span><input class="input mono" data-int-field="target" type="url" inputmode="url" value="https://hooks.myteam.dev/kleen" autocomplete="off" enterkeyhint="done"></label>
          <label class="field"><span class="field-label">When</span><select class="input select" data-int-field="when"><option value="save">On save</option><option value="daily">Daily</option></select></label>
          <div class="tool-actions">
            <button type="button" class="btn btn-primary btn-sm" data-int-action="connect">Save in browser</button>
            <button type="button" class="btn btn-secondary btn-sm" data-int-action="test" hidden>Save test to Inbox</button>
            <button type="button" class="btn btn-quiet btn-sm" data-int-action="disconnect" hidden>Remove</button>
          </div>
          <p class="tool-result" data-int-result role="status"></p>
        </article>
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="rules-title">
    <div class="wrap">
${sectionHead('Rules', 'Three rules.')}
${rows([
  ['Provider keys', 'Stay in this browser.'],
  ['Prompt text', 'Never sent.'],
  ['Totals', 'Keep range and source ids.'],
])}
    </div>
  </section>
${closing({
  title: 'Save your first app setting.',
  actions: [
    { cls: 'btn-primary', href: '#connect', label: 'Save an app setting' },
    { cls: 'btn-secondary', href: '/contact/', label: 'Contact Kleen' },
  ],
})}`;


mains.credits = `${hero({
  eyebrow: 'Carbon &middot; Test batches',
  title: 'Estimate test batches for your AI use.',
  lede: 'Convert tokens to test tonnes (demo only). 1 tCO2e test batch = 1,000 kg CO2 test order; not a registry credit.',
  actions: [
    { cls: 'btn-primary', href: '#buy', label: 'Try a test order' },
    { cls: 'btn-secondary', href: '/ledger/', label: 'View the public ledger' },
  ],
})}
  <section class="section" id="credits-calc" aria-labelledby="credits-calc-title">
    <div class="wrap">
${sectionHead('Calculate', 'From requests to test batches.')}
      <div class="calc-grid">
        <form class="panel calc-form" data-cr-calc novalidate>
          <div class="field">
            <label class="field-label" for="cr-model">Model</label>
            <select class="input select" id="cr-model" data-cr-model>
              ${modelOptions}
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="cr-req">Requests per month</label>
            <input class="input mono" id="cr-req" data-cr-req type="number" inputmode="numeric" enterkeyhint="done" min="0" step="1" value="1000" autocomplete="off">
          </div>
          <p class="hint">Each request: 1,000 in and 2,000 out tokens.</p>
          <button class="btn btn-primary" type="submit">Calculate</button>
        </form>
        <div class="calc-out">
          <div class="totals panel" aria-live="polite">
            <div class="total">
              <span class="total-label">CO2</span>
              <span class="total-val mono" data-cr-co2>…</span>
              <span class="total-sub" data-cr-co2-range></span>
            </div>
            <div class="total">
              <span class="total-label">Test batch (tCO2e)</span>
              <span class="total-val mono" data-cr-credits>…</span>
              <span class="total-sub" data-cr-credits-range></span>
            </div>
          </div>
          <p class="calc-meta" data-cr-meta>Enter requests to see a range.</p>
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="buy" aria-labelledby="buy-title">
    <div class="wrap">
${sectionHead('Test order', 'Choose a test portfolio.')}
      <div class="grid-2 index-panels">
        <form class="panel calc-form" data-cr-buy novalidate>
          <div class="field">
            <label class="field-label" for="cr-portfolio">Portfolio</label>
            <select class="input select" id="cr-portfolio" data-cr-portfolio>
              <option value="value">Value &middot; $12 per tonne</option>
              <option value="impactLite">Impact Lite &middot; $16 per tonne</option>
              <option value="impact">Impact &middot; $20 per tonne</option>
            </select>
            <p class="hint">Portfolio prices are assumptions for test orders, not market quotes.</p>
          </div>
          <div class="field">
            <label class="field-label" for="cr-tonnes">Tonnes of CO2</label>
            <input class="input mono" id="cr-tonnes" data-cr-tonnes type="number" inputmode="decimal" enterkeyhint="done" min="0.01" step="0.01" value="1" autocomplete="off">
          </div>
          <p class="tool-total">Test total <strong class="mono" data-cr-total>$12.00</strong></p>
          <button class="btn btn-primary" type="submit">Start test order</button>
          <p class="tool-result" data-cr-result role="status"></p>
          <div class="checkout-panel" data-cr-checkout hidden>
            <h3 class="panel-title">Test checkout</h3>
            <p class="hint" data-cr-order></p>
            <label class="field"><span class="field-label">Name on card</span><input class="input" id="cr-co-name" type="text" autocomplete="cc-name" enterkeyhint="next"></label>
            <label class="field"><span class="field-label">Card number</span><input class="input mono" id="cr-co-card" type="text" inputmode="numeric" autocomplete="cc-number" enterkeyhint="next" placeholder="4242 4242 4242 4242"></label>
            <label class="field"><span class="field-label">Expiry</span><input class="input mono" id="cr-co-exp" type="text" inputmode="numeric" autocomplete="cc-exp" enterkeyhint="next" placeholder="MM/YY" maxlength="5"></label>
            <label class="field"><span class="field-label">CVC</span><input class="input mono" id="cr-co-cvc" type="text" inputmode="numeric" autocomplete="cc-csc" enterkeyhint="done" placeholder="123" maxlength="4"></label>
            <p class="hint">Test card: 4242 4242 4242 4242, any future date, any 3 digits.</p>
            <p class="field-err" data-cr-error role="alert" hidden></p>
            <div class="tool-actions">
              <button class="btn btn-primary" type="button" data-cr-confirm>Confirm test order</button>
              <button class="btn btn-secondary" type="button" data-cr-cancel>Cancel</button>
            </div>
          </div>
          <div class="checkout-panel" data-cr-receipt hidden>
            <h3 class="panel-title">Test receipt</h3>
            <p class="hint" data-cr-receipt-line></p>
            <div class="tool-actions">
              <button class="btn btn-primary btn-sm" type="button" data-cr-download>Download receipt</button>
              <button class="btn btn-secondary btn-sm" type="button" data-cr-done>Close</button>
            </div>
          </div>
        </form>
        <section class="panel tool-panel" data-cr-account>
          <div class="panel-head"><h2 class="section-title">Test receipts</h2><span class="badge" data-cr-count>0 test receipts</span></div>
          <p class="tool-total">Test tonnes <strong class="mono" data-cr-balance>0 t</strong></p>
          <div data-cr-receipts>          <p class="hint" data-cr-empty>No test orders yet.</p></div>
        </section>
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="credit-rules">
    <div class="wrap">
${sectionHead('How test batches work', 'One test batch is one tCO2e.')}
${rows([
  ['One test batch', '1 tCO2e, a 1,000 kg CO2 test order. Not a registry credit.'],
  ['Portfolios', 'Value, Impact Lite and Impact, $12 to $20 per tonne.'],
  ['Receipts', 'Every test order gets a receipt number.'],
  ['Public ledger', '<a class="inline-link" href="/ledger/">View the ledger</a> · demo test batches, no registry record.'],
])}
    </div>
  </section>
${closing({
  title: 'Estimate a test batch.',
  actions: [
    { cls: 'btn-primary', href: '#buy', label: 'Start a test order' },
    { cls: 'btn-secondary', href: '/ledger/', label: 'View the public ledger' },
  ],
})}`;


const ledgerMain = `  <section class="page-hero ledger-hero" id="hero" aria-labelledby="hero-title">
    <div class="wrap">
      <p class="eyebrow" data-reveal><span class="sq" aria-hidden="true"></span>Public ledger</p>
      <h1 id="hero-title" data-reveal><span class="ld-nowrap">${LEDGER.paid}</span> CO2 in demo test batches with no registry record.</h1>
      <p class="ledger-demo"><span class="badge badge-accent">Demo ledger</span> Fixed test data</p>
      <p class="ledger-freshness" data-reveal id="ledger-freshness">Newest entry: ${ledgerNewestEntryLabel}${ledgerNewestEntryLabel ? '.' : ''}</p>
      <div class="ledger-controls" data-reveal>
        <label class="field"><span class="field-label">Period</span><select class="input select" id="ledger-period"></select></label>
      </div>
    </div>
  </section>
  <section class="section ledger-section">
    <div class="wrap">
      <section class="panel" id="ledger-boot-error" hidden role="alert"><p class="err">The ledger could not load its data. Check your connection, then try again.</p><p class="mt12"><button type="button" class="btn btn-primary" onclick="location.reload()">Retry</button></p></section>
      <section id="ledger-head" class="panel ledger-head" aria-labelledby="ledger-recon-title" aria-live="polite"></section>
      <div class="ledger-recon-foot">
        <p class="ledger-how" id="ledger-how"><a class="inline-link" href="/mockup/method/#notes">Method</a></p>
        <div class="ledger-check-wrap">
          <button type="button" class="btn btn-quiet btn-sm ledger-check" id="ledger-check" aria-controls="ledger-check-result">Check ledger totals</button>
          <span class="ledger-check-result" id="ledger-check-result" role="status" aria-live="polite"></span>
        </div>
      </div>
      <p class="ledger-honesty">Carbon orders in this build are demo test batches with no registry record; this ledger is a fixed published data set.</p>
      <div class="ledger-cols">
        <section class="panel ledger-panel" aria-labelledby="ledger-log-title">
          <div class="panel-head"><h2 id="ledger-log-title">Entries</h2><span class="badge" id="ledger-count">${ledgerData.entries.length} entries</span></div>
          <div id="ledger-log" class="table-wrap scroll" tabindex="0" role="region" aria-label="Ledger entries table"></div>
          <div class="ld-more-wrap" id="ledger-log-more"></div>
        </section>
        <section class="panel ledger-panel" aria-labelledby="ledger-pay-title">
          <div class="panel-head"><h2 id="ledger-pay-title">Payments and test batches</h2><span class="badge" id="ledger-pay-count">${ledgerData.payments.length} payments</span></div>
          <div id="ledger-pay" class="table-wrap scroll" tabindex="0" role="region" aria-label="Payments table"></div>
          <div class="ld-more-wrap" id="ledger-pay-more"></div>
        </section>
      </div>
      <p class="note-line mt-16 ledger-read" id="ledger-read" data-ledger-read><a class="inline-link" href="/mockup/method/#notes">Method</a></p>
    </div>
  </section>`;


export { mains, ledgerMain };
