# Kleen performance pass 5

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (served under `/kleen/`). This is the fifth performance pass. It records the cold-cache **Before** numbers (before pass 1), **Pass 1**, **Pass 2**, **Pass 3**, **Pass 4** and **Pass 5** (this build) for the same 12 pages with the same method, then documents the pass 5 marketing, legal and Kleen Chat hand test fixes, the live screenshot comparison and the live checks.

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
- Pass 5 was measured on the live site after deployment of the final pass 5 build with the same script and settings as passes 1–4. Byte and request totals are identical across the four runs (normal/slow, 1440/360) of each page. Timing values come from one run per mode and have normal cold-fetch variance; compare the slow 3G rows more closely than single normal-load differences.

## Before, pass 1, pass 2, pass 3, pass 4 and pass 5 by page

Each cell is `before → pass 1 → pass 2 → pass 3 → pass 4 → pass 5 (pass 4 to pass 5 change)`. Bytes are transferred bytes on the wire; times are ms.

### Landing page (`/kleen/mockup/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 (+0.0%) | 20 → 10 → 8 → 8 → 7 → 7 (0.0%) | 229 → 72 → 240 → 268 → 258 → 71 (-72.5%) | 231 → 73 → 244 → 269 → 263 → 73 (-72.2%) | 228 → 92 → 268 → 308 → 260 → 108 (-58.5%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 (+0.0%) | 20 → 10 → 8 → 8 → 7 → 7 (0.0%) | 3,690 → 1,992 → 1,834 → 1,843 → 1,638 → 1,628 (-0.6%) | 12,139 → 3,614 → 2,258 → 2,259 → 2,004 → 1,978 (-1.3%) | 1,876 → 704 → 760 → 736 → 712 → 736 (+3.4%) | 35 → 9 → 10 → 13 → 15 → 30 (+100.0%) |
| 360 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 (+0.0%) | 20 → 10 → 8 → 8 → 7 → 7 (0.0%) | 124 → 184 → 345 → 180 → 97 → 68 (-29.9%) | 125 → 309 → 347 → 182 → 98 → 69 (-29.6%) | 672 → 336 → 844 → 672 → 656 → 620 (-5.5%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 (+0.0%) | 20 → 10 → 8 → 8 → 7 → 7 (0.0%) | 3,669 → 1,989 → 1,796 → 1,822 → 1,629 → 1,637 (+0.5%) | 12,162 → 3,613 → 2,221 → 2,241 → 1,978 → 2,004 (+1.3%) | 3,144 → 1,972 → 1,784 → 1,812 → 1,888 → 1,852 (-1.9%) | 30 → 0 → 7 → 18 → 11 → 5 (-54.5%) |

### Analyze app (`/kleen/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 (+0.1%) | 38 → 16 → 10 → 14 → 13 → 13 (0.0%) | 151 → 47 → 251 → 323 → 64 → 60 (-6.3%) | 152 → 48 → 252 → 324 → 65 → 63 (-3.1%) | 260 → 120 → 400 → 508 → 156 → 128 (-17.9%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 (+0.1%) | 38 → 16 → 10 → 14 → 13 → 13 (0.0%) | 7,500 → 4,518 → 4,029 → 3,180 → 3,047 → 3,069 (+0.7%) | 12,370 → 4,523 → 4,035 → 3,184 → 3,053 → 3,073 (+0.7%) | 9,920 → 660 → 5,324 → 4,124 → 3,996 → 4,024 (+0.7%) | 13 → 0 → 36 → 22 → 34 → 38 (+11.8%) |
| 360 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 (+0.1%) | 38 → 16 → 10 → 14 → 13 → 13 (0.0%) | 96 → 278 → 179 → 266 → 147 → 58 (-60.5%) | 97 → 279 → 180 → 267 → 149 → 59 (-60.4%) | 156 → 540 → 356 → 356 → 292 → 112 (-61.6%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,805 → 278,703 → 243,716 → 149,544 → 136,858 → 136,975 (+0.1%) | 38 → 14 → 10 → 14 → 13 → 13 (0.0%) | 7,481 → 4,492 → 4,035 → 3,189 → 3,065 → 3,026 (-1.3%) | 12,405 → 4,497 → 4,040 → 3,194 → 3,070 → 3,031 (-1.3%) | 9,912 → 668 → 5,352 → 4,160 → 4,012 → 3,948 (-1.6%) | 30 → 0 → 49 → 53 → 32 → 18 (-43.8%) |

### Analyze plans page (`/kleen/mockup/analyze/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 (+0.0%) | 22 → 12 → 11 → 11 → 6 → 6 (0.0%) | 211 → 73 → 173 → 113 → 139 → 86 (-38.1%) | 212 → 89 → 175 → 115 → 142 → 88 (-38.0%) | 816 → 720 → 784 → 724 → 760 → 700 (-7.9%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 (+0.0%) | 22 → 12 → 11 → 11 → 6 → 6 (0.0%) | 3,488 → 1,983 → 1,807 → 1,833 → 1,622 → 1,626 (+0.2%) | 11,301 → 3,854 → 2,356 → 2,260 → 2,003 → 2,004 (+0.0%) | 3,200 → 2,036 → 1,808 → 1,824 → 1,916 → 1,896 (-1.0%) | 57 → 33 → 47 → 31 → 28 → 20 (-28.6%) |
| 360 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 (+0.0%) | 22 → 12 → 11 → 11 → 6 → 6 (0.0%) | 110 → 158 → 154 → 112 → 113 → 79 (-30.1%) | 112 → 206 → 156 → 113 → 116 → 83 (-28.4%) | 736 → 768 → 760 → 720 → 724 → 692 (-4.4%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 (+0.0%) | 22 → 12 → 11 → 11 → 6 → 6 (0.0%) | 3,437 → 1,983 → 1,815 → 1,834 → 1,641 → 1,625 (-1.0%) | 11,319 → 3,853 → 2,244 → 2,265 → 2,022 → 2,008 (-0.7%) | 3,164 → 2,040 → 1,804 → 1,808 → 1,952 → 1,876 (-3.9%) | 40 → 14 → 14 → 25 → 19 → 12 (-36.8%) |

### Kleen Chat (`/kleen/mockup/chat/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 (+0.2%) | 18 → 8 → 7 → 7 → 6 → 6 (0.0%) | 112 → 70 → 152 → 142 → 126 → 69 (-45.2%) | 114 → 83 → 223 → 207 → 207 → 73 (-64.7%) | 704 → 660 → 728 → 712 → 704 → 644 (-8.5%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 (+0.2%) | 18 → 8 → 7 → 7 → 6 → 6 (0.0%) | 4,328 → 1,482 → 1,391 → 1,406 → 1,305 → 1,309 (+0.3%) | 11,323 → 3,131 → 2,237 → 2,228 → 1,981 → 1,981 (0.0%) | 3,356 → 2,060 → 1,700 → 1,792 → 1,876 → 1,888 (+0.6%) | 48 → 17 → 24 → 18 → 26 → 19 (-26.9%) |
| 360 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 (+0.2%) | 18 → 8 → 7 → 7 → 6 → 6 (0.0%) | 118 → 158 → 112 → 67 → 58 → 72 (+24.1%) | 119 → 239 → 129 → 76 → 65 → 82 (+26.2%) | 704 → 732 → 700 → 640 → 636 → 652 (+2.5%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 (+0.2%) | 18 → 8 → 7 → 7 → 6 → 6 (0.0%) | 4,326 → 1,411 → 1,376 → 1,396 → 1,302 → 1,302 (0.0%) | 11,301 → 3,125 → 2,220 → 2,217 → 1,979 → 1,987 (+0.4%) | 3,264 → 1,968 → 1,704 → 1,772 → 1,880 → 1,860 (-1.1%) | 48 → 7 → 12 → 13 → 41 → 13 (-68.3%) |

### Public ledger (`/kleen/ledger/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 (-0.0%) | 15 → 9 → 7 → 7 → 6 → 6 (0.0%) | 175 → 72 → 318 → 191 → 231 → 79 (-65.8%) | 198 → 93 → 335 → 207 → 244 → 96 (-60.7%) | 812 → 720 → 708 → 708 → 776 → 752 (-3.1%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 (-0.0%) | 15 → 9 → 7 → 7 → 6 → 6 (0.0%) | 3,666 → 2,803 → 2,424 → 1,810 → 1,611 → 1,796 (+11.5%) | 12,117 → 3,771 → 2,437 → 2,214 → 1,979 → 1,981 (+0.1%) | 3,216 → 2,108 → 1,792 → 1,956 → 1,908 → 1,916 (+0.4%) | 88 → 64 → 133 → 95 → 148 → 105 (-29.1%) |
| 360 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 (-0.0%) | 15 → 9 → 7 → 7 → 6 → 6 (0.0%) | 104 → 270 → 248 → 243 → 68 → 78 (+14.7%) | 127 → 344 → 265 → 255 → 138 → 94 (-31.9%) | 92 → 156 → 104 → 160 → 808 → 64 (-92.1%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 (-0.0%) | 15 → 9 → 7 → 7 → 6 → 6 (0.0%) | 3,717 → 2,900 → 2,334 → 1,936 → 1,777 → 1,725 (-2.9%) | 12,140 → 3,747 → 2,412 → 2,196 → 1,991 → 2,004 (+0.7%) | 1,928 → 684 → 672 → 684 → 716 → 716 (0.0%) | 83 → 36 → 67 → 75 → 132 → 64 (-51.5%) |

### API (`/kleen/mockup/developers/api/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 (+0.5%) | 19 → 8 → 7 → 7 → 7 → 7 (0.0%) | 202 → 68 → 130 → 229 → 249 → 63 (-74.7%) | 204 → 71 → 191 → 230 → 267 → 64 (-76.0%) | 844 → 728 → 224 → 828 → 940 → 736 (-21.7%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 (+0.5%) | 19 → 8 → 7 → 7 → 7 → 7 (0.0%) | 3,531 → 2,191 → 2,000 → 1,998 → 1,980 → 1,997 (+0.9%) | 10,627 → 3,198 → 2,592 → 2,597 → 2,578 → 2,595 (+0.7%) | 3,312 → 2,084 → 2,076 → 2,060 → 2,080 → 2,084 (+0.2%) | 15 → 0 → 0 → 1 → 0 → 10 (+10 ms) |
| 360 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 (+0.5%) | 19 → 8 → 7 → 7 → 7 → 7 (0.0%) | 104 → 303 → 147 → 215 → 129 → 58 (-55.0%) | 106 → 305 → 205 → 228 → 131 → 61 (-53.4%) | 772 → 956 → 252 → 252 → 720 → 720 (0.0%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 (+0.5%) | 19 → 8 → 7 → 7 → 7 → 7 (0.0%) | 3,511 → 2,214 → 1,982 → 1,974 → 1,983 → 1,987 (+0.2%) | 10,651 → 3,197 → 2,580 → 2,576 → 2,553 → 2,583 (+1.2%) | 3,304 → 2,080 → 2,028 → 2,052 → 2,052 → 2,040 (-0.6%) | 10 → 0 → 0 → 13 → 0 → 0 (0%) |

### SDK (`/kleen/mockup/developers/sdk/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 (+0.5%) | 19 → 8 → 7 → 7 → 7 → 7 (0.0%) | 139 → 288 → 142 → 151 → 146 → 57 (-61.0%) | 140 → 288 → 143 → 152 → 147 → 58 (-60.5%) | 804 → 928 → 808 → 840 → 808 → 724 (-10.4%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 (+0.5%) | 19 → 8 → 7 → 7 → 7 → 7 (0.0%) | 3,446 → 2,176 → 1,995 → 1,953 → 2,004 → 2,006 (+0.1%) | 10,633 → 3,182 → 2,593 → 2,578 → 2,596 → 2,601 (+0.2%) | 3,240 → 2,088 → 2,060 → 1,996 → 2,088 → 2,096 (+0.4%) | 18 → 0 → 0 → 0 → 8 → 9 (+12.5%) |
| 360 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 (+0.5%) | 19 → 8 → 7 → 7 → 7 → 7 (0.0%) | 106 → 224 → 56 → 131 → 67 → 56 (-16.4%) | 107 → 224 → 57 → 132 → 68 → 57 (-16.2%) | 748 → 832 → 724 → 164 → 728 → 736 (+1.1%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 (+0.5%) | 19 → 8 → 7 → 7 → 7 → 7 (0.0%) | 3,530 → 2,173 → 1,974 → 1,983 → 1,983 → 1,989 (+0.3%) | 10,623 → 3,153 → 2,596 → 2,579 → 2,580 → 2,583 (+0.1%) | 3,336 → 2,108 → 2,032 → 2,040 → 2,044 → 2,056 (+0.6%) | 25 → 0 → 0 → 0 → 3 → 0 (-100.0%) |

### Data centers (`/kleen/mockup/carbon/data-centers/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 (0.0%) | 11 → 8 → 6 → 6 → 5 → 5 (0.0%) | 123 → 51 → 56 → 127 → 142 → 44 (-69.0%) | 124 → 52 → 56 → 127 → 143 → 45 (-68.5%) | 748 → 92 → 692 → 760 → 768 → 112 (-85.4%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 (0.0%) | 11 → 8 → 6 → 6 → 5 → 5 (0.0%) | 2,376 → 1,398 → 1,343 → 1,329 → 1,240 → 1,230 (-0.8%) | 11,631 → 3,325 → 1,995 → 1,976 → 1,770 → 1,763 (-0.4%) | 3,044 → 2,048 → 1,560 → 1,552 → 1,864 → 1,872 (+0.4%) | 11 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 (0.0%) | 11 → 8 → 6 → 6 → 5 → 5 (0.0%) | 79 → 116 → 60 → 158 → 55 → 48 (-12.7%) | 80 → 257 → 60 → 220 → 55 → 49 (-10.9%) | 120 → 736 → 692 → 268 → 672 → 708 (+5.4%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 (0.0%) | 11 → 8 → 6 → 6 → 5 → 5 (0.0%) | 2,373 → 1,396 → 1,322 → 1,324 → 1,236 → 1,240 (+0.3%) | 11,635 → 3,301 → 2,020 → 2,001 → 1,761 → 1,767 (+0.3%) | 3,028 → 2,044 → 1,592 → 1,584 → 1,840 → 1,848 (+0.4%) | 11 → 0 → 0 → 0 → 21 → 2 (-90.5%) |

### Sources (`/kleen/mockup/carbon/sources/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 (0.0%) | 10 → 7 → 6 → 6 → 5 → 5 (0.0%) | 187 → 117 → 70 → 215 → 184 → 64 (-65.2%) | 187 → 199 → 71 → 215 → 184 → 64 (-65.2%) | 248 → 724 → 708 → 832 → 804 → 688 (-14.4%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 (0.0%) | 10 → 7 → 6 → 6 → 5 → 5 (0.0%) | 2,348 → 1,348 → 1,320 → 1,324 → 1,253 → 1,232 (-1.7%) | 10,102 → 2,902 → 2,020 → 2,003 → 1,764 → 1,762 (-0.1%) | 2,964 → 1,968 → 1,608 → 1,600 → 1,908 → 1,884 (-1.3%) | 33 → 13 → 18 → 44 → 17 → 16 (-5.9%) |
| 360 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 (0.0%) | 10 → 7 → 6 → 6 → 5 → 5 (0.0%) | 93 → 182 → 64 → 107 → 77 → 52 (-32.5%) | 93 → 182 → 65 → 108 → 82 → 52 (-36.6%) | 764 → 852 → 724 → 772 → 740 → 716 (-3.2%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 (0.0%) | 10 → 7 → 6 → 6 → 5 → 5 (0.0%) | 2,416 → 1,344 → 1,315 → 1,323 → 1,227 → 1,234 (+0.6%) | 10,093 → 2,865 → 2,020 → 2,001 → 1,738 → 1,772 (+2.0%) | 3,084 → 1,992 → 1,620 → 1,628 → 1,864 → 1,932 (+3.6%) | 55 → 17 → 32 → 21 → 19 → 50 (+163.2%) |

### Carbon credits (`/kleen/mockup/carbon/credits/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 (+0.7%) | 24 → 13 → 11 → 11 → 6 → 6 (0.0%) | 223 → 73 → 87 → 163 → 80 → 71 (-11.3%) | 225 → 133 → 90 → 166 → 121 → 73 (-39.7%) | 832 → 692 → 692 → 784 → 180 → 688 (+282.2%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 (+0.7%) | 24 → 13 → 11 → 11 → 6 → 6 (0.0%) | 3,779 → 2,459 → 1,985 → 1,958 → 1,757 → 1,773 (+0.9%) | 12,881 → 4,332 → 2,308 → 2,291 → 2,047 → 2,051 (+0.2%) | 3,324 → 2,084 → 1,796 → 1,752 → 1,904 → 1,892 (-0.6%) | 29 → 0 → 9 → 0 → 8 → 1 (-87.5%) |
| 360 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 (+0.7%) | 24 → 13 → 11 → 11 → 6 → 6 (0.0%) | 116 → 192 → 81 → 248 → 159 → 67 (-57.9%) | 131 → 342 → 82 → 250 → 161 → 69 (-57.1%) | 808 → 808 → 760 → 900 → 812 → 728 (-10.3%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 (+0.7%) | 24 → 13 → 11 → 11 → 6 → 6 (0.0%) | 3,701 → 2,434 → 1,984 → 1,961 → 1,786 → 1,772 (-0.8%) | 12,888 → 4,332 → 2,308 → 2,290 → 2,070 → 2,054 (-0.8%) | 3,332 → 2,116 → 1,816 → 1,752 → 2,008 → 1,972 (-1.8%) | 35 → 0 → 8 → 6 → 0 → 0 (0%) |

### Contact (`/kleen/contact/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 (+0.8%) | 19 → 8 → 7 → 7 → 6 → 6 (0.0%) | 124 → 51 → 148 → 104 → 161 → 54 (-66.5%) | 126 → 76 → 150 → 106 → 163 → 56 (-65.6%) | 752 → 104 → 776 → 720 → 784 → 676 (-13.8%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 (+0.8%) | 19 → 8 → 7 → 7 → 6 → 6 (0.0%) | 3,446 → 2,205 → 1,937 → 1,917 → 1,698 → 1,714 (+0.9%) | 10,628 → 3,158 → 2,309 → 2,268 → 2,024 → 2,023 (-0.0%) | 3,232 → 2,008 → 1,804 → 1,752 → 1,896 → 1,912 (+0.8%) | 7 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 (+0.8%) | 19 → 8 → 7 → 7 → 6 → 6 (0.0%) | 116 → 89 → 60 → 169 → 62 → 53 (-14.5%) | 118 → 90 → 61 → 171 → 63 → 55 (-12.7%) | 780 → 740 → 720 → 836 → 724 → 712 (-1.7%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 (+0.8%) | 19 → 8 → 7 → 7 → 6 → 6 (0.0%) | 3,472 → 2,203 → 1,931 → 1,911 → 1,697 → 1,703 (+0.4%) | 10,633 → 3,180 → 2,308 → 2,291 → 2,006 → 2,031 (+1.2%) | 3,280 → 2,056 → 1,792 → 1,748 → 1,956 → 1,972 (+0.8%) | 26 → 0 → 0 → 0 → 0 → 0 (0%) |

### Legal (Terms) (`/kleen/terms/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 (0.0%) | 10 → 7 → 6 → 6 → 5 → 5 (0.0%) | 97 → 47 → 41 → 142 → 129 → 54 (-58.1%) | 98 → 47 → 41 → 143 → 129 → 54 (-58.1%) | 144 → 64 → 64 → 156 → 140 → 72 (-48.6%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 (0.0%) | 10 → 7 → 6 → 6 → 5 → 5 (0.0%) | 2,346 → 1,346 → 1,336 → 1,327 → 1,231 → 1,231 (0.0%) | 10,101 → 2,897 → 2,019 → 2,005 → 1,766 → 1,788 (+1.2%) | 1,736 → 652 → 680 → 660 → 680 → 696 (+2.4%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 (0.0%) | 10 → 7 → 6 → 6 → 5 → 5 (0.0%) | 64 → 137 → 56 → 131 → 41 → 56 (+36.6%) | 66 → 138 → 56 → 132 → 41 → 57 (+39.0%) | 88 → 164 → 68 → 140 → 56 → 72 (+28.6%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 (0.0%) | 10 → 7 → 6 → 6 → 5 → 5 (0.0%) | 2,325 → 1,346 → 1,338 → 1,275 → 1,234 → 1,229 (-0.4%) | 10,101 → 2,893 → 1,997 → 2,005 → 1,787 → 1,793 (+0.3%) | 1,740 → 648 → 676 → 652 → 668 → 660 (-1.2%) | 0 → 0 → 0 → 0 → 0 → 0 (0%) |

## Pass 5 at a glance

| Page | Bytes pass 4 → pass 5 | Change | Requests pass 4 → pass 5 | Slow 3G load 1440 pass 4 → pass 5 | Slow 3G load 360 pass 4 → pass 5 |
|---|---|---|---|---|---|
| Landing page | 81,073 → 81,110 | +37 B | 7 → 7 | 2,004 → 1,978 (-1.3%) | 1,978 → 2,004 (+1.3%) |
| Analyze app | 136,858 → 136,975 | +117 B | 13 → 13 | 3,053 → 3,073 (+0.7%) | 3,070 → 3,031 (-1.3%) |
| Analyze plans page | 79,739 → 79,776 | +37 B | 6 → 6 | 2,003 → 2,004 (+0.0%) | 2,022 → 2,008 (-0.7%) |
| Kleen Chat | 80,097 → 80,238 | +141 B | 6 → 6 | 1,981 → 1,981 (0.0%) | 1,979 → 1,987 (+0.4%) |
| Public ledger | 75,653 → 75,645 | −8 B | 6 → 6 | 1,979 → 1,981 (+0.1%) | 1,991 → 2,004 (+0.7%) |
| API | 111,066 → 111,606 | +540 B | 7 → 7 | 2,578 → 2,595 (+0.7%) | 2,553 → 2,583 (+1.2%) |
| SDK | 110,389 → 110,892 | +503 B | 7 → 7 | 2,596 → 2,601 (+0.2%) | 2,580 → 2,583 (+0.1%) |
| Data centers | 62,548 → 62,548 | 0 B | 5 → 5 | 1,770 → 1,763 (-0.4%) | 1,761 → 1,767 (+0.3%) |
| Sources | 69,983 → 69,983 | 0 B | 5 → 5 | 1,764 → 1,762 (-0.1%) | 1,738 → 1,772 (+2.0%) |
| Carbon credits | 80,199 → 80,738 | +539 B | 6 → 6 | 2,047 → 2,051 (+0.2%) | 2,070 → 2,054 (-0.8%) |
| Contact | 78,743 → 79,340 | +597 B | 6 → 6 | 2,024 → 2,023 (-0.0%) | 2,006 → 2,031 (+1.2%) |
| Legal (Terms) | 64,000 → 64,000 | 0 B | 5 → 5 | 1,766 → 1,788 (+1.2%) | 1,787 → 1,793 (+0.3%) |

Pass 5 is a bug-fix pass, not a weight pass, so transferred bytes move only where code changed: Landing page +37 B, Analyze app +117 B, Analyze plans page +37 B, Kleen Chat +141 B, Public ledger −8 B, API +540 B, SDK +503 B, Carbon credits +539 B, Contact +597 B. Data centers, Sources and Terms are unchanged in bytes and requests. No page changes its request count. The byte changes come from the fixes below: the shared `live-tools` bundle grows for the contact form inline errors and the card expiry and checkout validation (+539 B on Carbon credits, +597 B on Contact, +540 B on API, +503 B on SDK); the Chat scripts and styles grow for the signed-in reply stream fix, composer focus ring and wrapped labels (+141 B on Chat marketing); the app bundle grows for the shared card validation (+117 B on the Analyze app); and the shared marketing CSS bundle adds the inline error style and the Chat input focus rule (+37 B on Landing and Analyze plans). The public ledger loses 8 B because the visible receipt reference IDs drop the old `DEMO-` prefix. Slow 3G load times stay within the previous run's variance range on every page (largest upward change: Sources +34 ms at 360; largest drop: Analyze app −39 ms at 360); no speedup is claimed.

## What changed in pass 5

### 1. Signed-in Chat reply stream could freeze the page

The tiny markdown renderer in the Chat app looped forever when a streamed reply contained a table row starting with `|` before its separator row had arrived. The paragraph branch excluded lines that start with `|` but did not advance the index when the table branch did not match, so a starter prompt such as "Estimate a request" froze the tab during the table part of the scripted reply. Added a fallback that renders a lone table-like line as a paragraph and advances the index. Checked live at 1440: the starter reply streams with the table, finishes with "Reply complete", shows no `Stopped` text and logs no page errors.

### 2. Clipped text in the signed-in Chat app

Replaced single-line ellipsis rules with wrapping on the tool title and meta rows, the sidebar chat and project titles, the account name and subline, and the account popover name. Shortened and wrapped the plus-menu row hints. Checked at 320, 360, 390 and 1440 in dark and light: the overflow and clipped-text audit reports no clipped text, no horizontal page overflow, and the 320 Projects panel and long project or account names wrap without loss.

### 3. Signed-in Chat composer focus ring

The composer textarea removed its own focus outline and the composer wrapper only changed border colour, so keyboard focus had no visible ring. Added `.composer:has(.composer-input:focus-visible)` with a 2px accent outline and 2px offset. Checked live at 1440: the focused composer computes a solid 2px accent outline.

### 4. Escape closed the sidebar before an open popover

On narrow screens, pressing Escape in the sidebar search or account popover closed the whole drawer first and left the popover visible. Escape now closes the active picker or popover first (returning focus to its trigger) and a second Escape closes the drawer. Checked locally at 320: search Escape hides the search results, keeps the drawer open and focuses `#side-search`; a second Escape closes the drawer and focuses `#nav-open`. The account popover closes and returns focus to `#chat-account-chip`.

### 5. Signed-out Chat keyboard menus

The plus and @ menus had no arrow-key or Escape handling, Enter on @ moved focus straight to the input, and typing @ left the mention menu unreachable by keyboard. The options list now includes the plus and mention buttons; Enter opens each menu and focuses its first item; arrow keys move; Escape closes and returns focus to the trigger; typing @ then arrow keys moves into the menu and Enter inserts the mention. Checked live at 390: plus Enter focuses "Add file brief.md", Escape closes and returns to `#chat-plus-btn`; typing `hello @` then ArrowDown focuses "@Launch plan" and Enter inserts it; the Chat input computes a 2px accent focus outline.

### 6. Contact form errors now show inline

The contact form showed every error only in the result paragraph at the bottom and did not mark the field. Added per-field error paragraphs next to Name, Email and Message, linked with `aria-describedby`, shown with `aria-invalid="true"` and focus on the first invalid field, and cleared as the user types. The message stays in the field on error and success still saves to Inbox. Checked live at 390: submit with a name and no email focuses `#c-email`, shows "Enter a valid email address." directly under Email, keeps the name, and leaves the top result empty.

### 7. Credit test checkout rejected no past expiry and did not focus the invalid field

`validateCard` accepted an expiry such as `01/20` even though the hint asks for a future date. Added an expiry check against the current month and year, returned the field name from a new `validateCardDetails` helper, and made the credits page show the error inline, mark the field `aria-invalid`, focus it, and clear the error on input. Invalid tonnes also set `aria-invalid` and point to the result text. Checked live at 390: a `01/20` card focuses `#cr-co-exp`, shows "Enter a future expiry date as MM/YY.", marks it invalid and creates no receipt; a fixed expiry still creates test receipt KL-1001.

### 8. Live-product copy and ledger reference IDs

Removed the words "placeholder" from the DPA scope and from the Enterprise and Government feature rows, and moved the DPA date to 25 December 2026. Replaced "demo data" and "fuller demo reply" in the Chat app with "sample data" and "fuller scripted reply". The ledger generator now strips the old `DEMO-` prefix from payment receipt reference IDs, so the public ledger shows `RCPT-1038` and the other five references without changing any row, total or count. A visible-text scan of every built page outside the preserved `/mockups/` folder returns zero hits for "demo", "placeholder", "coming soon" or "mockup". Checked live: the DPA and plan pages show the new wording, the ledger page has no `DEMO-` text, and the six `RCPT-` references remain.

### 9. Live screenshot comparison against pass 4

All 48 pass 5 screenshots were re-taken live from https://amos-donn.github.io/kleen/ in Chromium: 12 pages × dark/light × 1440 x 900 and 360 x 800 (the Analyze plans 360 shots use 360 x 822 to match the pass 4 baseline), with `reducedMotion: 'reduce'`, animations and transitions disabled, fonts settled and the same stepped scroll-reveal pass. They are in `perf/shots5/after`; pass 4 is `perf/shots4/after`; the summary is `perf/shots5/summary.json`.

- **All 48 shots keep the same dimensions as pass 4.**
- **46 shots are pixel-identical (0.0000% of pixels above 8/255).**
- **2 shots differ:** `ledger-1440-dark.png` 0.0606% (3,559 pixels) and `ledger-1440-light.png` 0.0595% (3,492 pixels). The differences sit in the reference column (x 1090–1194, y 2983–3457 in the dark shot) and are the `RCPT-` reference IDs replacing `DEMO-RCPT-`. The two 360 ledger shots are pixel-identical.
- No layout break, border, gradient or spacing regression was introduced.

### 10. Live checks and browser verification

Run against https://amos-donn.github.io/kleen with no arguments after the final pass 5 deployment:

- `node check-product.mjs`: 8 passed, 0 failed.
- `node check-sources.mjs`: OK — 78 source rows, 78 ids resolved from live pages and payloads (648 API payloads, 2 export payloads).
- `node check-ledger.mjs`: OK — 41 checks passed; all sums, counts and buckets reconcile within 0.0001 kg; the live page keeps the local-data disclosure out of public totals.
- **Live browser checks:** the signed-in Chat starter reply completes with a table and no errors; the composer focus ring is visible; the signed-out Chat plus and @ menus open with Enter, move with arrows and close with Escape returning focus; typing @ selects a mention with ArrowDown and Enter; the contact form shows an inline email error, keeps the name and clears the error on input; the credits checkout rejects a past expiry, focuses the expiry field and keeps the receipt hidden; the ledger shows no `DEMO-` text and still reports "Totals match the rows."; the DPA date and scope wording are live.
- **Local and live layout audits:** all changed public pages pass at 320, 360, 390 and 1440 in dark and light with no horizontal overflow, clipped text or button border or outline violations; the Chat app passes with no clipped text at 320, 360, 390 and 1440; the sign-in page, pricing redirects, 404 page and preserved `/mockups/` tree are unchanged (remote `docs/mockups` tree hashes match before and after the deploy).

### 11. Still heavy and open

- **Fonts remain the largest transfer on marketing pages:** 40,488 B in one response; app/ledger/Terms 41,308 B; API/SDK 71,800 B. The marketing Inter cut saves 820 B; JetBrains Mono removal saves 13,024 B on non-code pages. No font changes were made in pass 5.
- **Analyze app is 136,975 B and 13 requests** (pass 4: 136,858 B). Boot is the app entry plus lazy chunks, one 41,308 B font and the 22,690 B area-profile JSON. Slow 3G load is 3,073 ms at 1440 and 3,031 ms at 360 (LCP 4,024 / 3,948 ms under CPU throttle 4).
- **API and SDK are 111,606 B and 110,892 B, 7 requests** (pass 4: 111,066 B and 110,389 B). Fonts are 71,800 B and the shared `live-tools` bundle grew for the contact inline errors and card validation fixes.
- **Analyze plans 79,776 B and Carbon credits 80,738 B at boot**, 6 requests. Their 33,389 B of engine JSON is still deferred until the calculator is scrolled into view.
- **Optional weight trims were not taken in pass 5.** The remaining weight on the Analyze app and the API/SDK pages sits in the shared font files and the shared `live-tools` bundle; no safe change was found that would trim them without changing behaviour. Pass 5 slightly increases those pages because of the bug fixes.
- **Screenshot difference is expected copy, not layout breakage:** only the ledger receipt reference column changed in the two 1440 shots; all other shots are pixel-identical.
- **GitHub Pages header limit:** all files stay at `cache-control: max-age=600` with ETag/Last-Modified; hashed filenames and `?v=` queries make changes safe, but the 10-minute host cache cannot be lengthened. A custom proxy/Cloudflare Worker for immutable headers is still not deployed (no token).
