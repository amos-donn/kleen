# Kleen buyer first-impression pass 11

Date: 25 December 2026. Scope: all public pages, the landing page at `/mockup/`, the Analyze app, and the Kleen Chat preview. No pages, sections, features or numbers were added. Design language is unchanged: flat black with bright green, no gradients. The `/mockups/` folder was not touched.

## Ten-second test

Landing page `/mockup/` checked at 1440 x 900, 1024 x 768, 768 x 1024, 390 x 844 and 360 x 800, dark and light, with clean storage. Above the fold in all ten states:

- What Kleen is: **Measure the footprint of every AI request.**
- Who it is for: **Built for finance, sustainability and engineering teams.**
- The one number: **1,150.0001 kg CO2 paid off in the public ledger**, linked to `/ledger/`.
- Supporting proof: **backed by 78 public sources**, and the public ledger reconciliation band starts at 649 px on 1440, 606 px on 1024, 819 px on 768, 738 px on 390 and 725 px on 360.

The hero uses flat black, bright green for the one number and the primary button, no gradients, and one primary action. The first proof block is the reconciliation, `2,502.6667 kg CO2 entered = 1,150.0001 kg paid off + 250.0000 kg pending + 1,102.6666 kg unretired`, with links to the ledger and the sources. The reader gets the claim, the audience and the audited number before any scroll. The old scroll-revealed text block and the duplicate ledger band were removed.

Hero, primary button and first proof block against the owner's bar (Nebius AI, Stripe, Linear, Notion):

| Element | Change | Why |
| --- | --- | --- |
| Hero | Eyebrow `Kleen`; H1 `Measure the footprint of every AI request.`; lede names the audience and 78 public sources | A stranger learns the product, audience and evidence in one glance; no hedge or jargon. |
| Primary button | `Start free` primary; `Read the method` secondary; proof link `View the public ledger` | One clear action, one trust path. Calm flat green button matches the bar. |
| First proof block | `.hero-proof` number above the fold plus `proof-band` equation and two links | The strongest true proof is visible first, not hidden behind reveal motion. Every term is traceable. |

## Findings and changes

| Page | Line / element | Why it read unfinished | What changed |
| --- | --- | --- | --- |
| `/mockup/` | Hero eyebrow, H1, lede, buttons, proof link | Hero did not name the audience or one number above the fold at all five widths; proof sat lower on the page. | New hero copy: what, who for, 78 sources, `1,150.0001 kg CO2 paid off` link. Tested 5 widths x dark/light with clean storage; proof bottom at or above 607 px on every size. |
| `/mockup/` | Scroll-reveal text section and duplicate ledger band | Two slow proof blocks repeated the ledger and started hidden. | Replaced with one `proof-band` equation and two links; old section removed. |
| `/mockup/` | Products, calculator, plans teaser, Chat preview, closing | Copy explained the obvious and repeated plan and Chat details. | Cut to one idea per block; single `Kleen Chat preview` card; all CTAs use one label per action. |
| `/mockup/analyze/` | Compare table wrapper | `.compare-wrap .compare { min-width: 1040px }` in `theme.css` forced sideways scroll on phones and hid answers. | Fixed-width desktop table at 901 px and up; at 900 px and below each feature row is a card with `data-plan` labels, green checks and red crosses. No horizontal scroll at 360, 390, 768 or 1024. |
| `/mockup/analyze/` + plan pages | Plan cards, price lines, feature rows | Price had two formats; plans with a free trial used a second price style; Chat Plus/Pro/Team cards advertised unshipped plans; ticks implied API, SDK, integrations and credit purchase work. | Cards show plan price once (`$0`, `Free for 14 days`, `$5 per month`, `$100 per month`, `Custom`); footnote says `Test checkout; no card is charged.`; API/SDK, integrations and credit purchase are red crosses on every plan; support row removed; seats use one wording. |
| `/mockup/free/`, `trial`, `personal`, `business`, `enterprise`, `government` | Hero and feature copy | Long explanations and hedged limits; inconsistent account labels. | Cut to short sentences; account wording is `No account needed` or `Sign in`; limits say `in this release`. |
| `/mockup/chat/` | Hero, preview panel, plans section, closing | Three fake plan cards and preview labels read as unshipped products; `sample` wording appeared throughout. | One `Kleen Chat preview` panel with `No charge`; hero says replies are scripted and connectors/files are simulated; `sample` replaced with `preview`; CTA keeps the Chat Plus gate link. |
| Chat preview app | Plan chip, account popover, pricing reply, FAQ reply, greeting, composer note | `Preview build`, `no billing`, `preview label`, `not hosted yet` and `sample` read like a development build. | Display name `Kleen Chat preview`, price label `No charge`, `Kleen Chat preview` chip, `Kleen Chat preview: replies are scripted...` note, release wording for credits, scripted reply wording cleaned. |
| `/signin` | Plan heading, plan value, note | Choosing Chat Plus showed a product that looked purchasable with no explanation. | Heading `Sign in to Kleen Chat`; plan value `Kleen Chat preview`; note says paid plans open a test checkout and no card is charged. |
| `/mockup/integrations/` | Hero, cards, tool messages | `Not hosted yet` and `Sending is not hosted yet` read accidental. | `Live delivery is not in this release`; buttons say `Save test to Inbox`; saved message says nothing was sent; real links unchanged. |
| `/mockup/developers/` | Hero, cards, stats | `Not hosted yet` repeated; endpoint and packages conflated. | `The hosted endpoint is not in this release`; `Response shape` and `Preview keys` copy cut; all three cards one line of truth each. |
| `/mockup/developers/api/` | Hero, endpoint pre block, preview keys, response fields | `Not hosted yet` labels; plain endpoint notice clipped at 360. | `Not in this release` wording; endpoint notice uses `.tool-note` wrap (0 horizontal scroll at 360); preview key and local runner wording kept honest. |
| `/mockup/developers/sdk/` | Hero, install lines, code examples | `Not published` read unfinished; package claims risked overreach. | `No package is published in this release`; install and preview copy aligned; examples run locally in the browser. |
| `/mockup/carbon/credits/` | Hero, test order, how credits work | `Real purchases are not hosted yet` read like a bug; test checkout and test receipt wording varied. | `Kleen does not sell or retire credits in this release`; one test checkout and one test receipt wording; ledger separation stated once. |
| `/mockup/carbon/data-centers/` | Hero, details list | Labels mixed cases and `Data read` date used a short form. | Long date `21 December 2026`; `Area centers, not building addresses` kept; copy cut. |
| `/mockup/carbon/sources/` | Source rows, meta, headings | Source dates used ISO and abbreviated months; table quoted inconsistent date forms. | Every source date uses long form (`23 December 2026` or `November to December 2026`); `Factor:`, `Unit:` and `Range:` labels kept so the check can resolve all 78 rows. |
| `/mockup/carbon/changelog/` | Entries | Informal wording and stale labels. | Short plain entries; dates in long form; release wording matches the rest of the site. |
| `/mockup/method/` | Formula labels | `Open the calculator` and mixed labels duplicated the CTA elsewhere. | `Open Kleen Analyze`, `See the sources`; formula and range copy unchanged. |
| `/mockup/about/` | Products and principles | Mixed `not hosted yet`, `Open the ledger`, `View integration settings`. | Short product lines, deliberate release limits, consistent action labels `Open Kleen Chat`, `Read the API preview`, `View carbon credits`, `View the public ledger`, `View integrations`. |
| `/ledger/` | Date cells, retired-batch table, note rows | Dates mixed formats; missing values rendered `Missing:` like debug output. | Long dates everywhere; `Missing:` shown as `Not published` while raw data and reconciliation checks stay unchanged; totals unchanged. |
| `/contact/` | Hero, form result, Inbox rows | `Kleen has no mail server yet`, `no email reply yet`, and a long success sentence on the submit button read broken. | Hero says messages save to Inbox; replies row says `Kleen sends no email in this release.`; result sentence stays in the status line; submit button changes to `Saved to Inbox`. |
| `/terms/`, `/privacy/`, `/cookies/`, `/dpa/` | Payment, API, Chat, cancellation lines | Mixed local preview wording, `not hosted yet`, `not on sale yet`, and two renewal date formats. | `in this release` wording, `test checkout`, `Kleen Chat is a preview`, long dates, `no billing runs`; all four pages share one voice. |
| Shared footer and app shell footer | Contact line | Raw URL `amos-donn.github.io/kleen/contact/` appeared as link text; app shell footer differed from public footer. | Both show `Contact: Contact Kleen` linking to `/contact/`; footer markup matches across public pages and `/kleen/`; `check-crawl.mjs` updated to verify the link. |
| Site topbar and labels | Navigation and buttons | Same action had several labels (`Open the calculator`, `Open the ledger`, `Open contact form`). | One label per action: `Start free`, `Read the method`, `View the public ledger`, `View the sources`, `Read the API preview`, `Read the SDK examples`, `Open Kleen Chat`, `Contact Kleen`, `View carbon credits`, `See plans`, `Compare plans`, `View integrations`, `Open Kleen Analyze`. |
| `/kleen/` app: Connect | Hero, provider cards, helper text | Long helper paragraphs repeated for six providers without key readers; `Kleen has no key reader` said twice per card. | Cut provider card copy; one no-key-reader line per card; short hints for period, manual entry, location and unencrypted keys. Text cut 3275 to 3041 chars. |
| App: Billing | Plan matrix, plan cards, usage notes | Matrix had `min-width: 840px` and a sidebar scroll hint; cards omitted plan names for screen readers on phones. | Fixed-width matrix at 1100 px and up; stacked cards with `data-plan` labels at 1099.98 px and below; no scroll hint; red crosses for API/SDK, integrations, credit purchase; Chat preview card replaces three Chat cards. Copy cut 3356 to 2295 chars. |
| App: Carbon | Retired batches, missing fields | `Missing:` appeared in public-field cells. | `Not published` with original value kept in `data-raw` and `.is-missing`; copy cut 1694 to 1502 chars. |
| App: Team | Locked and invite copy | Read like an unfinished admin tool; seat limit wording differed. | `Team is on Business`, `5 seats included`, `Custom seats`; copy cut 465 to 274 chars. |
| App: Integrations | Cards and saved status | `Not hosted yet` and `Kleen sends nothing` mixed tenses. | Saved targets stay in this browser; test note says `Nothing was sent`; copy cut 902 to 762 chars. |
| App: Settings | Units, tour, clear data | Long explanations; date formats and delete wording mixed. | Cut copy; long dates; `Delete account` and `Clear browser data` describe the clean Free state; copy cut 1782 to 1378 chars. |
| App: Inbox | Lead, timestamps, contact/sign-in notes | `No email sent` wording varied; older dates used short numeric form. | `Saved to your Inbox in this browser. Kleen does not send email.`; dates use long form; copy 205 to 200 chars. |
| App: Checkout and receipts | Test checkout, receipt line, download | `No card was charged` and test wording differed; dates mixed. | Consistent test checkout and test receipt wording; `No card was charged.`; long dates. |
| App: Wrapped | Empty state | Empty state date used abbreviated month; copy read like marketing filler. | Empty state `No saved results in 2026 yet.` with long date format on saved-result views. |
| App: Results and Dashboard | Empty states, export grace | Export grace date short; empty copy repeated plan details. | Long grace date `23 January 2027`; `See plans`; empty state stays short. |
| All pages | Dates, prices, spelling, capitals | Dates mixed ISO, short and long; prices mixed `$5` and `$5 per month`; `US` vs `US` variant and title casing differed. | One long date (`23 December 2026`), one price format per plan (`$5 per month`), US English, one product name per thing (`Kleen Analyze`, `Kleen Chat`, `Kleen Chat preview`, `Public ledger`, `Carbon credits`, `API preview`, `SDK examples`). |
| All public pages + app | Proof placement | Strongest proof (ledger reconciliation, 78 sources, check counts) sat below marketing copy on landing and nav. | Landing hero proof link, proof band with equation and two links, `78 public sources` in hero lede; sources and ledger links kept in footer and cards. |
| Public API/SDK/integrations/credits pages | Check counts and honest limits | No false ticks; release wording was inconsistent across pages. | All pages say what works in the browser and what is not in this release; green checks only for shipped plan features, red crosses for unshipped ones. |

## Verification

- Ten-second test: landing at 1440, 1024, 768, 390 and 360, dark and light. Above the fold shows what, who for and `1,150.0001 kg CO2 paid off`. No horizontal overflow; no overflowing visible element. Fold screenshots and measurements: `perf/shots11-fold/`.
- Tables: landing compare table at 360, 390, 768, 1024 and 1440; app Billing matrix at 390, 768, 1024 and 1440. At phone widths every feature row is a card with plan labels, green checks and red crosses; wrapper `overflow-x: visible`, `scrollWidth === clientWidth`, no document horizontal overflow. Prices match plan cards: `$0`, `Free for 14 days`, `$5 per month`, `$100 per month`, `Custom`.
- Local checks on the final build:
  - `node check-product.mjs http://127.0.0.1:3000/kleen`: 8 passed, 0 failed.
  - `node check-sources.mjs http://127.0.0.1:3000/kleen`: OK, 78 source rows, 78 ids resolved (648 API payloads, 2 export payloads).
  - `node check-ledger.mjs http://127.0.0.1:3000/kleen`: OK, 41 checks passed, all sums reconcile within 0.0001 kg.
  - `node check-crawl.mjs http://127.0.0.1:3000/kleen`: 0 issues, 90 URLs checked, 88 crawled, 0 outside references, 27 sitemap URLs, 30 metadata pages.
- Screenshots: 48 full-page shots in `perf/shots11/`, taken live from https://amos-donn.github.io/kleen/: landing, analyze, app, chat, ledger, sources, centers, credits, api, sdk, contact, terms at 360 x 800 and 1440 x 900, dark and light, reduced motion on, so every reveal element is visible. Summary: `perf/shots11-meta/summary-a.json` and `summary-b.json`.
- Live checks after deploy: `check-product` 8 passed / 0 failed; `check-sources` OK, 78 source rows, 78 ids resolved; `check-ledger` 41 checks passed; `check-crawl` 0 issues, 90 URLs checked, 88 crawled, 0 outside references. Live footer, hero, proof band, API notice and docs checked. The 19-entry `/mockups/` tree stayed byte-identical.
- Copy length: before and after per page in `docs/PERFORMANCE.md` (pass 11 section). Total public main copy 66,588 -> 62,664 chars (−5.9%); total app main copy 12,397 -> 10,344 chars (−16.6%). Sources rose 152 chars only because every source date became long form; Enterprise rose 2 chars after wording cleanup.
- Claims updated in `docs/CLAIMS.md`.

## Still blocked

- No Cloudflare Worker token: hosted API, SDK packages, live integrations, real credit purchase, email, SSO, audit logs, invoicing and signed DPA cannot be deployed or claimed. They stay deliberate: `not in this release` or `not hosted`.
- No registered legal entity, postal address or real contact email: footer keeps `Kleen is a project by amos-donn.` and the contact form saves to Inbox only. Do not invent these.
- No physical phone, virtual keyboard or screen reader pass in this pass.
- Chat replies, connectors, files, web search, voice, projects and skills remain scripted or simulated previews; this is stated in the Chat page, Chat app and Claims.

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

## Pass 22 - connected Analyze regions map and estimate (26 December 2026)

- Analyze > Regions is one instrument. Hovering or focusing a map region shows a compact flat readout pinned to a map corner (below the map at 390 and 320): region name, grid carbon intensity and water stress, taken only from the area-profile values the page already holds. Missing values show "No data" plainly (for example Taiwan water stress, and grid/water for regions without a profile row). The readout never covers the hovered or focused region; it flips corners at desktop sizes and sits below the map at narrow widths.
- Clicking a region or pressing Enter on a focused region selects it, updates the estimate for the current model, and writes the URL in the hub-link style: /kleen/?region=NL#/regions. Region codes and names are accepted; a hash query is also read and normalised; an unknown region is removed. Selecting again stays marked; the chosen region keeps the green fill and a flat green stroke, while other land dims to 0.6. Escape clears the selection from any Regions control (map, bar, ranked or view toggles) and restores focus to the same region or row. Tab to the map, arrow keys, Home/End, Enter/Space and Escape keep working.
- The map is plain flat shapes: no hatch, gradients, glow, blur or texture. Dark mode uses #2A2F34 land and #3AE374 only for the selected region; light mode uses #C5CBC3 land and #0E7337 selected, with the light page background as the hairline. The legend shows only Land and Selected region, plus the data count. At 320 there is no horizontal scrolling and no label collision.
- Bar chart and ranked rows share the same selected region. Ranked rows are selectable buttons; clicking a row cell also selects it and sets the map on return. Selected bar/ranked rows show the accent tint, an accent marker and aria-pressed; all three views agree. The 320 topbar search placeholder now fits at 12px without changing its copy.
- Analyze stays clean: same page count, copy, serif titles and Kleen casing. /mockup/analyze/?model=gpt-5&region=NL#estimate still shows 0.83 – 3.6 Wh, 0.43 – 16 mL and 0.18 – 1.1 g.
- Kept Pass 21 wins: request hub "Open in Analyze" links, Analyze URL values, draw-once hub connectors, tightened ledger flow, complete two-column label list, flat backgrounds without texture, tabs with glyphs, Kleen casing, serif titles, page count and copy.
- Verified with 24 screenshots in perf/shots22: Analyze/Regions at 1440, 390 and 320 in dark and light with nothing selected, Netherlands selected and hover readout showing; light map alone at 1440/390/320; bar and ranked selected extras; and a no-data hover (Taiwan). A fresh-eyes critic reviewed the full shot set and returned PASS, naming the tiny-region pointer target at 320 and the lack of a no-data shot as non-blocking notes; the no-data shot was added after.
- Checks: check-product 8/8, check-sources OK (78 source rows, 19 public hosting / 5 vendor-average), check-ledger 41/41, check-crawl 0 issues, build-pages OK, Chromium sweep clean, and 40-region hover/overlap, selection, URL, keyboard, reduced-motion and 320 checks in Chromium.
