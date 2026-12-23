# Live Speed & Images Verification (`live-speed-test.md`)

- **Live URL:** `https://www.murudeshwarscubadive.in`
- **Verified Date:** `2026-12-23`
- **Backup Tag (`pre-speed-backup`):** `a7a74d53546d0ff66fc9f82e188b28ff75a92071` (`a7a74d5`)
- **Branch / Merge Commit (`main`):** `41d19d2209f6edcbcade9122ce1d32e81ea74068` (`41d19d2`, merging `speed-images` `716f518`)
- **Vercel Deploy Status:** Live (`deploysSpeedChanges: true`, `hasRemixPreconnect: true`)
- **Visual Testing Note:** **Not tested visually in a live browser**; all checks below were verified via HTTP requests (`curl.exe -sI` / `fetch`) and HTML/CSS inspection.

---

## 1. Failures

**0 failures.** All live SEO, image, internal link, forbidden-string, and `LocalBusiness` checks passed after deploying `41d19d2`.

---

## 2. Live Image Bytes vs Baseline (`/`, `/blog`, `/netrani-scuba-diving`)

> *Note on Measurement Basis:* Baseline figures (`speed-baseline.md`) measure the sum of underlying disk file sizes (`public/`), whereas live `/_next/image` max-`src` (`w=3840&q=75`) bytes measure actual WebP responses returned by Vercel Image Optimization for the `<img src>` URLs (`srcset` selects smaller widths such as `640px`–`1080px` in actual mobile/desktop browsers).

| Page | Baseline Source Sum *(Measured)* | After Source Sum *(Measured)* | Live Unique `img src` WebP Bytes *(Measured)* | Live All-Tag `img src` WebP Bytes *(Measured)* | Delivery Notes |
|---|---:|---:|---:|---:|---|
| `/` | 1,695.1 KB | 1,623.2 KB | **1,182.9 KB** | **1,190.7 KB** (`22` tags, `16` unique) | `next/image` across all `22` images |
| `/blog` | 6,245.4 KB | 4,739.4 KB | **2,197.8 KB** | **3,442.0 KB** (`37` tags, `24` unique) | First row (`idx < 3`) `priority`/`eager`; remaining `34` cards `loading="lazy"` |
| `/netrani-scuba-diving` | 196.8 KB | 124.8 KB | **110.5 KB** | **110.5 KB** (`3` tags, `3` unique) | Hero image shrunk `179.6 KB` -> `107.7 KB` source (`101.8 KB` live WebP) |
| `/scuba-diving-murudeshwar` *(bonus)* | 2,469.6 KB | 1,755.5 KB | **1,150.3 KB** | **1,586.6 KB** (`19` tags, `15` unique) | `4` raw `<img>` JSX tags -> `next/image`; `2` mixed-ratio loops kept as `<img>` with `loading="lazy"` + `decoding="async"` |

---

## 3. Sitewide Live SEO & Asset Verification

| Verification Check | Result |
|---|---|
| `/sitemap.xml` URLs returning HTTP `200` | **58 / 58 PASS** (`0` non-200) |
| Internal `<a href>` destinations across all 58 sitemap pages (`curl -sI`) | **58 / 58 unique URLs HTTP 200 PASS** (`0` non-200) |
| Image URLs across all 58 pages (`<img>` src, `og:image`, `twitter:image`) returning `200` + `image/*` | **86 / 86 unique URLs PASS** (`0` failures) |
| One `<h1>` per page | **58 / 58 PASS** (`0` failures) |
| `<title>` `<= 60` chars & meta description `115–160` chars | **58 / 58 PASS** (`0` failures; identical to pre-speed `main`) |
| Forbidden strings (`1,999`, `10-59`, `nitrox`, `HowTo`, `{{`, `utm_source`, `917349142750`, `₹3,499`, `₹4,499`) | **0 hits across all 9 patterns PASS** |
| `LocalBusiness` JSON-LD count | **`1` on `/`, `1` on `/contact`, `0` elsewhere PASS** |
