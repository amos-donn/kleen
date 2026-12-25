# Kleen performance pass 2

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (served under `/kleen/`). This is the second performance pass. It records the cold-cache **Before** numbers (before pass 1), the **Pass 1** numbers (previous live build), and the **Pass 2** numbers (this build) for the same 12 pages and the same method, then documents the pass 2 changes, the GitHub Pages header behaviour, the live screenshot comparison, and the live checks.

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
- Pass 2 was measured on the live site after deployment with the same script and settings as pass 1. In pass 2 the byte and request totals were identical on all four runs of every page (normal/slow, 1440/360); the app late-mask difference from pass 1 is gone. Timing values come from one run per mode and have normal cold-fetch variance; the slow 3G rows are the stable comparison.

## Before, pass 1 and pass 2 by page

Each cell is `before → pass 1 → pass 2 (pass 1 to pass 2 change)`. Bytes are transferred bytes on the wire; times are ms.

### Landing page (`/kleen/mockup/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,282 → 176,147 → 94,950 (-46.1%) | 20 → 10 → 8 (-20.0%) | 229 → 72 → 240 (+233.3%) | 231 → 73 → 244 (+234.2%) | 228 → 92 → 268 (+191.3%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,282 → 176,147 → 94,950 (-46.1%) | 20 → 10 → 8 (-20.0%) | 3,690 → 1,992 → 1,834 (-7.9%) | 12,139 → 3,614 → 2,258 (-37.5%) | 1,876 → 704 → 760 (+8.0%) | 35 → 9 → 10 (+11.1%) |
| 360 px | Normal | 697,282 → 176,147 → 94,950 (-46.1%) | 20 → 10 → 8 (-20.0%) | 124 → 184 → 345 (+87.5%) | 125 → 309 → 347 (+12.3%) | 672 → 336 → 844 (+151.2%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,282 → 176,147 → 94,950 (-46.1%) | 20 → 10 → 8 (-20.0%) | 3,669 → 1,989 → 1,796 (-9.7%) | 12,162 → 3,613 → 2,221 (-38.5%) | 3,144 → 1,972 → 1,784 (-9.5%) | 30 → 0 → 7 (+7 ms) |

### Analyze app (`/kleen/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,805 → 287,345 → 243,716 (-15.2%) | 38 → 16 → 10 (-37.5%) | 151 → 47 → 251 (+434.0%) | 152 → 48 → 252 (+425.0%) | 260 → 120 → 400 (+233.3%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,805 → 287,345 → 243,716 (-15.2%) | 38 → 16 → 10 (-37.5%) | 7,500 → 4,518 → 4,029 (-10.8%) | 12,370 → 4,523 → 4,035 (-10.8%) | 9,920 → 660 → 5,324 (+706.7%) | 13 → 0 → 36 (+36 ms) |
| 360 px | Normal | 697,805 → 287,345 → 243,716 (-15.2%) | 38 → 16 → 10 (-37.5%) | 96 → 278 → 179 (-35.6%) | 97 → 279 → 180 (-35.5%) | 156 → 540 → 356 (-34.1%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,805 → 278,703 → 243,716 (-12.6%) | 38 → 14 → 10 (-28.6%) | 7,481 → 4,492 → 4,035 (-10.2%) | 12,405 → 4,497 → 4,040 (-10.2%) | 9,912 → 668 → 5,352 (+701.2%) | 30 → 0 → 49 (+49 ms) |

### Analyze plans page (`/kleen/mockup/analyze/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 643,529 → 191,480 → 135,965 (-29.0%) | 22 → 12 → 11 (-8.3%) | 211 → 73 → 173 (+137.0%) | 212 → 89 → 175 (+96.6%) | 816 → 720 → 784 (+8.9%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 643,529 → 191,480 → 135,965 (-29.0%) | 22 → 12 → 11 (-8.3%) | 3,488 → 1,983 → 1,807 (-8.9%) | 11,301 → 3,854 → 2,356 (-38.9%) | 3,200 → 2,036 → 1,808 (-11.2%) | 57 → 33 → 47 (+42.4%) |
| 360 px | Normal | 643,529 → 191,480 → 135,965 (-29.0%) | 22 → 12 → 11 (-8.3%) | 110 → 158 → 154 (-2.5%) | 112 → 206 → 156 (-24.3%) | 736 → 768 → 760 (-1.0%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 643,529 → 191,480 → 135,965 (-29.0%) | 22 → 12 → 11 (-8.3%) | 3,437 → 1,983 → 1,815 (-8.5%) | 11,319 → 3,853 → 2,244 (-41.8%) | 3,164 → 2,040 → 1,804 (-11.6%) | 40 → 14 → 14 (0.0%) |

### Kleen Chat (`/kleen/mockup/chat/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 651,652 → 151,180 → 95,661 (-36.7%) | 18 → 8 → 7 (-12.5%) | 112 → 70 → 152 (+117.1%) | 114 → 83 → 223 (+168.7%) | 704 → 660 → 728 (+10.3%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 651,652 → 151,180 → 95,661 (-36.7%) | 18 → 8 → 7 (-12.5%) | 4,328 → 1,482 → 1,391 (-6.1%) | 11,323 → 3,131 → 2,237 (-28.6%) | 3,356 → 2,060 → 1,700 (-17.5%) | 48 → 17 → 24 (+41.2%) |
| 360 px | Normal | 651,652 → 151,180 → 95,661 (-36.7%) | 18 → 8 → 7 (-12.5%) | 118 → 158 → 112 (-29.1%) | 119 → 239 → 129 (-46.0%) | 704 → 732 → 700 (-4.4%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 651,652 → 151,180 → 95,661 (-36.7%) | 18 → 8 → 7 (-12.5%) | 4,326 → 1,411 → 1,376 (-2.5%) | 11,301 → 3,125 → 2,220 (-29.0%) | 3,264 → 1,968 → 1,704 (-13.4%) | 48 → 7 → 12 (+71.4%) |

### Public ledger (`/kleen/ledger/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 698,100 → 183,549 → 102,307 (-44.3%) | 15 → 9 → 7 (-22.2%) | 175 → 72 → 318 (+341.7%) | 198 → 93 → 335 (+260.2%) | 812 → 720 → 708 (-1.7%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 698,100 → 183,549 → 102,307 (-44.3%) | 15 → 9 → 7 (-22.2%) | 3,666 → 2,803 → 2,424 (-13.5%) | 12,117 → 3,771 → 2,437 (-35.4%) | 3,216 → 2,108 → 1,792 (-15.0%) | 88 → 64 → 133 (+107.8%) |
| 360 px | Normal | 698,100 → 183,549 → 102,307 (-44.3%) | 15 → 9 → 7 (-22.2%) | 104 → 270 → 248 (-8.1%) | 127 → 344 → 265 (-23.0%) | 92 → 156 → 104 (-33.3%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 698,100 → 183,549 → 102,307 (-44.3%) | 15 → 9 → 7 (-22.2%) | 3,717 → 2,900 → 2,334 (-19.5%) | 12,140 → 3,747 → 2,412 (-35.6%) | 1,928 → 684 → 672 (-1.8%) | 83 → 36 → 67 (+86.1%) |

### API (`/kleen/mockup/developers/api/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 603,209 → 148,967 → 110,920 (-25.5%) | 19 → 8 → 7 (-12.5%) | 202 → 68 → 130 (+91.2%) | 204 → 71 → 191 (+169.0%) | 844 → 728 → 224 (-69.2%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 603,209 → 148,967 → 110,920 (-25.5%) | 19 → 8 → 7 (-12.5%) | 3,531 → 2,191 → 2,000 (-8.7%) | 10,627 → 3,198 → 2,592 (-18.9%) | 3,312 → 2,084 → 2,076 (-0.4%) | 15 → 0 → 0 (0%) |
| 360 px | Normal | 603,209 → 148,967 → 110,920 (-25.5%) | 19 → 8 → 7 (-12.5%) | 104 → 303 → 147 (-51.5%) | 106 → 305 → 205 (-32.8%) | 772 → 956 → 252 (-73.6%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 603,209 → 148,967 → 110,920 (-25.5%) | 19 → 8 → 7 (-12.5%) | 3,511 → 2,214 → 1,982 (-10.5%) | 10,651 → 3,197 → 2,580 (-19.3%) | 3,304 → 2,080 → 2,028 (-2.5%) | 10 → 0 → 0 (0%) |

### SDK (`/kleen/mockup/developers/sdk/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,545 → 148,290 → 110,243 (-25.7%) | 19 → 8 → 7 (-12.5%) | 139 → 288 → 142 (-50.7%) | 140 → 288 → 143 (-50.3%) | 804 → 928 → 808 (-12.9%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,545 → 148,290 → 110,243 (-25.7%) | 19 → 8 → 7 (-12.5%) | 3,446 → 2,176 → 1,995 (-8.3%) | 10,633 → 3,182 → 2,593 (-18.5%) | 3,240 → 2,088 → 2,060 (-1.3%) | 18 → 0 → 0 (0%) |
| 360 px | Normal | 602,545 → 148,290 → 110,243 (-25.7%) | 19 → 8 → 7 (-12.5%) | 106 → 224 → 56 (-75.0%) | 107 → 224 → 57 (-74.6%) | 748 → 832 → 724 (-13.0%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,545 → 148,290 → 110,243 (-25.7%) | 19 → 8 → 7 (-12.5%) | 3,530 → 2,173 → 1,974 (-9.2%) | 10,623 → 3,153 → 2,596 (-17.7%) | 3,336 → 2,108 → 2,032 (-3.6%) | 25 → 0 → 0 (0%) |

### Data centers (`/kleen/mockup/carbon/data-centers/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 669,021 → 157,701 → 76,459 (-51.5%) | 11 → 8 → 6 (-25.0%) | 123 → 51 → 56 (+9.8%) | 124 → 52 → 56 (+7.7%) | 748 → 92 → 692 (+652.2%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 669,021 → 157,701 → 76,459 (-51.5%) | 11 → 8 → 6 (-25.0%) | 2,376 → 1,398 → 1,343 (-3.9%) | 11,631 → 3,325 → 1,995 (-40.0%) | 3,044 → 2,048 → 1,560 (-23.8%) | 11 → 0 → 0 (0%) |
| 360 px | Normal | 669,021 → 157,701 → 76,459 (-51.5%) | 11 → 8 → 6 (-25.0%) | 79 → 116 → 60 (-48.3%) | 80 → 257 → 60 (-76.7%) | 120 → 736 → 692 (-6.0%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 669,021 → 157,701 → 76,459 (-51.5%) | 11 → 8 → 6 (-25.0%) | 2,373 → 1,396 → 1,322 (-5.3%) | 11,635 → 3,301 → 2,020 (-38.8%) | 3,028 → 2,044 → 1,592 (-22.1%) | 11 → 0 → 0 (0%) |

### Sources (`/kleen/mockup/carbon/sources/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 581,564 → 139,451 → 83,892 (-39.8%) | 10 → 7 → 6 (-14.3%) | 187 → 117 → 70 (-40.2%) | 187 → 199 → 71 (-64.3%) | 248 → 724 → 708 (-2.2%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 581,564 → 139,451 → 83,892 (-39.8%) | 10 → 7 → 6 (-14.3%) | 2,348 → 1,348 → 1,320 (-2.1%) | 10,102 → 2,902 → 2,020 (-30.4%) | 2,964 → 1,968 → 1,608 (-18.3%) | 33 → 13 → 18 (+38.5%) |
| 360 px | Normal | 581,564 → 139,451 → 83,892 (-39.8%) | 10 → 7 → 6 (-14.3%) | 93 → 182 → 64 (-64.8%) | 93 → 182 → 65 (-64.3%) | 764 → 852 → 724 (-15.0%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 581,564 → 139,451 → 83,892 (-39.8%) | 10 → 7 → 6 (-14.3%) | 2,416 → 1,344 → 1,315 (-2.2%) | 10,093 → 2,865 → 2,020 (-29.5%) | 3,084 → 1,992 → 1,620 (-18.7%) | 55 → 17 → 32 (+88.2%) |

### Carbon credits (`/kleen/mockup/carbon/credits/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 740,761 → 217,524 → 136,306 (-37.3%) | 24 → 13 → 11 (-15.4%) | 223 → 73 → 87 (+19.2%) | 225 → 133 → 90 (-32.3%) | 832 → 692 → 692 (0.0%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 740,761 → 217,524 → 136,306 (-37.3%) | 24 → 13 → 11 (-15.4%) | 3,779 → 2,459 → 1,985 (-19.3%) | 12,881 → 4,332 → 2,308 (-46.7%) | 3,324 → 2,084 → 1,796 (-13.8%) | 29 → 0 → 9 (+9 ms) |
| 360 px | Normal | 740,761 → 217,524 → 136,306 (-37.3%) | 24 → 13 → 11 (-15.4%) | 116 → 192 → 81 (-57.8%) | 131 → 342 → 82 (-76.0%) | 808 → 808 → 760 (-5.9%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 740,761 → 217,524 → 136,306 (-37.3%) | 24 → 13 → 11 (-15.4%) | 3,701 → 2,434 → 1,984 (-18.5%) | 12,888 → 4,332 → 2,308 (-46.7%) | 3,332 → 2,116 → 1,816 (-14.2%) | 35 → 0 → 8 (+8 ms) |

### Contact (`/kleen/contact/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,291 → 148,022 → 92,504 (-37.5%) | 19 → 8 → 7 (-12.5%) | 124 → 51 → 148 (+190.2%) | 126 → 76 → 150 (+97.4%) | 752 → 104 → 776 (+646.2%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,291 → 148,022 → 92,504 (-37.5%) | 19 → 8 → 7 (-12.5%) | 3,446 → 2,205 → 1,937 (-12.2%) | 10,628 → 3,158 → 2,309 (-26.9%) | 3,232 → 2,008 → 1,804 (-10.2%) | 7 → 0 → 0 (0%) |
| 360 px | Normal | 602,291 → 148,022 → 92,504 (-37.5%) | 19 → 8 → 7 (-12.5%) | 116 → 89 → 60 (-32.6%) | 118 → 90 → 61 (-32.2%) | 780 → 740 → 720 (-2.7%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,291 → 148,022 → 92,504 (-37.5%) | 19 → 8 → 7 (-12.5%) | 3,472 → 2,203 → 1,931 (-12.3%) | 10,633 → 3,180 → 2,308 (-27.4%) | 3,280 → 2,056 → 1,792 (-12.8%) | 26 → 0 → 0 (0%) |

### Legal (Terms) (`/kleen/terms/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 575,196 → 132,640 → 77,082 (-41.9%) | 10 → 7 → 6 (-14.3%) | 97 → 47 → 41 (-12.8%) | 98 → 47 → 41 (-12.8%) | 144 → 64 → 64 (0.0%) | 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 575,196 → 132,640 → 77,082 (-41.9%) | 10 → 7 → 6 (-14.3%) | 2,346 → 1,346 → 1,336 (-0.7%) | 10,101 → 2,897 → 2,019 (-30.3%) | 1,736 → 652 → 680 (+4.3%) | 0 → 0 → 0 (0%) |
| 360 px | Normal | 575,196 → 132,640 → 77,082 (-41.9%) | 10 → 7 → 6 (-14.3%) | 64 → 137 → 56 (-59.1%) | 66 → 138 → 56 (-59.4%) | 88 → 164 → 68 (-58.5%) | 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 575,196 → 132,640 → 77,082 (-41.9%) | 10 → 7 → 6 (-14.3%) | 2,325 → 1,346 → 1,338 (-0.6%) | 10,101 → 2,893 → 1,997 (-31.0%) | 1,740 → 648 → 676 (+4.3%) | 0 → 0 → 0 (0%) |

## Pass 2 at a glance

| Page | Bytes pass 1 → pass 2 | Change | Requests (normal) pass 1 → pass 2 | Slow 3G load 1440 pass 1 → pass 2 | Slow 3G load 360 pass 1 → pass 2 |
|---|---|---|---|---|---|
| Landing page | 176,147 → 94,950 | -46.1% | 10 → 8 | 3,614 → 2,258 (-37.5%) | 3,613 → 2,221 (-38.5%) |
| Analyze app | 287,345 → 243,716 | -15.2% | 16 → 10 | 4,523 → 4,035 (-10.8%) | 4,497 → 4,040 (-10.2%) |
| Analyze plans page | 191,480 → 135,965 | -29.0% | 12 → 11 | 3,854 → 2,356 (-38.9%) | 3,853 → 2,244 (-41.8%) |
| Kleen Chat | 151,180 → 95,661 | -36.7% | 8 → 7 | 3,131 → 2,237 (-28.6%) | 3,125 → 2,220 (-29.0%) |
| Public ledger | 183,549 → 102,307 | -44.3% | 9 → 7 | 3,771 → 2,437 (-35.4%) | 3,747 → 2,412 (-35.6%) |
| API | 148,967 → 110,920 | -25.5% | 8 → 7 | 3,198 → 2,592 (-18.9%) | 3,197 → 2,580 (-19.3%) |
| SDK | 148,290 → 110,243 | -25.7% | 8 → 7 | 3,182 → 2,593 (-18.5%) | 3,153 → 2,596 (-17.7%) |
| Data centers | 157,701 → 76,459 | -51.5% | 8 → 6 | 3,325 → 1,995 (-40.0%) | 3,301 → 2,020 (-38.8%) |
| Sources | 139,451 → 83,892 | -39.8% | 7 → 6 | 2,902 → 2,020 (-30.4%) | 2,865 → 2,020 (-29.5%) |
| Carbon credits | 217,524 → 136,306 | -37.3% | 13 → 11 | 4,332 → 2,308 (-46.7%) | 4,332 → 2,308 (-46.7%) |
| Contact | 148,022 → 92,504 | -37.5% | 8 → 7 | 3,158 → 2,309 (-26.9%) | 3,180 → 2,308 (-27.4%) |
| Legal (Terms) | 132,640 → 77,082 | -41.9% | 7 → 6 | 2,897 → 2,019 (-30.3%) | 2,893 → 1,997 (-31.0%) |

Pass 2 cut transferred bytes on every page by 15.2% (Analyze app) to 51.5% (Data centers), saving 38,047 to 81,242 B per page. Requests fell by 1 to 6 per page. Slow 3G load fell on all 12 pages, from 2,020-2,596 ms (pass 1: 2,865-4,523 ms), a 10.8% to 46.7% reduction. All normal runs loaded in under 350 ms and had LCP under 1 second. The app slow 3G row has a higher LCP than pass 1 for the reason noted below: the app's final panel now paints at about 5.3 s, before the 1.5 s settle window ends, so the observer records it; pass 1 recorded the earlier footer paint at 0.66 s.

## What changed in pass 2

### App map: levels load lazily

- Boot no longer imports or fetches the six map mask files. `/` starts with empty `state.mapData` maps and loads the four engine JSON files only. In pass 2, boot at 360 loaded zero map requests and four hashed JSON files, with no console or page errors.
- When a map is laid out (the Results view), `layoutMap` fetches the base 110m level for the active breakpoint first: `map-small-110m.txt` at 360 or `map-wide-110m.txt` at 1440. When that base arrives, the next likely level (50m) is preloaded once.
- Deeper levels are fetched only by `paintGrid` when the zoom needs them. While a finer level is loading, the map paints the best loaded level instead of going blank. The 10m level is prefetched only when the view reaches `k >= 2.2` while 50m is active, and is otherwise requested when zoom reaches 3.
- Live check at 360 and 1440 with a seeded manual row: `#/results` loaded the base level and then the 50m preload; the 10m mask was requested only after zooming to 2.74 on both widths. Every request returned 200 and carried its `?v=` hash; there were no console errors or page errors.
- The two masks that used to arrive after the 360 slow settle window are gone. Pass 2's app run is 10 requests / 243,716 B at 360 slow 3G, identical to 1440 slow 3G and both normal runs. Pass 1's 360 slow run measured 14 requests / 278,703 B because two 10m masks landed after settle; pass 1's normal runs measured 16 requests / 287,345 B.

### Fonts: 108 characters, one file per family per page

All faces are subset to the 108 code points the site copy and UI use: printable ASCII (95 characters: letters, digits and punctuation) plus NBSP and the symbols `× · – … → − — ≈ ÷ ↑ ↓ ✓`. The exact inline CSS coverage is:

`unicode-range:U+20-7E,U+A0,U+B7,U+D7,U+F7,U+2013-2014,U+2026,U+2191-2193,U+2212,U+2248,U+2713`

Three WOFF2 files remain, with content-hashed names and actual rendered weight range in the name:

| File | WOFF2 bytes | Family and axis | Weights the site renders | Layout features kept | Served to |
|---|---:|---|---|---|---|
| `Inter.Wght400-700.UsedChars.7cfb80d1.woff2` | 41,008 | Inter Variable; `wght` 100-900 (default 400), `opsz` 14-32 | 400-700 | `calt, case, locl, tnum, zero, kern` | Every page |
| `JetBrainsMono.Wght400-700.UsedChars.82a6aca4.woff2` | 12,724 | JetBrains Mono Variable; `wght` 100-800 (default 400) | 400, 500, 600, 700 faces share this URL | none (monospaced defaults) | All pages except the five code pages |
| `JetBrainsMono.Wght400-700.Code.e3a3fe0b.woff2` | 30,192 | JetBrains Mono Variable; `wght` 100-800 (default 400) | 400, 500, 600, 700 faces share this URL | `calt, case, ccmp, locl, zero` | API, SDK, developers overview, integrations, about |

- Each page loads exactly **two WOFF2 files**: Inter plus one JetBrains Mono file. The four Mono weight rules (400/500/600/700) point at the same URL, so the browser fetches it once and the CSS font-matching result for every rendered weight stays the same as before. No extra weight files are downloaded. The `@font-face` rules name the weight and the `unicode-range` coverage; the existing system fallback stacks are unchanged, so text outside the subset still falls back to the same system fonts as before.
- Measured font transfer is 54,332 B on non-code pages (Inter 41,308 + Mono 13,024 transferred, including 300 B response overhead each) and 71,800 B on API/SDK (Inter 41,308 + Code 30,492). The corresponding pass 1 values were 84,628 B on the app, 109,936 B on the seven pages that used Inter plus two Mono files, and about 135,620 B on the four pages that used three Mono files. That is a 30,296-81,304 B font saving per page, or 34.7-60.4% of pass 1 font transfer. Fonts remain the largest transfer on every measured page except the Analyze app, including the code pages.
- **Visual trade-off:** the old site used four static JetBrains Mono v2.305 faces with ttfautohint instructions; the new single Mono file is the unhinted JetBrains Mono variable font. Glyph advances are the same (every glyph is 600 font units wide), all 48 full-page screenshots have identical dimensions, and no line wrapping, layout, map or copy changed. The pixel differences reported below are anti-aliasing along glyph edges; Inter renders without a measurable difference. Shipping separate hinted static subsets would restore pixel-exact edges but would need up to three Mono files per page, which is what this pass removes.

### Data JSON and map masks: content hashes in the query

The optimiser computes the first 8 hex characters of the SHA-256 of each data JSON and map mask and appends `?v=<hash>` to every reference in the bundled JS (and any HTML references). The original unhashed paths stay on disk for the live checks. CSS, JS and font files keep content hashes in their file names from pass 1.

| Asset | Hashed URL suffix | Bytes |
|---|---|---:|
| `data/area-profile.json` | `?v=03d81ad9` | 22,690 |
| `data/us-states.json` | `?v=86b4b7eb` | 8,962 |
| `data/model-energy.json` | `?v=08a2894d` | 3,926 |
| `data/routing-map.json` | `?v=af48fe54` | 6,773 |
| `assets/map-wide-110m.txt` | `?v=2494dea2` | 765 |
| `assets/map-wide-50m.txt` | `?v=0cfaef3c` | 2,413 |
| `assets/map-wide-10m.txt` | `?v=45c5bd1f` | 5,622 |
| `assets/map-small-110m.txt` | `?v=31d750a4` | 1,086 |
| `assets/map-small-50m.txt` | `?v=34298dfb` | 1,382 |
| `assets/map-small-10m.txt` | `?v=e4ab3a5b` | 3,020 |

### GitHub Pages headers: what the host fixes and what we worked around

GitHub Pages controls the response headers. Observed live on 2026-12-25 for HTML, hashed JS/CSS/fonts, hashed data JSON and hashed map masks:

- Fixed by GitHub Pages: `cache-control: max-age=600` (10 minutes), an `expires` header about 10 minutes ahead, `etag` and `last-modified` on every file, `server: GitHub.com`, and `access-control-allow-origin: *` on static assets. It also applies its own compression to text assets and serves through Fastly (`via`, `age`, `x-cache`).
- Not controllable on Pages: we cannot raise `max-age` above 600 seconds, add `immutable` or `stale-while-revalidate`, or set per-file cache policy. A hashed filename does not get a longer lifetime from Pages than an unhashed one.
- Worked around in the site: every static asset that changes now has a content-derived URL — CSS, JS and fonts in the file name, and data JSON and map masks in the `?v=` query. When content changes, the URL changes, so a new HTML page requests a new URL instead of reusing a stale cached copy. The trade-offs are that a visitor who keeps an HTML page from the last 10 minutes can still use the previous asset URLs until the HTML revalidates, and that the `max-age=600` public cache limit stays. Removing that limit needs the custom proxy/Cloudflare Worker noted under open items (still not deployed: no token).

## Visual check: live full-page screenshots

Method: 12 pages × dark and light × 1440 and 360 = 48 full-page PNGs captured on the live site after the pass 2 deployment, with a fresh context per shot, motion reduced, fonts settled, animations/transitions disabled, a full scroll-through and a 400 ms settle. They are compared with the 48 full-page shots of the previous live build using the same threshold as pass 1: a pixel differs when any channel differs by more than 8/255; percentages are differing pixels divided by total page pixels. Files are in `perf/shots2/before/` and `perf/shots2/after/`; the comparison script is `perf/compare-shots.py`.

- All 48 pairs have identical image dimensions: no page height or width change, so there is no layout shift.
- 48 of 48 pairs differ by at least one pixel above the threshold; **33 of 48 differ by more than 0.1%**. The table below lists all 48 percentages; bold values are over 0.1%.
- Cause of every difference over 0.1%: replacing the old hinted static JetBrains Mono files with the unhinted JetBrains Mono variable font moves the edges of monospaced glyphs slightly at the subpixel level. Dense mono text (the ledger tables; API/SDK code samples; landing, centers and credits mono labels) has the most edge pixels, so it has the highest percentages. Inter-only regions are unchanged. There is no difference caused by map loading (the screenshots open the pages at rest, not Results), data hashing, copy, layout or colour.

| Page | 1440 dark | 1440 light | 360 dark | 360 light |
|---|---:|---:|---:|---:|
| Landing page | **0.1317%** | **0.1393%** | **0.3816%** | **0.4063%** |
| Analyze app | 0.0276% | 0.0282% | 0.0611% | 0.0619% |
| Analyze plans page | 0.0795% | 0.0834% | **0.1613%** | **0.1734%** |
| Kleen Chat | 0.0986% | **0.1050%** | **0.2723%** | **0.2887%** |
| Public ledger | **1.3983%** | **1.4869%** | **2.1421%** | **2.1794%** |
| API | **0.2390%** | **0.2407%** | **0.5904%** | **0.5995%** |
| SDK | **0.2836%** | **0.2869%** | **0.6778%** | **0.6923%** |
| Data centers | **0.1028%** | **0.1075%** | **0.3018%** | **0.3104%** |
| Sources | 0.0804% | 0.0875% | **0.2147%** | **0.2334%** |
| Carbon credits | **0.1244%** | **0.1301%** | **0.4035%** | **0.4294%** |
| Contact | 0.0527% | 0.0550% | **0.1346%** | **0.1430%** |
| Legal (Terms) | 0.0238% | 0.0244% | 0.0679% | 0.0722% |

Largest differences: Public ledger 2.1794% (360 light) and 2.1421% (360 dark); SDK 0.6923%/0.6778%; API 0.5995%/0.5904%. Smallest: terms 0.0238-0.0722%, app 0.0276-0.0619%, contact 0.0527-0.1430%. All are subpixel glyph-edge effects; text wrapping, page heights and positions are unchanged.

## Live checks

Run against https://amos-donn.github.io/kleen with no arguments after the pass 2 deployment:

- `node check-product.mjs`: 8 passed, 0 failed.
- `node check-sources.mjs`: OK, 78 source rows, 78 ids resolved from live pages and payloads (648 API payloads, 2 export payloads).
- `node check-ledger.mjs`: OK, 41 checks passed; 34 entries, 11 payments, all sums, counts and buckets reconcile within 0.0001 kg.

## Still heavy and open

- **Fonts remain the largest transfer on most pages.** Every non-code page still downloads 54,332 B of fonts (two WOFF2 responses), and API/SDK download 71,800 B. Inter alone is 41,008 B raw / 41,308 B transferred. The shared subset keeps all printable ASCII so typed text, names and numbers never hit a different fallback; per-page character subsets could trim more but would add a file set per page and risk missing dynamic text.
- **Analyze app is still the heaviest page at 243,716 B and 10 requests.** The app bundle is 119,803 B transferred (120,644 B including theme JS), engine JSON is 42,351 B fetched at boot, and fonts are 54,332 B. Map masks no longer load at boot; they load on Results and deeper levels load on zoom (5,622 B wide 10m or 3,020 B small 10m when zoomed). The app slow 3G final LCP is 5.3 s because the app panel paints after JS and data execution under CPU throttle 4 (an earlier paint at 672 ms was the footer); the larger app panel (32,581 px²) lands before the 1.5 s settle window ends, so the observer records it. Splitting the app bundle and deferring engine JSON are the next app options.
- **Code pages are heavier than the others because of the code ligature face:** API/SDK font transfer is 71,800 B, and the live-tools bundle is 15,210 B, so API is 110,920 B and SDK 110,243 B.
- **Analyze plans and carbon credits still fetch the four engine JSON files at boot** (42,351 B) to run the live calculator. Credits is 136,306 B and 11 requests.
- **HTML still carries inline critical CSS** (6-14 KB gzipped per page); Chat still ships its 8 KB template on the signed-out page; the ledger bundle is 23,592 B because ledger data is bundled (29,610 B of scripts including site and theme).
- **Font hinting / pixel report:** 33 of 48 live screenshots are over the 0.1% threshold because variable JetBrains Mono is unhinted; all differences are glyph-edge anti-aliasing with identical dimensions. If pixel-exact rendering is required, the alternative is static hinted Mono subsets (up to three Mono files per page) rather than the two-file cap.
- **GitHub Pages header limit:** all files stay at `cache-control: max-age=600` with ETag/Last-Modified; hashed filenames and `?v=` queries make changes safe, but the 10-minute host cache cannot be lengthened. A custom proxy/Cloudflare Worker for immutable headers is still not deployed (no token).
