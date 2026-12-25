# Kleen performance pass 4

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (served under `/kleen/`). This is the fourth performance pass. It records the cold-cache **Before** numbers (before pass 1), **Pass 1**, **Pass 2**, **Pass 3** and **Pass 4** (this build) for the same 12 pages with the same method, then documents the pass 4 weight changes, the app-wide hand test and fixes, the live screenshot comparison and the live checks.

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
- Pass 4 was measured on the live site after deployment of the final pass 4 build with the same script and settings as passes 1–3. Byte and request totals are identical across the four runs (normal/slow, 1440/360) of each page. Timing values come from one run per mode and have normal cold-fetch variance; compare the slow 3G rows more closely than single normal-load differences.

## Before, pass 1, pass 2, pass 3 and pass 4 by page

Each cell is `before → pass 1 → pass 2 → pass 3 → pass 4 (pass 3 to pass 4 change)`. Bytes are transferred bytes on the wire; times are ms.

### Landing page (`/kleen/mockup/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 (-14.6%) | 20 → 10 → 8 → 8 → 7 (-12.5%) | 229 → 72 → 240 → 268 → 258 (-3.7%) | 231 → 73 → 244 → 269 → 263 (-2.2%) | 228 → 92 → 268 → 308 → 260 (-15.6%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 (-14.6%) | 20 → 10 → 8 → 8 → 7 (-12.5%) | 3,690 → 1,992 → 1,834 → 1,843 → 1,638 (-11.1%) | 12,139 → 3,614 → 2,258 → 2,259 → 2,004 (-11.3%) | 1,876 → 704 → 760 → 736 → 712 (-3.3%) | 35 → 9 → 10 → 13 → 15 (+15.4%) |
| 360 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 (-14.6%) | 20 → 10 → 8 → 8 → 7 (-12.5%) | 124 → 184 → 345 → 180 → 97 (-46.1%) | 125 → 309 → 347 → 182 → 98 (-46.2%) | 672 → 336 → 844 → 672 → 656 (-2.4%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 (-14.6%) | 20 → 10 → 8 → 8 → 7 (-12.5%) | 3,669 → 1,989 → 1,796 → 1,822 → 1,629 (-10.6%) | 12,162 → 3,613 → 2,221 → 2,241 → 1,978 (-11.7%) | 3,144 → 1,972 → 1,784 → 1,812 → 1,888 (+4.2%) | 30 → 0 → 7 → 18 → 11 (-38.9%) |

### Analyze app (`/kleen/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 (-8.5%) | 38 → 16 → 10 → 14 → 13 (-7.1%) | 151 → 47 → 251 → 323 → 64 (-80.2%) | 152 → 48 → 252 → 324 → 65 (-79.9%) | 260 → 120 → 400 → 508 → 156 (-69.3%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 (-8.5%) | 38 → 16 → 10 → 14 → 13 (-7.1%) | 7,500 → 4,518 → 4,029 → 3,180 → 3,047 (-4.2%) | 12,370 → 4,523 → 4,035 → 3,184 → 3,053 (-4.1%) | 9,920 → 660 → 5,324 → 4,124 → 3,996 (-3.1%) | 13 → 0 → 36 → 22 → 34 (+54.5%) |
| 360 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 (-8.5%) | 38 → 16 → 10 → 14 → 13 (-7.1%) | 96 → 278 → 179 → 266 → 147 (-44.7%) | 97 → 279 → 180 → 267 → 149 (-44.2%) | 156 → 540 → 356 → 356 → 292 (-18.0%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,805 → 278,703 → 243,716 → 149,544 → 136,858 (-8.5%) | 38 → 14 → 10 → 14 → 13 (-7.1%) | 7,481 → 4,492 → 4,035 → 3,189 → 3,065 (-3.9%) | 12,405 → 4,497 → 4,040 → 3,194 → 3,070 (-3.9%) | 9,912 → 668 → 5,352 → 4,160 → 4,012 (-3.6%) | 30 → 0 → 49 → 53 → 32 (-39.6%) |

### Analyze plans page (`/kleen/mockup/analyze/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 (-41.4%) | 22 → 12 → 11 → 11 → 6 (-45.5%) | 211 → 73 → 173 → 113 → 139 (+23.0%) | 212 → 89 → 175 → 115 → 142 (+23.5%) | 816 → 720 → 784 → 724 → 760 (+5.0%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 (-41.4%) | 22 → 12 → 11 → 11 → 6 (-45.5%) | 3,488 → 1,983 → 1,807 → 1,833 → 1,622 (-11.5%) | 11,301 → 3,854 → 2,356 → 2,260 → 2,003 (-11.4%) | 3,200 → 2,036 → 1,808 → 1,824 → 1,916 (+5.0%) | 57 → 33 → 47 → 31 → 28 (-9.7%) |
| 360 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 (-41.4%) | 22 → 12 → 11 → 11 → 6 (-45.5%) | 110 → 158 → 154 → 112 → 113 (+0.9%) | 112 → 206 → 156 → 113 → 116 (+2.7%) | 736 → 768 → 760 → 720 → 724 (+0.6%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 (-41.4%) | 22 → 12 → 11 → 11 → 6 (-45.5%) | 3,437 → 1,983 → 1,815 → 1,834 → 1,641 (-10.5%) | 11,319 → 3,853 → 2,244 → 2,265 → 2,022 (-10.7%) | 3,164 → 2,040 → 1,804 → 1,808 → 1,952 (+8.0%) | 40 → 14 → 14 → 25 → 19 (-24.0%) |

### Kleen Chat (`/kleen/mockup/chat/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 (-14.8%) | 18 → 8 → 7 → 7 → 6 (-14.3%) | 112 → 70 → 152 → 142 → 126 (-11.3%) | 114 → 83 → 223 → 207 → 207 (0.0%) | 704 → 660 → 728 → 712 → 704 (-1.1%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 (-14.8%) | 18 → 8 → 7 → 7 → 6 (-14.3%) | 4,328 → 1,482 → 1,391 → 1,406 → 1,305 (-7.2%) | 11,323 → 3,131 → 2,237 → 2,228 → 1,981 (-11.1%) | 3,356 → 2,060 → 1,700 → 1,792 → 1,876 (+4.7%) | 48 → 17 → 24 → 18 → 26 (+44.4%) |
| 360 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 (-14.8%) | 18 → 8 → 7 → 7 → 6 (-14.3%) | 118 → 158 → 112 → 67 → 58 (-13.4%) | 119 → 239 → 129 → 76 → 65 (-14.5%) | 704 → 732 → 700 → 640 → 636 (-0.6%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 (-14.8%) | 18 → 8 → 7 → 7 → 6 (-14.3%) | 4,326 → 1,411 → 1,376 → 1,396 → 1,302 (-6.7%) | 11,301 → 3,125 → 2,220 → 2,217 → 1,979 (-10.7%) | 3,264 → 1,968 → 1,704 → 1,772 → 1,880 (+6.1%) | 48 → 7 → 12 → 13 → 41 (+215.4%) |

### Public ledger (`/kleen/ledger/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 (-14.7%) | 15 → 9 → 7 → 7 → 6 (-14.3%) | 175 → 72 → 318 → 191 → 231 (+20.9%) | 198 → 93 → 335 → 207 → 244 (+17.9%) | 812 → 720 → 708 → 708 → 776 (+9.6%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 (-14.7%) | 15 → 9 → 7 → 7 → 6 (-14.3%) | 3,666 → 2,803 → 2,424 → 1,810 → 1,611 (-11.0%) | 12,117 → 3,771 → 2,437 → 2,214 → 1,979 (-10.6%) | 3,216 → 2,108 → 1,792 → 1,956 → 1,908 (-2.5%) | 88 → 64 → 133 → 95 → 148 (+55.8%) |
| 360 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 (-14.7%) | 15 → 9 → 7 → 7 → 6 (-14.3%) | 104 → 270 → 248 → 243 → 68 (-72.0%) | 127 → 344 → 265 → 255 → 138 (-45.9%) | 92 → 156 → 104 → 160 → 808 (+405.0%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 (-14.7%) | 15 → 9 → 7 → 7 → 6 (-14.3%) | 3,717 → 2,900 → 2,334 → 1,936 → 1,777 (-8.2%) | 12,140 → 3,747 → 2,412 → 2,196 → 1,991 (-9.3%) | 1,928 → 684 → 672 → 684 → 716 (+4.7%) | 83 → 36 → 67 → 75 → 132 (+76.0%) |

### API (`/kleen/mockup/developers/api/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 (+0.1%) | 19 → 8 → 7 → 7 → 7 (0.0%) | 202 → 68 → 130 → 229 → 249 (+8.7%) | 204 → 71 → 191 → 230 → 267 (+16.1%) | 844 → 728 → 224 → 828 → 940 (+13.5%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 (+0.1%) | 19 → 8 → 7 → 7 → 7 (0.0%) | 3,531 → 2,191 → 2,000 → 1,998 → 1,980 (-0.9%) | 10,627 → 3,198 → 2,592 → 2,597 → 2,578 (-0.7%) | 3,312 → 2,084 → 2,076 → 2,060 → 2,080 (+1.0%) | 15 → 0 → 0 → 1 → 0 (-100.0%) |
| 360 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 (+0.1%) | 19 → 8 → 7 → 7 → 7 (0.0%) | 104 → 303 → 147 → 215 → 129 (-40.0%) | 106 → 305 → 205 → 228 → 131 (-42.5%) | 772 → 956 → 252 → 252 → 720 (+185.7%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 (+0.1%) | 19 → 8 → 7 → 7 → 7 (0.0%) | 3,511 → 2,214 → 1,982 → 1,974 → 1,983 (+0.5%) | 10,651 → 3,197 → 2,580 → 2,576 → 2,553 (-0.9%) | 3,304 → 2,080 → 2,028 → 2,052 → 2,052 (0.0%) | 10 → 0 → 0 → 13 → 0 (-100.0%) |

### SDK (`/kleen/mockup/developers/sdk/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 (+0.1%) | 19 → 8 → 7 → 7 → 7 (0.0%) | 139 → 288 → 142 → 151 → 146 (-3.3%) | 140 → 288 → 143 → 152 → 147 (-3.3%) | 804 → 928 → 808 → 840 → 808 (-3.8%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 (+0.1%) | 19 → 8 → 7 → 7 → 7 (0.0%) | 3,446 → 2,176 → 1,995 → 1,953 → 2,004 (+2.6%) | 10,633 → 3,182 → 2,593 → 2,578 → 2,596 (+0.7%) | 3,240 → 2,088 → 2,060 → 1,996 → 2,088 (+4.6%) | 18 → 0 → 0 → 0 → 8 (+8 ms) |
| 360 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 (+0.1%) | 19 → 8 → 7 → 7 → 7 (0.0%) | 106 → 224 → 56 → 131 → 67 (-48.9%) | 107 → 224 → 57 → 132 → 68 (-48.5%) | 748 → 832 → 724 → 164 → 728 (+343.9%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 (+0.1%) | 19 → 8 → 7 → 7 → 7 (0.0%) | 3,530 → 2,173 → 1,974 → 1,983 → 1,983 (0.0%) | 10,623 → 3,153 → 2,596 → 2,579 → 2,580 (+0.0%) | 3,336 → 2,108 → 2,032 → 2,040 → 2,044 (+0.2%) | 25 → 0 → 0 → 0 → 3 (+3 ms) |

### Data centers (`/kleen/mockup/carbon/data-centers/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 (-18.2%) | 11 → 8 → 6 → 6 → 5 (-16.7%) | 123 → 51 → 56 → 127 → 142 (+11.8%) | 124 → 52 → 56 → 127 → 143 (+12.6%) | 748 → 92 → 692 → 760 → 768 (+1.1%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 (-18.2%) | 11 → 8 → 6 → 6 → 5 (-16.7%) | 2,376 → 1,398 → 1,343 → 1,329 → 1,240 (-6.7%) | 11,631 → 3,325 → 1,995 → 1,976 → 1,770 (-10.4%) | 3,044 → 2,048 → 1,560 → 1,552 → 1,864 (+20.1%) | 11 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 (-18.2%) | 11 → 8 → 6 → 6 → 5 (-16.7%) | 79 → 116 → 60 → 158 → 55 (-65.2%) | 80 → 257 → 60 → 220 → 55 (-75.0%) | 120 → 736 → 692 → 268 → 672 (+150.7%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 (-18.2%) | 11 → 8 → 6 → 6 → 5 (-16.7%) | 2,373 → 1,396 → 1,322 → 1,324 → 1,236 (-6.6%) | 11,635 → 3,301 → 2,020 → 2,001 → 1,761 (-12.0%) | 3,028 → 2,044 → 1,592 → 1,584 → 1,840 (+16.2%) | 11 → 0 → 0 → 0 → 21 (+21 ms) |

### Sources (`/kleen/mockup/carbon/sources/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 (-16.6%) | 10 → 7 → 6 → 6 → 5 (-16.7%) | 187 → 117 → 70 → 215 → 184 (-14.4%) | 187 → 199 → 71 → 215 → 184 (-14.4%) | 248 → 724 → 708 → 832 → 804 (-3.4%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 (-16.6%) | 10 → 7 → 6 → 6 → 5 (-16.7%) | 2,348 → 1,348 → 1,320 → 1,324 → 1,253 (-5.4%) | 10,102 → 2,902 → 2,020 → 2,003 → 1,764 (-11.9%) | 2,964 → 1,968 → 1,608 → 1,600 → 1,908 (+19.3%) | 33 → 13 → 18 → 44 → 17 (-61.4%) |
| 360 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 (-16.6%) | 10 → 7 → 6 → 6 → 5 (-16.7%) | 93 → 182 → 64 → 107 → 77 (-28.0%) | 93 → 182 → 65 → 108 → 82 (-24.1%) | 764 → 852 → 724 → 772 → 740 (-4.1%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 (-16.6%) | 10 → 7 → 6 → 6 → 5 (-16.7%) | 2,416 → 1,344 → 1,315 → 1,323 → 1,227 (-7.3%) | 10,093 → 2,865 → 2,020 → 2,001 → 1,738 (-13.1%) | 3,084 → 1,992 → 1,620 → 1,628 → 1,864 (+14.5%) | 55 → 17 → 32 → 21 → 19 (-9.5%) |

### Carbon credits (`/kleen/mockup/carbon/credits/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 (-41.2%) | 24 → 13 → 11 → 11 → 6 (-45.5%) | 223 → 73 → 87 → 163 → 80 (-50.9%) | 225 → 133 → 90 → 166 → 121 (-27.1%) | 832 → 692 → 692 → 784 → 180 (-77.0%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 (-41.2%) | 24 → 13 → 11 → 11 → 6 (-45.5%) | 3,779 → 2,459 → 1,985 → 1,958 → 1,757 (-10.3%) | 12,881 → 4,332 → 2,308 → 2,291 → 2,047 (-10.7%) | 3,324 → 2,084 → 1,796 → 1,752 → 1,904 (+8.7%) | 29 → 0 → 9 → 0 → 8 (+8 ms) |
| 360 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 (-41.2%) | 24 → 13 → 11 → 11 → 6 (-45.5%) | 116 → 192 → 81 → 248 → 159 (-35.9%) | 131 → 342 → 82 → 250 → 161 (-35.6%) | 808 → 808 → 760 → 900 → 812 (-9.8%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 (-41.2%) | 24 → 13 → 11 → 11 → 6 (-45.5%) | 3,701 → 2,434 → 1,984 → 1,961 → 1,786 (-8.9%) | 12,888 → 4,332 → 2,308 → 2,290 → 2,070 (-9.6%) | 3,332 → 2,116 → 1,816 → 1,752 → 2,008 (+14.6%) | 35 → 0 → 8 → 6 → 0 (-100.0%) |

### Contact (`/kleen/contact/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 (-14.9%) | 19 → 8 → 7 → 7 → 6 (-14.3%) | 124 → 51 → 148 → 104 → 161 (+54.8%) | 126 → 76 → 150 → 106 → 163 (+53.8%) | 752 → 104 → 776 → 720 → 784 (+8.9%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 (-14.9%) | 19 → 8 → 7 → 7 → 6 (-14.3%) | 3,446 → 2,205 → 1,937 → 1,917 → 1,698 (-11.4%) | 10,628 → 3,158 → 2,309 → 2,268 → 2,024 (-10.8%) | 3,232 → 2,008 → 1,804 → 1,752 → 1,896 (+8.2%) | 7 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 (-14.9%) | 19 → 8 → 7 → 7 → 6 (-14.3%) | 116 → 89 → 60 → 169 → 62 (-63.3%) | 118 → 90 → 61 → 171 → 63 (-63.2%) | 780 → 740 → 720 → 836 → 724 (-13.4%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 (-14.9%) | 19 → 8 → 7 → 7 → 6 (-14.3%) | 3,472 → 2,203 → 1,931 → 1,911 → 1,697 (-11.2%) | 10,633 → 3,180 → 2,308 → 2,291 → 2,006 (-12.4%) | 3,280 → 2,056 → 1,792 → 1,748 → 1,956 (+11.9%) | 26 → 0 → 0 → 0 → 0 (0%) |

### Legal (Terms) (`/kleen/terms/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 (-17.0%) | 10 → 7 → 6 → 6 → 5 (-16.7%) | 97 → 47 → 41 → 142 → 129 (-9.2%) | 98 → 47 → 41 → 143 → 129 (-9.8%) | 144 → 64 → 64 → 156 → 140 (-10.3%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 (-17.0%) | 10 → 7 → 6 → 6 → 5 (-16.7%) | 2,346 → 1,346 → 1,336 → 1,327 → 1,231 (-7.2%) | 10,101 → 2,897 → 2,019 → 2,005 → 1,766 (-11.9%) | 1,736 → 652 → 680 → 660 → 680 (+3.0%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 (-17.0%) | 10 → 7 → 6 → 6 → 5 (-16.7%) | 64 → 137 → 56 → 131 → 41 (-68.7%) | 66 → 138 → 56 → 132 → 41 (-68.9%) | 88 → 164 → 68 → 140 → 56 (-60.0%) | 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 (-17.0%) | 10 → 7 → 6 → 6 → 5 (-16.7%) | 2,325 → 1,346 → 1,338 → 1,275 → 1,234 (-3.2%) | 10,101 → 2,893 → 1,997 → 2,005 → 1,787 (-10.9%) | 1,740 → 648 → 676 → 652 → 668 (+2.5%) | 0 → 0 → 0 → 0 → 0 (0%) |

## Pass 4 at a glance

| Page | Bytes pass 3 → pass 4 | Change | Requests pass 3 → pass 4 | Slow 3G load 1440 pass 3 → pass 4 | Slow 3G load 360 pass 3 → pass 4 |
|---|---|---|---|---|---|
| Landing page | 94,950 → 81,073 | -14.6% | 8 → 7 | 2,259 → 2,004 (-11.3%) | 2,241 → 1,978 (-11.7%) |
| Analyze app | 149,544 → 136,858 | -8.5% | 14 → 13 | 3,184 → 3,053 (-4.1%) | 3,194 → 3,070 (-3.9%) |
| Analyze plans page | 135,965 → 79,739 | -41.4% | 11 → 6 | 2,260 → 2,003 (-11.4%) | 2,265 → 2,022 (-10.7%) |
| Kleen Chat | 94,026 → 80,097 | -14.8% | 7 → 6 | 2,228 → 1,981 (-11.1%) | 2,217 → 1,979 (-10.7%) |
| Public ledger | 88,724 → 75,653 | -14.7% | 7 → 6 | 2,214 → 1,979 (-10.6%) | 2,196 → 1,991 (-9.3%) |
| API | 110,920 → 111,066 | +0.1% | 7 → 7 | 2,597 → 2,578 (-0.7%) | 2,576 → 2,553 (-0.9%) |
| SDK | 110,243 → 110,389 | +0.1% | 7 → 7 | 2,578 → 2,596 (+0.7%) | 2,579 → 2,580 (+0.0%) |
| Data centers | 76,459 → 62,548 | -18.2% | 6 → 5 | 1,976 → 1,770 (-10.4%) | 2,001 → 1,761 (-12.0%) |
| Sources | 83,892 → 69,983 | -16.6% | 6 → 5 | 2,003 → 1,764 (-11.9%) | 2,001 → 1,738 (-13.1%) |
| Carbon credits | 136,306 → 80,199 | -41.2% | 11 → 6 | 2,291 → 2,047 (-10.7%) | 2,290 → 2,070 (-9.6%) |
| Contact | 92,504 → 78,743 | -14.9% | 7 → 6 | 2,268 → 2,024 (-10.8%) | 2,291 → 2,006 (-12.4%) |
| Legal (Terms) | 77,082 → 64,000 | -17.0% | 6 → 5 | 2,005 → 1,766 (-11.9%) | 2,005 → 1,787 (-10.9%) |

Pass 4 changes transferred bytes on ten pages: Analyze plans −56,226 B (−41.4%, 11 → 6 requests), Carbon credits −56,107 B (−41.2%, 11 → 6 requests), and every non-code marketing page saves about 13.7–13.9 KB by dropping the JetBrains Mono font; the app, ledger and Terms save about 12.7–13.1 KB. API and SDK are +146 B (+0.1%) because they keep both fonts and their shared `live-tools` bundle grew by 17 B of transfer from the receipt pluralisation fix; the rebuilt app bundle adds 24 B. No page gained a request; Analyze plans and Carbon credits each lost five. Slow 3G load drops on every page except API (+7 ms at 360, −19 ms at 1440) and SDK (+18 ms at 1440, +1 ms at 360), where the font payload did not change and the values are within normal run variance.

## What changed in pass 4

### 1. Engine JSON: Analyze plans and Carbon credits fetch it on demand

Both live calculators used to load all four engine JSON files at boot (42,351 B transferred, 11 requests each). `engine-client.js` now caches each file separately and `loadEngine()` requests only area-profile, routing-map and model-energy; `us-states.json` is exposed through a separate `loadUsStates()` function that these pages never call. The calculator boot is deferred with an `IntersectionObserver` (`rootMargin: '0px 0px -40% 0px'`), so nothing is fetched until the calculator scrolls into view.

- **Live boot network:** 0 requests to `/data/*` on `/mockup/analyze/` and `/mockup/carbon/credits/` at 1440 x 900 and at 360 x 900. Both pages boot at 6 requests instead of 11.
- **Live on-demand network (scrolled into view):** exactly three files load on each page: `area-profile.json` 22,690 B, `routing-map.json` 6,773 B, `model-energy.json` 3,926 B transferred — 33,389 B total. `us-states.json` is never requested. This replaces the 42,351 B four-file boot payload.
- **Values verified live after the scroll:** Analyze plans computes `13 – 51 Wh`, `18 – 269 mL`, `3.5 – 20 g` (mid 26 Wh, 69 mL, 8.2 g); Carbon credits computes `0.00825 credits` for 1,000 requests.
- **Measured boot:** Analyze plans is 135,965 → 79,739 B (−56,226 B, −41.4%), 11 → 6 requests; slow 3G load 2,260 → 2,003 ms at 1440 and 2,265 → 2,022 ms at 360. Carbon credits is 136,306 → 80,199 B (−56,107 B, −41.2%), 11 → 6 requests; slow 3G load 2,291 → 2,047 ms at 1440 and 2,290 → 2,070 ms at 360.
- The app boot still loads `area-profile.json` (22,690 B) because the Connect view needs the country and area options; that is unchanged.

### 2. Fonts: JetBrains Mono only on code pages, and a smaller marketing Inter

- **JetBrains Mono** is now preloaded and declared only on the two pages that show code: API and SDK. Every other page drops the `JetBrainsMono.Wght400-700.UsedChars` response (12,724 B raw / 13,024 B transferred) and its `.mono` labels use the existing system monospace fallback stack.
- **Inter marketing subset:** marketing pages (`/mockup/**` and `/contact/`) use `Inter.Wght400-700.Marketing.9af5c9df.woff2`: 40,188 B raw, 105 unique characters (ASCII plus NBSP, middle dot, multiplication sign, division sign, en dash, em dash, ellipsis, right/up/down arrows). The full used-character Inter file `Inter.Wght400-700.UsedChars.7cfb80d1.woff2` is 41,008 B raw (108 characters). The cut saves 820 B raw and 820 B on the wire (40,488 vs 41,308 B transferred). The cut is kept: every character that marketing pages render is in the subset, the 320/360/390/1440 overflow and clipping audit found no missing glyphs or new wraps, and API/SDK screenshots stay pixel-identical. Pages outside the marketing set (app, ledger, Terms, API, SDK) keep the 41,008 B Inter file.
- **Measured font transfer:** a normal non-code marketing page is 40,488 B in one font response (pass 3: 54,332 B in two responses; −13,844 B). The app, ledger and Terms are 41,308 B in one response (−13,024 B). API and SDK still load both fonts: 41,308 + 30,492 = 71,800 B, unchanged.
- **Font asset hashes:** `Inter.Wght400-700.Marketing.9af5c9df.woff2`, `Inter.Wght400-700.UsedChars.7cfb80d1.woff2`, `JetBrainsMono.Wght400-700.Code.e3a3fe0b.woff2` (30,192 B raw). The old `JetBrainsMono.Wght400-700.UsedChars.82a6aca4.woff2` is no longer referenced by any page.

### 3. App-wide hand test and fixes (Part A)

Every app page was tested by hand at 320, 360, 390 and 1440 wide in dark and light, signed out and on Free, Trial, Personal, Business, Enterprise and Government plus the Chat plans. Bugs found and fixed in this pass:

1. **Carbon route failed to load.** `viewCarbon` referenced `ledgerPayments` without importing it, so `#/carbon` threw and showed the error state. The dynamic `ledger-payments` import now lives inside the async `viewCarbon` and the router awaits it. Checked live at 390 dark: the page shows the Carbon heading, the saved-usage empty state, the 6-row public ledger retired-batches table, and the test order and test receipts panels with no page errors.
2. **Light avatar button had a border.** A light-theme border rule survived in page CSS and in the stale critical CSS (`perf/critical/app.css`). Both removed. Checked live at 390 light: computed border is 0px on all sides.
3. **Avatar menu keyboard support.** ArrowUp and ArrowDown now open the account menu and focus the last item (Sign out) or first item (Billing), arrow keys move through the items, and Escape closes the menu and returns focus to `#avatar-btn`. Checked live at 390.
4. **Missing horizontal-scroll hints on scrollable tables.** All app tables inside `.table-wrap.scroll` now get a hint that is shown only when the wrapper actually overflows, hidden again when it fits, and skipped for the Analyze compare matrix. Checked live on the Carbon test-receipt and retired-batches tables at 390 (hint shown) and 1440 (hint hidden); Dashboard, Team, Billing and Results tables were exercised in the hand test.
5. **Integration errors cleared the input and used a top status panel.** Invalid webhook input is kept in the field and the error is shown inline under the Webhook card; the top status panel was removed. Checked live at 390: value stays `notaurl`, inline note reads "Enter a URL that starts with https://.", no top status panel.
6. **Checkout did not focus the first invalid field.** Submitting the test checkout with empty card fields now moves focus to `#co-name` and shows "Enter the name on the card." Checked live at 390; a valid test card then creates receipt KL-1001.
7. **"1 tonnes" grammar in credit receipts.** Singular "1 tonne" is now used for app credit checkout, order detail, credit receipt download and the marketing Carbon credits test receipt, including the legacy saved-receipt migration. Checked live: the app order shows "1 tonne of CO2 test order (not retired)" and the marketing receipt stores "Test order: 1 tonne of CO2 · $12 per tonne. No credits retired."
8. **Other hand-test checks that passed after the fixes:** onboarding opens as a 4-bar step indicator, wraps without overflow at 320, and Escape closes it and returns focus to `main` (live checked at 390 light); the signed-out Kleen Chat Product menu opens with Enter at 1440 (panel 16–636 px) and the mobile menu at 360 (panel 0–345 px), and Escape closes each and returns focus to its trigger (live checked); Workspace rename persists in Settings, Clear everything asks first and focuses the cancel-safe step, Team roles/seats, Inbox mark-all-read, Wrapped empty state and Escape, Results Free at 320, and the plan switch across all six plans were checked in the hand test. The final 320/360/390 and 1440 overflow audit found no document horizontal overflow and no clipped text; the only horizontal scroller is the intentional Analyze plan compare table.
9. **Flat look:** buttons keep no borders, no gradients were introduced, dividers stay hairline, and the new scroll hints are plain text.

### 4. Live screenshot comparison against pass 3

All 48 pass 4 screenshots were re-taken live from https://amos-donn.github.io/kleen/ in Chromium: 12 pages × dark/light × 1440 x 900 and 360 x 800 (the Analyze plans 360 shots use 360 x 822 to match the pass 3 baseline, as in pass 3), with `reducedMotion: 'reduce'` and the same scroll-reveal pass. They are in `perf/shots4/after`; pass 3 is `perf/shots3/after`; the summary is `perf/shots4/summary.json`.

- **8 shots are pixel-identical (0.0000% of pixels above 8/255):** every API and SDK shot. Those pages keep both fonts and their layout is unchanged.
- **32 shots keep the same dimensions and differ in pixels:** 28 are above 0.1% and 4 are at or below (app 1440 dark/light 0.059%, Terms 1440 dark/light 0.064%). The differences are the expected monospace text: non-code pages switched `.mono` labels from JetBrains Mono to the system monospace fallback, and marketing pages use the smaller Inter subset. Per-page average differences among the same-size shots are: Credits 0.72%, Landing 0.64%, Chat 0.57%, Analyze 0.47%, Data centers 0.44%, Contact 0.23%, Terms 0.12%, App 0.10%.
- **8 shots changed height:** Public ledger and Sources, because the system monospace fallback has different row metrics. Ledger: 1440 4,140 → 4,120 px, 360 5,201 → 5,175 px. Sources: 1440 9,581 → 9,509 px, 360 14,880 → 14,771 px. Visual crops and the overflow audit confirm no cut text, overlap or overflow; the rows simply become slightly shorter. Analyze 360 matches the pass 3 dimensions (8,932 dark / 8,944 light) at the matching 360 x 822 viewport.
- No layout break, border, gradient or spacing regression was introduced by the font changes; API/SDK fonts and layout are unchanged.

### 5. Live checks and browser verification

Run against https://amos-donn.github.io/kleen with no arguments after the final pass 4 deployment:

- `node check-product.mjs`: 8 passed, 0 failed.
- `node check-sources.mjs`: OK — 78 source rows, 78 ids resolved from live pages and payloads (648 API payloads, 2 export payloads).
- `node check-ledger.mjs`: OK — 41 checks passed; all sums, counts and buckets reconcile within 0.0001 kg; the live page keeps the local-data disclosure out of public totals.
- **Live browser checks:** Carbon route loads with its ledger table and no errors; credit test order creates KL-1001 with singular "1 tonne"; light avatar border is 0px and the avatar menu opens/focuses with ArrowDown/ArrowUp and closes on Escape returning focus; scroll hints show at 390 and hide at 1440; invalid webhook input stays and shows the inline note; empty checkout focuses `#co-name`; onboarding shows 4 bars and Escape returns focus to `main`; Chat Product and mobile menus open with Enter, fit the viewport and close with Escape returning focus; Analyze plans and Carbon credits boot with zero `/data/*` requests and load the three engine files only on scroll; API/SDK request both fonts while marketing pages request only `Inter...Marketing`.

### 6. Still heavy and open

- **Fonts are still the largest transfer on marketing pages:** 40,488 B in one response; app/ledger/Terms 41,308 B; API/SDK 71,800 B. The marketing Inter cut saves 820 B; JetBrains Mono removal saves 13,024 B on non-code pages.
- **Analyze app is 136,858 B and 13 requests.** Boot is the app entry plus lazy chunks, one 41,308 B font and the 22,690 B area-profile JSON. Slow 3G load is 3,053 ms at 1440 and 3,070 ms at 360 (LCP 3,996 / 4,012 ms under CPU throttle 4).
- **API and SDK are 111,066 B and 110,389 B, 7 requests.** Fonts are 71,800 B and the shared `live-tools.7ecf4fe8.js` bundle is 42,370 B raw / 15,092 B gzip / 15,358 B transferred. The 17 B transfer growth is the receipt pluralisation fix.
- **Analyze plans 79,739 B and Carbon credits 80,199 B at boot**, 6 requests. Their 33,389 B of engine JSON is deferred until the calculator is scrolled into view; the four-file 42,351 B boot payload is gone.
- **Screenshots difference is expected font metrics, not layout breakage:** ledger and Sources heights shrink slightly because JetBrains Mono is gone from non-code pages; API/SDK are pixel-identical. If exact pixel parity on non-code pages is ever required, keeping JetBrains Mono on every page would restore the 54,332 B font cost.
- **GitHub Pages header limit:** all files stay at `cache-control: max-age=600` with ETag/Last-Modified; hashed filenames and `?v=` queries make changes safe, but the 10-minute host cache cannot be lengthened. A custom proxy/Cloudflare Worker for immutable headers is still not deployed (no token).
