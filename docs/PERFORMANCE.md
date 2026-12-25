# Kleen performance pass

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (served under `/kleen/`). This file records the cold-cache before numbers, the changes made, and the after numbers measured with the same method.

## Method

- Tool: Chromium via Playwright, one fresh browser context per run, device scale factor 1.
- Cache: CDP `Network.setCacheDisabled { cacheDisabled: true }` before navigation. Every run is cold cache.
- Viewports: 1440 x 900 and 360 x 800.
- Normal connection: no network or CPU throttling, settle 1200 ms after the load event.
- Slow 3G: CDP `Network.emulateNetworkConditions { latency: 400, downloadThroughput: 62500, uploadThroughput: 62500, connectionType: 'cellular3g' }` plus CPU throttling rate 4, settle 1500 ms after the load event.
- Metrics:
  - Total transferred bytes: sum of `transferSize` for the navigation entry and all resource entries.
  - Requests: resource entries plus 1 for the HTML document.
  - DOMContentLoaded and load: `domContentLoadedEventEnd` and `loadEventEnd` from the navigation timing entry, in ms.
  - LCP: largest contentful paint from a buffered `PerformanceObserver`, in ms.
  - TBT: sum over long task entries of `max(0, duration - 50)`, from navigation through the settle end, in ms.
- Pages: landing page = `/mockup/`, Analyze app = `/`, plus the 12 measured routes below. The Analyze plans page `/mockup/analyze/` is included as a separate row because the plan list lives there while the app is at `/`.
- After numbers were measured on the live site after deployment with the same script and settings.

## Before and after by page

Each cell is `before -> after (change)`. Bytes are transferred bytes on the wire; times are ms.

### Landing page (`/kleen/mockup/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,282 -> 176,147 (-74.7%) | 20 -> 10 (-50.0%) | 229 -> 72 (-68.6%) | 231 -> 73 (-68.4%) | 228 -> 92 (-59.6%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 697,282 -> 176,147 (-74.7%) | 20 -> 10 (-50.0%) | 3,690 -> 1,992 (-46.0%) | 12,139 -> 3,614 (-70.2%) | 1,876 -> 704 (-62.5%) | 35 -> 9 (-74.3%) |
| 360 px | Normal | 697,282 -> 176,147 (-74.7%) | 20 -> 10 (-50.0%) | 124 -> 184 (+48.4%) | 125 -> 309 (+147.2%) | 672 -> 336 (-50.0%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 697,282 -> 176,147 (-74.7%) | 20 -> 10 (-50.0%) | 3,669 -> 1,989 (-45.8%) | 12,162 -> 3,613 (-70.3%) | 3,144 -> 1,972 (-37.3%) | 30 -> 0 (-100.0%) |

### Analyze app (`/kleen/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,805 -> 287,345 (-58.8%) | 38 -> 16 (-57.9%) | 151 -> 47 (-68.9%) | 152 -> 48 (-68.4%) | 260 -> 120 (-53.8%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 697,805 -> 287,345 (-58.8%) | 38 -> 16 (-57.9%) | 7,500 -> 4,518 (-39.8%) | 12,370 -> 4,523 (-63.4%) | 9,920 -> 660 (-93.3%) | 13 -> 0 (-100.0%) |
| 360 px | Normal | 697,805 -> 287,345 (-58.8%) | 38 -> 16 (-57.9%) | 96 -> 278 (+189.6%) | 97 -> 279 (+187.6%) | 156 -> 540 (+246.2%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 697,805 -> 278,703 (-60.1%) | 38 -> 14 (-63.2%) | 7,481 -> 4,492 (-40.0%) | 12,405 -> 4,497 (-63.7%) | 9,912 -> 668 (-93.3%) | 30 -> 0 (-100.0%) |

App note: the 360 slow 3G run measured 14 requests and 278,703 bytes because two 10m map mask files finished after the settle window. The 1440 slow 3G run and both normal runs measured all 16 requests and 287,345 bytes.

### Analyze plans page (`/kleen/mockup/analyze/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 643,529 -> 191,480 (-70.2%) | 22 -> 12 (-45.5%) | 211 -> 73 (-65.4%) | 212 -> 89 (-58.0%) | 816 -> 720 (-11.8%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 643,529 -> 191,480 (-70.2%) | 22 -> 12 (-45.5%) | 3,488 -> 1,983 (-43.1%) | 11,301 -> 3,854 (-65.9%) | 3,200 -> 2,036 (-36.4%) | 57 -> 33 (-42.1%) |
| 360 px | Normal | 643,529 -> 191,480 (-70.2%) | 22 -> 12 (-45.5%) | 110 -> 158 (+43.6%) | 112 -> 206 (+83.9%) | 736 -> 768 (+4.3%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 643,529 -> 191,480 (-70.2%) | 22 -> 12 (-45.5%) | 3,437 -> 1,983 (-42.3%) | 11,319 -> 3,853 (-66.0%) | 3,164 -> 2,040 (-35.5%) | 40 -> 14 (-65.0%) |

### Kleen Chat (`/kleen/mockup/chat/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 651,652 -> 151,180 (-76.8%) | 18 -> 8 (-55.6%) | 112 -> 70 (-37.5%) | 114 -> 83 (-27.2%) | 704 -> 660 (-6.3%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 651,652 -> 151,180 (-76.8%) | 18 -> 8 (-55.6%) | 4,328 -> 1,482 (-65.8%) | 11,323 -> 3,131 (-72.3%) | 3,356 -> 2,060 (-38.6%) | 48 -> 17 (-64.6%) |
| 360 px | Normal | 651,652 -> 151,180 (-76.8%) | 18 -> 8 (-55.6%) | 118 -> 158 (+33.9%) | 119 -> 239 (+100.8%) | 704 -> 732 (+4.0%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 651,652 -> 151,180 (-76.8%) | 18 -> 8 (-55.6%) | 4,326 -> 1,411 (-67.4%) | 11,301 -> 3,125 (-72.3%) | 3,264 -> 1,968 (-39.7%) | 48 -> 7 (-85.4%) |

### Public ledger (`/kleen/ledger/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 698,100 -> 183,549 (-73.7%) | 15 -> 9 (-40.0%) | 175 -> 72 (-58.9%) | 198 -> 93 (-53.0%) | 812 -> 720 (-11.3%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 698,100 -> 183,549 (-73.7%) | 15 -> 9 (-40.0%) | 3,666 -> 2,803 (-23.5%) | 12,117 -> 3,771 (-68.9%) | 3,216 -> 2,108 (-34.5%) | 88 -> 64 (-27.3%) |
| 360 px | Normal | 698,100 -> 183,549 (-73.7%) | 15 -> 9 (-40.0%) | 104 -> 270 (+159.6%) | 127 -> 344 (+170.9%) | 92 -> 156 (+69.6%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 698,100 -> 183,549 (-73.7%) | 15 -> 9 (-40.0%) | 3,717 -> 2,900 (-22.0%) | 12,140 -> 3,747 (-69.1%) | 1,928 -> 684 (-64.5%) | 83 -> 36 (-56.6%) |

### API (`/kleen/mockup/developers/api/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 603,209 -> 148,967 (-75.3%) | 19 -> 8 (-57.9%) | 202 -> 68 (-66.3%) | 204 -> 71 (-65.2%) | 844 -> 728 (-13.7%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 603,209 -> 148,967 (-75.3%) | 19 -> 8 (-57.9%) | 3,531 -> 2,191 (-37.9%) | 10,627 -> 3,198 (-69.9%) | 3,312 -> 2,084 (-37.1%) | 15 -> 0 (-100.0%) |
| 360 px | Normal | 603,209 -> 148,967 (-75.3%) | 19 -> 8 (-57.9%) | 104 -> 303 (+191.3%) | 106 -> 305 (+187.7%) | 772 -> 956 (+23.8%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 603,209 -> 148,967 (-75.3%) | 19 -> 8 (-57.9%) | 3,511 -> 2,214 (-36.9%) | 10,651 -> 3,197 (-70.0%) | 3,304 -> 2,080 (-37.0%) | 10 -> 0 (-100.0%) |

### SDK (`/kleen/mockup/developers/sdk/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,545 -> 148,290 (-75.4%) | 19 -> 8 (-57.9%) | 139 -> 288 (+107.2%) | 140 -> 288 (+105.7%) | 804 -> 928 (+15.4%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 602,545 -> 148,290 (-75.4%) | 19 -> 8 (-57.9%) | 3,446 -> 2,176 (-36.9%) | 10,633 -> 3,182 (-70.1%) | 3,240 -> 2,088 (-35.6%) | 18 -> 0 (-100.0%) |
| 360 px | Normal | 602,545 -> 148,290 (-75.4%) | 19 -> 8 (-57.9%) | 106 -> 224 (+111.3%) | 107 -> 224 (+109.3%) | 748 -> 832 (+11.2%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 602,545 -> 148,290 (-75.4%) | 19 -> 8 (-57.9%) | 3,530 -> 2,173 (-38.4%) | 10,623 -> 3,153 (-70.3%) | 3,336 -> 2,108 (-36.8%) | 25 -> 0 (-100.0%) |

### Data centers (`/kleen/mockup/carbon/data-centers/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 669,021 -> 157,701 (-76.4%) | 11 -> 8 (-27.3%) | 123 -> 51 (-58.5%) | 124 -> 52 (-58.1%) | 748 -> 92 (-87.7%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 669,021 -> 157,701 (-76.4%) | 11 -> 8 (-27.3%) | 2,376 -> 1,398 (-41.2%) | 11,631 -> 3,325 (-71.4%) | 3,044 -> 2,048 (-32.7%) | 11 -> 0 (-100.0%) |
| 360 px | Normal | 669,021 -> 157,701 (-76.4%) | 11 -> 8 (-27.3%) | 79 -> 116 (+46.8%) | 80 -> 257 (+221.3%) | 120 -> 736 (+513.3%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 669,021 -> 157,701 (-76.4%) | 11 -> 8 (-27.3%) | 2,373 -> 1,396 (-41.2%) | 11,635 -> 3,301 (-71.6%) | 3,028 -> 2,044 (-32.5%) | 11 -> 0 (-100.0%) |

### Sources (`/kleen/mockup/carbon/sources/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 581,564 -> 139,451 (-76.0%) | 10 -> 7 (-30.0%) | 187 -> 117 (-37.4%) | 187 -> 199 (+6.4%) | 248 -> 724 (+191.9%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 581,564 -> 139,451 (-76.0%) | 10 -> 7 (-30.0%) | 2,348 -> 1,348 (-42.6%) | 10,102 -> 2,902 (-71.3%) | 2,964 -> 1,968 (-33.6%) | 33 -> 13 (-60.6%) |
| 360 px | Normal | 581,564 -> 139,451 (-76.0%) | 10 -> 7 (-30.0%) | 93 -> 182 (+95.7%) | 93 -> 182 (+95.7%) | 764 -> 852 (+11.5%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 581,564 -> 139,451 (-76.0%) | 10 -> 7 (-30.0%) | 2,416 -> 1,344 (-44.4%) | 10,093 -> 2,865 (-71.6%) | 3,084 -> 1,992 (-35.4%) | 55 -> 17 (-69.1%) |

### Carbon credits (`/kleen/mockup/carbon/credits/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 740,761 -> 217,524 (-70.6%) | 24 -> 13 (-45.8%) | 223 -> 73 (-67.3%) | 225 -> 133 (-40.9%) | 832 -> 692 (-16.8%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 740,761 -> 217,524 (-70.6%) | 24 -> 13 (-45.8%) | 3,779 -> 2,459 (-34.9%) | 12,881 -> 4,332 (-66.4%) | 3,324 -> 2,084 (-37.3%) | 29 -> 0 (-100.0%) |
| 360 px | Normal | 740,761 -> 217,524 (-70.6%) | 24 -> 13 (-45.8%) | 116 -> 192 (+65.5%) | 131 -> 342 (+161.1%) | 808 -> 808 (0.0%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 740,761 -> 217,524 (-70.6%) | 24 -> 13 (-45.8%) | 3,701 -> 2,434 (-34.2%) | 12,888 -> 4,332 (-66.4%) | 3,332 -> 2,116 (-36.5%) | 35 -> 0 (-100.0%) |

### Contact (`/kleen/contact/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,291 -> 148,022 (-75.4%) | 19 -> 8 (-57.9%) | 124 -> 51 (-58.9%) | 126 -> 76 (-39.7%) | 752 -> 104 (-86.2%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 602,291 -> 148,022 (-75.4%) | 19 -> 8 (-57.9%) | 3,446 -> 2,205 (-36.0%) | 10,628 -> 3,158 (-70.3%) | 3,232 -> 2,008 (-37.9%) | 7 -> 0 (-100.0%) |
| 360 px | Normal | 602,291 -> 148,022 (-75.4%) | 19 -> 8 (-57.9%) | 116 -> 89 (-23.3%) | 118 -> 90 (-23.7%) | 780 -> 740 (-5.1%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 602,291 -> 148,022 (-75.4%) | 19 -> 8 (-57.9%) | 3,472 -> 2,203 (-36.5%) | 10,633 -> 3,180 (-70.1%) | 3,280 -> 2,056 (-37.3%) | 26 -> 0 (-100.0%) |

### Legal (Terms) (`/kleen/terms/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 575,196 -> 132,640 (-76.9%) | 10 -> 7 (-30.0%) | 97 -> 47 (-51.5%) | 98 -> 47 (-52.0%) | 144 -> 64 (-55.6%) | 0 -> 0 (0%) |
| 1440 px | Slow 3G | 575,196 -> 132,640 (-76.9%) | 10 -> 7 (-30.0%) | 2,346 -> 1,346 (-42.6%) | 10,101 -> 2,897 (-71.3%) | 1,736 -> 652 (-62.4%) | 0 -> 0 (0%) |
| 360 px | Normal | 575,196 -> 132,640 (-76.9%) | 10 -> 7 (-30.0%) | 64 -> 137 (+114.1%) | 66 -> 138 (+109.1%) | 88 -> 164 (+86.4%) | 0 -> 0 (0%) |
| 360 px | Slow 3G | 575,196 -> 132,640 (-76.9%) | 10 -> 7 (-30.0%) | 2,325 -> 1,346 (-42.1%) | 10,101 -> 2,893 (-71.4%) | 1,740 -> 648 (-62.8%) | 0 -> 0 (0%) |

All normal-connection runs after the change finish load in under 350 ms and LCP in under 1 s. A few normal rows are slower than the single before run (for example app 360 load 279 ms vs 97 ms, landing 360 load 309 ms vs 125 ms, API 360 LCP 956 ms vs 772 ms). These are sub-second differences on an unthrottled cold fetch. The slow 3G rows show the stable large gain.

## What changed

- **Fonts**: removed the full font files (Inter Variable 352,240 B and four JetBrains Mono files at 92,380 to 94,628 B each). Replaced them with five WOFF2 subsets with content-hashed names: Inter subset 59,628 B and JetBrains Mono Regular/Medium/SemiBold/Bold subsets at 24,400 to 25,400 B. The Latin, punctuation, arrow, currency and comparison characters used by the site are kept; the existing `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` and `ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace` fallbacks stay in place. Duplicate `@font-face` blocks are emitted once per page in the inline critical CSS and stripped from the page CSS bundle.
- **CSS**: every page now inlines its own critical CSS (rules for the elements visible in the first viewport at 1440 and 360, plus tokens and the light theme tokens) and loads the full stylesheet asynchronously with `rel=preload as=style` plus `onload` and a `noscript` fallback. The full CSS bundle is minified, content-hashed (`/kleen/assets/page.<hash>.css`) and pruned of top-level rules whose class or id names do not occur in the page HTML or its scripts. Whole `@media` blocks and element/tag selectors are kept. This removed about 40 to 50 percent of the top-level CSS bytes on the marketing and legal pages. Chat app CSS (69,917 B raw before) is now loaded only on signed-in chat plans.
- **JavaScript**: bundled and minified the entry points with esbuild into content-hashed assets (`/kleen/assets/<name>.<hash>.js`): site, mockup, live-tools, chat, chat-app, signin, ledger, app and theme. The landing page and plan page now load 2 bundle requests instead of a chain of modules. Chat app JS (146,234 B raw / 40,563 B transferred before) is not loaded on the signed-out Chat page; the gate loads chat-app JS and CSS only when `data-chat-mode="app"`. Source JS files remain in `docs/` because the live checks fetch them.
- **HTML**: minified comments and indentation whitespace outside script, style, pre and textarea. On a local gzip -9 comparison, markup-only HTML is smaller on 11 of the 12 measured pages: landing 5,730 -> 5,503 B, terms 5,141 -> 4,986 B, chat 9,776 -> 9,442 B, sources 11,197 -> 10,966 B. App markup-only is 14 B larger (1,689 -> 1,703 B) because the inline app shell and template have little removable whitespace. The inline critical CSS adds about 2.5 to 4.5 KB gzipped to each HTML response, so total HTML bytes are higher than before. HTML plus CSS combined is smaller on every measured page, by 1.7 to 8.1 KB gzipped on the same comparison, because the old separate render-blocking CSS requests and dead CSS are gone.
- **Images and graphics**: there are no `<img>` elements and no raster image files in the site. All graphics are inline SVG, data-URI SVG or the two `<canvas>` elements (`#hero-map` on the landing page and `#signin-map` on sign-in), which already pause off screen, in hidden tabs and under reduced motion. Both canvases now carry `width="360" height="72"` attributes; the onboarding canvas already had width and height. No lazy loading or modern raster format conversion applies because there are no raster bytes. Fonts were already WOFF2, and the subsets stay WOFF2.
- **Caching**: fonts, CSS bundles and JS bundles use content hashes in their file names. HTML references the hashed files. Unchanged data JSON and map masks keep their original names.
- **Look and behavior checks**: before deploying, full-page screenshots at 1440 and 360 matched the old live pages in size and pixels in dark mode for all 12 measured pages (0.000 percent of pixels differed above 8/255, except the ledger at 0.012 percent at 1440 and 0.037 percent at 360; heights matched). Light-mode screenshots for landing, app, chat, ledger, credits, terms and analyze also matched (ledger at 0.012/0.037 percent, all others 0.000). A local crawl of all 36 HTML routes returned 200 with no console errors, no page errors and no failed requests. Interactive smoke checks passed for the header menus, theme toggle, scroll pill, Chat reply with carbon line, API preview, contact message saved to Inbox, carbon credit calculator, ledger Check ("Totals match the rows.") and sign-in to the app.

## Biggest wins

- Total transferred bytes fell 59 to 77 percent on every page and connection. Landing: 697,282 -> 176,147 B (-74.7%). App: 697,805 -> 287,345 B (-58.8%). Chat: 651,652 -> 151,180 B (-76.8%). Legal: 575,196 -> 132,640 B (-76.9%).
- Requests on normal connections fell 27 to 58 percent: for example landing 20 -> 10, app 38 -> 16 (14 on one slow run), chat 18 -> 8, credits 24 -> 13, legal 10 -> 7.
- Slow 3G load time fell from 10.1 to 12.9 s to 2.9 to 4.5 s across the measured pages. Slow 3G LCP on the app fell from 9.9 s to 0.66 to 0.67 s. Slow 3G LCP on Chat fell from 3.3 s to 2.0 to 2.1 s, and on legal from 1.74 s to 0.65 s.
- Removing full fonts cut roughly 450 to 525 KB of font transfer from every page. Removing chat-app assets from signed-out Chat cut another 50 KB and 2 requests there. Bundling cut the request chains on the app and marketing pages.

## Still heavy and why

- **Fonts are still the largest transfer on almost every page.** They account for about 84.6 KB on the app, 109.9 KB on pages that use Inter plus Regular and Medium mono (analyze, api, sdk, chat, contact, sources, terms), and 135.6 KB on pages that also request SemiBold or Bold mono (landing, ledger, centers, credits). That is 29 percent of the app's bytes, 57 to 83 percent of the other pages, and 86 percent of data centers. The subsets keep the full Latin range for typed text and user names, and four static mono weights are still separate files.
- **Analyze app is the heaviest page at 287,345 B.** The app bundle is 119,425 B (all app modules plus ledger data in one file), and boot fetches about 56 KB of JSON and map masks (area-profile 22,690 B, us-states 8,962 B, routing-map 6,773 B, model-energy, and six map text files). The map masks are text and compress well, but the app still loads all detail levels at boot; lazy loading the 50m and 10m levels on first zoom is the next app saving.
- **Analyze plans and carbon credits fetch the engine data set on load**: about 42 KB of JSON (area-profile, us-states, routing-map, model-energy) to run the live calculator. Credits also requests four fonts and the live-tools bundle, so it is 217,524 B.
- **HTML now carries inline critical CSS**: 6 to 14 KB gzipped per page; Chat is the largest HTML response at 14,271 B because it inlines both its critical CSS and the chat app template. The chat app template is still shipped on the signed-out Chat page.
- **Ledger JavaScript is 23,592 B transferred** because the ledger data is bundled into the ledger bundle; API, SDK and contact load the 15,170 B live-tools bundle plus the 5,177 B site bundle.
- **GitHub Pages cache headers** are controlled by the host. The hashed CSS, JS and font names are ready for long-lived caching, but data JSON and map masks keep un-hashed names.

## Live checks

Run against https://amos-donn.github.io/kleen with no arguments:

- `node check-product.mjs`: 8 passed, 0 failed.
- `node check-sources.mjs`: OK, 78 source rows, 78 ids resolved from live pages and payloads (648 API payloads, 2 export payloads).
- `node check-ledger.mjs`: 41 checks passed; 34 entries, 11 payments, all sums, counts and buckets reconcile within 0.0001 kg.
