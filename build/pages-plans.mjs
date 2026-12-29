// Plan pages: pricing, Free, Trial, Personal, Business, Enterprise and Government.
import { PLAN_RULES } from '../site/app/plans.js';
import { engine } from './data.mjs';
import { COUNT, COVERAGE, planLink } from './present.mjs';
import { plansHtml, compareTableHtml, compareCompactHtml, estimateSection, closing, hero, sectionHead, cards, rows, stats } from './ui.mjs';

const mains = {};

mains.pricing = `${hero({
  eyebrow: 'Pricing',
  title: 'Plans and pricing.',
  lede: 'Six plans, from Free to Government. Prices in US dollars.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '#compare', label: 'Compare plans' },
  ],
})}
  <section class="section" id="plans" aria-labelledby="plans-title">
    <div class="wrap">
${sectionHead('Plans', 'Six plans. Test checkout, browser-only accounts, no retirement.')}
      ${plansHtml()}
    </div>
  </section>
  <section class="section" id="compare" aria-labelledby="compare-title">
    <div class="wrap">
${sectionHead('Compare', 'Plans side by side.')}
      ${compareCompactHtml()}
      <div class="compare-desktop">
        <button type="button" class="btn btn-secondary btn-sm compare-toggle" data-compare-toggle aria-pressed="true" aria-controls="compare-table-full">Hide full table</button>
        <div id="compare-table-full" class="compare-wrap" tabindex="0" role="region" aria-label="Plan comparison table, scroll sideways on small screens">
          ${compareTableHtml()}
        </div>
      </div>
    </div>
  </section>
${closing({
  title: 'Start with one request.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: planLink('Enterprise'), label: 'Contact Kleen' },
  ],
})}`;

mains.free = `${hero({
  eyebrow: 'Free',
  title: 'Every estimate, no account.',
  lede: 'Energy, water and CO2 from token counts.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/pricing/', label: 'See plans' },
  ],
})}
${estimateSection()}
  <section class="section" aria-labelledby="free-title">
    <div class="wrap">
${sectionHead('What Free includes', 'One request, checked properly.')}
${rows([
  ['Manual entry', 'Type input and output tokens.'],
  ['Automatic route', "Routes within the model's provider."],
  ['Sources and assumptions', 'Main inputs link to public data.'],
  ['History', `${PLAN_RULES.free.historyDays} days and ${PLAN_RULES.free.maxSavedResults} saved results.`],
])}
    </div>
  </section>
${closing({
  title: 'Check your first request.',
  actions: [
    { cls: 'btn-primary', href: planLink('Free'), label: 'Start free' },
    { cls: 'btn-secondary', href: '/mockup/pricing/', label: 'See plans' },
  ],
})}`;

mains.trial = `${hero({
  eyebrow: 'Trial',
  title: 'Fourteen days of Personal.',
  lede: 'Provider keys, exports and full history for 14 days.',
  actions: [
    { cls: 'btn-primary', href: planLink('Trial'), label: 'Start 14 day trial' },
    { cls: 'btn-secondary', href: '/mockup/pricing/', label: 'See plans' },
  ],
})}
  <section class="section" aria-labelledby="trial-title">
    <div class="wrap">
${sectionHead('What you get', 'Personal, for 14 days.')}
${cards([
  ['14 days of Personal', 'Provider keys, exports, full history and unlimited saved results, for 14 days.'],
  ['Provider keys', 'OpenAI, Anthropic and OpenRouter.'],
  ['API and SDK', 'Preview keys and code examples.', ['Read the API preview', '/mockup/developers/api/']],
  ['JSON and CSV exports', 'Download saved results and usage.'],
  ['Full history', 'Every estimate, with no 30 day limit.'],
  ['Unlimited saved results', 'Keep every result.'],
])}
    </div>
  </section>
${closing({
  title: 'Start your 14 day trial.',
  actions: [
    { cls: 'btn-primary', href: planLink('Trial'), label: 'Start 14 day trial' },
    { cls: 'btn-secondary', href: '/mockup/pricing/#compare', label: 'Compare plans' },
  ],
})}`;

mains.personal = `${hero({
  eyebrow: 'Personal',
  title: `Personal. ${PLAN_RULES.personal.price}.`,
  lede: 'Provider keys, exports and full history for one person.',
  note: 'Demo price: test checkout, no card charged.',
  actions: [
    { cls: 'btn-primary', href: planLink('Personal'), label: 'Choose Personal' },
    { cls: 'btn-secondary', href: '/mockup/pricing/#compare', label: 'Compare plans' },
  ],
})}
  <section class="section" aria-labelledby="personal-title">
    <div class="wrap">
${sectionHead('What Personal includes', 'One person.')}
${rows([
  ['Price', `${PLAN_RULES.personal.price}.`],
  ['Provider keys', 'OpenAI, Anthropic and OpenRouter.'],
  ['API and SDK', 'Preview keys and code examples.'],
  ['Exports', 'JSON and CSV downloads.'],
  ['History', 'Full history and unlimited saved results.'],
  ['Carbon test batches', 'Test orders only. Not registry credits.'],
])}
    </div>
  </section>
${closing({
  title: 'Put your AI use on the record.',
  actions: [
    { cls: 'btn-primary', href: planLink('Personal'), label: 'Choose Personal' },
    { cls: 'btn-secondary', href: '/mockup/pricing/', label: 'See plans' },
  ],
})}`;

mains.business = `${hero({
  eyebrow: 'Business',
  title: `Business. ${PLAN_RULES.business.price}.`,
  lede: `A team workspace with ${PLAN_RULES.business.seats} seats (${PLAN_RULES.business.price}).`,
  note: 'Demo price: test checkout, no card charged.',
  actions: [
    { cls: 'btn-primary', href: planLink('Business'), label: 'Choose Business' },
    { cls: 'btn-secondary', href: '/mockup/pricing/#compare', label: 'Compare plans' },
  ],
})}
  <section class="section" aria-labelledby="business-title">
    <div class="wrap">
${sectionHead('What Business includes', `A team workspace with ${PLAN_RULES.business.seats} seats.`)}
${cards([
  ['Team workspace', `${PLAN_RULES.business.seats} seats, roles and a team page.`],
  ['Team roles', 'Owner, member and viewer.'],
  ['Provider keys', 'OpenAI, Anthropic and OpenRouter.'],
  ['Exports and full history', 'JSON and CSV downloads with unlimited saved results.'],
  ['Carbon test batches', 'Test orders only. Not registry credits.', ['View carbon test batches', '/mockup/carbon/credits/']],
  ['Support', 'Contact form.', ['Contact Kleen', '/contact/']],
])}
    </div>
  </section>
${closing({
  title: 'Run your team on one workspace.',
  actions: [
    { cls: 'btn-primary', href: planLink('Business'), label: 'Choose Business' },
    { cls: 'btn-secondary', href: '/mockup/pricing/', label: 'See plans' },
  ],
})}`;

mains.enterprise = `${hero({
  eyebrow: 'Enterprise',
  title: 'Enterprise. Custom terms.',
  lede: 'A team workspace, keys and full history for large AI estates.',
  actions: [
    { cls: 'btn-primary', href: planLink('Enterprise'), label: 'Contact Kleen' },
    { cls: 'btn-secondary', href: '/mockup/pricing/', label: 'See plans' },
  ],
})}
  <section class="section" aria-labelledby="enterprise-title">
    <div class="wrap">
${sectionHead('What Enterprise includes', 'Custom terms by agreement.')}
${rows([
  ['Seats', 'Custom seats.'],
  ['Team workspace', 'Team list, roles and team page.'],
  ['Keys, exports and history', 'Provider keys, JSON and CSV exports, full history.'],
  ['Single sign-on', 'Not included.'],
  ['Audit logs', 'Not included.'],
  ['Invoicing and signed DPA', 'Not included.'],
  ['Custom regions', 'Not included; region selection works on every plan.'],
  ['Method review', 'Not offered. Public method only.'],
])}
    </div>
  </section>
  <section class="section" aria-labelledby="enterprise-base">
    <div class="wrap">
${sectionHead('What stays the same', 'The same engine.')}
${cards([
  ['Same method', 'Public counting rules.', ['Read the method', '/mockup/method/']],
  ['Same sources', 'Each estimate shows its sources and assumptions.', ['View the sources', '/mockup/carbon/sources/']],
  ['Keys stay local', 'Provider keys go only to the provider.'],
])}
    </div>
  </section>
${closing({
  title: 'Talk to Kleen about Enterprise.',
  actions: [
    { cls: 'btn-primary', href: planLink('Enterprise'), label: 'Contact Kleen' },
    { cls: 'btn-secondary', href: planLink('Trial'), label: 'Start 14 day trial' },
  ],
})}`;

mains.government = `${hero({
  eyebrow: 'Government',
  title: 'Numbers public agencies can stand behind.',
  lede: 'Energy and carbon figures tied to a public source and a clear method.',
  actions: [
    { cls: 'btn-primary', href: planLink('Government'), label: 'Contact Kleen' },
    { cls: 'btn-secondary', href: '/mockup/method/', label: 'Read the method' },
  ],
})}
  <section class="section" aria-labelledby="coverage-title">
    <div class="wrap">
${sectionHead('Coverage', 'What the map holds today.')}
${stats([[COUNT.sites, 'sites and cloud regions'], [COUNT.countries, 'covered regions with grid carbon'], [COUNT.providers, 'provider routing keys'], [COUNT.models, 'models in the calculator']])}
      <p class="note-line mt-16">${COUNT.anchors} anchor rows are excluded from sites. Data centers: ${COVERAGE.reviewed}; ${COVERAGE.pue}.</p>
      <p class="note-line mt-16"><a class="inline-link" href="/mockup/carbon/data-centers/">Coverage details</a></p>
    </div>
  </section>
  <section class="section" aria-labelledby="gov-title">
    <div class="wrap">
${sectionHead('For reporting teams', 'What an agency can use.')}
${rows([
  ['Method review', 'The public <a class="inline-link" href="/mockup/method/">method page</a> covers every formula and fallback.'],
  ['Sourced ranges', 'Ranges from public sources for reporting.'],
  ['Audit logs', 'Not included.'],
  ['DPA and invoicing', 'Not included.'],
  ['Custom regions', 'Not included; region selection works on every plan.'],
])}
    </div>
  </section>
${closing({
  title: 'Run your first estimate.',
  actions: [
    { cls: 'btn-primary', href: planLink('Government'), label: 'Contact Kleen' },
    { cls: 'btn-secondary', href: planLink('Trial'), label: 'Start 14 day trial' },
  ],
})}`;


export { mains };
