# Kleen performance pass 7

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (served under `/kleen/`). This is the seventh pass and the first full accessibility and keyboard pass. It records the same cold-cache **Before**, **Pass 1**, **Pass 2**, **Pass 3**, **Pass 4**, **Pass 5**, **Pass 6** and **Pass 7** (this build) numbers for the same 12 pages with the same method, then documents the pass 7 accessibility work and its checks. Weight trims were skipped in this pass, as requested.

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
- Pass 7 was measured on the live site after deployment of the final pass 7 build with the same script and settings as passes 1–6. Byte and request totals are identical across the four runs (normal/slow, 1440/360) of each page. Timing values come from one run per mode and have normal cold-fetch variance; compare the slow 3G rows more closely than single normal-load differences.

## Before, pass 1, pass 2, pass 3, pass 4, pass 5, pass 6 and pass 7 by page

Each cell is `before → pass 1 → pass 2 → pass 3 → pass 4 → pass 5 → pass 6 → pass 7 (pass 6 to pass 7 change)`. Bytes are transferred bytes on the wire; times are ms.

### Landing page (`/kleen/mockup/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 → 82,161 → 82,433 (+0.3%) | 20 → 10 → 8 → 8 → 7 → 7 → 8 → 8 (0.0%) | 229 → 72 → 240 → 268 → 258 → 71 → 60 → 276 (+360.0%) | 231 → 73 → 244 → 269 → 263 → 73 → 104 → 278 (+167.3%) | 228 → 92 → 268 → 308 → 260 → 108 → 156 → 292 (+87.2%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 → 82,161 → 82,433 (+0.3%) | 20 → 10 → 8 → 8 → 7 → 7 → 8 → 8 (0.0%) | 3,690 → 1,992 → 1,834 → 1,843 → 1,638 → 1,628 → 1,625 → 1,631 (+0.4%) | 12,139 → 3,614 → 2,258 → 2,259 → 2,004 → 1,978 → 2,001 → 2,002 (+0.0%) | 1,876 → 704 → 760 → 736 → 712 → 736 → 712 → 712 (0.0%) | 35 → 9 → 10 → 13 → 15 → 30 → 3 → 7 (+133.3%) |
| 360 px | Normal | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 → 82,161 → 82,433 (+0.3%) | 20 → 10 → 8 → 8 → 7 → 7 → 8 → 8 (0.0%) | 124 → 184 → 345 → 180 → 97 → 68 → 63 → 238 (+277.8%) | 125 → 309 → 347 → 182 → 98 → 69 → 65 → 239 (+267.7%) | 672 → 336 → 844 → 672 → 656 → 620 → 632 → 716 (+13.3%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,282 → 176,147 → 94,950 → 94,950 → 81,073 → 81,110 → 82,161 → 82,433 (+0.3%) | 20 → 10 → 8 → 8 → 7 → 7 → 8 → 8 (0.0%) | 3,669 → 1,989 → 1,796 → 1,822 → 1,629 → 1,637 → 1,646 → 1,630 (-1.0%) | 12,162 → 3,613 → 2,221 → 2,241 → 1,978 → 2,004 → 2,019 → 2,007 (-0.6%) | 3,144 → 1,972 → 1,784 → 1,812 → 1,888 → 1,852 → 1,848 → 1,872 (+1.3%) | 30 → 0 → 7 → 18 → 11 → 5 → 2 → 40 (+1900.0%) |

### Analyze app (`/kleen/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 → 138,463 → 138,595 (+0.1%) | 38 → 16 → 10 → 14 → 13 → 13 → 14 → 14 (0.0%) | 151 → 47 → 251 → 323 → 64 → 60 → 173 → 275 (+59.0%) | 152 → 48 → 252 → 324 → 65 → 63 → 174 → 277 (+59.2%) | 260 → 120 → 400 → 508 → 156 → 128 → 232 → 444 (+91.4%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 → 138,463 → 138,595 (+0.1%) | 38 → 16 → 10 → 14 → 13 → 13 → 14 → 14 (0.0%) | 7,500 → 4,518 → 4,029 → 3,180 → 3,047 → 3,069 → 3,045 → 3,018 (-0.9%) | 12,370 → 4,523 → 4,035 → 3,184 → 3,053 → 3,073 → 3,051 → 3,023 (-0.9%) | 9,920 → 660 → 5,324 → 4,124 → 3,996 → 4,024 → 3,996 → 3,976 (-0.5%) | 13 → 0 → 36 → 22 → 34 → 38 → 17 → 21 (+23.5%) |
| 360 px | Normal | 697,805 → 287,345 → 243,716 → 149,544 → 136,858 → 136,975 → 138,463 → 138,595 (+0.1%) | 38 → 16 → 10 → 14 → 13 → 13 → 14 → 14 (0.0%) | 96 → 278 → 179 → 266 → 147 → 58 → 61 → 260 (+326.2%) | 97 → 279 → 180 → 267 → 149 → 59 → 63 → 261 (+314.3%) | 156 → 540 → 356 → 356 → 292 → 112 → 108 → 412 (+281.5%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 697,805 → 278,703 → 243,716 → 149,544 → 136,858 → 136,975 → 138,463 → 138,595 (+0.1%) | 38 → 14 → 10 → 14 → 13 → 13 → 14 → 14 (0.0%) | 7,481 → 4,492 → 4,035 → 3,189 → 3,065 → 3,026 → 3,039 → 2,995 (-1.4%) | 12,405 → 4,497 → 4,040 → 3,194 → 3,070 → 3,031 → 3,040 → 2,999 (-1.3%) | 9,912 → 668 → 5,352 → 4,160 → 4,012 → 3,948 → 4,000 → 3,948 (-1.3%) | 30 → 0 → 49 → 53 → 32 → 18 → 26 → 19 (-26.9%) |

### Analyze plans page (`/kleen/mockup/analyze/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 → 80,880 → 81,048 (+0.2%) | 22 → 12 → 11 → 11 → 6 → 6 → 7 → 7 (0.0%) | 211 → 73 → 173 → 113 → 139 → 86 → 65 → 103 (+58.5%) | 212 → 89 → 175 → 115 → 142 → 88 → 68 → 104 (+52.9%) | 816 → 720 → 784 → 724 → 760 → 700 → 672 → 716 (+6.5%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 → 80,880 → 81,048 (+0.2%) | 22 → 12 → 11 → 11 → 6 → 6 → 7 → 7 (0.0%) | 3,488 → 1,983 → 1,807 → 1,833 → 1,622 → 1,626 → 1,622 → 1,621 (-0.1%) | 11,301 → 3,854 → 2,356 → 2,260 → 2,003 → 2,004 → 2,003 → 2,003 (0.0%) | 3,200 → 2,036 → 1,808 → 1,824 → 1,916 → 1,896 → 1,904 → 1,912 (+0.4%) | 57 → 33 → 47 → 31 → 28 → 20 → 18 → 25 (+38.9%) |
| 360 px | Normal | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 → 80,880 → 81,048 (+0.2%) | 22 → 12 → 11 → 11 → 6 → 6 → 7 → 7 (0.0%) | 110 → 158 → 154 → 112 → 113 → 79 → 66 → 143 (+116.7%) | 112 → 206 → 156 → 113 → 116 → 83 → 146 → 144 (-1.4%) | 736 → 768 → 760 → 720 → 724 → 692 → 160 → 760 (+375.0%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 643,529 → 191,480 → 135,965 → 135,965 → 79,739 → 79,776 → 80,880 → 81,048 (+0.2%) | 22 → 12 → 11 → 11 → 6 → 6 → 7 → 7 (0.0%) | 3,437 → 1,983 → 1,815 → 1,834 → 1,641 → 1,625 → 1,635 → 1,624 (-0.7%) | 11,319 → 3,853 → 2,244 → 2,265 → 2,022 → 2,008 → 2,017 → 2,005 (-0.6%) | 3,164 → 2,040 → 1,804 → 1,808 → 1,952 → 1,876 → 1,912 → 1,896 (-0.8%) | 40 → 14 → 14 → 25 → 19 → 12 → 19 → 17 (-10.5%) |

### Kleen Chat (`/kleen/mockup/chat/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 → 81,407 → 81,526 (+0.1%) | 18 → 8 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 112 → 70 → 152 → 142 → 126 → 69 → 61 → 152 (+149.2%) | 114 → 83 → 223 → 207 → 207 → 73 → 70 → 159 (+127.1%) | 704 → 660 → 728 → 712 → 704 → 644 → 640 → 724 (+13.1%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 → 81,407 → 81,526 (+0.1%) | 18 → 8 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 4,328 → 1,482 → 1,391 → 1,406 → 1,305 → 1,309 → 1,294 → 1,294 (0.0%) | 11,323 → 3,131 → 2,237 → 2,228 → 1,981 → 1,981 → 1,976 → 1,978 (+0.1%) | 3,356 → 2,060 → 1,700 → 1,792 → 1,876 → 1,888 → 1,864 → 1,868 (+0.2%) | 48 → 17 → 24 → 18 → 26 → 19 → 20 → 14 (-30.0%) |
| 360 px | Normal | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 → 81,407 → 81,526 (+0.1%) | 18 → 8 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 118 → 158 → 112 → 67 → 58 → 72 → 72 → 199 (+176.4%) | 119 → 239 → 129 → 76 → 65 → 82 → 75 → 204 (+172.0%) | 704 → 732 → 700 → 640 → 636 → 652 → 636 → 780 (+22.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 651,652 → 151,180 → 95,661 → 94,026 → 80,097 → 80,238 → 81,407 → 81,526 (+0.1%) | 18 → 8 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 4,326 → 1,411 → 1,376 → 1,396 → 1,302 → 1,302 → 1,314 → 1,320 (+0.5%) | 11,301 → 3,125 → 2,220 → 2,217 → 1,979 → 1,987 → 1,995 → 1,953 (-2.1%) | 3,264 → 1,968 → 1,704 → 1,772 → 1,880 → 1,860 → 1,884 → 1,884 (0.0%) | 48 → 7 → 12 → 13 → 41 → 13 → 41 → 13 (-68.3%) |

### Public ledger (`/kleen/ledger/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 → 76,765 → 76,910 (+0.2%) | 15 → 9 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 175 → 72 → 318 → 191 → 231 → 79 → 66 → 121 (+83.3%) | 198 → 93 → 335 → 207 → 244 → 96 → 82 → 134 (+63.4%) | 812 → 720 → 708 → 708 → 776 → 752 → 708 → 744 (+5.1%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 → 76,765 → 76,910 (+0.2%) | 15 → 9 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 3,666 → 2,803 → 2,424 → 1,810 → 1,611 → 1,796 → 1,696 → 1,690 (-0.4%) | 12,117 → 3,771 → 2,437 → 2,214 → 1,979 → 1,981 → 2,006 → 2,001 (-0.2%) | 3,216 → 2,108 → 1,792 → 1,956 → 1,908 → 1,916 → 1,984 → 1,940 (-2.2%) | 88 → 64 → 133 → 95 → 148 → 105 → 72 → 56 (-22.2%) |
| 360 px | Normal | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 → 76,765 → 76,910 (+0.2%) | 15 → 9 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 104 → 270 → 248 → 243 → 68 → 78 → 90 → 216 (+140.0%) | 127 → 344 → 265 → 255 → 138 → 94 → 91 → 239 (+162.6%) | 92 → 156 → 104 → 160 → 808 → 64 → 764 → 140 (-81.7%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 698,100 → 183,549 → 102,307 → 88,724 → 75,653 → 75,645 → 76,765 → 76,910 (+0.2%) | 15 → 9 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 3,717 → 2,900 → 2,334 → 1,936 → 1,777 → 1,725 → 1,710 → 1,692 (-1.1%) | 12,140 → 3,747 → 2,412 → 2,196 → 1,991 → 2,004 → 2,022 → 2,008 (-0.7%) | 1,928 → 684 → 672 → 684 → 716 → 716 → 728 → 684 (-6.0%) | 83 → 36 → 67 → 75 → 132 → 64 → 60 → 63 (+5.0%) |

### API (`/kleen/mockup/developers/api/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 → 112,688 → 112,867 (+0.2%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 → 8 (0.0%) | 202 → 68 → 130 → 229 → 249 → 63 → 68 → 265 (+289.7%) | 204 → 71 → 191 → 230 → 267 → 64 → 69 → 268 (+288.4%) | 844 → 728 → 224 → 828 → 940 → 736 → 728 → 928 (+27.5%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 → 112,688 → 112,867 (+0.2%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 → 8 (0.0%) | 3,531 → 2,191 → 2,000 → 1,998 → 1,980 → 1,997 → 1,957 → 1,986 (+1.5%) | 10,627 → 3,198 → 2,592 → 2,597 → 2,578 → 2,595 → 2,577 → 2,580 (+0.1%) | 3,312 → 2,084 → 2,076 → 2,060 → 2,080 → 2,084 → 2,016 → 2,044 (+1.4%) | 15 → 0 → 0 → 1 → 0 → 10 → 0 → 0 (0%) |
| 360 px | Normal | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 → 112,688 → 112,867 (+0.2%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 → 8 (0.0%) | 104 → 303 → 147 → 215 → 129 → 58 → 77 → 189 (+145.5%) | 106 → 305 → 205 → 228 → 131 → 61 → 79 → 192 (+143.0%) | 772 → 956 → 252 → 252 → 720 → 720 → 736 → 848 (+15.2%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 603,209 → 148,967 → 110,920 → 110,920 → 111,066 → 111,606 → 112,688 → 112,867 (+0.2%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 → 8 (0.0%) | 3,511 → 2,214 → 1,982 → 1,974 → 1,983 → 1,987 → 1,974 → 1,980 (+0.3%) | 10,651 → 3,197 → 2,580 → 2,576 → 2,553 → 2,583 → 2,597 → 2,578 (-0.7%) | 3,304 → 2,080 → 2,028 → 2,052 → 2,052 → 2,040 → 2,036 → 2,040 (+0.2%) | 10 → 0 → 0 → 13 → 0 → 0 → 22 → 0 (-100.0%) |

### SDK (`/kleen/mockup/developers/sdk/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 → 111,969 → 112,143 (+0.2%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 → 8 (0.0%) | 139 → 288 → 142 → 151 → 146 → 57 → 52 → 154 (+196.2%) | 140 → 288 → 143 → 152 → 147 → 58 → 53 → 154 (+190.6%) | 804 → 928 → 808 → 840 → 808 → 724 → 720 → 832 (+15.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 → 111,969 → 112,143 (+0.2%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 → 8 (0.0%) | 3,446 → 2,176 → 1,995 → 1,953 → 2,004 → 2,006 → 1,983 → 1,981 (-0.1%) | 10,633 → 3,182 → 2,593 → 2,578 → 2,596 → 2,601 → 2,575 → 2,556 (-0.7%) | 3,240 → 2,088 → 2,060 → 1,996 → 2,088 → 2,096 → 2,068 → 2,040 (-1.4%) | 18 → 0 → 0 → 0 → 8 → 9 → 0 → 0 (0%) |
| 360 px | Normal | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 → 111,969 → 112,143 (+0.2%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 → 8 (0.0%) | 106 → 224 → 56 → 131 → 67 → 56 → 51 → 140 (+174.5%) | 107 → 224 → 57 → 132 → 68 → 57 → 52 → 198 (+280.8%) | 748 → 832 → 724 → 164 → 728 → 736 → 716 → 880 (+22.9%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,545 → 148,290 → 110,243 → 110,243 → 110,389 → 110,892 → 111,969 → 112,143 (+0.2%) | 19 → 8 → 7 → 7 → 7 → 7 → 8 → 8 (0.0%) | 3,530 → 2,173 → 1,974 → 1,983 → 1,983 → 1,989 → 2,003 → 1,960 (-2.1%) | 10,623 → 3,153 → 2,596 → 2,579 → 2,580 → 2,583 → 2,596 → 2,581 (-0.6%) | 3,336 → 2,108 → 2,032 → 2,040 → 2,044 → 2,056 → 2,084 → 2,024 (-2.9%) | 25 → 0 → 0 → 0 → 3 → 0 → 0 → 0 (0%) |

### Data centers (`/kleen/mockup/carbon/data-centers/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 → 63,579 → 63,706 (+0.2%) | 11 → 8 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 123 → 51 → 56 → 127 → 142 → 44 → 53 → 123 (+132.1%) | 124 → 52 → 56 → 127 → 143 → 45 → 54 → 123 (+127.8%) | 748 → 92 → 692 → 760 → 768 → 112 → 700 → 756 (+8.0%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 → 63,579 → 63,706 (+0.2%) | 11 → 8 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 2,376 → 1,398 → 1,343 → 1,329 → 1,240 → 1,230 → 1,225 → 1,213 (-1.0%) | 11,631 → 3,325 → 1,995 → 1,976 → 1,770 → 1,763 → 1,762 → 1,765 (+0.2%) | 3,044 → 2,048 → 1,560 → 1,552 → 1,864 → 1,872 → 1,840 → 1,828 (-0.7%) | 11 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 → 63,579 → 63,706 (+0.2%) | 11 → 8 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 79 → 116 → 60 → 158 → 55 → 48 → 50 → 84 (+68.0%) | 80 → 257 → 60 → 220 → 55 → 49 → 50 → 85 (+70.0%) | 120 → 736 → 692 → 268 → 672 → 708 → 680 → 704 (+3.5%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 669,021 → 157,701 → 76,459 → 76,459 → 62,548 → 62,548 → 63,579 → 63,706 (+0.2%) | 11 → 8 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 2,373 → 1,396 → 1,322 → 1,324 → 1,236 → 1,240 → 1,246 → 1,204 (-3.4%) | 11,635 → 3,301 → 2,020 → 2,001 → 1,761 → 1,767 → 1,780 → 1,739 (-2.3%) | 3,028 → 2,044 → 1,592 → 1,584 → 1,840 → 1,848 → 1,840 → 1,808 (-1.7%) | 11 → 0 → 0 → 0 → 21 → 2 → 0 → 0 (0%) |

### Sources (`/kleen/mockup/carbon/sources/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 → 71,014 → 71,140 (+0.2%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 187 → 117 → 70 → 215 → 184 → 64 → 60 → 233 (+288.3%) | 187 → 199 → 71 → 215 → 184 → 64 → 61 → 256 (+319.7%) | 248 → 724 → 708 → 832 → 804 → 688 → 676 → 896 (+32.5%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 → 71,014 → 71,140 (+0.2%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 2,348 → 1,348 → 1,320 → 1,324 → 1,253 → 1,232 → 1,224 → 1,237 (+1.1%) | 10,102 → 2,902 → 2,020 → 2,003 → 1,764 → 1,762 → 1,761 → 1,773 (+0.7%) | 2,964 → 1,968 → 1,608 → 1,600 → 1,908 → 1,884 → 1,900 → 1,904 (+0.2%) | 33 → 13 → 18 → 44 → 17 → 16 → 25 → 14 (-44.0%) |
| 360 px | Normal | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 → 71,014 → 71,140 (+0.2%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 93 → 182 → 64 → 107 → 77 → 52 → 80 → 165 (+106.3%) | 93 → 182 → 65 → 108 → 82 → 52 → 80 → 165 (+106.3%) | 764 → 852 → 724 → 772 → 740 → 716 → 760 → 844 (+11.1%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 581,564 → 139,451 → 83,892 → 83,892 → 69,983 → 69,983 → 71,014 → 71,140 (+0.2%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 2,416 → 1,344 → 1,315 → 1,323 → 1,227 → 1,234 → 1,243 → 1,226 (-1.4%) | 10,093 → 2,865 → 2,020 → 2,001 → 1,738 → 1,772 → 1,782 → 1,739 (-2.4%) | 3,084 → 1,992 → 1,620 → 1,628 → 1,864 → 1,932 → 1,900 → 1,868 (-1.7%) | 55 → 17 → 32 → 21 → 19 → 50 → 23 → 19 (-17.4%) |

### Carbon credits (`/kleen/mockup/carbon/credits/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 → 81,879 → 82,044 (+0.2%) | 24 → 13 → 11 → 11 → 6 → 6 → 7 → 7 (0.0%) | 223 → 73 → 87 → 163 → 80 → 71 → 81 → 121 (+49.4%) | 225 → 133 → 90 → 166 → 121 → 73 → 82 → 123 (+50.0%) | 832 → 692 → 692 → 784 → 180 → 688 → 684 → 716 (+4.7%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 → 81,879 → 82,044 (+0.2%) | 24 → 13 → 11 → 11 → 6 → 6 → 7 → 7 (0.0%) | 3,779 → 2,459 → 1,985 → 1,958 → 1,757 → 1,773 → 1,764 → 1,771 (+0.4%) | 12,881 → 4,332 → 2,308 → 2,291 → 2,047 → 2,051 → 2,052 → 2,036 (-0.8%) | 3,324 → 2,084 → 1,796 → 1,752 → 1,904 → 1,892 → 1,904 → 1,944 (+2.1%) | 29 → 0 → 9 → 0 → 8 → 1 → 13 → 0 (-100.0%) |
| 360 px | Normal | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 → 81,879 → 82,044 (+0.2%) | 24 → 13 → 11 → 11 → 6 → 6 → 7 → 7 (0.0%) | 116 → 192 → 81 → 248 → 159 → 67 → 73 → 115 (+57.5%) | 131 → 342 → 82 → 250 → 161 → 69 → 79 → 117 (+48.1%) | 808 → 808 → 760 → 900 → 812 → 728 → 740 → 772 (+4.3%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 740,761 → 217,524 → 136,306 → 136,306 → 80,199 → 80,738 → 81,879 → 82,044 (+0.2%) | 24 → 13 → 11 → 11 → 6 → 6 → 7 → 7 (0.0%) | 3,701 → 2,434 → 1,984 → 1,961 → 1,786 → 1,772 → 1,775 → 1,766 (-0.5%) | 12,888 → 4,332 → 2,308 → 2,290 → 2,070 → 2,054 → 2,068 → 2,053 (-0.7%) | 3,332 → 2,116 → 1,816 → 1,752 → 2,008 → 1,972 → 1,944 → 1,952 (+0.4%) | 35 → 0 → 8 → 6 → 0 → 0 → 0 → 0 (0%) |

### Contact (`/kleen/contact/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 → 80,427 → 80,554 (+0.2%) | 19 → 8 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 124 → 51 → 148 → 104 → 161 → 54 → 56 → 142 (+153.6%) | 126 → 76 → 150 → 106 → 163 → 56 → 58 → 144 (+148.3%) | 752 → 104 → 776 → 720 → 784 → 676 → 672 → 184 (-72.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 → 80,427 → 80,554 (+0.2%) | 19 → 8 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 3,446 → 2,205 → 1,937 → 1,917 → 1,698 → 1,714 → 1,698 → 1,722 (+1.4%) | 10,628 → 3,158 → 2,309 → 2,268 → 2,024 → 2,023 → 2,029 → 2,028 (-0.0%) | 3,232 → 2,008 → 1,804 → 1,752 → 1,896 → 1,912 → 1,892 → 1,936 (+2.3%) | 7 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 → 80,427 → 80,554 (+0.2%) | 19 → 8 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 116 → 89 → 60 → 169 → 62 → 53 → 58 → 133 (+129.3%) | 118 → 90 → 61 → 171 → 63 → 55 → 61 → 135 (+121.3%) | 780 → 740 → 720 → 836 → 724 → 712 → 716 → 808 (+12.8%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 602,291 → 148,022 → 92,504 → 92,504 → 78,743 → 79,340 → 80,427 → 80,554 (+0.2%) | 19 → 8 → 7 → 7 → 6 → 6 → 7 → 7 (0.0%) | 3,472 → 2,203 → 1,931 → 1,911 → 1,697 → 1,703 → 1,733 → 1,717 (-0.9%) | 10,633 → 3,180 → 2,308 → 2,291 → 2,006 → 2,031 → 2,064 → 2,046 (-0.9%) | 3,280 → 2,056 → 1,792 → 1,748 → 1,956 → 1,972 → 1,952 → 1,940 (-0.6%) | 26 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |

### Legal (Terms) (`/kleen/terms/`)

| Viewport | Connection | Bytes | Requests | DCL | Load | LCP | TBT |
|---|---|---|---|---|---|---|---|
| 1440 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 → 64,980 → 65,103 (+0.2%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 97 → 47 → 41 → 142 → 129 → 54 → 50 → 128 (+156.0%) | 98 → 47 → 41 → 143 → 129 → 54 → 51 → 238 (+366.7%) | 144 → 64 → 64 → 156 → 140 → 72 → 68 → 256 (+276.5%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 1440 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 → 64,980 → 65,103 (+0.2%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 2,346 → 1,346 → 1,336 → 1,327 → 1,231 → 1,231 → 1,229 → 1,244 (+1.2%) | 10,101 → 2,897 → 2,019 → 2,005 → 1,766 → 1,788 → 1,787 → 1,807 (+1.1%) | 1,736 → 652 → 680 → 660 → 680 → 696 → 660 → 684 (+3.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Normal | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 → 64,980 → 65,103 (+0.2%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 64 → 137 → 56 → 131 → 41 → 56 → 48 → 129 (+168.8%) | 66 → 138 → 56 → 132 → 41 → 57 → 48 → 130 (+170.8%) | 88 → 164 → 68 → 140 → 56 → 72 → 56 → 156 (+178.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |
| 360 px | Slow 3G | 575,196 → 132,640 → 77,082 → 77,082 → 64,000 → 64,000 → 64,980 → 65,103 (+0.2%) | 10 → 7 → 6 → 6 → 5 → 5 → 6 → 6 (0.0%) | 2,325 → 1,346 → 1,338 → 1,275 → 1,234 → 1,229 → 1,219 → 1,204 (-1.2%) | 10,101 → 2,893 → 1,997 → 2,005 → 1,787 → 1,793 → 1,807 → 1,787 (-1.1%) | 1,740 → 648 → 676 → 652 → 668 → 660 → 668 → 664 (-0.6%) | 0 → 0 → 0 → 0 → 0 → 0 → 0 → 0 (0%) |

## Pass 7 at a glance

| Page | Bytes pass 6 → pass 7 | Change | Requests pass 6 → pass 7 | Slow 3G load 1440 pass 6 → pass 7 | Slow 3G load 360 pass 6 → pass 7 |
|---|---|---|---|---|---|
| Landing page | 82,161 → 82,433 | +272 B | 8 → 8 | 2,001 → 2,002 (+0.0%) | 2,019 → 2,007 (-0.6%) |
| Analyze app | 138,463 → 138,595 | +132 B | 14 → 14 | 3,051 → 3,023 (-0.9%) | 3,040 → 2,999 (-1.3%) |
| Analyze plans page | 80,880 → 81,048 | +168 B | 7 → 7 | 2,003 → 2,003 (0.0%) | 2,017 → 2,005 (-0.6%) |
| Kleen Chat | 81,407 → 81,526 | +119 B | 7 → 7 | 1,976 → 1,978 (+0.1%) | 1,995 → 1,953 (-2.1%) |
| Public ledger | 76,765 → 76,910 | +145 B | 7 → 7 | 2,006 → 2,001 (-0.2%) | 2,022 → 2,008 (-0.7%) |
| API | 112,688 → 112,867 | +179 B | 8 → 8 | 2,577 → 2,580 (+0.1%) | 2,597 → 2,578 (-0.7%) |
| SDK | 111,969 → 112,143 | +174 B | 8 → 8 | 2,575 → 2,556 (-0.7%) | 2,596 → 2,581 (-0.6%) |
| Data centers | 63,579 → 63,706 | +127 B | 6 → 6 | 1,762 → 1,765 (+0.2%) | 1,780 → 1,739 (-2.3%) |
| Sources | 71,014 → 71,140 | +126 B | 6 → 6 | 1,761 → 1,773 (+0.7%) | 1,782 → 1,739 (-2.4%) |
| Carbon credits | 81,879 → 82,044 | +165 B | 7 → 7 | 2,052 → 2,036 (-0.8%) | 2,068 → 2,053 (-0.7%) |
| Contact | 80,427 → 80,554 | +127 B | 7 → 7 | 2,029 → 2,028 (-0.0%) | 2,064 → 2,046 (-0.9%) |
| Legal (Terms) | 64,980 → 65,103 | +123 B | 6 → 6 | 1,787 → 1,807 (+1.1%) | 1,807 → 1,787 (-1.1%) |

Pass 7 is an accessibility pass, not a weight pass. Every measured page adds 119–272 B of compressed CSS and HTML for visible control boundaries, focus tokens and the accessibility fixes in this pass. Requests stay the same on every page. Font bytes and data bytes are unchanged: 40,488 B for marketing fonts, 41,308 B for the app, ledger and Terms, 71,800 B for API and SDK; 2,413 B of map data on the landing page and 22,690 B of area profile data on the app. Slow 3G load times stay within −41 ms and +20 ms of pass 6 on every page (largest rise: Terms at 1440, 1,787 → 1,807 ms, +1.1%; largest drop: Analyze app at 360, 3,040 → 2,999 ms, −1.3%). No speedup is claimed.

## What changed in pass 7

Pass 7 is the full accessibility and keyboard pass. The `/mockups/` tree was not touched. Full details, the test record and open items are in [ACCESSIBILITY.md](https://amos-donn.github.io/kleen/ACCESSIBILITY.md).

### 1. Structure and landmarks

- Every public page has one `<main id="main">`, a named topbar `<nav aria-label="Main">` and a named footer `<nav aria-label="Footer">`, `lang="en"`, exactly one visible `<h1>` and no skipped heading levels. The footer headings and legal section headings were moved into the page outline. The chat app topbar crumbs are a named `<nav aria-label="Current location">`, and its sidebar is a named complementary landmark.
- Every page starts with a visible-on-focus `Skip to content` link that is first in the tab order and points at `#main`. The chat app loads its skip link and template skip text with the same wording.
- The shared footer `<h2>` labels the footer link groups without breaking heading order.

### 2. Accessible names, state and live regions

- Icon-only buttons, the Analyze sidebar collapse toggle, theme toggles, table scroll regions, model pickers, plan buttons, drawer controls, popovers and dialogs have accessible names or labels. Decorative SVGs are `aria-hidden`.
- State attributes are kept current: `aria-expanded` on menus, popovers and drawers; `aria-pressed` on segmented controls and map pins; `aria-checked` on switches; `aria-current` on navigation; `aria-modal` on onboarding and Wrapped empty dialogs; `aria-selected` / `aria-activedescendant` on option lists. The results route table no longer puts invalid `aria-pressed` on `<tr>`; its row button carries the pressed state and the row gets an `.is-selected` style.
- Live regions announce changes without a page load: chat reply start and reply complete in both the Kleen Chat app and the marketing Chat composer demo (`#chat-status`), estimate results on the landing calculator and onboarding, copy confirmations on API and SDK, contact and sign-in form errors, and the ledger Check result (`#ledger-check-result`, role=`status`, "Totals match the rows."). The ledger also announces focused entry rows.
- The marketing Chat demo now announces `Kleen Chat is replying.` at reply start, after the reply bubble appears, and `Reply added. Carbon …` at reply end.

### 3. Keyboard operation

- All interactive elements follow a sensible tab order, have a visible accent focus ring, and have no positive `tabindex` and no keyboard trap.
- Escape closes every menu, popover, drawer and dialog and returns focus to the trigger: topbar menus, account menu, global search, model combobox, chat app model/plus/account popovers, chat sidebar drawer, onboarding tour and Wrapped deck. The chat app drawer uses the visible-focusables helper, moves focus to its first sidebar item and traps Tab inside while open.
- Keyboard-only flows tested in Chromium: the chat composer (Enter sends, Shift+Enter newline; live reply start/end; model menu opens, ArrowDown selects, Enter confirms and returns focus; Escape closes and returns focus), mention listbox (@ opens with ArrowDown/Enter and live counts), plus and account menus, side search, onboarding (5 steps, region button Enter sets pressed state, Run estimate, Finish announces setup complete and returns focus, reopen and Escape closes/returns), app account/search/model comboboxes, Analyze drawer, results map pins (Enter selects, `aria-pressed` updates), route table select buttons, Wrapped (ArrowRight advances, Escape returns to dashboard), ledger Check and reference links, contact/sign-in error focus, API key create/copy, API response copy and SDK code copy. The marketing Chat composer model menu opens with Enter, picks with ArrowDown/Enter, closes with Escape and returns focus; plus menu Escape returns focus; Tab moves out of the composer to the footer with no trap.

### 4. Contrast

- Axe-core found no color-contrast failures in dark or light on any audited state. Text pairs were checked against WCAG AA: body text at least 4.5:1, large text at least 3:1. The Chat light `--mint` token was changed to `#0E7337` so chat reply and status text pass AA in light theme.
- UI edges were fixed with a separate `--edge` token so the look stays the same: dark `#646A71` measures 3.46:1 against `--surface` and 3.22:1 against `--surface-2`; light `#80847E` measures 3.80:1 against white, 3.48:1 against `--bg` and 3.24:1 against `--surface-2`. Form fields, selects, comboboxes, search inputs, secondary buttons, segmented/selected states, switches, popovers, chat composer, onboarding fields and Wrapped buttons now use it with 1px borders or inset 1px rings. Light primary buttons get a `#0E7337` inset ring. Focus rings use accent: dark `#3AE374` and light `#0E7337`, both above 3:1 on their surfaces.
- Decorative hairlines, card borders and dividers remain subtle by design; they are not control boundaries.

### 5. Reduced motion

- `prefers-reduced-motion: reduce` stops the odometer/count-ups, dot waves and page transitions: marketing reveals are shown immediately, the marketing Chat typing dots use `animation: none`, chat app wave/spinner/caret animations are `none`, wrapped count-ups jump to final values with slide animations and slide transitions off and a disabled toggle labelled "Autoplay off because reduced motion is on", and the hero pixel map canvas stays still (identical canvas pixels across 500 ms). Onboarding and app map ripple motion also stop.
- App map ripple and wrapped autoplay listen for motion preference changes and react at runtime.

### 6. Screen reader semantics

- Tables have captions or accessible labels and `scope="col"` / `scope="row"` on header cells. The ledger tables have captions "Public ledger entries by account and model" and "Public ledger payments and retired batches with the entries they cover".
- The ledger figures are a `<dl>` read in order: CO2 entered, Paid off, Pending, Unretired, each with kg, t and a plain rule. The reconciliation heading has `aria-live="polite"`.
- Canvas and map text alternatives carry the same information: the landing hero pixel map is a labelled `role="img"` ("Pixel map of the world with 12 green data center pins: Ashburn, Boydton, Santa Clara, Oregon (The Dalles), Dublin, Frankfurt, Singapore, Tokyo, Sydney, Sao Paulo, Johannesburg and Mumbai."), the sign-in canvas is hidden, the Analyze results map is a labelled application with named zoom/view buttons, 12 named pins and a full text pin list, and onboarding regions are named buttons plus a labelled map figure. Charts and mock app panels use labelled figures/roles or readable text equivalents.
- The browser accessibility tree was inspected for landmarks, tables, the ledger `<dl>`, live regions, maps and figures. A real NVDA/VoiceOver/JAWS pass was not available in this environment and remains open.

### 7. Automated audit counts

Axe-core (WCAG 2.0/2.1/2.2 A/AA plus best-practice rules) ran on 30 routes: the 27 sitemap pages, `/404.html`, `/pricing/` and `/mockup/pricing/`. Every route ran in dark and light at 1440 and 320. A custom structure check also counted landmark, heading, skip-link, name, ARIA, table, dialog, canvas and reference issues. Dynamic states were audited separately: Analyze app populated routes (results, dashboard, carbon, integrations, inbox, team, billing), Wrapped populated deck (13 slides), onboarding, app drawer, account/search/model menus, chat app dark and light, Projects/Skills/Integrations panels, chat popovers and mention list, and the marketing Chat page. All dynamic-state axe runs returned 0 violations.

| State | Routes | Axe nodes before | Axe nodes after | Custom flags before | Custom flags after |
|---|---|---|---|---|---|
| 1440 dark | 30 | 191 | 0 | 30 | 0 |
| 1440 light | 30 | 191 | 0 | 30 | 0 |
| 320 dark | 30 | 194 | 0 | 59 | 0 |
| 320 light | 30 | 194 | 0 | 59 | 0 |

Before rules were: `aria-allowed-attr` (1), `heading-order` (6), `aria-prohibited-attr` (1), `landmark-unique` (2), `scrollable-region-focusable` (1 at 1440, 4 at 320), `dlitem` (156), `landmark-complementary-is-top-level` (1), `definition-list` (1) and `target-size` (22). At 320 the four extra nodes are the extra scrollable-region-focusable finding. After pass 7 every route is 0 axe nodes and 0 custom flags in all four states. The saved before/after data is in `perf/a11y-before-*.json` and `perf/a11y-after-*.json`.

### 8. Live checks, screenshots and preserved folder

- `node check-product.mjs`: 8 passed, 0 failed.
- `node check-sources.mjs`: OK — 78 source rows, 78 ids resolved from live pages and payloads (648 API payloads, 2 export payloads).
- `node check-ledger.mjs`: OK — 41 checks passed; all sums, counts and buckets reconcile within 0.0001 kg.
- `node check-crawl.mjs`: 90 URLs checked, 88 fetched (38 HTML responses, 50 assets), 0 issues, 0 outside references; 27 sitemap URLs, 30 metadata pages, 2 share images, unknown-path probe returns HTTP 404.
- All 48 pass 7 screenshots were re-taken live from https://amos-donn.github.io/kleen/ in Chromium: 12 pages × dark/light × 1440 x 900 and 360 x 800, with Analyze 360 at 360 x 822 to match earlier baselines, `reducedMotion: 'reduce'`, animations/transitions disabled, fonts settled and the same stepped scroll pass. They are in `perf/shots7/after`; comparison with pass 6 is `perf/shots7/summary.json`. Eight extra live shots of sign-in and the 404 page at 1440 and 320 in dark and light are in `perf/shots7/extra`.
- **40 of 48 shots keep the pass 6 dimensions** and differ only where control boundaries, inputs and buttons now carry the `--edge` ring (0.01–0.90% of pixels; largest differences are the Analyze app at 360). **Ledger 1440/360 dark and light are 165 px taller**, and **Terms 1440 dark/light are 39 px shorter (360: 40 px shorter)** after the pass 7 semantic headings, labels and control styling; no clipping or overlap was seen in the re-shot images. Pixel comparison uses a threshold of 8/255 per channel.
- The preserved remote `docs/mockups` tree still has the same 14 files with the same Git blob hashes before and after the pass 7 deploy. No file under `/mockups/` was changed.
- No Cloudflare Worker feature is claimed or verified (no token, not deployed). `docs/404.html` is the GitHub Pages 404 page; GitHub Pages cannot configure a custom 500 fallback.

### 9. Still heavy and open

- **Fonts remain the largest transfer:** 40,488 B for marketing pages, 41,308 B for the app, ledger and Terms, 71,800 B for API and SDK. No font changes were made in pass 7.
- **Analyze app is 138,595 B and 14 requests**; slow 3G load is 3,023 ms at 1440 and 2,999 ms at 360. **API and SDK are 112,867 B and 112,143 B, 8 requests.** **Analyze plans 81,048 B, Chat 81,526 B, ledger 76,910 B, centers 63,706 B, sources 71,140 B, credits 82,044 B, contact 80,554 B, Terms 65,103 B, landing 82,433 B.** No optional weight trims were made in pass 7, as requested.
- **Accessibility still open:** a real screen-reader pass with NVDA, VoiceOver or JAWS was not available here; the pass used Chromium keyboard events and the browser accessibility tree. The chat app has no footer by design and the Wrapped empty state is a labelled dialog without footer navigation by design. Decorative hairlines and card borders stay subtle. Cloudflare Worker features are not verified (no token). The footer contact line still uses the project URL and "Kleen is a project by amos-donn." because the repository has no registered legal entity, postal address or contact email.
- **Needed from amos-donn:** a registered legal entity name, registered postal address and real contact email if those should replace the footer placeholders; a Cloudflare Worker token if Worker features should be deployed later; and a manual NVDA/VoiceOver/JAWS pass on a real device if a signed screen-reader statement is required.

---
# Kleen mobile and touch pass 8

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/ (landing, Analyze app, Kleen Chat, ledger, API, SDK, data centers, sources, carbon credits, contact, terms, legal, sign-in and 404). The preserved `/mockups/` tree was not changed. This pass adds mobile layout, touch targets, safe-area and input sizing work. No transfer or timing claims were re-measured for pass 8.

## Method

- Chromium through Playwright with touch emulation (`isMobile`, `hasTouch`, 2x DPR) at 320 x 568, 360 x 800, 390 x 844 and 414 x 896, dark and light.
- Static audit over 30 routes: the 27 sitemap pages, `/404.html`, `/pricing/` and `/mockup/pricing/`. It measures tap targets under 44 x 44 CSS px, gaps under 8 px, clipped/overlapping hit areas, inputs under 16 px, horizontal overflow, `viewport-fit=cover`, CSS `100vh` rules and safe-area rules. Inline prose links that are too small are counted separately as the WCAG 2.5.8 inline exception.
- Dynamic audit over 39 states per configuration at 320 and 390 in dark and light: populated Analyze routes (results, dashboard, carbon, integrations, inbox, team, billing, settings), Wrapped, onboarding steps 1, 3 estimate and 4, app drawer, account menu, search panel, model picker, marketing Chat plus and model menus, contact and sign-in error states, API output, credits checkout and ledger filters (24 states); Kleen Chat base, drawer, model, plus, effort, account, mention, search, projects, skills, integrations, thread, open tools, carbon and source states (15 states).
- Touch walk at 320 dark and 390 light with real taps: drawers, menus, map pins, scroll lock and restore, outside dismiss, composer focus and a viewport-height resize proxy for the keyboard. A full touch pass is described in `docs/MOBILE.md`.

## Saved counts

- Static before: 1,021-1,052 small targets, 639-664 tight pairs, 0-5 overlaps, 42-43 small inputs, 60 CSS `100vh` rules, 30 routes missing `viewport-fit=cover`, 6 safe-area rules. Files: `perf/mobile-before-{320,360,390,414}-{dark,light}.json`.
- Static after: 0 small targets, 0 tight pairs, 0 overlaps, 0 small inputs, 0 CSS `100vh` rules, 0 routes missing `viewport-fit=cover`, 52 safe-area rules, 1,224-1,227 targets per configuration. Inline exception remains 47 in every configuration. Files: `perf/mobile-after-{320,360,390,414}-{dark,light}.json`.
- Dynamic before (live pass 7, 320 dark subset): 12 states in batch A had 317 targets, 193 small targets and 9 small inputs; 9 states in batch B had 157 targets, 94 small targets and 5 small inputs. Files: `perf/mobile-dynamic-before-320-dark-a.json`, `-b.json`.
- Dynamic after: 320 dark 710 + 212 targets, 320 light 709 + 199, 390 dark 711 + 212, 390 light 711 + 212; all findings are 0. Files: `perf/mobile-dynamic-after-{320,390}-{dark,light}-{a,b}.json`.

## Changes

- `site/mobile.css` loads last on every public page. Safe-area and `100dvh` rules are global; 44 px targets, 8 px gaps and 16 px inputs sit in `@media (pointer: coarse), (max-width: 767.98px)` so mouse desktop stays unchanged. Fixed topbars, drawers, menu sheet, onboarding, footer and composer received safe-area padding and `viewport-fit=cover` was added to every page.
- Wide tables scroll inside their own focusable box with the scroll hint. Fine-pointer hover rules stay on hover. Map pin tooltips open on tap and dismiss on a tap elsewhere; Chat popovers now leave the topbar visible so a tap there dismisses them; copy buttons report "Copied" on tap; file-row add buttons are always visible on touch.
- Drawers lock the page behind them and restore the scroll position on close. The marketing menu sheet now also locks and unlocks the page, and any tap outside its panel in the topbar closes it.
- A small `site/src/touch-press.js` helper adds an `.is-pressed` fallback on touch pointerdown and clears it on release, cancel, leave or scroll, because raw emulated touch events did not trigger `:active`. Key controls were checked to show `filter: brightness(0.86)` while pressed.
- Input attributes were completed: types, `inputmode`, `autocomplete`, `enterkeyhint` and 16 px font size on search, chat composer, contact, sign-in, onboarding, model pickers, ledger filters, key fields and credit checkout fields. Sign-in mode switching also swaps autocomplete between username/email and current-password/new-password.
- The Analyze topbar at 320 and 390 was reflowed to two clean rows: menu, wordmark, new result and theme on row one; search and avatar on row two.
- Source `100vh` rules were replaced in `site/styles.css`, `site/mockup/pages.css`, `site/mockup/chat-app.css` and `perf/critical/app.css`. `optimize-docs.mjs` and `build-pages.mjs` include `/mobile.css` in the bundled prefixes.

## Checks and screenshots

- `node check-product.mjs`: 8 passed, 0 failed.
- `node check-sources.mjs`: OK, 78 source rows, 78 ids resolved (648 API payloads, 2 export payloads).
- `node check-ledger.mjs`: 41 checks passed; sums, counts and buckets reconcile within 0.0001 kg.
- `node check-crawl.mjs`: 90 URLs checked, 88 fetched (38 HTML pages, 50 assets), 0 issues, 0 outside references, 27 sitemap URLs, 30 metadata pages, 2 share images, unknown-path probe returns HTTP 404.
- 56 screenshots were re-taken locally from the pass 8 build in Chromium at 320 x 568 and 390 x 844, dark and light: the 12 public pages plus sign-in and 404, `reducedMotion: 'reduce'`, transitions disabled, fonts settled and a stepped scroll pass. They are in `perf/shots8/after` and `perf/shots8/extra`, with per-configuration summaries in `perf/shots8/summary-*.json`.
- The preserved `docs/mockups` tree was restored after the build and kept byte-identical; no file under `/mockups/` was changed.

## Open limits

- No physical phone, notch or virtual keyboard: `env(safe-area-inset-*)` resolves to 0 in Chromium, so safe-area rules were checked in CSS and computed fallbacks. The keyboard was approximated by resizing the viewport height with the Chat composer focused.
- No screen reader pass was done in this pass either. Dynamic states ran at 320 and 390; 360 and 414 ran the static route audit.
- Inline prose links (47) remain below 44 px by the WCAG inline exception. `title` attributes on some truncated summaries and chart bars duplicate visible text or the table below.
- Cloudflare Worker features are not verified or claimed. Footer contact placeholders remain until amos-donn supplies a registered legal entity, postal address and real contact email.

---
# Kleen journey, state and mobile pass 9

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/. Pass 9 is a whole-journey and state pass, not a weight pass. No cold-load bytes or timings were re-measured for this pass and no speedup is claimed.

## What pass 9 changed

- **Onboarding.** First-time finish now saves the first estimate with the engine and lands on `/#/dashboard`, so the saved result survives reload. Replay from Settings says the region is saved and adds no duplicate result; Escape and reload never re-open the tour.
- **Checkout and receipt state.** The open test checkout (plan or credit) is stored in `sessionStorage` (`kleen.checkout.v1`) and restored on reload. Expired cards focus the expiry field; test card `4000 0000 0000 0002` returns an inline decline, keeps the typed values, offers Cancel and creates no receipt. The Inbox item now gives the order number, exact amount and date, matching the receipt (for example `KL-1001: $5.00 on Dec 25, 2026`). Checkout hint lists the success and declined test cards. Draft clears on cancel, leave and catch.
- **Plan limits.** Saving past the Free limit states that Free keeps 3 saved results and that the oldest saved result was replaced. A Free account viewing an older custom period gets an honest history-limit panel (30-day window, Show last 30 days and plan links) instead of generic "No usage found". Paid Billing no longer offers a trial start button on Personal or Business.
- **Settings and clean sign-out.** Added Delete account with inline confirm and cancel. Confirm removes every `kleen.*` account key except `kleen.theme.v1`, clears the checkout session draft, opens `#/` and reloads into a clean signed-out state with no stale plan chip, toast, saved count or Inbox items. Sign out still keeps plan, email and data and says so. Export downloads JSON with saved keys left out. Dashboard saved-result Delete has ask, cancel and confirm states and leaves the empty state.
- **Chat preview.** Static project, connector and upload labels no longer claim relative times (`Updated 2 hours ago`, `edited 2 days ago`, `just now`); new projects and uploads say they were created or uploaded in this browser. The scripted reply parses input and output token counts from the prompt (5,000 and 1,000 are quoted back) with the previous 1,500/350 fallback. Chat sign-out clears the chat plan; the Analyze account menu shows the Chat badge and Open Kleen Chat link only while signed in.
- **Legal copy.** Terms, Privacy, Cookies and DPA are dated 25 December 2026 and name Delete account next to Clear browser data. The changelog has a 25 December 2026 entry for this pass.
- **Mobile closure.** `site/mobile.css` now raises the signed-in marketing account chip (`.account-btn`) to a 44 px minimum height, and wraps the Wrapped top bar so all 13 `.wr-seg` buttons are at least 44 x 44 px on touch/mobile.

## Pass 9 verification

- **Journey walk (local build).** Public routes, onboarding, Free signup, paid checkout and Chat Plus signup; reload on all ten main routes with session, plan and region kept; Back and Forward; Free limit messages; expired, declined and valid cards; receipt/Inbox reload; export, delete saved result, sign out and delete account; Chat token reply, reload, sign-out badge cleanup; legal pages. All matched the fixed behaviour above.
- **Dynamic state audit at four widths.** Touch contexts at 320, 360, 390 and 414 in dark and light, 40 states per configuration (25 Analyze/public, 15 Kleen Chat): all 8 configurations 0 small targets, 0 tight pairs, 0 overlaps, 0 small inputs, 0 overflow. Targets: 973 / 1,003 / 1,006 / 1,006 / 1,008 / 1,008 / 1,017 / 1,018. Files: `perf/pass9-dynamic-*.json`. The first run found 17 small targets in five states (account chip and Wrapped segments); after the mobile CSS fix all were 0.
- **Viewport-height resize proxy.** All four widths, dark and light, height reduced to 360 px: Analyze search panel stays in view with no overflow and Escape closes it; marketing Chat composer, input and 44 px send button stay in view after `scrollIntoView` with no overflow. Files: `perf/pass9-resize-proxy.json`.
- **Local checks after this build.** `node check-product.mjs http://127.0.0.1:3000/kleen`: 8 passed, 0 failed. `check-sources.mjs`: OK, 78 source rows, 78 ids resolved (648 API payloads, 2 export payloads). `check-ledger.mjs`: 41 checks passed, sums reconcile within 0.0001 kg. `check-crawl.mjs`: 90 URLs checked, 0 issues, 0 outside references.
- **Screenshots.** 112 full-page shots in `perf/shots9`: 12 public pages in `after` (96) and sign-in/404 in `extra` (16), at 320, 360, 390 and 414 in dark and light with reduced motion, transitions disabled and a stepped scroll pass. Summaries: `perf/shots9/summary-{width}-{theme}.json`. At 320 dark, 13 of 14 page heights match pass 8 exactly; Terms is 103 px taller for the new Delete account sentence.

## Pass 9 limits

- Credit test orders cannot add a row to the read-only public carbon ledger. Checkout, receipt, Inbox and Carbon pages say no money moved, no credits were retired and no ledger row was added; this is not claimed to agree with a new ledger row.
- The 30-day history line is enforced in the UI for Free; old custom periods show the limit panel rather than usage rows.
- Worker features are not deployed or verified. A legal entity name, postal address and contact email are still needed for the footer contact line.


---

# Kleen failure-mode and resilience pass 10

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/. Pass 10 adds failure-mode handling, not features. See [RESILIENCE.md](https://amos-donn.github.io/kleen/RESILIENCE.md) for the findings table, fixes and re-tests.

## Weight and requests

- Built asset sizes after pass 10: `app.*.js` **111,508 B**, `chat-app.*.js` **142,974 B**, `onboarding.*.js` **36,733 B**, `ledger.*.js` **37,135 B**. Pass 9 did not record an exact byte baseline for these lazy bundles in this file, so no percentage change is claimed.
- New shared code is small: `site/src/storage-safe.js` (storage audit and safe writes), three fetch timeout helpers in `site/src/base.js`, plus inline boot guards in `site/index.html`, the ledger template and the chat page. No new images, fonts or third-party requests were added.
- One tiny same-origin connectivity probe (`data/model-energy.json` with `cache: 'no-store'`, 2.5 s timeout) runs on checkout confirm and chat Send, so an offline or too-slow network fails visibly even when `navigator.onLine` is wrong. Normal page loads make no extra request. No cold-load bytes or timings were re-measured in pass 10 and no speedup is claimed.

## Verification

- Local: `check-product` 8 passed / 0 failed; `check-sources` OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads); `check-ledger` 41 checks passed; `check-crawl` 92 URLs checked, 90 crawled, 0 issues.
- Browser failure states checked in Chromium with storage corrupt/blocked/quota throws, offline requests, slow/failed fetches, 10,001-character chat input, 250,000/50,000 token input, repeated clicks and held Enter, refresh/Back interruptions and route sweep. Details are in `RESILIENCE.md`.
- 24 screenshots in `perf/shots10/` at 360 and 1440, dark and light: storage-corrupt, storage-blocked, app-offline, chat-offline, ledger-boot-error and checkout-offline, with `perf/shots10/summary.json`.

## Limits

- No physical device, virtual keyboard or screen reader pass was done in pass 10.
- Cloudflare Worker features were not verified or deployed and stay unclaimed.
- Credit test orders stay in the browser and cannot add a public ledger row.
- The footer legal/contact placeholders remain until a registered entity, postal address and real contact email are supplied.


---

# Kleen buyer first-impression pass 11

Date: 2026-12-25. Scope: the live site at https://amos-donn.github.io/kleen/. Pass 11 is a copy, trust and first-impression pass. No pages, sections, features, numbers or design-language changes were added. Cold-load bytes and timings were not re-measured in this pass and no speedup is claimed.

## Copy length before and after

Method: fresh Chromium page, clean localStorage and sessionStorage, dark theme, 1440 x 900, `main.innerText` with whitespace normalized to single spaces, length in characters. The same method was used for before (pass 10 build) and after (pass 11 build). Public pages measured 800 ms after load (ledger 1300 ms). App routes measured 1100–1800 ms after load on a clean signed-out browser. `wrapped` before was captured while still showing `Loading Kleen...`; after is the real empty Wrapped page. `results` before was a 14-character early load; after is the full empty Results page.

### Public pages

| Page | Path | Before | After | Change |
|---|---|---:|---:|---:|
| 404 | `/404.html` | 119 | 119 | 0 (0.0%) |
| landing | `/mockup/` | 2,720 | 2,382 | -338 (-12.4%) |
| analyze | `/mockup/analyze/` | 5,452 | 4,396 | -1056 (-19.4%) |
| free | `/mockup/free/` | 1,241 | 1,241 | 0 (0.0%) |
| trial | `/mockup/trial/` | 783 | 756 | -27 (-3.4%) |
| personal | `/mockup/personal/` | 714 | 651 | -63 (-8.8%) |
| business | `/mockup/business/` | 1,020 | 883 | -137 (-13.4%) |
| enterprise | `/mockup/enterprise/` | 1,240 | 1,242 | +2 (+0.2%) |
| government | `/mockup/government/` | 1,205 | 1,164 | -41 (-3.4%) |
| integrations | `/mockup/integrations/` | 1,228 | 1,000 | -228 (-18.6%) |
| developers | `/mockup/developers/` | 780 | 780 | 0 (0.0%) |
| api | `/mockup/developers/api/` | 2,030 | 1,842 | -188 (-9.3%) |
| sdk | `/mockup/developers/sdk/` | 1,559 | 1,381 | -178 (-11.4%) |
| credits | `/mockup/carbon/credits/` | 1,903 | 1,865 | -38 (-2.0%) |
| centers | `/mockup/carbon/data-centers/` | 889 | 888 | -1 (-0.1%) |
| sources | `/mockup/carbon/sources/` | 15,749 | 15,901 | +152 (+1.0%) |
| changelog | `/mockup/carbon/changelog/` | 924 | 796 | -128 (-13.9%) |
| method | `/mockup/method/` | 1,237 | 1,235 | -2 (-0.2%) |
| about | `/mockup/about/` | 1,199 | 1,189 | -10 (-0.8%) |
| chat | `/mockup/chat/` | 3,777 | 3,105 | -672 (-17.8%) |
| ledger | `/ledger/` | 10,651 | 10,011 | -640 (-6.0%) |
| contact | `/contact/` | 868 | 843 | -25 (-2.9%) |
| terms | `/terms/` | 3,565 | 3,449 | -116 (-3.3%) |
| privacy | `/privacy/` | 2,711 | 2,545 | -166 (-6.1%) |
| cookies | `/cookies/` | 1,199 | 1,199 | 0 (0.0%) |
| dpa | `/dpa/` | 1,497 | 1,474 | -23 (-1.5%) |
| signin | `/signin?plan=Free` | 328 | 327 | -1 (-0.3%) |
| **Public total** | | **66,588** | **62,664** | **-3,924 (-5.9%)** |

### App screens

| Screen | Before | After | Change |
|---|---:|---:|---:|
| connect | 3,275 | 3,041 | -234 (-7.1%) |
| results | 14 | 192 | +178 (+1271.4%) |
| dashboard | 425 | 425 | 0 (0.0%) |
| integrations | 902 | 762 | -140 (-15.5%) |
| carbon | 1,694 | 1,502 | -192 (-11.3%) |
| team | 465 | 274 | -191 (-41.1%) |
| billing | 3,356 | 2,295 | -1061 (-31.6%) |
| settings | 1,782 | 1,378 | -404 (-22.7%) |
| inbox | 205 | 200 | -5 (-2.4%) |
| checkout | 43 | 43 | 0 (0.0%) |
| wrapped | 236 | 232 | -4 (-1.7%) |
| **App total** | **12,397** | **10,344** | **-2,053 (-16.6%)** |

Notes:
- Landing, Analyze, Chat, plan pages, developers, API, SDK and legal pages all went down. Total public copy fell 5.9%; total app copy fell 16.6%, with Billing down 31.6%, Team down 41.1% and Settings down 22.7%.
- Sources rose 152 chars (+1.0%) only because every source date now uses the long date format (`23 December 2026` or `November to December 2026`). Enterprise rose 2 chars after wording cleanup. 404, Cookies, Free, Dashboard and Checkout held the same length.
- App `connect` fell from 3,275 to 3,041 chars after the repeated no-key-reader lines and long helper paragraphs were cut. `results` and `wrapped` grew from capture artifacts, not from added page copy: the before run caught a loading stub.
- Full findings table, ten-second test measurements and table checks: [FIRST_IMPRESSION.md](https://amos-donn.github.io/kleen/FIRST_IMPRESSION.md).

## Verification
- Ten-second test at 1440, 1024, 768, 390 and 360, dark and light, clean storage: what Kleen is, who it is for and `1,150.0001 kg CO2 paid off in the public ledger` all show above the fold. No horizontal overflow. Fold shots and measurements in `perf/shots11-fold/`.
- Compare table at 360, 390, 768, 1024 and 1440 and app Billing matrix at 390, 768, 1024 and 1440: no sideways scroll, no wrapper clipping; phone widths stack each feature row as a card with `data-plan` labels and green checks or red crosses.
- Local checks: `check-product` 8 passed / 0 failed; `check-sources` OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads); `check-ledger` 41 checks passed; `check-crawl` 0 issues (90 URLs checked, 88 crawled, 0 outside references).
- 48 screenshots in `perf/shots11/`, taken live from https://amos-donn.github.io/kleen/: 12 pages (landing, analyze, app, chat, ledger, sources, centers, credits, api, sdk, contact, terms) at 360 x 800 and 1440 x 900, dark and light, `reducedMotion: 'reduce'`, all reveal elements visible. Summaries in `perf/shots11-meta/summary-a.json` and `summary-b.json`.
- Live checks: `check-product` 8 passed / 0 failed; `check-sources` OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads); `check-ledger` 41 checks passed; `check-crawl` 0 issues (90 URLs checked, 88 crawled, 0 outside references). Live `/mockups/` tree unchanged, 19 entries, same hashes before and after.

## Limits
- No Cloudflare Worker token: hosted API, SDK packages, live integrations, real credit purchase, email, SSO, audit logs, invoicing and signed DPA stay unshipped and are worded `not in this release` or `not hosted`.
- No registered legal entity, postal address or real contact email: footer keeps `Kleen is a project by amos-donn.` and the contact form saves to Inbox only.
- No physical phone, virtual keyboard or screen reader pass in pass 11.
- Chat replies, connectors, files, web search, voice, projects and skills remain scripted or simulated previews, stated in the Chat page, Chat app and Claims.


# Kleen app fixes pass 12

Date: 25 December 2026. Scope: the live site at https://amos-donn.github.io/kleen/. Pass 12 removes the shared footer from the app shell, fixes the Chat shell to one logo and one account menu, adds a per-conversation menu and a Settings modal to Chat, and replaces all UI monospace faces with a small serif subset. No public page or `/mockups/` archive page was added or removed.

## Fonts and type weight
- New face: `SourceSerif4.Wght400-700.UsedChars.121ab069.woff2` — 19,860 B, Source Serif 4 variable subset, `opsz` 14, `wght` 400 to 700. CSS family `"Kleen Serif"`. It is preloaded on the pages that already preloaded a face.
- Removed face: `JetBrainsMono.Wght400-700.UsedChars.82a6aca4.woff2` — 12,724 B. No page loads it.
- Remaining faces: `Inter.Wght400-700.Marketing.9af5c9df.woff2` 40,188 B; `Inter.Wght400-700.UsedChars.7cfb80d1.woff2` 41,008 B; `JetBrainsMono.Wght400-700.Code.e3a3fe0b.woff2` 30,192 B, loaded only on API and SDK pages for real code samples.
- Font bytes per page now: marketing pages and Chat 60,048 B (Inter Marketing + serif); Analyze app, ledger, Terms and legal pages 60,868 B (Inter UsedChars + serif); API and SDK 91,060 B (Inter UsedChars + serif + JetBrains Mono Code). Font request count is unchanged: the serif face replaces the old mono preload, and no new face was added.
- Type roles: labels, eyebrows, chips, stat values, hints, nav titles and section titles use Kleen serif at the same sizes, weights and hierarchy; body copy, buttons and controls stay Inter sans. Chat AI replies use Kleen serif at 15.5px / 1.7 (26.66px line height) desktop and 15px / 1.7 mobile. User messages, timestamps, input and Chat inline code keep their faces; inline code uses the code stack (`JetBrains Mono`, system monospace fallback).
- Computed-style sweep: 53 states checked — 31 public pages (27 sitemap pages, 404, pricing redirects, unknown developer path), 12 signed-in Analyze app routes, and 10 signed-in Chat states (thread, five Settings tabs, conversation menu root/project/delete, Archived panel). 0 visible UI elements resolve to a monospace or Courier face. Only 5 code elements on API (2) and SDK (3) resolve to JetBrains Mono. The preserved `/mockups/` archive is excluded from the sweep and left byte-for-byte unchanged. Full data: `perf/shots12/meta/type-sweep.json`.
- Contrast (WCAG 2.1 relative luminance): dark body 16.53:1, modal text 15.70:1, secondary 7.26:1, note text 6.50:1, selected tab and plan chip 9.68:1; light body 17.91:1, modal text 19.58:1, secondary 8.68:1, note text 7.19:1, selected tab and plan chip 5.29:1. All pass AA (4.5:1).

## Chat settings, conversation menu and shell
- Settings modal: 720px wide at 1440, 370px at 390, 340px at 360, 300px at 320; centered over a dim backdrop; no horizontal overflow inside any pane at 320, 360, 390 or 1440 in dark and light. Below 560px the five tabs become one horizontal strip with the scrollbar hidden; keyboard arrow keys and swipe reach all tabs.
- Focus and keyboard: focus is trapped inside the modal while open, Escape closes it, focus returns to `#chat-account-chip`, and background regions are inert while open. Tabs use `role="tab"`, switches use `role="switch"`, theme and style choices use `aria-pressed`. The conversation menu opens from a keyboard-focused trigger, supports arrow keys, Home/End and Escape, and returns focus to the trigger on close.
- Saves: settings live in `kleen.chat.settings.v1`; chats, projects, archived flags and project links live in `kleen.chat.app.v1`; theme resolves to `kleen.theme.v1`. Clearing all chats and archiving the last active chat (which writes `activeChat: null`) both survive reload; storage audit now accepts `activeChat: null` as a valid saved chat store.
- Shell: Chat loads one top-bar logo at 320, 360, 390 and 1440 (the wordmark "Kleen" hides below 340px, leaving the mark and Chat chip), one account chip at top right, no sidebar brand and no sidebar account block. Top-bar width fits at 320 with no horizontal overflow.
- Conversation menu: 30 x 30px touch target, visible at rest under `(hover: none), (pointer: coarse)`; hover and `:focus-within` on desktop; `aria-label="Conversation options"`. Archive/Unarchive, Delete with inline confirm, Add to project with existing projects, New project and Remove from project all work from the keyboard and touch. Selection popover sits outside the inert app shell so it stays usable while the phone sidebar drawer is open.
- Footer: shared `.site-footer` is absent from `/`, 12 signed-in app routes and the Chat app; present on all 16 signed-out marketing screenshots. Dashboard height fell by the removed footer band (for example 1,724 to 691 px at 320; 6,928 to 5,914 px on Billing at 360).

## Screenshots and checks
- Before: 36 shots in `perf/shots12/before/` (`perf/shots12/meta/before.json`). After: the same 36 shots in `perf/shots12/after/` (`perf/shots12/meta/after.json`) plus 5 extra Chat shots (conversation menu, Settings Account at 1440 dark and 320 dark, Settings Customize at 1440 light, Archived panel) in `perf/shots12/meta/after-extra.json`. Compare in `perf/shots12/meta/summary.json`. All 36 after shots have zero horizontal overflow.
- Configurations: landing, Analyze, Chat marketing and Terms at 360 x 800 and 1440 x 900, dark and light, signed out; Analyze app Dashboard at 320 x 568, 360 x 800, 390 x 844 and 1440 x 900 and Billing at 360 and 1440, dark and light, signed in; Chat app at 320, 360 and 390 x 800 and 1440 x 900, dark and light, signed in.
- Local checks on the final build: `check-product.mjs` 8 passed / 0 failed; `check-sources.mjs` OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads); `check-ledger.mjs` 41 checks passed; `check-crawl.mjs` 0 issues.
- Behaviour checks in Chromium: keyboard open/close of conversation menu with arrow keys and Escape focus return; Archive → reload → Archived → Unarchive → reload; New project + reload, Remove from project, Delete inline confirm + reload; Settings open via account menu, focus trap, Escape focus return, all five tabs, theme dark/light/system and reload, Enter to send on/off with Ctrl+Enter, timestamps on/off and reload, style saved and active with reply meta (Custom, Concise, Formal, Comprehensive), Export chats JSON download, Clear all chats inline confirm and empty state after reload; touch drawer open, outside tap close, conversation menu tap, Settings tap at 390 x 844.

## Limits
- Sweep excludes the preserved `/mockups/` archive snapshots by design; those files are unchanged and excluded from the deployment sync.
- Chat replies, connectors, files, projects and styles remain local preview behaviour; style shapes scripted fallback replies only. No backend, model or training controls exist or are shown.
- No physical phone, virtual keyboard or screen reader pass in pass 12. Touch behaviour was checked with Chromium touch emulation; keyboard behaviour was checked with keyboard events.

## Pass 13: By-region data explorer

The Regions explorer (chart, map geometry and explorer styles) is lazy-loaded. The Analyze first load on `/` requests no explorer, chart, map or geometry file.

### Analyze first-load bytes

Harness: Chromium against the local built docs in the preview proxy, fresh context per load, signed in as a Business workspace with one manual row (gpt-5, 1,000,000 input / 3,000,000 output tokens), 30-day period, 1440x900. Three cold runs each for the pass 12 build (old `index.html`, `app.7RVFCPMS.js`, `page.6ea7766c.css` swapped into the same folder) and the pass 13 build. Transfer bytes are `PerformanceResourceTiming.transferSize` for HTML, JS, CSS, fonts and `data/area-profile.json`. Decoded bytes are file sizes on disk.

| Asset group | Before (pass 12) decoded | After (pass 13) decoded | Change | Before transfer (3 runs) | After transfer (3 runs) |
|---|---:|---:|---:|---|---|
| HTML | 23,591 B | 23,591 B | 0 | 7,675–7,731 B | 7,647–7,700 B |
| JavaScript (app + theme + initial chunks) | 155,686 B | 153,403 B | -2,283 B | 57,048–57,295 B | 57,204–57,362 B |
| CSS (page bundle) | 121,787 B | 121,965 B | +178 B | 27,829–28,025 B | 27,966–28,057 B |
| Fonts | 60,868 B | 60,868 B | 0 | 61,468 B | 61,468 B |
| Data (`area-profile.json`) | 146,459 B | 146,459 B | 0 | 25,169–25,453 B | 25,151–25,322 B |
| **Total** | **508,391 B** | **506,286 B** | **-2,105 B (-0.4%)** | **179,807 / 180,395 / 179,953 B (median 179,953)** | **180,152 / 180,090 / 180,056 B (median 180,090)** |

- The app shell file fell from 111,310 B to 109,027 B raw (`gzip -9`: 32,402 B to 32,408 B). Results-only SVG icons moved into the lazy Results chunk, the icon helper shares one prefix, and the new sidebar/route code stays small. The +178 B CSS is the rebuilt page bundle; explorer styles are a separate lazy file.
- Median transfer bytes are 137 B higher (+0.08%) even though decoded bytes are 2,105 B lower. Per-group transfer varied by up to about 300 B between runs under the preview proxy compression, so transfer is flat within noise. The deterministic decoded total and the app shell raw file did not grow.
- The Regions screen was opened from a cold start to measure on-demand bytes: `explorer.MYEUABDM.js` 21,371 B raw / 8,518 B transfer, `explorer.css` 10,055 B raw / 3,079 B transfer, `regions-geo.json` 138,630 B raw / 56,241 B transfer. Those three files add 67,838 B transfer and 0 B on `/`. The Regions route total was 279,670 B transfer (initial app boot plus explorer assets plus the engine data files the estimator loads for the first estimate). Geometry loads only for Map view; Bar and Ranked reuse it once fetched.
- On `/` the resource log contained only the app, theme, initial chunks, page CSS, fonts and `area-profile.json`: zero explorer JS, zero explorer CSS, zero `regions-geo.json`.

### Checks, shots and limits

- Local, final build: `check-product.mjs` 8/8; `check-sources.mjs` OK (78 sources, 648 API payloads, 2 export payloads); `check-ledger.mjs` 41/41; `check-crawl.mjs` 0 issues (91 URLs checked, 89 crawled).
- Live, same build after deploy: four checks pass with the same results; `/mockups/` and every unchanged public page stay byte-identical on the remote tree.
- Screenshots: `perf/shots13/` has 36 base shots (Map, Bar, Ranked x CO2, Water, Energy x dark, light at 1440x900 and 360x800) plus 5 hover/tap/focus extras and `meta.json`. Horizontal overflow was 0 px at 320, 360, 390, 768 and 1440 in both themes.
- Limits: regions are countries, not cloud-region polygons; US states roll up into the United States. Saved results have no source rows, so volume changes scale their ranges linearly by total-token ratio; current estimates re-run the engine on token-scaled rows. Touch and keyboard checks used Chromium emulation, not a physical phone or screen reader.

## Pass 14: Selected estimate region

Pass 14 adds the region choice to the existing location setting, the explorer and the Results/export path. It adds no network request, no map tile, no geolocation service and no new source row. Country geometry `regions-geo.json` stays at 138,630 B and the source count stays at 78.

### Weight and requests

Decoded bytes are file sizes on disk in the final build. Compression is `gzip -9` on the same files. Values are before (pass 13) and after (pass 14).

| File | Pass 13 raw | Pass 14 raw | Raw change | Pass 13 gzip -9 | Pass 14 gzip -9 | Gzip change |
|---|---:|---:|---:|---:|---:|---:|
| App shell `app.*.js` | 109,027 B | 109,569 B | +542 B | 32,577 B | 32,746 B | +169 B |
| Engine chunk `engine.*.js` | 24,907 B | 27,854 B | +2,947 B | 8,902 B | 10,040 B | +1,138 B |
| Results chunk `results.*.js` | 34,598 B | 35,103 B | +505 B | 10,687 B | 10,828 B | +141 B |
| Explorer `explorer.*.js` (lazy) | 21,371 B | 30,356 B | +8,985 B | 7,376 B | 10,094 B | +2,718 B |
| Explorer CSS `explorer.css` (lazy) | 10,055 B | 12,467 B | +2,412 B | 2,381 B | 2,799 B | +418 B |
| Geometry `regions-geo.json` (lazy, Map) | 138,630 B | 138,630 B | 0 | — | — | 0 |
| **Changed code total** | — | — | **+15,391 B** | — | — | **+4,584 B** |

- The app shell grew 542 B raw (169 B gzip -9) for the region callback, Inbox copy and Results/export wiring. The engine chunk grew 2,947 B raw for the deterministic country profile selector and `result.region` metadata. The explorer chunk grew 8,985 B raw for map selection, keyboard listbox, pin mode, geolocation handling, region bar and re-estimation.
- On `/` the resource list is unchanged: app, theme, initial chunks, page CSS, fonts and `area-profile.json`. There is still zero explorer JS, explorer CSS or `regions-geo.json` on `/`. The Regions route loads the explorer chunk and CSS on demand; the map still loads the geometry only for Map view. The engine chunk is already loaded by the estimate path on Results and Regions.
- No new request types: the location button calls only `navigator.geolocation.getCurrentPosition` in the browser; no coordinate is put in a URL, sent to a host, or saved to storage. Regions actions save only the country code in `kleen.location.v1` (and clear the old coordinate fields).

### Checks, shots and limits

- Local, final build: `check-product.mjs` 8/8; `check-sources.mjs` OK (78 sources, 648 API payloads, 2 export payloads); `check-ledger.mjs` 41/41; `check-crawl.mjs` 0 issues (91 URLs checked, 89 crawled, 0 outside references with the location button).
- Live, same build after deploy: four checks pass with the same results; `/mockups/` and every unnamed public page stay byte-identical on the remote tree.
- Screenshots: `perf/shots14/` has 24 shots and `meta.json`: default map and selected Germany map in dark and light; map and detail-panel crop; selected Bar and Ranked; pin near Germany and far pin; keyboard focus on Brazil while Germany stays selected; Switzerland fallback; location failure line; Results with Switzerland in dark and light; phone widths 360 dark/light, 390 dark/light, 320 dark/light, and 768 light. Horizontal overflow was 0 px at 1440, 768, 390, 360 and 320 in both themes. Volume inputs show full 7-digit values with no number spinner.
- Limits: country profile choice is one deterministic row per country, not a blend; ties sort by area id. Arrow keys move the active country and detail and Enter/Space selects. A pin snaps to the nearest covered engine site, so a tap near a border can snap to a neighbouring country; the far rule is 1,500 km. The pin marker is module memory only. Keyboard, touch and geolocation checks used Chromium emulation; no physical phone or screen reader pass.

## Pass 15: Model routing

Pass 15 adds model routing to the picker, engine, Results, Regions, saved results, Dashboard, exports and Inbox copy. It adds no new source row (`data/routing-map.json` was already in the build; source count stays 78), no new host and no estimator number change. The routing map is now read at boot next to `area-profile.json`.

### Weight and requests

Decoded bytes are file sizes on disk in the final build. Compression is `gzip -9 -c` on the same files. Values are before (pass 14) and after (pass 15). Shared chunks were renamed by the bundler in this pass; all three are listed together.

| File | Pass 14 raw | Pass 15 raw | Raw change | Pass 14 gzip -9 | Pass 15 gzip -9 | Gzip change |
|---|---:|---:|---:|---:|---:|---:|
| App shell `app.*.js` | 109,569 B | 111,533 B | +1,964 B | 32,746 B | 33,285 B | +539 B |
| Engine chunk `engine.*.js` | 27,854 B | 30,448 B | +2,594 B | 10,040 B | 10,925 B | +885 B |
| Results chunk `results.*.js` | 35,103 B | 37,744 B | +2,641 B | 10,828 B | 11,445 B | +617 B |
| Explorer `explorer.*.js` (lazy) | 30,356 B | 33,002 B | +2,646 B | 10,094 B | 10,788 B | +694 B |
| Explorer CSS `explorer.css` (lazy) | 12,467 B | 13,106 B | +639 B | 2,799 B | 2,953 B | +154 B |
| Routing module chunk `chunk.KNX64JTT.js` (new shared) | 0 B | 8,423 B | +8,423 B | 0 B | 3,353 B | +3,353 B |
| Renamed shared chunks (3 files) | 25,736 B | 27,739 B | +2,003 B | 8,991 B | 9,578 B | +587 B |
| **Changed code total** | — | — | **+20,910 B** | — | — | **+6,829 B** |

- The app shell grew 1,964 B raw (539 B gzip -9) for the model picker search, grouping, routing lines, selected ring, summary and switch handler. The engine chunk grew 2,594 B raw for routing integration, hosted area selection, blocked results and routing source union. The results chunk grew 2,641 B raw for blocked Results, the Model routing panel, Vendor-average range labels and Inbox copy. The explorer chunk grew 2,646 B raw for blocked Regions, the nearest-region switch and routing lines. The new shared routing chunk holds the route records and copy helpers used by both the app shell and the engine.
- On `/` the boot data now loads `data/routing-map.json` (36,219 B raw, 6,304 B gzip -9) with `data/area-profile.json` (146,459 B raw unchanged). The page still loads no explorer JS, no explorer CSS and no `regions-geo.json`. There are no new hosts, fonts, scripts outside the existing assets or network request types. The routing source module `site/app/model-routing.js` is 15,012 B raw on disk and is bundled into the shared routing chunk, not fetched separately.
- No new source row: `data/routing-map.json` keeps its existing source ids. No estimator figure, range multiplier or source row changed.

### Checks, shots and limits

- Local, final build: `check-product.mjs` 8/8; `check-sources.mjs` OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads; model routing 19 public hosting, 5 vendor-average); `check-ledger.mjs` 41/41; `check-crawl.mjs` 0 issues (91 URLs checked, 89 crawled, 0 outside references).
- Live, same build after deploy: four checks pass with the same results; `/mockups/` tree SHA `ececd009e2279ab19e0f192cd434bea460e32cf4` and every unnamed public page stay byte-identical to pass 14.
- Screenshots: `perf/shots15/` has 66 PNG shots and `meta.json`: 1440 px picker open and selected, Results, Regions and Dashboard; 768, 390, 360 and 320 px picker open and selected, Results routed/blocked/vendor-average, Regions routed/blocked/vendor-average and 320 Dashboard, all in dark and light. The impossible pair is GPT-5 + Germany; the vendor-average case is Kimi K2 + Netherlands. Horizontal overflow was 0 px at 320, 360, 390, 768 and 1440 in both themes across all measured states. The picker has 25 options in 10 groups with routing lines in every option and fits at 320 px.
- Model routing counts: 19 of 24 models route with public hosting; 5 of 24 fall back to the vendor average because hosting is not published. `Custom rate` is the 25th option and is outside the 24. Public hosting counts direct routes only; dynamic OpenRouter routes are excluded. The vendor average is the existing engine default estimate with no forced region. A blocked pair shows no estimate and offers one nearest-region switch.
- Limits: nearest region is chosen by haversine distance between area rows, ties by name. The hosting row is the first area row for the country unless a preferred area is saved. Keyboard, touch and phone-width checks used Chromium emulation; no physical phone or screen reader pass. The Cloudflare Worker remains undeployed because there is no Worker token.
## Pass 16: Newsreader and design pass

Pass 16 replaces Source Serif 4 with Newsreader (SIL Open Font License) as the self-hosted serif, and applies the landing and app design pass. No page, copy line, claim, source row, plan rule or estimator number changed. Source count stays 78, the public ledger totals stay the same, and `check-crawl` finds 0 outside references.

### Font face and weight

- Removed face: `SourceSerif4.Wght400-700.UsedChars.121ab069.woff2` — 19,860 B raw, 19,933 B `gzip -9`. One preload on each page that preloaded a serif.
- New faces: `Newsreader.Wght400.UsedChars.da249390.woff2` — 14,572 B raw, 14,639 B `gzip -9`, static 400 at `opsz 16`; `Newsreader.Wght600.UsedChars.b36f33bd.woff2` — 15,636 B raw, 15,703 B `gzip -9`, static 600 at `opsz 36`. Total 30,208 B raw and 30,342 B `gzip -9`. `Newsreader.OFL.txt` (4,394 B) ships beside them.
- Font byte delta: **+10,348 B raw (+10,409 B `gzip -9`)** on every page that preloads both faces. Newsreader 400 is 5,288 B smaller than Source Serif 4; the 600 face adds 15,636 B. Font request count is +1: two Newsreader faces replace one Source Serif 4 face.
- Both faces use the existing self-hosted pattern: subset WOFF2 under `assets/fonts/`, same-origin `@font-face`, `font-display: swap`, no outside host. Inter stays for body copy, buttons, controls, tables and forms. JetBrains Mono Code stays only for real code samples on API and SDK pages. The preserved `/mockups/` archive is excluded from deployment and keeps its old asset on the remote tree.

### File weight

Decoded bytes are file sizes in the final build. Compression is `gzip -9 -c` on the same files. Values are before (pass 15) and after (pass 16). Shared chunks and hashed CSS names changed in this pass, so old and new names are paired.

| File | Pass 15 raw | Pass 16 raw | Raw change | Pass 15 gzip -9 | Pass 16 gzip -9 | Gzip change |
|---|---:|---:|---:|---:|---:|---:|
| Serif fonts (1 face → 2 faces) | 19,860 B | 30,208 B | +10,348 B | 19,933 B | 30,342 B | +10,409 B |
| Landing HTML | 37,972 B | 52,734 B | +14,762 B | 9,114 B | 10,721 B | +1,607 B |
| Landing CSS `page.1c17015f.css` | 61,146 B | 78,799 B | +17,653 B | 12,259 B | 15,510 B | +3,251 B |
| `site.f20872b6.js` | 14,497 B | 15,391 B | +894 B | 5,174 B | 5,399 B | +225 B |
| `mockup.8d6ad370.js` | 33,086 B | 33,156 B | +70 B | 13,089 B | 13,105 B | +16 B |
| App HTML | 23,224 B | 23,350 B | +126 B | 6,242 B | 6,249 B | +7 B |
| App CSS `page.9cec9e18.css` | 123,114 B | 128,841 B | +5,727 B | 22,040 B | 22,810 B | +770 B |
| App JS `app.WQMUJA7U.js` | 111,533 B | 111,698 B | +165 B | 33,285 B | 33,326 B | +41 B |
| Explorer CSS `explorer.css` (lazy) | 13,106 B | 16,517 B | +3,411 B | 2,953 B | 3,563 B | +610 B |
| Explorer JS `explorer.RVUM64BK.js` (lazy) | 33,002 B | 33,249 B | +247 B | 10,788 B | 10,822 B | +34 B |
| **Landing total (HTML + CSS + JS + fonts)** | **234,068 B** | **277,795 B** | **+43,727 B** | — | — | **+15,508 B** |
| **App boot total (HTML + CSS + JS + fonts)** | **557,367 B** | **573,733 B** | **+16,366 B** | — | — | **+11,227 B** |

- Page weight delta, measured cold-cache in Chromium at 1440 against pass 15 live and the pass 16 final files, as a sum of decoded file bytes for the navigation document and same-origin Kleen resources (preview-proxy HTML injection excluded): landing `/mockup/` **234,068 → 277,795 B (+43,727 B, +18.7%)**, requests 9 → 10; app root `/` **557,367 → 573,733 B (+16,366 B, +2.9%)**, requests 19 → 20. The extra request is the second Newsreader face.
- Landing breakdown: +10,348 B fonts, +14,762 B HTML (tabs, tinted tiles, ticker, stats and proof markup), +17,653 B CSS, +894 B `site.js` (tab switcher), +70 B `mockup.js`. The dotted paper grid is one CSS `radial-gradient`; no image request and no new runtime library.
- App boot breakdown: +10,348 B fonts, +126 B HTML, +5,727 B CSS, +165 B app JS. No explorer CSS, explorer JS, `regions-geo.json`, image or new host loads on `/`. Regions still loads `explorer.css` (16,517 B raw) and `explorer.RVUM64BK.js` (33,249 B raw) on demand, and geometry only in Map view.
- The capped, heavy parts are the two static Newsreader subsets rather than one variable face; both are preloaded so display titles do not swap late.

### Checks, contrast, type and widths

- Local, final build: `check-product.mjs` 8/8; `check-sources.mjs` OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads; model routing 19 public hosting, 5 vendor-average); `check-ledger.mjs` 41/41; `check-crawl.mjs` 0 issues (92 URLs checked, 90 crawled, 36 HTML pages, 54 assets, 0 outside references). Live, same build after deploy: the same four checks against https://amos-donn.github.io/kleen/.
- Computed-style sweep, 78 states at 1440 in dark and light: 27 public URLs × 2 themes, 11 signed-in Analyze app routes × 2 themes, and Chat app mode × 2 themes. 0 visible UI elements resolve to a monospace or Source Serif 4 face; 0 serif elements resolve to a face other than Newsreader; every page has at least 8 Newsreader elements; monospace resolves only inside real code blocks. The preserved `/mockups/` archive is excluded.
- Contrast (WCAG 2.1 relative luminance, all visible text nodes and effective backgrounds, including revealed tiles and all five tab panels): 0 AA failures in dark or light. Landing lowest ratio 6.25:1 dark and 5.29:1 light; ledger hero green `1,150.0001 kg CO2 paid off.` 11.79:1 dark and 5.45:1 light; Results and Regions lowest 6.05:1 dark and 5.29:1 light; Chat app lowest 5.62:1 dark and 5.07:1 light (inline model code). All body text passes 4.5:1 and all large text passes 3:1.
- Width sweep in Chromium at 320, 360, 390, 768 and 1440 px in dark and light: 0 px horizontal overflow on all 27 public routes (270 checks) and on all 11 signed-in Analyze app routes plus Chat app mode (120 checks): 390 states, 0 failures.
- Keyboard and motion: landing tabs have 5 buttons and 5 panels; ArrowRight, End and Home move focus and selection, with 4 panels hidden. With `prefers-reduced-motion: reduce`, the page has 0 running animations and 0 transitions and the ticker stops.
- Screenshots: `perf/shots16/` holds 12 before shots in `before/`, after shots in `after/` and `meta.json`. Shots cover landing 1440 and 390 in dark and light (full page and sections), tabs, proof, ticker and stats; 320, 360 and 768 width examples; Analyze, Results, Regions (Map, Bar, Ranked), Dashboard, Connect, Inbox, Integrations, Billing, Team, Settings, Chat app mode at 1440 and 390, Chat preview, Ledger and plan pages in dark and light.
- Limits: same Newsreader substitution as [CLAIMS.md](CLAIMS.md); touch, keyboard and width checks use Chromium emulation, not a physical phone or screen reader. The Cloudflare Worker remains undeployed because there is no Worker token.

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
## Pass 23 - region map on Analyze and ledger date honesty (26 December 2026)

- Analyze now has one regions panel directly under "Price one request" and before "Everything in one calculator", headed "Where the request runs." in serif. It reuses the app explorer code (`site/app/explorer.js` embedded mode), with the same map, CO2/Water/Energy toggle, Map/Bar/Ranked views, hover and focus readout, keyboard, Escape, reduced motion, "No data" readout and unavailable-region state. No new page and no marketing headline; the rest of the page copy is unchanged.
- The panel uses the page's engine values only: Analyze loads `area-profile.json`, `routing-map.json` and `model-energy.json` once through `engine-client`, primes the app engine with that same in-memory data, and skips the unused `us-states.json`. Values match the page calculator exactly: `/mockup/analyze/?model=gpt-5` shows 0.86 – 3.9 Wh, 1.2 – 21 mL, 0.24 – 1.5 g; with `?model=gpt-5&region=NL` it shows 0.83 – 3.6 Wh, 0.43 – 16 mL, 0.18 – 1.1 g.
- The panel shares state with the estimate, the URL and the ranked rows. Picking Netherlands updates the totals, adds `region=NL` to the URL, selects NL in the estimate region field and marks the ranked row; the host region select selects or clears the region in the panel; Escape and "Use default region" clear it; a direct `?region=NL` URL restores the map, ranked row and readout. Hover or focus shows the flat readout (grid carbon and water stress from the area profile); absent values show "No data" and no estimate data for that region. The readout sits below the map at 390 and 320 (max-width 520px) and does not cover the region.
- Styling stays calm and flat: same palette, serif title, no boxes inside boxes, one hairline divider above and below the section, no gradients, glow or texture. Map, options and source note sit directly on the page. All tabs and buttons (CO2, Water, Energy, Map, Bar, Ranked, Use default region) are visible at rest at 320; no horizontal scroll at 1440, 390 or 320. Hover, `:active` and focus states use the existing flat styles (focus outline 2px solid accent).
- Ledger honesty: the hero now shows the newest entry time derived from the ledger data: "Newest entry: 23 December 2026, 15:48:12 UTC. No usage is recorded since that date; totals are a fixed data set." (14px body text, not a caption). The footer says the totals are a fixed data set from the ledger entries and payments and that Kleen does not refresh this public ledger on its own. No entries, dates, totals, sums or buckets were invented or changed; check-ledger passes 41/41.
- Kept Pass 21 and 22 wins: request hub links, connector draw-once, tightened ledger flow, complete label list, flat backgrounds, serif titles, Kleen casing, exact engine values, and the app `#/regions` map and routing. The app bundle only changed to expose the shared data priming without changing calculations or output.
- Verified with 22 screenshots in `perf/shots23`: Analyze nothing selected and Netherlands selected at 1440, 390 and 320 in dark and light; ledger at 1440, 390 and 320 in dark and light; extras for hover No data (Taiwan), hover at 320, Bar and Ranked with Netherlands selected. A fresh-eyes critic reviewed the full set against Pass 22 and returned PASS: nothing clipped, dim, invisible or boxier; non-blocking notes: "Use default region" is a no-op at rest but stays visible as required, the map and NL mark are small at narrow widths, 7 of 40 appears in context and legend (same as the app), and the ledger freshness line wraps to three lines at mobile.
- Checks: build-pages OK; check-product 8/8; check-sources OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads, model routing 19 public hosting / 5 vendor-average); check-ledger 41/41; check-crawl 0 issues; Chromium sweep 30 public pages and 11 app routes at 1440/390/320 dark and light (246 views) with no horizontal scroll, no gradients and no page errors (local, then repeated on live pages after publish).
## Pass 24 - tighter Analyze map panel and raised dark land (26 December 2026)

- Analyze's embedded map now crops its viewBox to the land bounds (0 0 1000 396 at 1440, 390 and 320, with a 1.5 degree pad) so the land fills the frame. The app Regions route keeps its full geo.view (0 0 1000 378) and legend hint; only the Analyze embed is tight.
- At 1440 the embed is a two-column layout: map left (740 x 293, fluid) and a 344 px right column holding context, controls, region bar, legend and source note with a 28 px gap. The panel section is 447.1 px tall at rest versus 737.9 px in Pass 23 (39.4% shorter); the gap before "Everything in one calculator" drops from 60-104 px to clamp(32px, 4vw, 48px).
- At 390 the panel is 343.9 px tall at rest versus 491.9 px in Pass 23 (30.1% shorter), with a 343 x 135.8 map; at 320 it is 385.2 px versus 572.2 px (32.7% shorter). The section bottom padding is 8 px on mobile. With a region selected and its readout focused the 390 panel is 439.9 px versus 570.9 px in Pass 23 (23% shorter); the rest height meets the 30% target while the readout, region line and default control add back the remaining height.
- Dark-mode embed land is one step higher: #343A40 on #08090A, flat neutral, with the existing background hairline borders and the selected green #3AE374 as the only accent. Light mode stays #C5CBC3 land on #F5F5F1 with #0E7337 unchanged, and the app Regions route keeps #2A2F34 land, the full map frame and the data-count legend hint.
- Duplicated vocabulary is gone inside the embed: "7 of 40 engine regions with data" appears once in the context line, and the embedded map legend shows only Land and Selected region. The app Regions legend keeps its count hint.
- "Use default region" is hidden at rest and after Escape, and appears only when a region is selected; it keeps its size and focus ring when shown. A direct #regions deep link lands with the section top 95-96 px from the viewport top, below the 52/56 px sticky topbar (title top 108-109 px at 390/320 and 153 px at 1440), and the calculator starts immediately so the map is ready without a cut or scroll jump. #regions now has a 96 px scroll margin and a small landing alignment guard while the estimate loads.
- Hover readout collisions are tested per polygon instead of by one union box, so multi-part regions such as France no longer force the readout below the map at 1440; France and the other 39 regions keep the readout over open ocean at a corner (38 bottom-left, 2 bottom-right, 0 below) and the readout never covers the hovered region at 1440, 390 or 320. At 390 and 320 the readout stays static below the map. Tiny marker regions (Bahrain, Hong Kong, Singapore) now have a top-layer hit target above all country paths, so all 40 regions are pointer-reachable at 1440, 390 and 320 as well as by keyboard arrow cycle.
- State sharing is unchanged and rechecked: picking the Netherlands in the panel changes water from 18-269 mL to 6.6-225 mL, CO2 from 3.5-20 g to 2.8-16 g, the meta from 19 possible regions to Region: Netherlands (4 sources), the context from 7 of 40 to 1 of 40, adds region=NL to the URL, and marks the NL ranked row active; Escape restores the totals, removes region from the URL and clears the ranked row.
- Hover, :active and focus-visible states still work on every control: tabs, default control and ranked buttons keep the 2 px solid accent focus ring with 2 px offset; map regions keep the 2.6 px (2.8 px selected) focus stroke and hover/active strokes, including the tiny top-layer hit targets. Everything is visible at rest except the no-op Use default region control.
- Kept Pass 21 to 23 wins: request hub links, connector draw-once, tightened ledger flow, complete label list, flat backgrounds, serif titles, Kleen casing, exact engine values, app #/regions map and routing, and ledger date honesty. Copy, page count and every other page are untouched; the ledger JS and page CSS hashes did not change.
- Verified with 25 screenshots in perf/shots24: Analyze nothing selected, Netherlands selected and hover readout at 1440, 390 and 320 in dark and light (18 core shots), plus France hover, Taiwan no-data hover, NL bar and ranked views, and direct #regions landing at 1440/390/320 (7 extras). A fresh-eyes critic reviewed the set against perf/shots23 and returned PASS: nothing clipped, dim, invisible, boxier or worse than Pass 23; it noted that the 390 selected-plus-readout state is 23% shorter (the rest panel is 30.1%) and that Singapore missed pointer hit-testing at 390/320. The top-layer hit target for tiny regions was added after that review and verified 40/40 pointer hits at all three widths.
- Checks: build-pages OK (plans 6, ledger paid 1,150.0001 kg, 27 public paths, 57 files written, 29 pages optimized); check-product 8/8; check-sources OK (78 source rows, 78 ids resolved, 648 API payloads, 2 export payloads, 19 public hosting / 5 vendor-average); check-ledger 41/41; check-crawl 0 issues (37 HTML, 34 public, 95 URLs, 56 assets); Chromium sweep 30 public pages and 11 app routes at 1440/390/320 dark and light (246 views) with 0 horizontal scroll, 0 gradients and 0 page errors after settle (two 90 ms layout transient overflows at 390 settled to 0 at 990 ms).
