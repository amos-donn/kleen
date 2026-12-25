# Kleen performance pass 6

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (served under `/kleen/`). This is the sixth performance pass. It records the cold-cache **Before** numbers (before pass 1), **Pass 1**, **Pass 2**, **Pass 3**, **Pass 4**, **Pass 5** and **Pass 6** (this build) for the same 12 pages with the same method, then documents the pass 6 polish work: the 404 page, share previews, favicon set, sitemap, robots.txt, canonical links, live crawl fixes, shared footer and the live checks. Weight trims were skipped in this pass, as requested.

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
- Pass 6 was measured on the live site after deployment of the final pass 6 build with the same script and settings as passes 1–5. Byte and request totals are identical across the four runs (normal/slow, 1440/360) of each page. Timing values come from one run per mode and have normal cold-fetch variance; compare the slow 3G rows more closely than single normal-load differences.

## Before, pass 1, pass 2, pass 3, pass 4, pass 5 and pass 6 by page

Each cell is `before → pass 1 → pass 2 → pass 3 → pass 4 → pass 5 → pass 6 (pass 5 to pass 6 change)`. Bytes are transferred bytes on the wire; times are ms.

### Landing page (`/kleen/mockup/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 → 82,161 (+1.3%) | 20 → 10 → 8 → 8 → 7 → 7 → 8 (+14.3%) | 229 → 72 → 240 → 268 → 258 → 71 → 60 (-15.5%) | 231 → 73 → 244 → 269 → 263 → 73 → 104 (+42.5%) | 228 → 92 → 268 → 308 → 260 → 108 → 156 (+44.4%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 → 82,161 (+1.3%) | 20 → 10 → 8 → 8 → 7 → 7 → 8 (+14.3%) | 3,690 → 1,992 → 1,834 → 1,843 → 1,638 → 1,628 → 1,625 (-0.2%) | 12,139 → 3,614 → 2,258 → 2,259 → 2,004 → 1,978 → 2,001 (+1.2%) | 1,876 → 704 → 760 → 736 → 712 → 736 → 712 (-3.3%) | 35 → 9 → 10 → 13 → 15 → 30 → 3 (-90.0%) |
| 360 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 → 82,161 (+1.3%) | 20 → 10 → 8 → 8 → 7 → 7 → 8 (+14.3%) | 124 → 184 → 345 → 180 → 97 → 68 → 63 (-7.4%) | 125 → 309 → 347 → 182 → 98 → 69 → 65 (-5.8%) | 672 → 336 → 844 → 672 → 656 → 620 → 632 (+1.9%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 → 82,161 (+1.3%) | 20 → 10 → 8 → 8 → 7 → 7 → 8 (+14.3%) | 3,669 → 1,989 → 1,796 → 1,822 → 1,629 → 1,637 → 1,646 (+0.5%) | 12,162 → 3,613 → 2,221 → 2,241 → 1,978 → 2,004 → 2,019 (+0.7%) | 3,144 → 1,972 → 1,784 → 1,812 → 1,888 → 1,852 → 1,848 (-0.2%) | 30 → 0 → 7 → 18 → 11 → 5 → 2 (-60.0%) |

### Analyze app (`/kleen/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 → 138,463 (+1.1%) | 38 → 16 → 10 → 14 → 13 → 13 → 14 (+7.7%) | 151 → 47 → 251 → 323 → 64 → 60 → 173 (+188.3%) | 152 → 48 → 252 → 324 → 65 → 63 → 174 (+176.2%) | 260 → 120 → 400 → 508 → 156 → 128 → 232 (+81.3%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 → 138,463 (+1.1%) | 38 → 16 → 10 → 14 → 13 → 13 → 14 (+7.7%) | 7,500 → 4,518 → 4,029 → 3,180 → 3,047 → 3,069 → 3,045 (-0.8%) | 12,370 → 4,523 → 4,035 → 3,184 → 3,053 → 3,073 → 3,051 (-0.7%) | 9,920 → 660 → 5,324 → 4,124 → 3,996 → 4,024 → 3,996 (-0.7%) | 13 → 0 → 36 → 22 → 34 → 38 → 17 (-55.3%) |
| 360 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 → 138,463 (+1.1%) | 38 → 16 → 10 → 14 → 13 → 13 → 14 (+7.7%) | 96 → 278 → 179 → 266 → 147 → 58 → 61 (+5.2%) | 97 → 279 → 180 → 267 → 149 → 59 → 63 (+6.8%) | 156 → 540 → 356 → 356 → 292 → 112 → 108 (-3.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,805 → 278,703 → 243,716 → 149,544 → 136,858 → 136,975 → 138,463 (+1.1%) | 38 → 14 → 10 → 14 → 13 → 13 → 14 (+7.7%) | 7,481 → 4,492 → 4,035 → 3,189 → 3,065 → 3,026 → 3,039 (+0.4%) | 12,405 → 4,497 → 4,040 → 3,194 → 3,070 → 3,031 → 3,040 (+0.3%) | 9,912 → 668 → 5,352 → 4,160 → 4,012 → 3,948 → 4,000 (+1.3%) | 30 → 0 → 49 → 53 → 32 → 18 → 26 (+44.4%) |

### Analyze plans page (`/kleen/mockup/analyze/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 → 80,880 (+1.4%) | 22 → 12 → 11 → 11 → 6 → 6 → 7 (+16.7%) | 211 → 73 → 173 → 113 → 139 → 86 → 65 (-24.4%) | 212 → 89 → 175 → 115 → 142 → 88 → 68 (-22.7%) | 816 → 720 → 784 → 724 → 760 → 700 → 672 (-4.0%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 → 80,880 (+1.4%) | 22 → 12 → 11 → 11 → 6 → 6 → 7 (+16.7%) | 3,488 → 1,983 → 1,807 → 1,833 → 1,622 → 1,626 → 1,622 (-0.2%) | 11,301 → 3,854 → 2,356 → 2,260 → 2,003 → 2,004 → 2,003 (-0.0%) | 3,200 → 2,036 → 1,808 → 1,824 → 1,916 → 1,896 → 1,904 (+0.4%) | 57 → 33 → 47 → 31 → 28 → 20 → 18 (-10.0%) |
| 360 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 → 80,880 (+1.4%) | 22 → 12 → 11 → 11 → 6 → 6 → 7 (+16.7%) | 110 → 158 → 154 → 112 → 113 → 79 → 66 (-16.5%) | 112 → 206 → 156 → 113 → 116 → 83 → 146 (+75.9%) | 736 → 768 → 760 → 720 → 724 → 692 → 160 (-76.9%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 → 80,880 (+1.4%) | 22 → 12 → 11 → 11 → 6 → 6 → 7 (+16.7%) | 3,437 → 1,983 → 1,815 → 1,834 → 1,641 → 1,625 → 1,635 (+0.6%) | 11,319 → 3,853 → 2,244 → 2,265 → 2,022 → 2,008 → 2,017 (+0.4%) | 3,164 → 2,040 → 1,804 → 1,808 → 1,952 → 1,876 → 1,912 (+1.9%) | 40 → 14 → 14 → 25 → 19 → 12 → 19 (+58.3%) |

### Kleen Chat (`/kleen/mockup/chat/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 → 81,407 (+1.5%) | 18 → 8 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 112 → 70 → 152 → 142 → 126 → 69 → 61 (-11.6%) | 114 → 83 → 223 → 207 → 207 → 73 → 70 (-4.1%) | 704 → 660 → 728 → 712 → 704 → 644 → 640 (-0.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 → 81,407 (+1.5%) | 18 → 8 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 4,328 → 1,482 → 1,391 → 1,406 → 1,305 → 1,309 → 1,294 (-1.1%) | 11,323 → 3,131 → 2,237 → 2,228 → 1,981 → 1,981 → 1,976 (-0.3%) | 3,356 → 2,060 → 1,700 → 1,792 → 1,876 → 1,888 → 1,864 (-1.3%) | 48 → 17 → 24 → 18 → 26 → 19 → 20 (+5.3%) |
| 360 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 → 81,407 (+1.5%) | 18 → 8 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 118 → 158 → 112 → 67 → 58 → 72 → 72 (0.0%) | 119 → 239 → 129 → 76 → 65 → 82 → 75 (-8.5%) | 704 → 732 → 700 → 640 → 636 → 652 → 636 (-2.5%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 → 81,407 (+1.5%) | 18 → 8 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 4,326 → 1,411 → 1,376 → 1,396 → 1,302 → 1,302 → 1,314 (+0.9%) | 11,301 → 3,125 → 2,220 → 2,217 → 1,979 → 1,987 → 1,995 (+0.4%) | 3,264 → 1,968 → 1,704 → 1,772 → 1,880 → 1,860 → 1,884 (+1.3%) | 48 → 7 → 12 → 13 → 41 → 13 → 41 (+215.4%) |

### Public ledger (`/kleen/ledger/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 → 76,765 (+1.5%) | 15 → 9 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 175 → 72 → 318 → 191 → 231 → 79 → 66 (-16.5%) | 198 → 93 → 335 → 207 → 244 → 96 → 82 (-14.6%) | 812 → 720 → 708 → 708 → 776 → 752 → 708 (-5.9%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 → 76,765 (+1.5%) | 15 → 9 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 3,666 → 2,803 → 2,424 → 1,810 → 1,611 → 1,796 → 1,696 (-5.6%) | 12,117 → 3,771 → 2,437 → 2,214 → 1,979 → 1,981 → 2,006 (+1.3%) | 3,216 → 2,108 → 1,792 → 1,956 → 1,908 → 1,916 → 1,984 (+3.5%) | 88 → 64 → 133 → 95 → 148 → 105 → 72 (-31.4%) |
| 360 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 → 76,765 (+1.5%) | 15 → 9 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 104 → 270 → 248 → 243 → 68 → 78 → 90 (+15.4%) | 127 → 344 → 265 → 255 → 138 → 94 → 91 (-3.2%) | 92 → 156 → 104 → 160 → 808 → 64 → 764 (+1093.8%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 → 76,765 (+1.5%) | 15 → 9 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 3,717 → 2,900 → 2,334 → 1,936 → 1,777 → 1,725 → 1,710 (-0.9%) | 12,140 → 3,747 → 2,412 → 2,196 → 1,991 → 2,004 → 2,022 (+0.9%) | 1,928 → 684 → 672 → 684 → 716 → 716 → 728 (+1.7%) | 83 → 36 → 67 → 75 → 132 → 64 → 60 (-6.3%) |

### API (`/kleen/mockup/developers/api/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 → 112,688 (+1.0%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 (+14.3%) | 202 → 68 → 130 → 229 → 249 → 63 → 68 (+7.9%) | 204 → 71 → 191 → 230 → 267 → 64 → 69 (+7.8%) | 844 → 728 → 224 → 828 → 940 → 736 → 728 (-1.1%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 → 112,688 (+1.0%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 (+14.3%) | 3,531 → 2,191 → 2,000 → 1,998 → 1,980 → 1,997 → 1,957 (-2.0%) | 10,627 → 3,198 → 2,592 → 2,597 → 2,578 → 2,595 → 2,577 (-0.7%) | 3,312 → 2,084 → 2,076 → 2,060 → 2,080 → 2,084 → 2,016 (-3.3%) | 15 → 0 → 0 → 1 → 0 → 10 → 0 (-100.0%) |
| 360 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 → 112,688 (+1.0%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 (+14.3%) | 104 → 303 → 147 → 215 → 129 → 58 → 77 (+32.8%) | 106 → 305 → 205 → 228 → 131 → 61 → 79 (+29.5%) | 772 → 956 → 252 → 252 → 720 → 720 → 736 (+2.2%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 → 112,688 (+1.0%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 (+14.3%) | 3,511 → 2,214 → 1,982 → 1,974 → 1,983 → 1,987 → 1,974 (-0.7%) | 10,651 → 3,197 → 2,580 → 2,576 → 2,553 → 2,583 → 2,597 (+0.5%) | 3,304 → 2,080 → 2,028 → 2,052 → 2,052 → 2,040 → 2,036 (-0.2%) | 10 → 0 → 0 → 13 → 0 → 0 → 22 (+22 ms) |

### SDK (`/kleen/mockup/developers/sdk/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 → 111,969 (+1.0%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 (+14.3%) | 139 → 288 → 142 → 151 → 146 → 57 → 52 (-8.8%) | 140 → 288 → 143 → 152 → 147 → 58 → 53 (-8.6%) | 804 → 928 → 808 → 840 → 808 → 724 → 720 (-0.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 → 111,969 (+1.0%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 (+14.3%) | 3,446 → 2,176 → 1,995 → 1,953 → 2,004 → 2,006 → 1,983 (-1.1%) | 10,633 → 3,182 → 2,593 → 2,578 → 2,596 → 2,601 → 2,575 (-1.0%) | 3,240 → 2,088 → 2,060 → 1,996 → 2,088 → 2,096 → 2,068 (-1.3%) | 18 → 0 → 0 → 0 → 8 → 9 → 0 (-100.0%) |
| 360 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 → 111,969 (+1.0%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 (+14.3%) | 106 → 224 → 56 → 131 → 67 → 56 → 51 (-8.9%) | 107 → 224 → 57 → 132 → 68 → 57 → 52 (-8.8%) | 748 → 832 → 724 → 164 → 728 → 736 → 716 (-2.7%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 → 111,969 (+1.0%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 (+14.3%) | 3,530 → 2,173 → 1,974 → 1,983 → 1,983 → 1,989 → 2,003 (+0.7%) | 10,623 → 3,153 → 2,596 → 2,579 → 2,580 → 2,583 → 2,596 (+0.5%) | 3,336 → 2,108 → 2,032 → 2,040 → 2,044 → 2,056 → 2,084 (+1.4%) | 25 → 0 → 0 → 0 → 3 → 0 → 0 (0%) |

### Data centers (`/kleen/mockup/carbon/data-centers/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 → 63,579 (+1.6%) | 11 → 8 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 123 → 51 → 56 → 127 → 142 → 44 → 53 (+20.5%) | 124 → 52 → 56 → 127 → 143 → 45 → 54 (+20.0%) | 748 → 92 → 692 → 760 → 768 → 112 → 700 (+525.0%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 → 63,579 (+1.6%) | 11 → 8 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 2,376 → 1,398 → 1,343 → 1,329 → 1,240 → 1,230 → 1,225 (-0.4%) | 11,631 → 3,325 → 1,995 → 1,976 → 1,770 → 1,763 → 1,762 (-0.1%) | 3,044 → 2,048 → 1,560 → 1,552 → 1,864 → 1,872 → 1,840 (-1.7%) | 11 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 → 63,579 (+1.6%) | 11 → 8 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 79 → 116 → 60 → 158 → 55 → 48 → 50 (+4.2%) | 80 → 257 → 60 → 220 → 55 → 49 → 50 (+2.0%) | 120 → 736 → 692 → 268 → 672 → 708 → 680 (-4.0%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 → 63,579 (+1.6%) | 11 → 8 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 2,373 → 1,396 → 1,322 → 1,324 → 1,236 → 1,240 → 1,246 (+0.5%) | 11,635 → 3,301 → 2,020 → 2,001 → 1,761 → 1,767 → 1,780 (+0.7%) | 3,028 → 2,044 → 1,592 → 1,584 → 1,840 → 1,848 → 1,840 (-0.4%) | 11 → 0 → 0 → 0 → 21 → 2 → 0 (-100.0%) |

### Sources (`/kleen/mockup/carbon/sources/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 → 71,014 (+1.5%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 187 → 117 → 70 → 215 → 184 → 64 → 60 (-6.3%) | 187 → 199 → 71 → 215 → 184 → 64 → 61 (-4.7%) | 248 → 724 → 708 → 832 → 804 → 688 → 676 (-1.7%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 → 71,014 (+1.5%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 2,348 → 1,348 → 1,320 → 1,324 → 1,253 → 1,232 → 1,224 (-0.6%) | 10,102 → 2,902 → 2,020 → 2,003 → 1,764 → 1,762 → 1,761 (-0.1%) | 2,964 → 1,968 → 1,608 → 1,600 → 1,908 → 1,884 → 1,900 (+0.8%) | 33 → 13 → 18 → 44 → 17 → 16 → 25 (+56.3%) |
| 360 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 → 71,014 (+1.5%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 93 → 182 → 64 → 107 → 77 → 52 → 80 (+53.8%) | 93 → 182 → 65 → 108 → 82 → 52 → 80 (+53.8%) | 764 → 852 → 724 → 772 → 740 → 716 → 760 (+6.1%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 → 71,014 (+1.5%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 2,416 → 1,344 → 1,315 → 1,323 → 1,227 → 1,234 → 1,243 (+0.7%) | 10,093 → 2,865 → 2,020 → 2,001 → 1,738 → 1,772 → 1,782 (+0.6%) | 3,084 → 1,992 → 1,620 → 1,628 → 1,864 → 1,932 → 1,900 (-1.7%) | 55 → 17 → 32 → 21 → 19 → 50 → 23 (-54.0%) |

### Carbon credits (`/kleen/mockup/carbon/credits/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 → 81,879 (+1.4%) | 24 → 13 → 11 → 11 → 6 → 6 → 7 (+16.7%) | 223 → 73 → 87 → 163 → 80 → 71 → 81 (+14.1%) | 225 → 133 → 90 → 166 → 121 → 73 → 82 (+12.3%) | 832 → 692 → 692 → 784 → 180 → 688 → 684 (-0.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 → 81,879 (+1.4%) | 24 → 13 → 11 → 11 → 6 → 6 → 7 (+16.7%) | 3,779 → 2,459 → 1,985 → 1,958 → 1,757 → 1,773 → 1,764 (-0.5%) | 12,881 → 4,332 → 2,308 → 2,291 → 2,047 → 2,051 → 2,052 (+0.0%) | 3,324 → 2,084 → 1,796 → 1,752 → 1,904 → 1,892 → 1,904 (+0.6%) | 29 → 0 → 9 → 0 → 8 → 1 → 13 (+1200.0%) |
| 360 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 → 81,879 (+1.4%) | 24 → 13 → 11 → 11 → 6 → 6 → 7 (+16.7%) | 116 → 192 → 81 → 248 → 159 → 67 → 73 (+9.0%) | 131 → 342 → 82 → 250 → 161 → 69 → 79 (+14.5%) | 808 → 808 → 760 → 900 → 812 → 728 → 740 (+1.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 → 81,879 (+1.4%) | 24 → 13 → 11 → 11 → 6 → 6 → 7 (+16.7%) | 3,701 → 2,434 → 1,984 → 1,961 → 1,786 → 1,772 → 1,775 (+0.2%) | 12,888 → 4,332 → 2,308 → 2,290 → 2,070 → 2,054 → 2,068 (+0.7%) | 3,332 → 2,116 → 1,816 → 1,752 → 2,008 → 1,972 → 1,944 (-1.4%) | 35 → 0 → 8 → 6 → 0 → 0 → 0 (0%) |

### Contact (`/kleen/contact/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 → 80,427 (+1.4%) | 19 → 8 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 124 → 51 → 148 → 104 → 161 → 54 → 56 (+3.7%) | 126 → 76 → 150 → 106 → 163 → 56 → 58 (+3.6%) | 752 → 104 → 776 → 720 → 784 → 676 → 672 (-0.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 → 80,427 (+1.4%) | 19 → 8 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 3,446 → 2,205 → 1,937 → 1,917 → 1,698 → 1,714 → 1,698 (-0.9%) | 10,628 → 3,158 → 2,309 → 2,268 → 2,024 → 2,023 → 2,029 (+0.3%) | 3,232 → 2,008 → 1,804 → 1,752 → 1,896 → 1,912 → 1,892 (-1.0%) | 7 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 → 80,427 (+1.4%) | 19 → 8 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 116 → 89 → 60 → 169 → 62 → 53 → 58 (+9.4%) | 118 → 90 → 61 → 171 → 63 → 55 → 61 (+10.9%) | 780 → 740 → 720 → 836 → 724 → 712 → 716 (+0.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 → 80,427 (+1.4%) | 19 → 8 → 7 → 7 → 6 → 6 → 7 (+16.7%) | 3,472 → 2,203 → 1,931 → 1,911 → 1,697 → 1,703 → 1,733 (+1.8%) | 10,633 → 3,180 → 2,308 → 2,291 → 2,006 → 2,031 → 2,064 (+1.6%) | 3,280 → 2,056 → 1,792 → 1,748 → 1,956 → 1,972 → 1,952 (-1.0%) | 26 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |

### Legal (Terms) (`/kleen/terms/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 → 64,980 (+1.5%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 97 → 47 → 41 → 142 → 129 → 54 → 50 (-7.4%) | 98 → 47 → 41 → 143 → 129 → 54 → 51 (-5.6%) | 144 → 64 → 64 → 156 → 140 → 72 → 68 (-5.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 → 64,980 (+1.5%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 2,346 → 1,346 → 1,336 → 1,327 → 1,231 → 1,231 → 1,229 (-0.2%) | 10,101 → 2,897 → 2,019 → 2,005 → 1,766 → 1,788 → 1,787 (-0.1%) | 1,736 → 652 → 680 → 660 → 680 → 696 → 660 (-5.2%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 → 64,980 (+1.5%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 64 → 137 → 56 → 131 → 41 → 56 → 48 (-14.3%) | 66 → 138 → 56 → 132 → 41 → 57 → 48 (-15.8%) | 88 → 164 → 68 → 140 → 56 → 72 → 56 (-22.2%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 → 64,980 (+1.5%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 (+20.0%) | 2,325 → 1,346 → 1,338 → 1,275 → 1,234 → 1,229 → 1,219 (-0.8%) | 10,101 → 2,893 → 1,997 → 2,005 → 1,787 → 1,793 → 1,807 (+0.8%) | 1,740 → 648 → 676 → 652 → 668 → 660 → 668 (+1.2%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |

## Pass 6 at a glance

| Page | Bytes pass 5 → pass 6 | Change | Requests pass 5 → pass 6 | Slow 3G load 1440 pass 5 → pass 6 | Slow 3G load 360 pass 5 → pass 6 |
|---|---|---|---|---|---|
| Landing page | 81,110 → 82,161 | +1,051 B | 7 → 8 | 1,978 → 2,001 (+1.2%) | 2,004 → 2,019 (+0.7%) |
| Analyze app | 136,975 → 138,463 | +1,488 B | 13 → 14 | 3,073 → 3,051 (-0.7%) | 3,031 → 3,040 (+0.3%) |
| Analyze plans page | 79,776 → 80,880 | +1,104 B | 6 → 7 | 2,004 → 2,003 (-0.0%) | 2,008 → 2,017 (+0.4%) |
| Kleen Chat | 80,238 → 81,407 | +1,169 B | 6 → 7 | 1,981 → 1,976 (-0.3%) | 1,987 → 1,995 (+0.4%) |
| Public ledger | 75,645 → 76,765 | +1,120 B | 6 → 7 | 1,981 → 2,006 (+1.3%) | 2,004 → 2,022 (+0.9%) |
| API | 111,606 → 112,688 | +1,082 B | 7 → 8 | 2,595 → 2,577 (-0.7%) | 2,583 → 2,597 (+0.5%) |
| SDK | 110,892 → 111,969 | +1,077 B | 7 → 8 | 2,601 → 2,575 (-1.0%) | 2,583 → 2,596 (+0.5%) |
| Data centers | 62,548 → 63,579 | +1,031 B | 5 → 6 | 1,763 → 1,762 (-0.1%) | 1,767 → 1,780 (+0.7%) |
| Sources | 69,983 → 71,014 | +1,031 B | 5 → 6 | 1,762 → 1,761 (-0.1%) | 1,772 → 1,782 (+0.6%) |
| Carbon credits | 80,738 → 81,879 | +1,141 B | 6 → 7 | 2,051 → 2,052 (+0.0%) | 2,054 → 2,068 (+0.7%) |
| Contact | 79,340 → 80,427 | +1,087 B | 6 → 7 | 2,023 → 2,029 (+0.3%) | 2,031 → 2,064 (+1.6%) |
| Legal (Terms) | 64,000 → 64,980 | +980 B | 5 → 6 | 1,788 → 1,787 (-0.1%) | 1,793 → 1,807 (+0.8%) |

Pass 6 is a polish pass, not a weight pass. Every measured page adds one request and 980–1,488 B:

- **One extra request on every page: `/favicon.svg` (492 B including headers).** Chromium fetches the declared SVG icon on first load; the icon itself is 192 B.
- **HTML grows 218–296 B on marketing, plan, Chat, ledger, API, SDK, data, sources, credits, contact and Terms pages** (gzip transfer size) for the canonical link, Open Graph and Twitter tags, three icon links and the shared footer text. The Analyze app HTML grows 549 B because its compact footer is replaced by the full shared footer.
- **Shared CSS bundles grow 267–447 B** for the shared `.site-footer` rules.
- **Font bytes and data bytes are unchanged:** 40,488 B for marketing fonts, 41,308 B for the app, ledger and Terms, 71,800 B for API and SDK; 2,413 B of map data on the landing page and 22,690 B of area profile data on the app.
- **Slow 3G load times stay within ±1.6% of pass 5 on every page** (largest rise: Contact at 360, 2,031 → 2,064 ms, +33 ms; largest drop: API at 1440, 2,595 → 2,577 ms, −18 ms). No speedup is claimed. Single normal-load times vary with cold-run noise; use the slow 3G rows for comparison.

## What changed in pass 6

### 1. Real 404 page in Kleen design

`docs/404.html` now uses the shared marketing topbar and footer, with the eyebrow `404`, the heading "Page not found.", the line "That path does not exist on Kleen. Use a link below to go back.", and two buttons: "Go to the landing page" to `/kleen/mockup/` and "Open the app" to `/kleen/`. It carries the page title "Page not found · Kleen", a meta description, canonical `https://amos-donn.github.io/kleen/404.html`, `meta robots noindex`, the Open Graph and Twitter tags and the three icon links. Checked live: unknown paths under `/kleen/` return HTTP 404 with this page (38,930 B), and the page and both links render at 320 and 1440 in dark and light. The two pricing stubs still return 200 with a meta refresh to `/kleen/mockup/analyze/`; no redirect chain was found. GitHub Pages cannot configure a custom 500 page, so no 500 fallback was added.

### 2. Share previews and two share images

Every indexable page has its own title and meta description, plus Open Graph and Twitter card tags with absolute URLs and an absolute image URL. The Chat page uses `https://amos-donn.github.io/kleen/assets/share/chat.png`; every other page uses `https://amos-donn.github.io/kleen/assets/share/site.png`. Both images are 1200 x 630 PNGs in the Kleen look: dark `#08090A` ground, `#3AE374` green mark, wordmark and one plain line.

- `assets/share/site.png`: 10,666 B. Line: "Carbon reporting for the API age".
- `assets/share/chat.png`: 12,890 B. Line: "24 models. Carbon numbers on every reply." For the Chat preview this is a preview claim: replies are scripted samples, and the carbon numbers come from the real Kleen engine.

Both images were rendered in Chromium, viewed as rendered, quantized to 64 colours and re-checked live (HTTP 200, `image/png`, 10,666 B and 12,890 B, 1200 x 630). Raw live HTML was fetched for 19 paths (app, landing, Analyze, Chat, ledger, API, SDK, data centers, sources, credits, contact, Terms, Privacy, Cookies, DPA, sign in, 404 and both pricing stubs): every page had its title, description, canonical, `og:image`, `og:url`, `twitter:image` and `twitter:card=summary_large_image`, and the Chat page was the only page using the Chat image. Sign-in query variants share the same page and canonical; the 404 page is `noindex`.

### 3. Favicon set

Added three flat icons in the Kleen style (dark tile, green square):

- `favicon.svg`: 192 B.
- `favicon-32.png`: 750 B, 32 x 32.
- `apple-touch-icon.png`: 1,360 B, 180 x 180.

All three are linked on every generated page, including sign-in, the 404 page, both pricing stubs and the app. Checked live: each file returns HTTP 200 with `image/svg+xml` or `image/png` and the sizes above. The icons were viewed as rendered. The one extra request in the performance table is the browser fetching `/favicon.svg`.

### 4. Sitemap, robots.txt and canonical links

- `sitemap.xml` lists 27 public pages with their canonical URLs: app, sign-in, landing, six plan pages, developers overview, API, SDK, integrations, credits, data centers, sources, changelog, method, about, Chat, ledger, contact, Terms, Privacy, Cookies and DPA. It leaves out the two pricing stubs, the 404 page and the preserved `/mockups/` tree.
- `robots.txt` (79 B) is `User-agent: *`, `Allow: /`, then `Sitemap: https://amos-donn.github.io/kleen/sitemap.xml`. It has no `Disallow` line.
- Every indexable page has an absolute canonical link. The two pricing stubs point their canonical at `/kleen/mockup/analyze/`; the 404 page points at `/kleen/404.html` and is `noindex`; sign-in query variants keep canonical `/kleen/signin`.

### 5. Live crawl and fixes

A new crawler (`check-crawl.mjs`) crawled the live site before and after pass 6. It follows internal links, assets, CSS and script references, checks status codes, redirect chains, mixed-case routes, canonical, Open Graph, Twitter, icon links, the shared footer hash and footer text, the marketing topbar, sitemap coverage, robots rules, unknown-path 404 behaviour and share image files.

- **Before pass 6 (live, 75 URLs checked: 73 fetched — 34 HTML responses and 39 assets): 514 findings.** By kind: missing sitemap and robots files (2 broken links, 23 sitemap checks, 1 robots check), 1 404-page check (the old 404 returned HTTP 404 but did not use the shared footer or the new link labels), 24 missing canonical links, 216 Open Graph tags, 120 Twitter tags, 98 icon links, 22 pages without the shared footer, and 7 topbar gaps. The old footer also lacked the contact address and legal entity line, and sign-in had no shared topbar or footer.
- **Broken links, missing assets, redirect chains and mixed-case paths:** the pre-fix crawl found none in the existing internal page links and assets. The only 404 responses were the two new seed files (`sitemap.xml` and `robots.txt`) before they existed. All existing internal links and assets returned 200; the two pricing stubs are self-contained meta-refresh pages; all route paths are lowercase.
- **Fixes:** added the shared metadata, canonical links, Open Graph and Twitter tags and icons; added the shared footer to the app and 404 page and the shared topbar and footer to sign-in; moved the footer base to the shared contact address, legal entity line and 2026 copyright; added `sitemap.xml`, `robots.txt` and the icon and share image files; rebuilt 404; extended the crawler to ignore `data-` attributes and to deduplicate sign-in query variants.
- **After pass 6 (live): 90 URLs checked — 88 fetched (38 HTML responses and 50 assets), plus the unknown-path 404 probe and direct robots fetch; 0 issues, 0 outside references.** The 38 HTML responses are 35 normal public responses (27 sitemap pages, 7 sign-in query variants and the 404 page), 2 pricing redirect pages and 1 preserved `/mockups/` index. The crawler checked metadata on 30 unique page responses, 27 sitemap URLs, 2 share images, all 27 sitemap URLs against canonical, and the 404 probe returned HTTP 404 with the Kleen 404 page. The crawl did not find any broken internal link, missing asset, redirect chain or mixed-case path.

### 6. Consistency across pages

- **Footer:** every generated page uses the same `.site-footer` markup and hash, including the app at `/`, all marketing, plan, developer, carbon and legal pages, Chat, ledger, sign-in and 404. Footer links point only at real pages and were checked by the crawl (0 broken). The footer base reads: `Kleen shows the energy, water and CO2 behind AI use.`, `Contact: amos-donn.github.io/kleen/contact/` (linked to `/kleen/contact/`) and `Kleen is a project by amos-donn. © 2026 Kleen.`
- **Topbar:** the same marketing topbar (Kleen brand, Product, Method, Developer, About, Carbon, theme toggle, Start free, Sign in) is on every public page except the Analyze app at `/`. The app keeps its product toolbar (search, New result, theme toggle, account) and now uses the same footer, contact line, legal entity line and copyright year. This app-shell exception is the one topbar difference left in pass 6.
- **Contact and legal entity:** the repository has no registered company name, postal address or contact email. The footer uses the project name and the contact page URL instead of inventing one. A real legal entity name, registered address and contact email still need to come from amos-donn if they should replace these lines.

### 7. Live screenshot set

All 48 pass 6 screenshots were re-taken live from https://amos-donn.github.io/kleen/ in Chromium: 12 pages × dark/light × 1440 x 900 and 360 x 800, with the Analyze plans 360 shots at 360 x 822 to match the pass 5 baseline, `reducedMotion: 'reduce'`, animations and transitions disabled, fonts settled and the same stepped scroll pass. They are in `perf/shots6/after`; pass 5 is `perf/shots5/after`; the comparison summary is `perf/shots6/summary.json`. Eight extra live shots of sign-in and the unknown-path 404 at 1440 and 320 in dark and light are in `perf/shots6/extra`; the 404 shots show an actual HTTP 404 response.

- **22 shots keep the pass 5 dimensions** (all 1440 marketing, plan, Chat, ledger, API, SDK, data, sources, credits, contact and Terms shots). The only changed pixels are inside the footer: the footer base line (3,336–3,411 pixels) and an 81-pixel colour shift on the footer brand mark in the light shots; total 0.0250–0.1557% of the image.
- **22 shots are 20 px taller** (all 360 marketing, plan, Chat, ledger, API, SDK, data, sources, credits, contact and Terms shots): the new footer base wraps to one more line at 360. Pixels above the footer are unchanged; the overlap difference is 0.54–3.25% because the footer shifts down by 20 px.
- **2 app shots at 1440 are 299 px taller** (2,124 → 2,423 px dark, 2,140 → 2,439 px light). The compact app footer was replaced by the full shared footer. Differences are confined to the footer area (0.3249–0.3332% of the overlap); no app content above the footer changed.
- **2 app shots at 360 are 774 px taller** (4,042 → 4,816 px dark, 4,070 → 4,844 px light). The shared footer replaces the compact footer; differences are confined to the footer area (0.5051–0.5214% of the overlap).
- **No shot changed above the footer.** The differences are the expected footer text, contact line, legal line and the taller footer on the app and at 360; no layout break, border, gradient or spacing regression was introduced.

### 8. Live checks, browser checks and raw HTML

Run against https://amos-donn.github.io/kleen with no arguments after the final pass 6 deployment:

- `node check-product.mjs`: 8 passed, 0 failed.
- `node check-sources.mjs`: OK — 78 source rows, 78 ids resolved from live pages and payloads (648 API payloads, 2 export payloads).
- `node check-ledger.mjs`: OK — 41 checks passed; all sums, counts and buckets reconcile within 0.0001 kg.
- **Live crawl:** `node check-crawl.mjs https://amos-donn.github.io/kleen`: 90 URLs checked, 0 issues.
- **Live browser audit:** 112 checks (28 pages × 1440 and 320 × dark and light): title, description, canonical, `og:url`, `og:image`, `twitter:image`, `twitter:card`, three icon links, theme toggle, shared footer, footer base text, topbar, no document overflow, no footer overflow and theme background. Dark background was `rgb(8, 9, 10)` and light `rgb(245, 245, 241)` on every page; 0 issues. The dark theme uses the default palette without a `data-theme` attribute; light sets `data-theme="light"`. All 404 checks returned HTTP 404; the 404 and sign-in pages were checked at 320 and 1440 in dark and light.
- **Sign-in interactions (local preview of the same files):** cancel returns to the previous page; creating a test account lands in the app; the shared topbar mobile menu opens at 320; the theme toggle switches dark and light.
- **Raw live HTML:** 19 paths fetched with curl; all share and icon tags, canonicals, titles, descriptions and the footer base were present; the 404 page returned 404 with `noindex`, the shared footer, topbar and both links; sitemap, robots, favicon SVG/PNGs and both share PNGs returned 200 with the expected content types and sizes.
- **Preserved folder:** the remote `docs/mockups` tree still has the same 14 files with the same Git blob hashes before and after the pass 6 deploy. No file under `/mockups/` was changed.
- **Unverified:** no Cloudflare Worker features are claimed or verified (no token, not deployed); no custom 500 fallback exists because GitHub Pages cannot configure one; no real contact email, postal address or registered legal entity was available to test.

### 9. Still heavy and open

- **Fonts remain the largest transfer on marketing pages:** 40,488 B in one response; app/ledger/Terms 41,308 B; API/SDK 71,800 B. No font changes were made in pass 6.
- **Analyze app is 138,463 B and 14 requests** (pass 5: 136,975 B and 13). Boot is the app entry plus lazy chunks, one 41,308 B font, the 22,690 B area-profile JSON and the 492 B favicon fetch. Slow 3G load is 3,051 ms at 1440 and 3,040 ms at 360; slow 3G LCP is 3,996 / 4,000 ms under CPU throttle 4.
- **API and SDK are 112,688 B and 111,969 B, 8 requests** (pass 5: 111,606 B and 110,892 B, 7 requests). Fonts are 71,800 B, and each page now also fetches the 492 B favicon.
- **Analyze plans 80,880 B and Carbon credits 81,879 B at boot**, 7 requests. Their 33,389 B of engine JSON is still deferred until the calculator is scrolled into view.
- **Optional weight trims were skipped in pass 6, as requested.** The remaining weight sits in the shared font files and shared bundles; no safe trim was taken.
- **Screenshot differences are expected footer changes:** 1440 marketing shots changed only in the footer base line; the app shots and all 360 shots are taller for the shared footer; no content above the footer changed.
- **App topbar exception:** the Analyze app at `/` keeps its product toolbar rather than the marketing topbar. Its footer, contact line, legal line and copyright year match every other page.
- **GitHub Pages header limit:** all files stay at `cache-control: max-age=600` with ETag/Last-Modified; hashed filenames and `?v=` queries make changes safe, but the 10-minute host cache cannot be lengthened. A custom proxy/Cloudflare Worker for immutable headers is still not deployed (no token).
- **Needed from amos-donn:** a registered legal entity name, registered postal address and real contact email if those should replace "Kleen is a project by amos-donn." and the contact page URL in the footer; a Cloudflare Worker token if the Worker features should be deployed later.
