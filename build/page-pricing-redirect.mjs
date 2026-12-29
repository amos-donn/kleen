// /pricing/ redirect page. /mockup/pricing/ is the standalone pricing page.
import { siteUrl, FAVICON_LINKS } from './present.mjs';
import { shareHead } from './shell.mjs';

const pricingCanonical = siteUrl('/mockup/pricing/');
const pricingDesc = 'Compare the six Kleen plans and their prices.';
const pricingRedirect = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark light">
<script>try{if(localStorage.getItem('kleen.theme.v1')==='light')document.documentElement.dataset.theme='light'}catch(e){}</script>
<title>Plans and pricing · Kleen</title>
<meta name="description" content="${pricingDesc}">
<link rel="canonical" href="${pricingCanonical}">
${shareHead({ title: 'Plans and pricing', desc: pricingDesc, canonical: pricingCanonical })}
${FAVICON_LINKS}
<meta http-equiv="refresh" content="0; url=/mockup/pricing/">
<script>location.replace('/mockup/pricing/');</script>
</head>
<body style="background:#08090A;color:#F2F4F3;font-family:system-ui,sans-serif;padding:40px">
<p>Plans and pricing moved to <a href="/mockup/pricing/" style="color:#3AE374">Plans and pricing</a>.</p>
</body>
</html>
`;

export { pricingRedirect };
