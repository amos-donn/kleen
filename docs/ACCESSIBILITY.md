# Kleen accessibility pass 7

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (served under `/kleen/`), including the landing page, Analyze app, Kleen Chat, ledger, API, SDK, data centers, sources, carbon credits, contact, terms and legal pages, sign-in, share pages and the 404 page. The preserved `/mockups/` tree was not changed.

## Automated audit

Axe-core (WCAG 2.0/2.1/2.2 A and AA plus best-practice rules) ran in Chromium on 30 routes: the 27 sitemap pages, `/404.html`, `/pricing/` and `/mockup/pricing/`. Each route ran in dark and light at 1440 and 320. A custom structure script checked landmarks, `<main>`, headings, `lang`, the skip link, accessible names, ARIA state values, references, tables, dialogs, canvases and positive `tabindex`.

| State | Routes | Axe nodes before | Axe nodes after | Custom flags before | Custom flags after |
|---|---|---|---|---|---|
| 1440 dark | 30 | 191 | 0 | 30 | 0 |
| 1440 light | 30 | 191 | 0 | 30 | 0 |
| 320 dark | 30 | 194 | 0 | 59 | 0 |
| 320 light | 30 | 194 | 0 | 59 | 0 |

Before rules were `aria-allowed-attr` (1), `heading-order` (6), `aria-prohibited-attr` (1), `landmark-unique` (2), `scrollable-region-focusable` (1 at 1440, 4 at 320), `dlitem` (156), `landmark-complementary-is-top-level` (1), `definition-list` (1) and `target-size` (22). The saved data is in `perf/a11y-before-*.json` and `perf/a11y-after-*.json`.

Dynamic states were audited separately and all returned 0 axe violations: Analyze app populated routes (results, dashboard, carbon, integrations, inbox, team, billing) at 320 dark and 1440 dark/light; Wrapped populated deck (13 slides) at 320 dark and 1440 dark/light; onboarding step 0 and full keyboard flow; app drawer; account, global search and model menus; chat app in dark/light and Projects, Skills and Integrations panels; chat app model, plus, account and effort popovers; marketing Chat page and its model menu at 1440 and 320 light; results map at 320 and 1440; contact and sign-in error states; API and SDK copy confirmations.

## What was tested

- **Structure:** every public page has one `<main id="main">`, a named topbar `<nav aria-label="Main">`, a named footer `<nav aria-label="Footer">`, `lang="en"`, exactly one h1 and no skipped heading levels. Every page starts with a visible-on-focus "Skip to content" link that is first in the tab order and lands on `#main`; the chat app uses the same wording.
- **Names and state:** icon-only buttons, the sidebar collapse toggle, theme toggles, table scroll regions, model pickers, plan buttons, drawers and dialogs have accessible names. `aria-expanded`, `aria-pressed`, `aria-checked`, `aria-current`, `aria-selected` and `aria-modal` are set and updated on state changes. The results route table no longer puts `aria-pressed` on `<tr>`; its row button carries the state.
- **Live regions:** chat reply start and reply end in both the chat app and the marketing Chat demo; estimate results on the landing calculator and onboarding; copy confirmations on API and SDK; contact and sign-in form errors; the ledger Check result (`Totals match the rows.`) and ledger entry focus announcements.
- **Keyboard only (Chromium keyboard events):** skip link to main; chat composer (Enter sends, Shift+Enter newline; reply start/end announcements; model menu opens, ArrowDown selects, Enter confirms and returns focus; Escape closes and returns focus); mention list with live option counts; plus and account menus; side search; app account, search and model comboboxes; app drawer focus trap and Escape return; onboarding full five-step flow, region buttons, Run estimate, Finish announcement and focus return, reopen and Escape; results map pins with Enter and `aria-pressed`; route table select buttons; Wrapped ArrowRight navigation and Escape return; ledger Check and reference links; contact and sign-in error focus; API key create/copy, API response copy and SDK code copy; marketing Chat composer model menu Enter/ArrowDown/Enter/Escape, plus menu Escape and Tab leaving the composer without a trap. No positive `tabindex` and no keyboard trap were found.
- **Contrast:** axe-core found no color-contrast violations in dark or light. Text pairs pass WCAG AA (4.5:1 body, 3:1 large). Chat light `--mint` is now `#0E7337`. UI edges use `--edge`: dark `#646A71` (3.46:1 against `--surface`, 3.22:1 against `--surface-2`) and light `#80847E` (3.80:1 against white, 3.48:1 against `--bg`, 3.24:1 against `--surface-2`). Inputs, selects, search and combobox fields, secondary buttons, selected segments, switches, popovers, chat composer, onboarding fields and Wrapped buttons use a 1px border or inset 1px ring. Light primary buttons get a `#0E7337` inset ring. Focus rings use accent (`#3AE374` dark, `#0E7337` light), above 3:1 on their surfaces.
- **Motion:** with `prefers-reduced-motion: reduce`, marketing reveals show immediately (`opacity: 1`, no transform or transition), count-ups jump to final values, marketing Chat typing dots use `animation: none`, chat app wave/spinner/caret animations are `none`, Wrapped has slide animations and transitions off and a disabled toggle labelled "Autoplay off because reduced motion is on", the hero pixel map canvas is identical across 500 ms (stopped), onboarding transitions are off, and app map ripple/wrapped autoplay react to motion preference changes.
- **Screen reader semantics:** tables have captions or labels and `scope` on header cells; ledger tables carry captions for entries and payments; ledger figures are a `<dl>` read in order (CO2 entered, Paid off, Pending, Unretired); the ledger reconciliation heading is a polite live region. The landing hero map is a labelled `role="img"` naming all 12 data centers; the sign-in canvas is hidden; the Analyze map is a labelled application with named zoom/view buttons, 12 named pins and a full text pin list; onboarding regions are named buttons plus a labelled map figure. The Chromium accessibility tree was inspected for landmarks, tables, the ledger `<dl>`, live regions, maps and figures.
- **Checks:** `check-product.mjs` 8 passed, 0 failed; `check-sources.mjs` OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads); `check-ledger.mjs` 41 checks passed; `check-crawl.mjs` 90 URLs checked, 0 issues. All 48 live screenshots were re-taken (plus 8 sign-in/404 extras) in `perf/shots7/`. `docs/PERFORMANCE.md` has the pass 7 numbers and screenshot comparison.

## Still open or not fixed

- **Real screen-reader software:** no NVDA, VoiceOver or JAWS was available in this environment. The pass used Chromium keyboard events and the browser accessibility tree; a manual pass with a real screen reader on a real device is still open.
- **Deliberate landmark exceptions:** the Kleen Chat app has no footer by design, and the Wrapped empty state is a labelled dialog without footer navigation by design. Both are documented, not hidden defects.
- **Decorative edges:** card hairlines, dividers and decorative borders keep their subtle tokens; they are not control boundaries. Disabled controls keep reduced contrast as allowed by WCAG.
- **Chat mention listbox:** the chat composer keeps its label and `aria-controls` link to a listbox rather than a strict ARIA combobox pattern; keyboard navigation and live option counts are verified.
- **Worker features:** no Cloudflare Worker feature is claimed or verified (no token, not deployed). GitHub Pages also cannot configure a custom 500 fallback.
- **Footer placeholders:** the repository has no registered legal entity, postal address or contact email, so the footer still says "Kleen is a project by amos-donn." and links the contact page URL. No Worker or legal claim is made.

## Needed from amos-donn

- A registered legal entity name, registered postal address and real contact email if those should replace the footer placeholders.
- A Cloudflare Worker token if Worker features should be deployed later.
- A manual screen-reader pass (NVDA, VoiceOver or JAWS) on a real device if a signed accessibility statement is required.

## Pass 17 — flat index, no cards (25 December 2026)

- Removed the tinted product panel under "Two products. One method." Completely gone: tinted block, fake bars, pill badge, illustration and circular arrow. The tabs (Analyze, Chat, API, Ledger, Regions) are plain text with a 1 px hairline underline for the active tab. Each panel shows only the product name, one plain line and one text link with a sliding arrow.
- Replaced card grids across the site with flat 1 px hairline-divided index rows or columns on the page background. This covers the landing Sources, Data centers, Method and product index; plans and plan pages; developers, API and SDK; carbon, credits, data centers, sources and changelog; contact and legal pages; and the Analyze app and Chat app screens. Pill labels and round arrow buttons are gone. Labels are plain small text above serif titles with one line and a text link.
- Kept the hero with the dot grid, Newsreader headline with the green word, pixel map, primary green button, stats strip with the real ledger figures and the footer. Flat palette kept; no gradients or blur; hover, press, focus and reduced-motion states kept.
- Verified with Chromium sweeps at 1440, 768, 390 and 320 in dark and light: public pages, Analyze app routes and Chat app states (new chat, thread, settings, Projects, Skills, Integrations). 0 px horizontal overflow, 0 clipped text, 0 tinted content-card fills remaining. Only controls, selected states, map pixels and status markers keep functional fills.
- Local checks: check-product 8/8, check-sources OK (78 source rows), check-ledger 41/41, check-crawl 0 issues. Shots are in perf/shots17/.
- Light theme is stored as the raw string `light` under localStorage key `kleen.theme.v1`.

## Pass 18 - correction and diagrams (26 December 2026)

- Restored the Pass 16 tabs panel under "Two products. One method." on the landing page: the dark tinted rounded card, the Analyze, Chat, API, Ledger and Regions tab strip with pixel glyph icons, small pill labels, the glyph and bar illustration inside each panel, and the Pass 16 link and round arrow button. The panel stays dark in the light theme. On screens 560 px and narrower the tab strip wraps onto two or three rows so no tab label is cut.
- Deleted the old product index on the landing page for real. The Kleen Analyze, Kleen Chat, API, Ledger, Regions, Sources, Data centers, Method and Plans rows are gone from the page, along with the Pass 17 pastel and flat tile grid. The landing now has the hero, public ledger strip, tabs panel, diagrams, estimate calculator, plans, chat preview, numbers strip, closing call to action and footer. Product pages stay reachable from the top bar and footer.
- Added two diagrams: the request-count hub (Model GPT-5, Region Netherlands, 78 public sources, Range 263 to 1,608 g CO2) and the ledger flow (Entered 2,502.6667 kg, Paid off 1,150.0001 kg, Pending 250.0000 kg, Unretired 1,102.6666 kg). Both have dotted connectors, a green active connector, an active card or step, a pause and play control, arrow and Home and End key selection, a screen-reader text alternative, reduced-motion final state, and a stacked list with dotted links on small screens.
- Added a plain 3D rise to the landing primary button "Analyze a request" only: a perspective lift, a solid extruded edge below, a press down on active, and a visible 2 px focus ring. No pixel columns, blocks or particles were added.
- Verified in Chromium at 1440, 768, 390 and 320 in dark and light: public pages, Analyze app routes and Chat app states (new chat, thread, settings Account, Projects, Skills, Integrations). 0 px horizontal overflow, 0 clipped text, 0 pastel product cards. Landing tabs work with pointer and arrow, Home and End keys. Diagrams pause, select and stop under reduced motion. Shots are in perf/shots18/.
- Local and live checks: check-product 8/8, check-sources OK (78 source rows), check-ledger 41/41, check-crawl 0 issues. Light theme is stored as the raw string `light` under localStorage key `kleen.theme.v1`.

## Pass 19 - flat background, real examples, capital wordmark (26 December 2026)

- Deleted the dotted and graph-paper texture rule and its variables from the mockup stylesheet. Every page uses a flat solid background: #08090A dark, #F5F5F1 light. No gradient, pattern or blur was added. Stale critical CSS panel rules were cleaned so light-mode panels stay flat hairlines.
- Replaced the single empty-state box on Dashboard, Results and Regions with a real engine estimate for GPT-5 in Netherlands (1,000 input, 2,000 output tokens), using only engine values: 1.7 Wh (0.83 to 3.6 Wh), 1.8 mL (0.43 to 16 mL) and 0.43 g (0.18 to 1.1 g). Each example is marked "Example" and keeps the action button. No invented names or usage counts.
- Kept the "Kleen" wordmark with a capital K on public pages, Analyze app routes, sign-in, public Chat and Chat app. The Chat app top bar also keeps the Kleen word at 320 px.
- Updated light-mode app panels to flat hairline sections and flat rows. Moved the plan tag ("FREE", "BUSINESS") next to the Providers heading on Connect.
- Fixed the Chat app "New chat" button so it is a readable green primary button in dark and light themes, and made the public Integrations app panels stack in one column at 390 px so labels do not overlap.
- Kept the Pass 18 landing wins: tabs panel with glyphs, two diagrams, plain 3D rise hero button, serif titles, calculator, page count, copy and reveal-on-scroll.
- Verified with 152 full-page screenshots in perf/shots19 (38 pages at 1440 and 390 in dark and light, after real wheel scrolling) and Chromium sweeps at 1440, 768, 390 and 320 in dark and light: 0 px horizontal overflow, flat backgrounds, no texture or gradients, readable controls and visible hover, active and focus states.
- Fresh-eyes critic: first round failed on the dark Chat "New chat" button and the 390 Integrations overlap. Both were fixed and re-shot. Recheck verdict: PASS.
- Checks: check-product 8/8, check-sources OK (78 source rows), check-ledger 41/41, check-crawl 0 issues (local, then repeated on live). Light theme is stored as the raw string `light` under localStorage key `kleen.theme.v1`.

## Pass 20 - static label strip and tighter ledger flow (26 December 2026)

- Replaced the moving ledger ticker under the diagrams with a static wrapped label strip. All eight labels stay complete at 1440, 390 and 320, in dark and light. No animation, no clipped edges, no half letters or cut words. The copy is unchanged.
- Tightened the ledger flow on small screens (760 px and below): step padding is smaller, the gap from each figure to the next label drops from 46 px to 15 px, and each dotted connector runs from its figure row to the next label. The flow is 264 px tall at 390 and 320 instead of 354 px.
- Checked the request hub and ledger flow at 320: every label and value fits without clipping or overflow.
- Kept the diagram pause controls, arrow and Home/End key selection, screen-reader text alternatives and reduced-motion end state unchanged.
- Kept Pass 19 wins: flat solid backgrounds, no texture, tabs panel with glyphs, real engine example in app empty states, Kleen wordmark, plain 3D rise, serif titles, page count and copy.
- Verified with 18 full-page and detail screenshots in perf/shots20 (landing at 1440/390/320 in dark and light after real wheel scrolling) and Chromium sweeps at 1440, 768, 390 and 320 in both themes: 0 px overflow, 0 clipped ticker labels, 0 clipped diagram labels, flat backgrounds, 0 bad controls.
- Fresh-eyes critic inspected all 18 screenshots and returned PASS. No clipped, cut, dim, invisible, boxier or worse issues found.
- Checks: check-product 8/8, check-sources OK (78 source rows), check-ledger 41/41, check-crawl 0 issues (local, then repeated on live). Light theme is stored as the raw string `light` under localStorage key `kleen.theme.v1`.

## Pass 21 - request hub links, Analyze URL values and mobile label list (26 December 2026)

- Each of the four request hub cards and the engine block now has a quiet "Open in Analyze" text link. All five links open /mockup/analyze/?model=gpt-5&region=NL#estimate with GPT-5 and Netherlands chosen and the estimate filled: 0.83 – 3.6 Wh, 0.43 – 16 mL, 0.18 – 1.1 g.
- Analyze reads model and region from the URL. Values accept a model id or display name and a region code or name. The region field is shown only when a valid region URL value is present. Default Analyze (no params) is unchanged. Region estimates use the engine routing and match the app manual results; unpublished models return the same vendor-average estimate as the app.
- Links are reachable by Tab in order, show the site 2 px focus ring, and work with Enter and Space. Accessible names start with the visible text "Open in Analyze". Hover and :active colors keep the accent and pressed states.
- Dotted hub connectors draw once when the hub enters view (380 ms stroke-dash reveal, one iteration, no bounce or sparkle) on desktop and mobile, then stay finished. Under prefers-reduced-motion they are simply present.
- The label list under the ledger flow is a left-aligned two-column block at 390 and 320, four rows, all eight labels complete, no clipped words.
- Kept Pass 20 wins: flat backgrounds with no texture, tabs panel with glyphs, complete static label list, tightened ledger flow, app example estimates, Kleen casing, plain 3D rise, serif titles, page count and copy. Hub pause control, key selection, screen-reader alternatives and reduced-motion end state unchanged.
- Verified with 28 full-page and detail screenshots in perf/shots21 (landing 1440/390/320, Analyze from a hub link 1440/390, default Analyze 1440/390, all dark and light, after real wheel scrolling) and Chromium sweeps of 28 public pages and 10 app routes plus Chat at 1440/768/390/320 in both themes: 0 horizontal overflow, flat backgrounds, Kleen wordmarks, 0 bad panel boxes.
- Fresh-eyes critic inspected all 28 screenshots and returned PASS on visuals. It named three gaps outside the stills: unpublished model with region URL returned no estimate, mobile hub connectors skipped the draw-once animation, and link accessible names omitted "Open in Analyze". All three were fixed and re-verified before shipping.
- Checks: check-product 8/8, check-sources OK (78 source rows, 19 public hosting / 5 vendor-average), check-ledger 41/41, check-crawl 0 issues (local, then repeated on live).
