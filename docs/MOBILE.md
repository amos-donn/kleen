# Kleen mobile and touch pass 8

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (landing, Analyze app, Kleen Chat, ledger, API, SDK, data centers, sources, carbon credits, contact, terms, legal, sign-in and 404). The preserved `/mockups/` tree was not edited.

## What was tested

- **Scripted audit.** Chromium through Playwright with touch emulation (`isMobile`, `hasTouch`, 2x DPR), at 320 x 568, 360 x 800, 390 x 844 and 414 x 896, in dark and light. It ran over 30 routes: the 27 sitemap pages, `/404.html`, `/pricing/` and `/mockup/pricing/`. It counted tap targets under 44 x 44 CSS px, neighbour gaps under 8 px, clipped or overlapping hit areas, input font sizes under 16 px, horizontal overflow, missing `viewport-fit=cover`, CSS `100vh` rules and safe-area rule count.
- **Dynamic states.** At 320 and 390 in dark and light, 39 states per configuration were audited: populated Analyze routes, Wrapped, onboarding steps 1-4, app drawer, account menu, search panel, model picker, marketing Chat menus, contact and sign-in error states, API and credits output, ledger filters, and Kleen Chat base, drawer, model, plus, effort, account, mention, search, project, skill, integration, thread, tool and source/carbon states.
- **Touch walk.** At 320 dark and 390 light with real taps: app drawer, account menu, search panel, model picker, map pins, marketing mobile sheet, signed-in Chat drawer and popovers, marketing Chat menus, copy feedback and composer focus.
- **Resize proxy.** With the signed-in Chat composer focused, the viewport height was reduced from 568 to 380 to simulate the keyboard. The app, chat view and composer resized with no horizontal overflow.
- **Existing checks.** `check-product.mjs` 8 passed / 0 failed; `check-sources.mjs` OK (78 source rows, 78 ids resolved); `check-ledger.mjs` 41 checks passed; `check-crawl.mjs` 90 URLs checked, 88 fetched, 0 issues, 0 outside references, unknown-path probe returns HTTP 404.
- **Screenshots.** 56 full-page shots were re-taken at 320 x 568 and 390 x 844 in dark and light: the 12 public pages plus sign-in and 404. They are in `perf/shots8/after` and `perf/shots8/extra`.

## Results

| Audit set | Before | After |
|---|---|---|
| Static, 8 configurations, 30 routes each | 1,021-1,052 small targets; 639-664 tight pairs; 0-5 overlaps; 42-43 small inputs; 60 CSS `100vh` rules; 30 routes missing `viewport-fit=cover`; 6 safe-area rules | 0 small targets; 0 tight pairs; 0 overlaps; 0 small inputs; 0 CSS `100vh` rules; 0 missing `viewport-fit=cover`; 52 safe-area rules; 1,224-1,227 targets per configuration |
| Dynamic live pass 7 at 320 dark (21 states) | 474 targets; 287 small targets; 14 small inputs | - |
| Dynamic final at 320 dark (39 states) | - | 922 targets; 0 small targets; 0 tight pairs; 0 overlaps; 0 small inputs; 0 overflow |
| Dynamic final at 320 light (39 states) | - | 908 targets; all checks 0 |
| Dynamic final at 390 dark (39 states) | - | 923 targets; all checks 0 |
| Dynamic final at 390 light (39 states) | - | 923 targets; all checks 0 |

The 47 remaining small targets counted in every static run are inline prose links inside sentences. They use the WCAG 2.5.8 inline exception and have a larger block link wherever one is available. Saved counts are in `perf/mobile-before-*.json`, `perf/mobile-after-*.json`, `perf/mobile-dynamic-before-*.json` and `perf/mobile-dynamic-after-*.json`.

## Main fixes

- One `site/mobile.css` layer loads last on every public page. Safe-area and `dvh` rules apply globally; 44 px sizing and 16 px input rules apply in the touch/mobile media query so desktop with a mouse is unchanged.
- `viewport-fit=cover` was added to every page; fixed topbars, drawers, sheets, onboarding, footer and chat composer carry safe-area padding. Old `100vh` uses were replaced with `100dvh`.
- Fine-pointer hover rules were left on hover. Map pins show their tooltip on tap and hide it on a tap elsewhere. Chat popovers sit below the topbar so a tap on the bar dismisses them. Copy feedback shows on tap; file-row add buttons are always visible on touch.
- Drawers and the marketing menu sheet lock page scroll while open and restore the previous scroll position on close. The app drawer kept scrollY 300, the marketing sheet kept 700, and the Chat drawer kept the thread scrollTop at 2022.
- Touch pressed states get a `.is-pressed` fallback from `site/src/touch-press.js` (dim filter) because the emulator's raw touch events did not apply `:active`; it clears on release, cancel, leave and scroll.
- The Analyze topbar now keeps menu, wordmark, new-result and theme on row one, with search and avatar on row two, at 320 and 390.
- Wide tables scroll inside their own focusable box with the "Scroll sideways" hint. Inline prose links were not enlarged.

## Still open and limits

- No physical phone was available. The emulator has no notch and `env(safe-area-inset-*)` resolves to 0 in Chromium, so safe-area padding was checked in CSS and computed fallbacks, not against real hardware.
- No real virtual keyboard was available. The Chat composer used a viewport height resize as a proxy. The marketing Chat composer is in normal page flow; mobile browsers scroll the focused field into view, which this emulator did not reproduce.
- No VoiceOver, TalkBack or screen-reader pass was done.
- Dynamic states were audited at 320 and 390 only; 360 and 414 ran the full static route audit.
- `title` attributes on some truncated summaries and chart bars duplicate visible text or the table below; they are not the only place the value appears.
- Cloudflare Worker features are not deployed or claimed. The footer contact line still uses the project URL and "Kleen is a project by amos-donn." until amos-donn supplies a legal entity, postal address and contact email.
