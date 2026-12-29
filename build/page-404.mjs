// 404 page main content.
import { hero } from './ui.mjs';

const notFoundMain = hero({
  eyebrow: '404',
  title: 'Page not found.',
  lede: 'This page does not exist.',
  actions: [
    { label: 'Go to the landing page', href: '/mockup/', cls: 'btn-primary' },
    { label: 'Open the app', href: '/', cls: 'btn-secondary' },
  ],
});

export { notFoundMain };
