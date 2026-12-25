# Kleen performance pass 3

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (served under `/kleen/`). This is the third performance pass. It records the cold-cache **Before** numbers (before pass 1), **Pass 1**, **Pass 2**, and **Pass 3** (this build) for the same 12 pages with the same method, then documents the pass 3 changes, the font experiment, the critical CSS audit, the live screenshot comparison, and the live checks.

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
- Pass 3 was measured on the live site after deployment with the same script and settings as pass 1 and pass 2. Byte and request totals are identical across the four runs (normal/slow, 1440/360) of each page. Timing values come from one run per mode and have normal cold-fetch variance; compare the slow 3G rows more closely than single normal-load differences.

## Before, pass 1, pass 2 and pass 3 by page

Each cell is `before → pass 1 → pass 2 → pass 3 (pass 2 to pass 3 change)`. Bytes are transferred bytes on the wire; times are ms.

### Landing page (`/kleen/mockup/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 (0.0%) | 20 → 10 → 8 → 8 (0.0%) | 229 → 72 → 240 → 268 (+11.7%) | 231 → 73 → 244 → 269 (+10.2%) | 228 → 92 → 268 → 308 (+14.9%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 (0.0%) | 20 → 10 → 8 → 8 (0.0%) | 3,690 → 1,992 → 1,834 → 1,843 (+0.5%) | 12,139 → 3,614 → 2,258 → 2,259 (+0.0%) | 1,876 → 704 → 760 → 736 (-3.2%) | 35 → 9 → 10 → 13 (+30.0%) |
| 360 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 (0.0%) | 20 → 10 → 8 → 8 (0.0%) | 124 → 184 → 345 → 180 (-47.8%) | 125 → 309 → 347 → 182 (-47.6%) | 672 → 336 → 844 → 672 (-20.4%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 (0.0%) | 20 → 10 → 8 → 8 (0.0%) | 3,669 → 1,989 → 1,796 → 1,822 (+1.4%) | 12,162 → 3,613 → 2,221 → 2,241 (+0.9%) | 3,144 → 1,972 → 1,784 → 1,812 (+1.6%) | 30 → 0 → 7 → 18 (+157.1%) |

### Analyze app (`/kleen/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 (-38.6%) | 38 → 16 → 10 → 14 (+40.0%) | 151 → 47 → 251 → 323 (+28.7%) | 152 → 48 → 252 → 324 (+28.6%) | 260 → 120 → 400 → 508 (+27.0%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,805 → 287,345 → 243,716 → 149,544 (-38.6%) | 38 → 16 → 10 → 14 (+40.0%) | 7,500 → 4,518 → 4,029 → 3,180 (-21.1%) | 12,370 → 4,523 → 4,035 → 3,184 (-21.1%) | 9,920 → 660 → 5,324 → 4,124 (-22.5%) | 13 → 0 → 36 → 22 (-38.9%) |
| 360 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 (-38.6%) | 38 → 16 → 10 → 14 (+40.0%) | 96 → 278 → 179 → 266 (+48.6%) | 97 → 279 → 180 → 267 (+48.3%) | 156 → 540 → 356 → 356 (0.0%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,805 → 278,703 → 243,716 → 149,544 (-38.6%) | 38 → 14 → 10 → 14 (+40.0%) | 7,481 → 4,492 → 4,035 → 3,189 (-21.0%) | 12,405 → 4,497 → 4,040 → 3,194 (-20.9%) | 9,912 → 668 → 5,352 → 4,160 (-22.3%) | 30 → 0 → 49 → 53 (+8.2%) |

### Analyze plans page (`/kleen/mockup/analyze/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 (0.0%) | 22 → 12 → 11 → 11 (0.0%) | 211 → 73 → 173 → 113 (-34.7%) | 212 → 89 → 175 → 115 (-34.3%) | 816 → 720 → 784 → 724 (-7.7%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 (0.0%) | 22 → 12 → 11 → 11 (0.0%) | 3,488 → 1,983 → 1,807 → 1,833 (+1.4%) | 11,301 → 3,854 → 2,356 → 2,260 (-4.1%) | 3,200 → 2,036 → 1,808 → 1,824 (+0.9%) | 57 → 33 → 47 → 31 (-34.0%) |
| 360 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 (0.0%) | 22 → 12 → 11 → 11 (0.0%) | 110 → 158 → 154 → 112 (-27.3%) | 112 → 206 → 156 → 113 (-27.6%) | 736 → 768 → 760 → 720 (-5.3%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 (0.0%) | 22 → 12 → 11 → 11 (0.0%) | 3,437 → 1,983 → 1,815 → 1,834 (+1.0%) | 11,319 → 3,853 → 2,244 → 2,265 (+0.9%) | 3,164 → 2,040 → 1,804 → 1,808 (+0.2%) | 40 → 14 → 14 → 25 (+78.6%) |

### Kleen Chat (`/kleen/mockup/chat/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 (-1.7%) | 18 → 8 → 7 → 7 (0.0%) | 112 → 70 → 152 → 142 (-6.6%) | 114 → 83 → 223 → 207 (-7.2%) | 704 → 660 → 728 → 712 (-2.2%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 (-1.7%) | 18 → 8 → 7 → 7 (0.0%) | 4,328 → 1,482 → 1,391 → 1,406 (+1.1%) | 11,323 → 3,131 → 2,237 → 2,228 (-0.4%) | 3,356 → 2,060 → 1,700 → 1,792 (+5.4%) | 48 → 17 → 24 → 18 (-25.0%) |
| 360 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 (-1.7%) | 18 → 8 → 7 → 7 (0.0%) | 118 → 158 → 112 → 67 (-40.2%) | 119 → 239 → 129 → 76 (-41.1%) | 704 → 732 → 700 → 640 (-8.6%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 (-1.7%) | 18 → 8 → 7 → 7 (0.0%) | 4,326 → 1,411 → 1,376 → 1,396 (+1.5%) | 11,301 → 3,125 → 2,220 → 2,217 (-0.1%) | 3,264 → 1,968 → 1,704 → 1,772 (+4.0%) | 48 → 7 → 12 → 13 (+8.3%) |

### Public ledger (`/kleen/ledger/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 (-13.3%) | 15 → 9 → 7 → 7 (0.0%) | 175 → 72 → 318 → 191 (-39.9%) | 198 → 93 → 335 → 207 (-38.2%) | 812 → 720 → 708 → 708 (0.0%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 (-13.3%) | 15 → 9 → 7 → 7 (0.0%) | 3,666 → 2,803 → 2,424 → 1,810 (-25.3%) | 12,117 → 3,771 → 2,437 → 2,214 (-9.2%) | 3,216 → 2,108 → 1,792 → 1,956 (+9.2%) | 88 → 64 → 133 → 95 (-28.6%) |
| 360 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 (-13.3%) | 15 → 9 → 7 → 7 (0.0%) | 104 → 270 → 248 → 243 (-2.0%) | 127 → 344 → 265 → 255 (-3.8%) | 92 → 156 → 104 → 160 (+53.8%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 (-13.3%) | 15 → 9 → 7 → 7 (0.0%) | 3,717 → 2,900 → 2,334 → 1,936 (-17.1%) | 12,140 → 3,747 → 2,412 → 2,196 (-9.0%) | 1,928 → 684 → 672 → 684 (+1.8%) | 83 → 36 → 67 → 75 (+11.9%) |

### API (`/kleen/mockup/developers/api/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 202 → 68 → 130 → 229 (+76.2%) | 204 → 71 → 191 → 230 (+20.4%) | 844 → 728 → 224 → 828 (+269.6%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 3,531 → 2,191 → 2,000 → 1,998 (-0.1%) | 10,627 → 3,198 → 2,592 → 2,597 (+0.2%) | 3,312 → 2,084 → 2,076 → 2,060 (-0.8%) | 15 → 0 → 0 → 1 (+1 ms) |
| 360 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 104 → 303 → 147 → 215 (+46.3%) | 106 → 305 → 205 → 228 (+11.2%) | 772 → 956 → 252 → 252 (0.0%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 3,511 → 2,214 → 1,982 → 1,974 (-0.4%) | 10,651 → 3,197 → 2,580 → 2,576 (-0.2%) | 3,304 → 2,080 → 2,028 → 2,052 (+1.2%) | 10 → 0 → 0 → 13 (+13 ms) |

### SDK (`/kleen/mockup/developers/sdk/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 139 → 288 → 142 → 151 (+6.3%) | 140 → 288 → 143 → 152 (+6.3%) | 804 → 928 → 808 → 840 (+4.0%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 3,446 → 2,176 → 1,995 → 1,953 (-2.1%) | 10,633 → 3,182 → 2,593 → 2,578 (-0.6%) | 3,240 → 2,088 → 2,060 → 1,996 (-3.1%) | 18 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 106 → 224 → 56 → 131 (+133.9%) | 107 → 224 → 57 → 132 (+131.6%) | 748 → 832 → 724 → 164 (-77.3%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 3,530 → 2,173 → 1,974 → 1,983 (+0.5%) | 10,623 → 3,153 → 2,596 → 2,579 (-0.7%) | 3,336 → 2,108 → 2,032 → 2,040 (+0.4%) | 25 → 0 → 0 → 0 (0%) |

### Data centers (`/kleen/mockup/carbon/data-centers/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 (0.0%) | 11 → 8 → 6 → 6 (0.0%) | 123 → 51 → 56 → 127 (+126.8%) | 124 → 52 → 56 → 127 (+126.8%) | 748 → 92 → 692 → 760 (+9.8%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 (0.0%) | 11 → 8 → 6 → 6 (0.0%) | 2,376 → 1,398 → 1,343 → 1,329 (-1.0%) | 11,631 → 3,325 → 1,995 → 1,976 (-1.0%) | 3,044 → 2,048 → 1,560 → 1,552 (-0.5%) | 11 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 (0.0%) | 11 → 8 → 6 → 6 (0.0%) | 79 → 116 → 60 → 158 (+163.3%) | 80 → 257 → 60 → 220 (+266.7%) | 120 → 736 → 692 → 268 (-61.3%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 (0.0%) | 11 → 8 → 6 → 6 (0.0%) | 2,373 → 1,396 → 1,322 → 1,324 (+0.2%) | 11,635 → 3,301 → 2,020 → 2,001 (-0.9%) | 3,028 → 2,044 → 1,592 → 1,584 (-0.5%) | 11 → 0 → 0 → 0 (0%) |

### Sources (`/kleen/mockup/carbon/sources/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 (0.0%) | 10 → 7 → 6 → 6 (0.0%) | 187 → 117 → 70 → 215 (+207.1%) | 187 → 199 → 71 → 215 (+202.8%) | 248 → 724 → 708 → 832 (+17.5%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 (0.0%) | 10 → 7 → 6 → 6 (0.0%) | 2,348 → 1,348 → 1,320 → 1,324 (+0.3%) | 10,102 → 2,902 → 2,020 → 2,003 (-0.8%) | 2,964 → 1,968 → 1,608 → 1,600 (-0.5%) | 33 → 13 → 18 → 44 (+144.4%) |
| 360 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 (0.0%) | 10 → 7 → 6 → 6 (0.0%) | 93 → 182 → 64 → 107 (+67.2%) | 93 → 182 → 65 → 108 (+66.2%) | 764 → 852 → 724 → 772 (+6.6%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 (0.0%) | 10 → 7 → 6 → 6 (0.0%) | 2,416 → 1,344 → 1,315 → 1,323 (+0.6%) | 10,093 → 2,865 → 2,020 → 2,001 (-0.9%) | 3,084 → 1,992 → 1,620 → 1,628 (+0.5%) | 55 → 17 → 32 → 21 (-34.4%) |

### Carbon credits (`/kleen/mockup/carbon/credits/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 (0.0%) | 24 → 13 → 11 → 11 (0.0%) | 223 → 73 → 87 → 163 (+87.4%) | 225 → 133 → 90 → 166 (+84.4%) | 832 → 692 → 692 → 784 (+13.3%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 (0.0%) | 24 → 13 → 11 → 11 (0.0%) | 3,779 → 2,459 → 1,985 → 1,958 (-1.4%) | 12,881 → 4,332 → 2,308 → 2,291 (-0.7%) | 3,324 → 2,084 → 1,796 → 1,752 (-2.4%) | 29 → 0 → 9 → 0 (-100.0%) |
| 360 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 (0.0%) | 24 → 13 → 11 → 11 (0.0%) | 116 → 192 → 81 → 248 (+206.2%) | 131 → 342 → 82 → 250 (+204.9%) | 808 → 808 → 760 → 900 (+18.4%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 (0.0%) | 24 → 13 → 11 → 11 (0.0%) | 3,701 → 2,434 → 1,984 → 1,961 (-1.2%) | 12,888 → 4,332 → 2,308 → 2,290 (-0.8%) | 3,332 → 2,116 → 1,816 → 1,752 (-3.5%) | 35 → 0 → 8 → 6 (-25.0%) |

### Contact (`/kleen/contact/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 124 → 51 → 148 → 104 (-29.7%) | 126 → 76 → 150 → 106 (-29.3%) | 752 → 104 → 776 → 720 (-7.2%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 3,446 → 2,205 → 1,937 → 1,917 (-1.0%) | 10,628 → 3,158 → 2,309 → 2,268 (-1.8%) | 3,232 → 2,008 → 1,804 → 1,752 (-2.9%) | 7 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 116 → 89 → 60 → 169 (+181.7%) | 118 → 90 → 61 → 171 (+180.3%) | 780 → 740 → 720 → 836 (+16.1%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 (0.0%) | 19 → 8 → 7 → 7 (0.0%) | 3,472 → 2,203 → 1,931 → 1,911 (-1.0%) | 10,633 → 3,180 → 2,308 → 2,291 (-0.7%) | 3,280 → 2,056 → 1,792 → 1,748 (-2.5%) | 26 → 0 → 0 → 0 (0%) |

### Legal (Terms) (`/kleen/terms/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 (0.0%) | 10 → 7 → 6 → 6 (0.0%) | 97 → 47 → 41 → 142 (+246.3%) | 98 → 47 → 41 → 143 (+248.8%) | 144 → 64 → 64 → 156 (+143.8%) | 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 (0.0%) | 10 → 7 → 6 → 6 (0.0%) | 2,346 → 1,346 → 1,336 → 1,327 (-0.7%) | 10,101 → 2,897 → 2,019 → 2,005 (-0.7%) | 1,736 → 652 → 680 → 660 (-2.9%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 (0.0%) | 10 → 7 → 6 → 6 (0.0%) | 64 → 137 → 56 → 131 (+133.9%) | 66 → 138 → 56 → 132 (+135.7%) | 88 → 164 → 68 → 140 (+105.9%) | 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 (0.0%) | 10 → 7 → 6 → 6 (0.0%) | 2,325 → 1,346 → 1,338 → 1,275 (-4.7%) | 10,101 → 2,893 → 1,997 → 2,005 (+0.4%) | 1,740 → 648 → 676 → 652 (-3.6%) | 0 → 0 → 0 → 0 (0%) |

## Pass 3 at a glance

| Page | Bytes pass 2 → pass 3 | Change | Requests pass 2 → pass 3 | Slow 3G load 1440 pass 2 → pass 3 | Slow 3G load 360 pass 2 → pass 3 |
|---|---|---|---|---|---|
| Landing page | 94,950 → 94,950 | 0.0% | 8 → 8 | 2,258 → 2,259 (+0.0%) | 2,221 → 2,241 (+0.9%) |
| Analyze app | 243,716 → 149,544 | -38.6% | 10 → 14 | 4,035 → 3,184 (-21.1%) | 4,040 → 3,194 (-20.9%) |
| Analyze plans page | 135,965 → 135,965 | 0.0% | 11 → 11 | 2,356 → 2,260 (-4.1%) | 2,244 → 2,265 (+0.9%) |
| Kleen Chat | 95,661 → 94,026 | -1.7% | 7 → 7 | 2,237 → 2,228 (-0.4%) | 2,220 → 2,217 (-0.1%) |
| Public ledger | 102,307 → 88,724 | -13.3% | 7 → 7 | 2,437 → 2,214 (-9.2%) | 2,412 → 2,196 (-9.0%) |
| API | 110,920 → 110,920 | 0.0% | 7 → 7 | 2,592 → 2,597 (+0.2%) | 2,580 → 2,576 (-0.2%) |
| SDK | 110,243 → 110,243 | 0.0% | 7 → 7 | 2,593 → 2,578 (-0.6%) | 2,596 → 2,579 (-0.7%) |
| Data centers | 76,459 → 76,459 | 0.0% | 6 → 6 | 1,995 → 1,976 (-1.0%) | 2,020 → 2,001 (-0.9%) |
| Sources | 83,892 → 83,892 | 0.0% | 6 → 6 | 2,020 → 2,003 (-0.8%) | 2,020 → 2,001 (-0.9%) |
| Carbon credits | 136,306 → 136,306 | 0.0% | 11 → 11 | 2,308 → 2,291 (-0.7%) | 2,308 → 2,290 (-0.8%) |
| Contact | 92,504 → 92,504 | 0.0% | 7 → 7 | 2,309 → 2,268 (-1.8%) | 2,308 → 2,291 (-0.7%) |
| Legal (Terms) | 77,082 → 77,082 | 0.0% | 6 → 6 | 2,019 → 2,005 (-0.7%) | 1,997 → 2,005 (+0.4%) |

Pass 3 changes transferred bytes on three pages: Analyze app −94,172 B (−38.6%), Ledger −13,583 B (−13.3%), Kleen Chat −1,635 B (−1.7%). API and SDK stay at 110,920 B and 110,243 B because the font experiment did not win. The other nine pages keep the same bytes and request counts as pass 2. The app trades 4 extra requests (the split entry plus shared chunks) for 94,172 fewer bytes; the lazy route chunks and engine JSON are requested only when their route needs them.

## What changed in pass 3

### 1. Analyze app boot: route code and engine data split

Pass 2 boot loaded one app bundle (asset raw 454,745 B; 119,803 B transferred, plus 841 B theme JS) and four engine JSON files (42,351 B transferred). Pass 3 builds the app with esbuild code splitting and lazy-loads the rest per route.

- **Boot entry and shared chunks:** `app.HRM4ELB3.js` is 100,123 B raw / 29,555 B gzip / 30,078 B transferred. Seven shared chunks add 35,766 B raw / 13,192 B gzip / 15,318 B transferred. Boot app JavaScript is 135,889 B raw / 42,747 B gzip (30,078 + 15,318 + 841 theme = 46,237 B transferred including theme).
- **Engine data at boot:** only `/data/area-profile.json?v=03d81ad9` is fetched (146,459 B raw / 21,762 B gzip / 22,690 B transferred). `routing-map.json`, `model-energy.json` and `us-states.json` are not requested at boot; they load with the engine and map chunks.
- **Lazy route and feature chunks (raw / gzip):** `map.NX4RWTPI.js` 33,040 / 11,236 B; `results.H5P2YTLV.js` 33,000 / 10,132 B; `engine.JL4WYYA2.js` 24,926 / 8,902 B; `pages.P7GSOZJ6.js` 58,807 / 14,570 B; `wrapped.HROK7VD4.js` 38,164 / 11,877 B; `onboarding.2K5Q6KJW.js` 35,300 / 10,926 B; `ledger-payments.OIQEPEJ5.js` 1,650 / 364 B.
- **Route behavior verified in Chromium:** Dashboard, Integrations, Team, Billing, Settings, Inbox and Results load their titles and headings. Integrations loads `pages.*.js` then `ledger-payments.*.js`; Results loads `map.*.js` and `results.*.js` and fetches the engine data only then. Results renders totals, 16 pins, 20 route rows, the 110m map then the wide-50m preload, pin selection, equivalence toggle, Save result, and zoom to 50m with no errors. Connect keeps 41 country options and area options; Checkout and Wrapped load with no errors. Map levels load lazily as in pass 2 (110m base, 50m preload, 10m only when zoom reaches the threshold).
- **Measured boot:** Analyze app is 149,544 B and 14 requests at both widths and both connections (pass 2: 243,716 B and 10 requests). Slow 3G load is 3,184 ms at 1440 and 3,194 ms at 360; LCP is 4,124 ms and 4,160 ms (pass 2: 4,035/4,040 ms load and 5,324/5,352 ms LCP). Normal widths load in 267-324 ms with LCP 356-508 ms.

### 2. Ledger bundle: lean data and paid-only module

- `site/ledger/ledger.js` now imports `ledger-data-lean.js` (15,402 B raw / 2,509 B gzip), generated with only the payment and entry fields the page renders. Integrations imports paid-payment rows only (`ledger-payments.js`, 1,770 B raw / 360 B gzip) when its route opens.
- The ledger bundle `ledger.61bf7bd6.js` is 37,008 B raw / 9,685 B gzip / 10,078 B transferred (pass 2: 125,985 B raw / 22,772 B gzip / 23,592 B transferred). The full public `/ledger/ledger-data.js` (110,505 B raw / 15,512 B gzip) stays in place for the live checks; no account, payment, entry, sign, colour or bucket changed.
- Public ledger page: 102,307 → 88,724 B transferred (−13,583 B), 7 requests unchanged. Ledger Check control returns "Totals match the rows." The reconciliation block, Check control and all 41 live ledger checks pass.

### 3. Chat: signed-out page no longer ships the app template

- `build-pages.mjs` extracts the Chat template into `chat-app-template.js` (7,595 B raw / 1,976 B gzip), included only in the `chat-app` bundle loaded for signed-in Chat plans. The signed-out Chat HTML keeps `<div id="chat-app-root" hidden>` and no longer contains `<template id="chat-app-template">` or the inline mount script.
- Chat HTML: 66,320 → 59,579 B raw; 13,725 → 12,251 B gzip; document transfer 14,318 → 12,797 B. Chat page: 95,661 → 94,026 B, 7 requests unchanged; its page CSS is 114 B smaller.
- Signed-out Chat does not request `chat-app.*.js` or `chat-app.*.css` (checked: only HTML, fonts, page CSS, site/theme JS and `chat.*.js`). Signed-in Chat loads `chat-app.446917f8.js` (131,988 B raw / 42,276 B gzip; pass 2: 125,012 / 40,597 B), mounts the composer and sidebar, and has no errors.
- Slow 3G load is 2,228 ms at 1440 and 2,217 ms at 360 (pass 2: 2,237 / 2,220 ms; timing variance).

### 4. Critical CSS inline on every page

Audit of the built HTML (excluding `/mockups/`): all 28 real pages have inline `<style id="critical-css">` in the head and a deferred full stylesheet (`rel="preload" as="style" onload` with a `<noscript>` fallback). The three other HTML files are not pages: two meta-refresh pricing stubs and the Chat template fragment `mockup/chat-app.template.html`. This was already in place from pass 2 and is unchanged in pass 3; first paint needs no extra blocking stylesheet round trip. The signed-out Chat page uses its inline critical CSS; signed-in Chat adds `chat-app.css` only when the app mode starts. Flat light and dark colours and first-paint layout are unchanged.

### 5. Fonts: static hinted Code subset tried and rejected

The current two-file cap per page remains: Inter Variable (41,008 B raw / 41,308 B transferred) plus one JetBrains Mono Variable file (UsedChars 12,724 / 13,024 B on non-code pages; Code 30,192 / 30,492 B on API/SDK).

- Tested a static hinted JetBrains Mono Code Regular subset on API and SDK: 23,520 B raw / about 23,820 B transferred, which would cut Mono transfer by 6,672 B (API/SDK font transfer 71,800 → 65,128 B). The hinted subset keeps the code OpenType features and full 108-character coverage.
- It is not pixel-exact on these pages: the code pages also render Mono at weight 500 (15 labels/eyebrows/table heads on API, 13 on SDK) and weight 550 (`Free` plan chip). Replacing the variable Code face with the single static Regular changes those weights and produced worse screenshot differences against pass 2 than the variable font itself: API 1.1852% / 1.0107% at 1440 dark/light (pass 2 baseline 0.2390% / 0.2407%) and 2.9121% / 2.3798% at 360 dark/light (baseline 0.5904% / 0.5995%); SDK 1.4891% / 4.7621% at 1440 (baseline 0.2836% / 0.2869%) and 3.8963% / 12.3137% at 360 (baseline 0.6778% / 0.6923%).
- A hinted set that also matches the measured 500 labels and 550 plan chip would need a static Code Regular face (23,520 B), a hinted Medium face for the 500 labels (5,252 B for the 38 characters used on API/SDK; 9,272 B for the full shared character set) and a hinted SemiBold face for the 550 plan chip (2,932 B for the three glyphs of Free). The minimal measured set is 31,704 B, above the 30,192 B variable file, and needs three Mono files per code page (plus Inter), breaking the two-file cap. Per-page static subsets would also risk missing dynamic preview/code text and signed-in plan labels.
- Result: keep the two-file cap and the variable Code file. API and SDK keep 110,920 B / 110,243 B and 7 requests; their slow 3G load is 2,597 / 2,578 ms at 1440 and 2,576 / 2,579 ms at 360. This is the open font-limit trade-off.

### 6. Checks and deployment

- `check-product.mjs` checks 3 and 4 now inspect the split `/app/results.js` for the provider notice and Free-history message that moved out of `main.js`; the assertions and all other checks are unchanged. Local and live runs: 8 passed, 0 failed.
- `check-sources.mjs`: OK, 78 source rows, 78 ids resolved from live pages and payloads (648 API payloads, 2 export payloads).
- `check-ledger.mjs`: OK, 41 checks passed; 34 entries, 11 payments, all sums, counts and buckets reconcile within 0.0001 kg.
- Deployment replaced `docs/` except `docs/mockups/`; the remote mockups folders and index kept their Git blob SHAs (carbon-ledger, carbon-payments, integrations, kleen-chat and index.html). The Cloudflare Worker is still not deployed (no token).

## Visual check: live full-page screenshots

After the pass 3 deployment, 48 full-page screenshots were taken live at 1440 x 900 and 360 x 800, dark and light, one fresh context per shot, with the same scroll-reveal pass and 1440 x 900 / 360 x 800 viewports as pass 2. The Analyze plans page at 360 has a viewport-height-dependent compare-table section; its two 360 shots use 360 x 822 to match the pass 2 capture height. Every one of the 48 shots matches its pass 2 image in dimensions and differs in 0.0000% of pixels above 8/255 (0 of 48 over 0.1%). Layout, wrapping, colours, heights, copy, pressed states and focus rings did not shift. The screenshots are in `perf/shots3/after`, compared with `perf/shots2/after`; the comparison summary is `perf/shots3/summary.json`.

## Live checks

Run against https://amos-donn.github.io/kleen with no arguments after the pass 3 deployment:

- `node check-product.mjs`: 8 passed, 0 failed.
- `node check-sources.mjs`: OK, 78 source rows, 78 ids resolved from live pages and payloads (648 API payloads, 2 export payloads).
- `node check-ledger.mjs`: OK, 41 checks passed; 34 entries, 11 payments, all sums, counts and buckets reconcile within 0.0001 kg; the live page has the Check control and result region.
- Browser checks: signed-out Chat has no template element and requests no chat-app bundle; signed-in Chat mounts and accepts input; app routes and Results interactions load their lazy chunks and data with no console or page errors; ledger Check returns "Totals match the rows."

## Still heavy and open

- **Fonts remain the largest transfer on most pages.** Every non-code page still downloads 54,332 B of fonts (two WOFF2 responses), and API/SDK download 71,800 B. Inter alone is 41,008 B raw / 41,308 B transferred. The static hinted experiment did not give pixel-exact rendering below 30,192 B and would add files, so the two-file cap stays.
- **Analyze app is 149,544 B and 14 requests.** Boot is now the app entry plus seven shared chunks (46,237 B transferred with theme JS) and only the 22,690 B area-profile JSON; engine JSON and route chunks are deferred. The remaining cost is mostly fonts (54,332 B), the 20,215 B page CSS and the split JavaScript; the four extra requests are the trade for the smaller boot payload. Slow 3G LCP is 4.1 s under CPU throttle 4.
- **Code pages are heavier than the others because of the code ligature face:** API/SDK font transfer is 71,800 B, and the live-tools bundle is 14,868 B gzip, so API is 110,920 B and SDK 110,243 B.
- **Analyze plans and carbon credits still fetch the four engine JSON files at boot** (42,351 B) to run the live calculator. Credits is 136,306 B and 11 requests; Analyze plans is 135,965 B and 11 requests.
- **Chat signed-in bundle grew** from 125,012 to 131,988 B raw (40,597 → 42,276 B gzip) because it now owns the template; signed-out pages no longer ship it. Signed-out Chat is 94,026 B and 7 requests.
- **GitHub Pages header limit:** all files stay at `cache-control: max-age=600` with ETag/Last-Modified; hashed filenames and `?v=` queries make changes safe, but the 10-minute host cache cannot be lengthened. A custom proxy/Cloudflare Worker for immutable headers is still not deployed (no token).
