#!/usr/bin/env node
// Regression net: build the site, compare every rendered HTML page with the saved
// baseline, and crawl internal links and page statuses on a local static server.
// Update the baseline after an intended page change with: node check-regression.mjs --update
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DOCS = path.join(ROOT, 'docs');
const BASELINE = path.join(ROOT, 'tests', 'pages-baseline.json');
const args = new Set(process.argv.slice(2));
const update = args.has('--update');
const noBuild = args.has('--no-build');

if (!noBuild) {
  const build = spawnSync(process.execPath, ['build-pages.mjs'], { cwd: ROOT, stdio: 'inherit' });
  if (build.status !== 0) {
    console.error('regression: build failed');
    process.exit(1);
  }
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(abs, out);
    else out.push(abs);
  }
  return out;
}

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const htmlFiles = walk(DOCS)
  .filter((f) => f.endsWith('.html'))
  .map((f) => path.relative(DOCS, f).split(path.sep).join('/'))
  .sort();
const current = {};
for (const rel of htmlFiles) current[rel] = sha(fs.readFileSync(path.join(DOCS, rel)));

/* ---------- route-level browser checks (Playwright, Chromium) ---------- */
const ROUTES = [
  ['landing', '/'],
  ['mockup', '/mockup/'],
  ['pricing', '/mockup/pricing/'],
  ['chat', '/mockup/chat/'],
  ['about', '/mockup/about/'],
  ['method', '/mockup/method/'],
  ['carbon', '/mockup/carbon/'],
  ['carbon sources', '/mockup/carbon/sources/'],
  ['carbon credits', '/mockup/carbon/credits/'],
  ['carbon data-centers', '/mockup/carbon/data-centers/'],
  ['carbon changelog', '/mockup/carbon/changelog/'],
  ['developers', '/mockup/developers/'],
  ['docs', '/docs/'],
  ['ledger', '/ledger/'],
  ['app home', '/#/'],
  ['app results', '/#/results'],
  ['app regions', '/#/regions'],
  ['app dashboard', '/#/dashboard'],
  ['app integrations', '/#/integrations'],
  ['app carbon', '/#/carbon'],
  ['app team', '/#/team'],
  ['app billing', '/#/billing'],
  ['app checkout', '/#/checkout'],
  ['app settings', '/#/settings'],
  ['app inbox', '/#/inbox'],
  ['app wrapped', '/#/wrapped/2026'],
  ['app wrapped default', '/#/wrapped'],
];

let failed = false;
if (update) {
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({
    note: 'SHA-256 of every rendered HTML page in docs/, plus the browser route list. Regenerate with node check-regression.mjs --update after an intended page change.',
    routes: ROUTES.map(([name, path]) => ({ name, path })),
    pages: current,
  }, null, 2) + '\n');
  console.log(`regression: baseline updated with ${htmlFiles.length} rendered pages and ${ROUTES.length} routes`);
} else {
  if (!fs.existsSync(BASELINE)) {
    console.error('regression: missing tests/pages-baseline.json; run node check-regression.mjs --update');
    process.exit(1);
  }
  const savedBaseline = JSON.parse(fs.readFileSync(BASELINE, 'utf8'));
  const base = savedBaseline.pages || {};
  const savedRoutes = Array.isArray(savedBaseline.routes) ? savedBaseline.routes : [];
  const missingRoutes = ROUTES.filter(([name, path]) => !savedRoutes.some((r) => r && r.name === name && r.path === path));
  if (missingRoutes.length) {
    failed = true;
    console.error('regression: baseline is missing routes:');
    for (const [name, path] of missingRoutes) console.error(`  ${name}: ${path}`);
  }
  const changed = [];
  const added = [];
  const removed = [];
  for (const rel of Object.keys(current)) {
    if (!(rel in base)) added.push(rel);
    else if (base[rel] !== current[rel]) changed.push(rel);
  }
  for (const rel of Object.keys(base)) if (!(rel in current)) removed.push(rel);
  if (changed.length || added.length || removed.length) {
    failed = true;
    console.error('regression: rendered pages differ from the baseline (use --update only for an intended edit):');
    for (const rel of changed) console.error(`  changed: ${rel}`);
    for (const rel of added) console.error(`  added:   ${rel}`);
    for (const rel of removed) console.error(`  removed: ${rel}`);
  } else {
    console.log(`regression: ${htmlFiles.length} rendered pages match the baseline`);
  }
}

/* ---------- local static server for docs/ under /kleen ---------- */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};
const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400, { 'content-type': 'text/plain' });
    res.end('Bad request');
    return;
  }
  if (pathname === '/kleen') {
    res.writeHead(301, { location: '/kleen/' });
    res.end();
    return;
  }
  if (!pathname.startsWith('/kleen/')) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('Not found');
    return;
  }
  let rel = pathname.slice('/kleen/'.length);
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const abs = path.resolve(DOCS, rel);
  if (abs !== DOCS && !abs.startsWith(DOCS + path.sep)) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('Not found');
    return;
  }
  fs.readFile(abs, (err, data) => {
    if (err) {
      // GitHub Pages also serves extensionless routes such as /signin for signin.html.
      const htmlFallback = path.resolve(DOCS, rel + '.html');
      fs.readFile(htmlFallback, (errHtml, htmlData) => {
        if (!errHtml) {
          res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
          res.end(htmlData);
          return;
        }
        fs.readFile(path.join(DOCS, '404.html'), (err404, notFound) => {
          res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
          res.end(err404 ? 'Not found' : notFound);
        });
      });
      return;
    }
    res.writeHead(200, { 'content-type': MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  });
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const BASE = `http://127.0.0.1:${server.address().port}/kleen`;

/* ---------- crawl all rendered pages and internal links ---------- */
const pageRoute = (rel) => {
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
};
const queue = htmlFiles.map((rel) => new URL(BASE + pageRoute(rel)).href);
const queued = new Set(queue);
const seen = new Map();
const issues = [];
const decodeEntities = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'");
const addRef = (raw, from) => {
  const h = decodeEntities(String(raw || '').trim());
  if (!h || h.startsWith('#') || /^(mailto:|tel:|data:|javascript:)/i.test(h)) return;
  let u;
  try {
    u = new URL(h, from);
  } catch {
    return;
  }
  if (u.origin === 'https://amos-donn.github.io' && (u.pathname === '/kleen' || u.pathname.startsWith('/kleen/'))) {
    u = new URL(BASE + u.pathname.slice('/kleen'.length) + u.search);
  }
  const base = new URL(BASE);
  if (u.origin !== base.origin) return;
  if (u.pathname !== base.pathname && !u.pathname.startsWith(base.pathname + '/')) {
    issues.push(`outside-base link ${h} on ${from}`);
    return;
  }
  u.hash = '';
  if (!queued.has(u.href)) {
    queued.add(u.href);
    queue.push(u.href);
  }
};
while (queue.length) {
  const url = queue.shift();
  if (seen.has(url)) continue;
  let res;
  try {
    res = await fetch(url, { redirect: 'manual' });
  } catch (e) {
    seen.set(url, 0);
    issues.push(`fetch failed ${url}: ${e.message}`);
    continue;
  }
  const status = res.status;
  const ct = res.headers.get('content-type') || '';
  seen.set(url, status);
  if (status !== 200) {
    issues.push(`HTTP ${status} ${url} (${ct || 'no type'})`);
    await res.arrayBuffer();
    continue;
  }
  if (!/html|css|javascript|ecmascript/i.test(ct)) {
    await res.arrayBuffer();
    continue;
  }
  const text = await res.text();
  if (/html/i.test(ct)) {
    for (const m of text.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["']/gi)) addRef(m[1], url);
    for (const m of text.matchAll(/<link\b[^>]*?\bhref\s*=\s*["']([^"']+)["']/gi)) addRef(m[1], url);
    for (const m of text.matchAll(/(?<=[\s])(?:src|poster|action)\s*=\s*["']([^"']+)["']/gi)) addRef(m[1], url);
    for (const m of text.matchAll(/\bsrcset\s*=\s*["']([^"']+)["']/gi)) {
      for (const part of m[1].split(',')) addRef(part.trim().split(/\s+/)[0], url);
    }
    for (const m of text.matchAll(/\bstyle\s*=\s*["']([^"']*)["']/gi)) {
      for (const u of m[1].matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) addRef(u[1], url);
    }
    for (const m of text.matchAll(/<meta\b[^>]*http-equiv\s*=\s*["']refresh["'][^>]*content\s*=\s*["']([^"']+)["']/gi)) {
      const u = decodeEntities(m[1]).match(/url\s*=\s*(.+)$/i);
      if (u) addRef(u[1].trim().replace(/^['"]|['"]$/g, ''), url);
    }
  } else if (/css/i.test(ct)) {
    for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) addRef(m[1], url);
    for (const m of text.matchAll(/@import\s+["']([^"']+)["']/gi)) addRef(m[1], url);
  } else {
    for (const m of text.matchAll(/(?:^|[;}\s])(?:import|export)\s*(?:[^"'`;]*?\sfrom\s*)?["']([^"']+)["']/g)) {
      if (m[1].startsWith('.') || m[1].startsWith('/')) addRef(m[1], url);
    }
    for (const m of text.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)) addRef(m[1], url);
  }
}

// Unknown route must return 404.
const missing = await fetch(`${BASE}/regression-missing-${Date.now()}`, { redirect: 'manual' });
if (missing.status !== 404) issues.push(`unknown path returned HTTP ${missing.status}, want 404`);
if (missing.body) await missing.arrayBuffer();


let browser = null;
try {
  browser = await chromium.launch({ headless: true });
} catch (e) {
  issues.push(`browser launch failed: ${String(e.message || e).split('\n')[0]} (run: npx playwright install chromium)`);
}
if (browser) {
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    await context.addInitScript(() => {
      try {
        if (!location.origin.startsWith('http')) return;
        localStorage.clear();
        sessionStorage.clear();
        const now = new Date().toISOString();
        localStorage.setItem('kleen.account.v1', JSON.stringify({ plan: 'business', signedIn: true, email: 'regression@example.com', name: 'Regression', passHash: '', workspaceName: '', role: 'owner', trialStart: null, trialEnd: null, canceled: false, renewalAt: null, accessEnds: null, exportGraceUntil: null, purchasedAt: null, mockSeen: '', v: 1 }));
        localStorage.setItem('kleen.mock.account.v1', JSON.stringify({ name: 'Regression', email: 'regression@example.com', plan: 'Business', restore: true, passHash: '' }));
        localStorage.setItem('kleen.onboarding.done.v1', JSON.stringify({ v: 1, done: true, at: now, via: 'finish', teamSize: '2-10' }));
        localStorage.setItem('kleen.location.v1', JSON.stringify({ country: '', area: '', lat: null, lon: null, source: '', place: '' }));
        localStorage.setItem('kleen.manual.v1', JSON.stringify([{ id: 'm-regression', model: 'gpt-5', provider: 'openai', inputTokens: 1000000, outputTokens: 3000000, from: '2026-12-26', to: '2026-12-26', requests: '', spendUSD: '' }]));
        localStorage.setItem('kleen.theme.v1', 'dark');
      } catch (e) { /* storage blocked */ }
    });
    const routeFailures = [];
    for (const [name, route] of ROUTES) {
      const page = await context.newPage();
      const errors = [];
      const issueStart = issues.length;
      page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
      page.on('pageerror', (err) => errors.push(err.message));
      const isApp = route === '/' || route.includes('#');
      try {
        const resp = await page.goto(BASE + route, { waitUntil: 'load', timeout: 30000 });
        const status = resp ? resp.status() : 0;
        await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
        if (isApp) await page.waitForFunction(() => window.__kleenBootDone === true, null, { timeout: 12000 }).catch(() => {});
        await page.waitForTimeout(150);
        const check = await page.evaluate(() => ({
          title: document.title,
          bodyText: (document.body && document.body.textContent) || '',
          scrollWidth: Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0),
          innerWidth: window.innerWidth,
          bootDone: window.__kleenBootDone === true,
        }));
        if (status !== 200) issues.push(`route ${name}: HTTP ${status} on ${route}`);
        if (errors.length) issues.push(`route ${name}: console error on ${route}: ${errors.slice(0, 3).join(' | ')}`);
        if (/page not found/i.test(check.title) || /This page does not exist/i.test(check.bodyText)) issues.push(`route ${name}: rendered the 404 page on ${route}`);
        if (!check.bodyText.trim()) issues.push(`route ${name}: empty page body on ${route}`);
        if (check.scrollWidth > check.innerWidth + 1) issues.push(`route ${name}: sideways scroll at 390 on ${route} (${check.scrollWidth} > ${check.innerWidth})`);
        if (isApp && !check.bootDone) issues.push(`route ${name}: app boot did not finish on ${route}`);
      } catch (e) {
        issues.push(`route ${name}: check failed on ${route}: ${String(e.message || e).split('\n')[0]}`);
      }
      if (issues.length > issueStart) routeFailures.push(`${name} (${route})`);
      await page.close();
    }
    if (routeFailures.length) console.error(`regression: failed route(s): ${routeFailures.join(', ')}`);
    await context.close();
  } finally {
    await browser.close();
  }
}

await new Promise((resolve) => server.close(resolve));

if (issues.length) {
  failed = true;
  console.error(`regression: ${issues.length} link or status issue(s):`);
  for (const issue of issues.slice(0, 80)) console.error(`  ${issue}`);
} else {
  console.log(`regression: ${seen.size} internal URLs returned 200, no broken links`);
}
process.exit(failed ? 1 : 0);
