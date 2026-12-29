// Developer pages: overview, API preview and SDK examples.
import { engine, CONFIDENCE_LABEL } from './data.mjs';
import { COUNT, esc } from './present.mjs';
import { modelOptions, closing, hero, sectionHead, cards, rows, stats } from './ui.mjs';

const mains = {};

mains.developers = `${hero({
  eyebrow: 'Developer &middot; Preview',
  title: 'Kleen API and SDK preview.',
  lede: 'Response shape, code examples and a local runner.',
  actions: [
    { cls: 'btn-primary', href: '/mockup/developers/api/', label: 'Read the API preview' },
    { cls: 'btn-secondary', href: '/mockup/developers/sdk/', label: 'Read the SDK examples' },
  ],
})}
  <section class="section" aria-label="Developer numbers">
    <div class="wrap">
${stats([[COUNT.models, 'models'], [COUNT.sites, 'sites and cloud regions'], [COUNT.countries, 'covered regions with grid carbon'], [COUNT.sources, 'public sources']])}
    </div>
  </section>
  <section class="section" aria-labelledby="dev-build">
    <div class="wrap">
${sectionHead('Build', 'One engine. Local preview.')}
${cards([
  ['API', 'POST /v1/estimate with ranges and sources.', ['Read the API preview', '/mockup/developers/api/']],
  ['SDK', 'JavaScript and Python examples.', ['Read the SDK examples', '/mockup/developers/sdk/']],
  ['Preview keys', 'Create a key and run the estimate engine.', ['Open the API preview', '/mockup/developers/api/#api-key']],
])}
    </div>
  </section>
${closing({
  title: 'See the response shape.',
  actions: [
    { cls: 'btn-primary', href: '/mockup/developers/api/', label: 'Open the API preview' },
    { cls: 'btn-secondary', href: '/mockup/developers/sdk/', label: 'Read the SDK examples' },
  ],
})}`;

mains.api = `${hero({
  eyebrow: 'Developer &middot; API &middot; Preview',
  title: 'Kleen API preview.',
  lede: 'Request and response shape.',
  actions: [
    { cls: 'btn-primary', href: '#api-key', label: 'Create a preview key' },
    { cls: 'btn-secondary', href: '#api-run', label: 'Build a local preview' },
  ],
})}
  <section class="section" id="api-key" aria-labelledby="api-key-title">
    <div class="wrap">
${sectionHead('Authentication', 'Preview keys.')}
      <div class="grid-2 index-panels">
        <section class="panel tool-panel" data-tool="apikey">
          <div class="panel-head"><h2 class="section-title">Your key</h2><span class="badge" data-key-status>No key yet</span></div>
          <p class="hint">Preview keys work with the local runner.</p>
          <div class="tool-key" data-key-box hidden><code class="mono" data-key-value></code></div>
          <div class="tool-actions">
            <button type="button" class="btn btn-primary btn-sm" data-key-action="create">Create preview key</button>
            <button type="button" class="btn btn-secondary btn-sm" data-key-action="copy" hidden>Copy key</button>
            <button type="button" class="btn btn-quiet btn-sm" data-key-action="revoke" hidden>Revoke key</button>
          </div>
          <p class="tool-result" data-key-result role="status"></p>
        </section>
        <section class="panel tool-panel">
          <div class="panel-head"><h2 class="section-title">Endpoint</h2><span class="badge">Preview</span></div>
          <pre class="tool-pre tool-note" tabindex="0" role="region" aria-label="API endpoint: POST /v1/estimate">POST /v1/estimate</pre>
        </section>
      </div>
    </div>
  </section>
  <section class="section" id="api-run" aria-labelledby="api-run-title">
    <div class="wrap">
${sectionHead('Local preview', 'Build a preview.')}
      <div class="calc-grid">
        <form class="panel calc-form" data-api-form novalidate>
          <div class="field">
            <label class="field-label" for="api-model">Model</label>
            <select class="input select" id="api-model" data-api-model>
              ${modelOptions}
            </select>
          </div>
          <div class="field-row">
            <div class="field">
              <label class="field-label" for="api-in">Input tokens</label>
              <input class="input mono" id="api-in" type="number" inputmode="numeric" enterkeyhint="next" autocomplete="off" min="0" step="1" value="1000" data-api-in>
            </div>
            <div class="field">
              <label class="field-label" for="api-out">Output tokens</label>
              <input class="input mono" id="api-out" type="number" inputmode="numeric" enterkeyhint="done" autocomplete="off" min="0" step="1" value="2000" data-api-out>
            </div>
          </div>
          <div class="tool-actions">
            <button class="btn btn-primary" type="submit">Build a local preview</button>
            <button class="btn btn-quiet btn-sm" type="button" data-api-copy hidden>Copy response</button>
          </div>
        </form>
        <div class="calc-out">
          <p class="tool-result" data-api-status role="status">Ready.</p>
          <pre class="tool-pre tool-pre-out" tabindex="0" data-api-out aria-live="polite" role="region" aria-label="API preview output">—</pre>
        </div>
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="api-fields">
    <div class="wrap">
${sectionHead('Response fields', 'What the local preview returns.')}
${rows([
  ['energy', 'Watt-hours, low to high.'],
  ['water', 'Millilitres, direct and indirect, low to high.'],
  ['co2', 'Grams, low to high.'],
  ['regions', 'Possible regions for the request.'],
  ['confidence', `${CONFIDENCE_LABEL}.`],
  ['sources', 'Source ids for inputs and assumptions.'],
])}
    </div>
  </section>
${closing({
  title: 'Read the response shape.',
  actions: [
    { cls: 'btn-primary', href: '/mockup/developers/sdk/', label: 'Read the SDK examples' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}`;

const sdkJs = `import { Kleen } from '@kleen/sdk';

const kleen = new Kleen({ apiKey: process.env.KLEEN_API_KEY });

const estimate = await kleen.estimate({
  model: 'gpt-6.3-astra',
  inputTokens: 1000,
  outputTokens: 2000,
});

console.log(estimate.co2); // { low, mid, high, unit: 'g' }`;
const sdkPy = `import os
from kleen import Kleen

kleen = Kleen(api_key=os.environ["KLEEN_API_KEY"])

estimate = kleen.estimate(
    model="gpt-6.3-astra",
    input_tokens=1000,
    output_tokens=2000,
)

print(estimate.co2)`;

mains.sdk = `${hero({
  eyebrow: 'Developer &middot; SDK &middot; Preview',
  title: 'Kleen SDK examples.',
  lede: 'JavaScript and Python examples.',
  actions: [
    { cls: 'btn-primary', href: '/mockup/developers/api/', label: 'Read the API preview' },
    { cls: 'btn-secondary', href: '#sdk-run', label: 'Try the local preview' },
  ],
})}
  <section class="section" id="sdk-run" aria-labelledby="sdk-title">
    <div class="wrap">
${sectionHead('Code examples', 'Run the examples.')}
      <div class="grid-2 index-panels">
        <section class="panel tool-panel" data-tool="apikey">
          <div class="panel-head"><h2 class="section-title">Your key</h2><span class="badge" data-key-status>No key yet</span></div>
          <p class="hint">Preview keys work with the local runner.</p>
          <div class="tool-key" data-key-box hidden><code class="mono" data-key-value></code></div>
          <div class="tool-actions">
            <button type="button" class="btn btn-primary btn-sm" data-key-action="create">Create preview key</button>
            <button type="button" class="btn btn-secondary btn-sm" data-key-action="copy" hidden>Copy key</button>
            <button type="button" class="btn btn-quiet btn-sm" data-key-action="revoke" hidden>Revoke key</button>
          </div>
          <p class="tool-result" data-key-result role="status"></p>
        </section>
        <section class="panel tool-panel" data-sdk>
          <div class="panel-head">
            <h2 class="section-title">Run the local preview</h2>
            <div class="seg" role="group" aria-label="Language" data-sdk-lang>
              <button type="button" data-lang="js" aria-pressed="true">JavaScript</button>
              <button type="button" data-lang="py" aria-pressed="false">Python</button>
            </div>
          </div>
          <p class="hint">Example import: <code class="mono" data-sdk-install>@kleen/sdk (preview)</code></p>
          <pre class="tool-pre" tabindex="0" data-sdk-code>${esc(sdkJs)}</pre>
          <div class="tool-actions">
            <button type="button" class="btn btn-primary btn-sm" data-sdk-run>Run preview</button>
            <button type="button" class="btn btn-secondary btn-sm" data-sdk-copy>Copy code</button>
          </div>
          <p class="tool-result" data-sdk-status role="status">Ready.</p>
          <pre class="tool-pre tool-pre-out" tabindex="0" data-sdk-out aria-live="polite">Run the preview to see the result.</pre>
        </section>
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="sdk-langs">
    <div class="wrap">
${sectionHead('Language examples', 'Two code examples, one result shape.')}
${cards([
  ['JavaScript and TypeScript', 'Example import of @kleen/sdk.'],
  ['Python', 'Example import of kleen.'],
  ['Same response', 'Energy, water, CO2, regions and sources.'],
])}
    </div>
  </section>
${closing({
  title: 'See the response shape.',
  actions: [
    { cls: 'btn-primary', href: '/mockup/developers/api/', label: 'Open the API preview' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}`;


export { mains };
