// /docs/ index page: developer docs overview.
import { hero, sectionHead, rows } from './ui.mjs';

const docsMain = `${hero({
  eyebrow: 'Developer &middot; Docs',
  title: 'Kleen developer docs.',
  lede: 'API preview, response shape and SDK examples. Everything runs in this browser.',
  actions: [
    { cls: 'btn-primary', href: '/mockup/developers/api/', label: 'Open the API preview' },
    { cls: 'btn-secondary', href: '/mockup/developers/sdk/', label: 'Read the SDK examples' },
  ],
})}
  <section class="section" aria-labelledby="docs-start">
    <div class="wrap">
${sectionHead('Start', 'What is in the preview.')}
${rows([
  ['Endpoint', 'POST /v1/estimate. Local preview only; no hosted endpoint.'],
  ['Request', 'Model, input tokens, output tokens and optional region.'],
  ['Response', 'Energy in Wh, water in L for buyer displays and mL in the API, and CO2 in g, each with low, mid and high.'],
  ['Keys', 'Preview keys stay in this browser and work with the local runner.'],
  ['SDK', 'JavaScript and Python examples for the same response shape.'],
  ['Limits', 'No hosted API or published SDK packages. Use the <a class="inline-link" href="/mockup/method/">method page</a> for formulas.'],
])}
    </div>
  </section>`;

export { docsMain };
