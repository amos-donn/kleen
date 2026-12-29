// Performance pass for the built Pages output (docs/, served under /kleen/).
// - keeps source files in place for the live checks
// - emits content-hashed CSS/JS bundles and references them from HTML
// - inlines per-page critical CSS (extracted from the same live CSS) and defers the rest
// - loads Chat app CSS/JS only for signed-in chat plans
// - minifies HTML whitespace and comments without touching script/style/pre text
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let esbuild;
try {
  esbuild = require('esbuild');
} catch (e) {
  esbuild = require('/tmp/perf-tools/node_modules/esbuild');
}

const PAGES_BASE = '/kleen';
const FONT_CHARS = fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), 'perf/font-chars.txt'), 'utf8');
const FONT_CHARS_MARKETING = fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), 'perf/font-chars-marketing.txt'), 'utf8');
function unicodeRange(chars) {
  const cps = [...new Set([...chars].map((c) => c.codePointAt(0)))].sort((a, b) => a - b);
  const ranges = [];
  for (const cp of cps) {
    const last = ranges[ranges.length - 1];
    if (last && cp === last[1] + 1) last[1] = cp;
    else ranges.push([cp, cp]);
  }
  return ranges.map(([a, b]) => (a === b ? `U+${a.toString(16).toUpperCase()}` : `U+${a.toString(16).toUpperCase()}-${b.toString(16).toUpperCase()}`)).join(',');
}
const FONT_RANGE = unicodeRange(FONT_CHARS);
const FONT_RANGE_MARKETING = unicodeRange(FONT_CHARS_MARKETING);
// Only the pages with code samples load JetBrains Mono.
const CODE_FONT_PAGES = new Set([
  'mockup/developers/api/index.html', 'mockup/developers/sdk/index.html',
]);
const isMarketingPage = (rel) => rel.startsWith('mockup/') || rel === 'contact/index.html';
const SITE_PREFIXES = [
  '/mockup/', '/mockups/', '/ledger/', '/assets/', '/app/', '/data/', '/src/',
  '/signin', '/contact/', '/privacy/', '/terms/', '/cookies/', '/dpa/', '/pricing/',
  '/theme.', '/styles.', '/buttons.', '/mobile.css', '/#', '/index.html', '/404.html',
  '/favicon.svg', '/favicon-32.png', '/apple-touch-icon.png',
];
function pagesUrl(u) {
  if (typeof u !== 'string' || !u.startsWith('/') || u.startsWith('//')) return u;
  if (u === PAGES_BASE || u.startsWith(PAGES_BASE + '/')) return u;
  if (u === '/') return PAGES_BASE + '/';
  if (SITE_PREFIXES.some((prefix) => u.startsWith(prefix))) return PAGES_BASE + u;
  return u;
}
function prefixJsUrls(js) {
  js = js.replace(/(["'`])(\/(?!\/)(?:mockup|mockups|ledger|assets|app|data|src|signin|contact|privacy|terms|cookies|dpa|pricing|#)[^"'`\s<>\\]*)\1/g, (m, quote, u) => quote + pagesUrl(u) + quote);
  js = js.replace(/\b(href|src)=(["'])(\/(?!\/)[^"'\s\\]*)\2/g, (m, attr, quote, u) => `${attr}=${quote}${pagesUrl(u)}${quote}`);
  return js;
}
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 8);
const stripFontFaces = (css) => css.replace(/@font-face\s*\{[^{}]*\}\s*/g, '');
const minCss = (css) => esbuild.transformSync(css, { loader: 'css', minify: true, logLevel: 'silent' }).code;
const minJs = (js) => esbuild.transformSync(js, { loader: 'js', minify: true, logLevel: 'silent', target: 'es2020' }).code;
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Data JSON and map masks get a content hash in the query string. They keep their
// source paths so the live checks can still fetch the unhashed files.
function hashAssetRefs(code, hashes) {
  for (const [name, hash] of Object.entries(hashes)) {
    // The model-source sentence names the file in prose; keep that line clean.
    const tail = name === 'model-energy.json' ? '(?!\\?v=)(?!, updated 21 December 2026)' : '(?!\\?v=)';
    code = code.replace(new RegExp(escapeRe(name) + tail, 'g'), `${name}?v=${hash}`);
  }
  return code;
}

// Remove CSS rules whose class/id names do not occur in the page HTML or in
// the scripts that page runs, including inside @media/@supports blocks.
// Selectors without class/id tokens stay, and app, public and landing scopes
// never cross into each other's bundles.
function pruneCss(css, content) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const keepSel = (sel) => {
    if (sel.startsWith('@')) return true;
    const appPage = content.includes('kleen-app');
    if (/body\.kleen-app\b/.test(sel) && !appPage) return false;
    if (/body:not\(\.kleen-app\)/.test(sel) && appPage) return false;
    if (/body\.landing-home\b/.test(sel) && !content.includes('landing-home')) return false;
    if (/\bledger-check\b/.test(sel) && !content.includes('ledger-check')) return false;
    const tokens = [...sel.matchAll(/[.#](-?[_a-zA-Z][\w-]*)/g)].map((m) => m[1]);
    if (!tokens.length) return true;
    return tokens.some((t) => content.includes(t));
  };
  const pruneBlock = (src) => {
    let out = '', depth = 0, selStart = 0, start = 0, sel = '';
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (ch === '{') {
        if (depth === 0) { sel = src.slice(selStart, i).trim(); start = i + 1; }
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0) {
          const body = src.slice(start, i);
          if (/^@(media|supports|layer)\b/.test(sel)) {
            const inner = pruneBlock(body);
            if (inner.trim()) out += sel + '{' + inner + '}\n';
          } else if (sel.startsWith('@') || keepSel(sel)) {
            out += sel + '{' + body + '}\n';
          }
          selStart = i + 1;
        }
      }
    }
    return out;
  };
  return pruneBlock(css);
}

function reachableJsText(docsDir, entryFiles, seen = new Set()) {
  let text = '';
  for (const file of entryFiles) {
    if (!file || seen.has(file) || !fs.existsSync(file)) continue;
    seen.add(file);
    const src = fs.readFileSync(file, 'utf8');
    text += '\n' + src;
    const deps = [];
    for (const m of src.matchAll(/(?:import|export)\s+(?:[^'"`;]*?\s+from\s+)?['"]([^'"]+)['"]/g)) {
      const spec = m[1];
      if (!spec.startsWith('.')) continue;
      const dep = path.resolve(path.dirname(file), spec);
      if (dep.startsWith(docsDir) && fs.existsSync(dep)) deps.push(dep);
    }
    for (const m of src.matchAll(/\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g)) {
      const spec = m[1];
      if (!spec.startsWith('.')) continue;
      const dep = path.resolve(path.dirname(file), spec);
      if (dep.startsWith(docsDir) && fs.existsSync(dep)) deps.push(dep);
    }
    if (deps.length) text += reachableJsText(docsDir, deps, seen);
  }
  return text;
}

function fontFaceCss(docsDir, rel) {
  const dir = path.join(docsDir, 'assets/fonts');
  const files = fs.readdirSync(dir);
  const find = (prefix) => {
    const f = files.find((n) => n.startsWith(prefix) && n.endsWith('.woff2'));
    if (!f) throw new Error('missing subset font: ' + prefix);
    return `${PAGES_BASE}/assets/fonts/${f}`;
  };
  const code = CODE_FONT_PAGES.has(rel);
  const marketing = !code && isMarketingPage(rel);
  const inter = find(marketing ? 'Inter.Wght400-700.Marketing.' : 'Inter.Wght400-700.UsedChars.');
  const interRange = marketing ? FONT_RANGE_MARKETING : FONT_RANGE;
  // Inter Variable: one file, wght axis 100-900, site renders 400-700. Marketing pages
  // use only the glyphs their pages and scripts render; other pages keep the full set.
  // Instrument Serif (SIL OFL) carries display numbers on landing and public
  // pages, and Wrapped 2026 display numbers in the app (index.html).
  const serif400 = find('InstrumentSerif.Regular.UsedChars.');
  const faces = [
    `@font-face{font-family:"Inter";src:url("${inter}") format("woff2");font-weight:100 900;font-style:normal;font-display:swap;unicode-range:${interRange}}`,
    `@font-face{font-family:"Instrument Serif";src:url("${serif400}") format("woff2");font-weight:400;font-style:normal;font-display:swap;unicode-range:${FONT_RANGE}}`,
  ];
  if (code) {
    // Only the API and SDK pages load JetBrains Mono for real code samples. Chat inline
    // code and code blocks use the system monospace fallback in the code stack.
    const mono = find('JetBrainsMono.Wght400-700.Code.');
    faces.push(...['400', '500', '600', '700'].map((weight) => `@font-face{font-family:"JetBrains Mono";src:url("${mono}") format("woff2");font-weight:${weight};font-style:normal;font-display:swap;unicode-range:${FONT_RANGE}}`));
  }
  return faces.join('\n');
}

function criticalFileFor(rel) {
  const map = {
    'index.html': 'app',
    'signin.html': 'signin',
    'ledger/index.html': 'ledger',
    'mockup/index.html': 'landing',
    'mockup/analyze/index.html': 'analyze',
    'mockup/chat/index.html': 'chat',
    'mockup/developers/api/index.html': 'api',
    'mockup/developers/sdk/index.html': 'sdk',
    'mockup/carbon/data-centers/index.html': 'centers',
    'mockup/carbon/sources/index.html': 'sources',
    'mockup/carbon/credits/index.html': 'credits',
    'contact/index.html': 'contact',
    'terms/index.html': 'terms',
    'privacy/index.html': 'terms',
    'cookies/index.html': 'terms',
    'dpa/index.html': 'terms',
  };
  return map[rel] || null;
}

function resolveDocHref(docsDir, htmlAbs, u) {
  if (!u || /^(https?:)?\/\//.test(u) || u.startsWith('data:') || u.startsWith('#')) return null;
  const clean = u.split('#')[0].split('?')[0];
  if (clean.startsWith(PAGES_BASE + '/')) return path.join(docsDir, clean.slice(PAGES_BASE.length + 1));
  if (clean.startsWith('/')) return null;
  return path.resolve(path.dirname(htmlAbs), clean);
}

function minifyHtml(html) {
  const parts = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<pre\b[\s\S]*?<\/pre>|<textarea\b[\s\S]*?<\/textarea>)/i);
  return parts.map((part, i) => {
    if (i % 2 === 1) return part;
    return part.replace(/<!--[\s\S]*?-->/g, '').replace(/[ \t]*\n[ \t]*/g, '\n');
  }).join('');
}

export function optimizeDocs(docsDir) {
  const critDir = path.join(path.dirname(new URL(import.meta.url).pathname), 'perf/critical');
  const assetHashes = {};
  for (const dirName of ['data', 'assets']) {
    const dir = path.join(docsDir, dirName);
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      if (!/^[\w.-]+\.(json|txt)$/.test(name) && !(dirName === 'assets' && name === 'regions.css')) continue;
      if (dirName === 'assets' && !/^(map-(wide|small)-(110m|50m|10m)\.txt|regions\.css)$/.test(name)) continue;
      assetHashes[name] = crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex').slice(0, 8);
    }
  }
  const fontFiles = fs.readdirSync(path.join(docsDir, 'assets/fonts'));
  const faceUrl = (prefix) => {
    const f = fontFiles.find((n) => n.startsWith(prefix) && n.endsWith('.woff2'));
    if (!f) throw new Error('missing subset font: ' + prefix);
    return `${PAGES_BASE}/assets/fonts/${f}`;
  };
  const readCrit = (name) => {
    const p = path.join(critDir, name + '.css');
    return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
  };
  const landingFallback = () => readCrit('landing') + '\n' + readCrit('terms');

  /* ---------- build JS bundles from source entries ---------- */
  const entries = {
    'mockup/site.js': 'site',
    'mockup/mockup.js': 'mockup',
    'mockup/live-tools.js': 'live-tools',
    'mockup/chat.js': 'chat',
    'mockup/signin.js': 'signin',
    'ledger/ledger.js': 'ledger',
    'app/main.js': 'app',
  };
  const jsAssets = {}; // entry rel -> /kleen/assets/...
  const assetDir = path.join(docsDir, 'assets');
  for (const [entry, name] of Object.entries(entries)) {
    const abs = path.join(docsDir, entry);
    if (!fs.existsSync(abs)) continue;
    try {
      if (entry === 'app/main.js') {
        // The app shell is split by route: boot code in the entry chunk,
        // dynamic imports for Results, pages, map, engine data and onboarding.
        const built = esbuild.buildSync({
          absWorkingDir: docsDir,
          entryPoints: [entry],
          bundle: true,
          write: false,
          splitting: true,
          format: 'esm',
          platform: 'browser',
          target: ['es2020'],
          minify: true,
          charset: 'utf8',
          legalComments: 'none',
          outdir: assetDir,
          entryNames: `${name}.[hash]`,
          chunkNames: '[name].[hash]',
          assetNames: 'asset.[hash]',
          logLevel: 'silent',
        });
        let entryFile = '';
        for (const out of built.outputFiles) {
          const fname = path.basename(out.path);
          let code = hashAssetRefs(prefixJsUrls(out.text), assetHashes);
          fs.writeFileSync(path.join(assetDir, fname), code);
          if (new RegExp(`^${name}\\.[A-Za-z0-9]+\\.js$`).test(fname)) entryFile = fname;
        }
        if (!entryFile) throw new Error('app entry output not found');
        jsAssets[entry] = `${PAGES_BASE}/assets/${entryFile}`;
      } else {
        const built = esbuild.buildSync({
          absWorkingDir: docsDir,
          entryPoints: [entry],
          bundle: true,
          write: false,
          format: 'esm',
          platform: 'browser',
          target: ['es2020'],
          minify: true,
          charset: 'utf8',
          legalComments: 'none',
          logLevel: 'silent',
        });
        let code = built.outputFiles[0].text;
        code = hashAssetRefs(prefixJsUrls(code), assetHashes);
        const h = sha(code);
        const fname = `${name}.${h}.js`;
        fs.writeFileSync(path.join(assetDir, fname), code);
        jsAssets[entry] = `${PAGES_BASE}/assets/${fname}`;
      }
    } catch (e) {
      console.error('bundle failed', entry, e.message);
    }
  }
  // theme.js is a classic script, minified and hashed too
  const themeSrcPath = path.join(docsDir, 'theme.js');
  if (fs.existsSync(themeSrcPath)) {
    const code = hashAssetRefs(prefixJsUrls(minJs(fs.readFileSync(themeSrcPath, 'utf8'))), assetHashes);
    const h = sha(code);
    const fname = `theme.${h}.js`;
    fs.writeFileSync(path.join(assetDir, fname), code);
    jsAssets['theme.js'] = `${PAGES_BASE}/assets/${fname}`;
  }
  /* ---------- collect HTML pages and CSS bundles ---------- */
  const htmlFiles = [];
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === 'assets' || ent.name === 'data' || ent.name === 'node_modules') continue;
      const abs = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(abs);
      else if (ent.name.endsWith('.html')) htmlFiles.push(abs);
    }
  };
  walk(docsDir);

  const cssBundles = new Set();
  const pagePlans = [];
  for (const abs of htmlFiles) {
    const rel = path.relative(docsDir, abs).split(path.sep).join('/');
    let html = fs.readFileSync(abs, 'utf8');
    if (!/<script\b[^>]*\bsrc=/i.test(html) && !/rel=["']stylesheet["']/i.test(html)) continue;
    const cssFiles = [];
    const scriptFiles = [];
    html.replace(/<link\b[^>]*>/gi, (tag) => {
      if (!/\brel=["']stylesheet["']/i.test(tag)) return tag;
      const hrefM = tag.match(/\bhref=["']([^"']+)["']/i);
      if (hrefM) {
        const file = resolveDocHref(docsDir, abs, hrefM[1]);
        if (file && fs.existsSync(file)) cssFiles.push(file);
      }
      return tag;
    });
    html.replace(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi, (tag, src) => {
      const file = resolveDocHref(docsDir, abs, src);
      if (file && fs.existsSync(file)) scriptFiles.push(file);
      return tag;
    });
    const critName = criticalFileFor(rel);
    let critCss;
    if (rel.startsWith('mockup/') && !critName) critCss = landingFallback();
    else if (rel.startsWith('mockups/') && !critName) critCss = landingFallback();
    else if (critName) critCss = readCrit(critName);
    else critCss = landingFallback();
    pagePlans.push({ abs, rel, cssFiles, scriptFiles, critCss, critName, html });
  }

  /* ---------- transform each page ---------- */
  let done = 0;
  for (const plan of pagePlans) {
    const { abs, rel, cssFiles, scriptFiles, critCss } = plan;
    let html = fs.readFileSync(abs, 'utf8');
    let bundle = null;
    if (cssFiles.length) {
      const content = html + '\n' + reachableJsText(docsDir, scriptFiles);
      let css = cssFiles.map((f) => stripFontFaces(fs.readFileSync(f, 'utf8'))).join('\n');
      css = minCss(pruneCss(css, content));
      const h = sha(css);
      const fname = `page.${h}.css`;
      if (!cssBundles.has(fname)) {
        fs.writeFileSync(path.join(assetDir, fname), css);
        cssBundles.add(fname);
      }
      bundle = { url: `${PAGES_BASE}/assets/${fname}` };
    }

    // font preload hrefs become absolute and point at the page's subset files only:
    // Inter and Instrument Serif on every page; JetBrains Mono only on pages with code samples.
    const pageFaceCss = fontFaceCss(docsDir, rel);
    const pageCode = CODE_FONT_PAGES.has(rel);
    const pageMarketing = !pageCode && isMarketingPage(rel);
    const pageInterPrefix = pageMarketing ? 'Inter.Wght400-700.Marketing.' : 'Inter.Wght400-700.UsedChars.';
    html = html.replace(/<link\b[^>]*>/gi, (tag) => {
      if (!/\brel=["']preload["']/i.test(tag) || !/\bas=["']font["']/i.test(tag)) return tag;
      const m = tag.match(/\bhref=["']([^"']+)["']/i);
      if (!m) return tag;
      const base = path.basename(m[1].split('?')[0]);
      let href = null;
      if (/^Inter\./i.test(base)) href = faceUrl(pageInterPrefix);
      else if (/^InstrumentSerif\./i.test(base)) href = faceUrl('InstrumentSerif.Regular.UsedChars.');
      else if (/^JetBrainsMono/i.test(base)) href = pageCode ? faceUrl('JetBrainsMono.Wght400-700.Code.') : null;
      if (!href) return '';
      return tag.replace(/\bhref=["'][^"']+["']/i, `href="${href}"`);
    });
    html = hashAssetRefs(html, assetHashes);

    // stylesheet links -> inline critical CSS + deferred hashed stylesheet
    let placedHead = false;
    let headInject = '';
    if (bundle) {
      const critRaw = pageFaceCss + '\n' + critCss;
      const crit = critRaw.replace(/<\/style/gi, '<\\/style');
      headInject = `<style id="critical-css">${crit}</style>\n<link rel="preload" href="${bundle.url}" as="style" onload="this.onload=null;this.rel='stylesheet'">\n<noscript><link rel="stylesheet" href="${bundle.url}"></noscript>`;
    }
    html = html.replace(/<link\b[^>]*>/gi, (tag) => {
      if (!/\brel=["']stylesheet["']/i.test(tag)) return tag;
      if (bundle && !placedHead) {
        placedHead = true;
        return '@@PERF_HEAD@@';
      }
      return '';
    });
    if (placedHead) html = html.replace('@@PERF_HEAD@@', headInject);

    // scripts -> hashed bundles
    html = html.replace(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi, (tag, src) => {
      const local = resolveDocHref(docsDir, abs, src);
      if (!local) return tag;
      const entryRel = path.relative(docsDir, local).split(path.sep).join('/');
      const asset = jsAssets[entryRel];
      if (!asset) return tag;
      if (entryRel === 'theme.js') return `<script src="${asset}" defer></script>`;
      return `<script type="module" src="${asset}"></script>`;
    });

    html = minifyHtml(html);
    fs.writeFileSync(abs, html);
    done++;
  }
  return { pages: done, cssBundles: cssBundles.size, jsAssets };
}
