// /mockups/ index page: legacy design folders.
import { hero, sectionHead, cards } from './ui.mjs';

const mockupsIndexMain = `${hero({
  eyebrow: 'Mockups',
  title: 'Kleen mockups.',
  lede: 'Four legacy design folders.',
  actions: [
    { label: 'Open the app', href: '/', cls: 'btn-primary' },
    { label: 'Go to the Kleen site', href: '/mockup/', cls: 'btn-secondary' },
  ],
})}
  <section class="section" aria-labelledby="folders-title">
    <div class="wrap">
      ${sectionHead('Folders', 'Choose a folder.')}
      ${cards([
        ['Carbon ledger', 'Test batches and payments.', ['Open Carbon ledger', '/mockups/carbon-ledger/']],
        ['Carbon payments', 'Carbon test batches with a test order.', ['Open Carbon payments', '/mockups/carbon-payments/']],
        ['Integrations', 'Slack, Sheets and webhooks.', ['Open Integrations', '/mockups/integrations/']],
        ['Kleen Chat', '24 models with carbon on every reply.', ['Open Kleen Chat preview', '/mockups/kleen-chat/']],
      ])}
    </div>
  </section>`;

export { mockupsIndexMain };
