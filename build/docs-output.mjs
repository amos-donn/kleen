// GitHub Pages output: copy site/ to docs/, rewrite base paths and optimize assets.
import fs from 'node:fs';
import path from 'node:path';
import { optimizeDocs } from '../optimize-docs.mjs';
import { ROOT, PROJECT_ROOT } from './data.mjs';

export function writeDocsOutput() {
  /* ---------- GitHub Pages output: docs/ served under /kleen/ ---------- */
  const PAGES_BASE = '/kleen';
  const DOCS = path.join(PROJECT_ROOT, 'docs');
  const SITE_PREFIXES = [
    '/mockup/', '/mockups/', '/ledger/', '/assets/', '/app/', '/data/', '/src/',
    '/signin', '/contact/', '/privacy/', '/terms/', '/cookies/', '/dpa/', '/pricing/',
    '/theme.', '/styles.', '/buttons.css', '/mobile.css', '/tablet.css', '/#', '/index.html', '/404.html',
    '/favicon.svg', '/favicon-32.png', '/apple-touch-icon.png', '/docs/',
  ];
  function pagesUrl(u) {
    if (typeof u !== 'string' || !u.startsWith('/') || u.startsWith('//')) return u;
    if (u === PAGES_BASE || u.startsWith(PAGES_BASE + '/')) return u;
    if (u === '/') return PAGES_BASE + '/';
    if (SITE_PREFIXES.some((prefix) => u.startsWith(prefix))) return PAGES_BASE + u;
    return u;
  }
  function pagesHtml(html) {
    if (!html.includes('name="kleen-base"')) {
      html = html.replace(/<meta charset="utf-8">/i, '<meta charset="utf-8">\n<meta name="kleen-base" content="/kleen">');
    }
    html = html.replace(/\b(href|src|action|data-href|data-url|data-return|poster)=(["'])(\/(?!\/)[^"']*)\2/g, (m, attr, quote, u) => `${attr}=${quote}${pagesUrl(u)}${quote}`);
    html = html.replace(/(content=["'][^"']*?\burl=)(\/(?!\/)[^"'\s;]+)/gi, (m, pre, u) => pre + pagesUrl(u));
    html = html.replace(/(["'`])(\/(?!\/)[^"'`\s<>]*)\1/g, (m, quote, u) => quote + pagesUrl(u) + quote);
    // Sign-in plan buttons carry their return path as an encoded query value.
    // Prefix it with the Pages base too so the path is complete in static HTML.
    html = html.replace(/([?&](?:amp;)?return=)([^"'&#\s]+)/gi, (m, pre, raw) => {
      let target = raw;
      try { target = decodeURIComponent(raw); } catch (e) { return m; }
      if (!target.startsWith('/') || target.startsWith('//')) return m;
      return pre + encodeURIComponent(pagesUrl(target));
    });
    return html;
  }
  function pagesCss(css) {
    return css.replace(/url\(\s*(["']?)(\/(?!\/)[^)]*?)\1\s*\)/g, (m, quote, u) => `url(${quote}${pagesUrl(u)}${quote})`);
  }
  function pagesMockupJs(js) {
    js = js.replace(/(["'`])(\/(?!\/)(?:mockup|mockups|ledger|assets|app|data|src|signin|contact|privacy|terms|cookies|dpa|pricing|#)[^"'`\s<>\\]*)\1/g, (m, quote, u) => quote + pagesUrl(u) + quote);
    js = js.replace(/\b(href|src)=(["'])(\/(?!\/)[^"'\s\\]*)\2/g, (m, attr, quote, u) => `${attr}=${quote}${pagesUrl(u)}${quote}`);
    return js;
  }
  if (fs.existsSync(DOCS)) fs.rmSync(DOCS, { recursive: true, force: true });
  fs.cpSync(ROOT, DOCS, { recursive: true });
  fs.writeFileSync(path.join(DOCS, '.nojekyll'), '');
  let pagesTouched = 0;
  function rewriteDocs(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, ent.name);
      if (ent.isDirectory()) { rewriteDocs(abs); continue; }
      const rel = path.relative(DOCS, abs).split(path.sep).join('/');
      if (rel.endsWith('.html')) {
        fs.writeFileSync(abs, pagesHtml(fs.readFileSync(abs, 'utf8')));
        pagesTouched++;
      } else if (rel.endsWith('.css')) {
        fs.writeFileSync(abs, pagesCss(fs.readFileSync(abs, 'utf8')));
        pagesTouched++;
      } else if (rel.startsWith('mockups/') && rel.endsWith('.js')) {
        fs.writeFileSync(abs, pagesMockupJs(fs.readFileSync(abs, 'utf8')));
        pagesTouched++;
      }
    }
  }
  rewriteDocs(DOCS);
  const perfSummary = optimizeDocs(DOCS);
  console.log('github pages docs written:', pagesTouched, 'files rewritten for base', PAGES_BASE);
  console.log('perf:', perfSummary.pages, 'pages optimized,', perfSummary.cssBundles, 'css bundles,', Object.keys(perfSummary.jsAssets).length, 'js assets');
}
