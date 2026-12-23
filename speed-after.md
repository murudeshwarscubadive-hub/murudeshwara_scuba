# Speed & Image Before vs After Comparison (`speed-after.md`)

- **Branch:** `speed-images` (branched from `main` `a7a74d5` on `2026-12-23`)
- **Measurements:**
  - *Measured from build output:* `.next/static` JS/CSS chunk totals, CSS `@import` counts in `src/`, stylesheet `<link>` tags in built HTML, rendered `<img>` tag counts, raw vs `next/image` delivery counts, and underlying source file sizes/dimensions (`public/`).
  - *Estimated:* Rendered display widths derived from Tailwind/CSS layout rules (no visual browser run was executed).

---

## 1. Before vs After Summary Table

| Metric / Page | Baseline (`main`) | After (`speed-images`) | Delta / Notes |
|---|---:|---:|---|
| External render-blocking `@import` in CSS (`src/`) *(measured)* | `2` (`globals.css`, `scuba.css`) | **`0`** | Moved Remixicon to `layout.tsx` `<head>` with `preconnect`; loaded `Montserrat_Alternates` (`400,500,600,700`, `swap`) via `next/font/google` |
| `.next/static` JS Chunks *(measured)* | `13` files (**619.7 KB**) | `13` files (**619.7 KB**) | `0 KB` |
| `.next/static` CSS Chunks *(measured)* | `3` files (**143.7 KB**) | `3` files (**149.7 KB**) | `+6.0 KB` (`Montserrat Alternates` `@font-face` declarations self-hosted in CSS instead of external Google Fonts stylesheet) |
| Rendered font family (`Montserrat Alternates`) | `@import` (`swap`) | `@font-face { font-family: Montserrat Alternates; font-display: swap }` | Self-hosted by `next/font/google`; `font-family` unchanged |
| `/` Source Image Sum (`22` `<img>`, `16` unique) *(measured)* | **1,695.1 KB** | **1,623.2 KB** | `-71.9 KB` (`netrani-diver.webp` `179.6 KB` -> `/images/optimized/netrani-diver.webp` `107.7 KB`) |
| `/blog` Source Image Sum (`37` `<img>`, `24` unique) *(measured)* | **6,245.4 KB** | **4,739.4 KB** | **`-1,506.0 KB` (`-24.1%`)**; first row (`idx < 3`) `priority`/`eager`, remaining `34` cards `loading="lazy"`; WebP covers used |
| `/netrani-scuba-diving` Source Image Sum (`3` `<img>`) *(measured)* | **196.8 KB** | **124.8 KB** | **`-72.0 KB` (`-36.6%`)** (`netrani-diver.webp` -> `107.7 KB` WebP copy) |
| `/scuba-diving-murudeshwar` Source Image Sum (`19` `<img>`, `14` unique) *(measured)* | **2,469.6 KB** (`19` raw `<img>`) | **1,755.5 KB** (`8` `next/image` + `11` raw `<img>` with `loading="lazy"` + `decoding="async"`) | **`-714.1 KB` (`-28.9%`)**; `4` raw `<img>` JSX sites converted to `next/image`, `2` mixed-ratio loops left as `<img>` with `decoding="async"` |
| `/blog/murudeshwar-scuba-dive-guide` Source Image Sum (`6` `<img>`) *(measured)* | **785.4 KB** | **444.7 KB** | **`-340.7 KB` (`-43.4%`)** |

---

## 2. Optimized Images Created (`<= 150 KB`, Originals Preserved)

| Original File | Original Size / Dims | Optimized WebP Copy | New Size / Dims |
|---|---:|---|---:|
| `/images/netrani-diver.webp` | 179.6 KB (`1024×1024`) | `/images/optimized/netrani-diver.webp` | **107.7 KB** (`900×900`) |
| `/images/netrani-scuba-cover.webp` | 208.7 KB (`1024×1024`) | `/images/optimized/netrani-scuba-cover.webp` | **114.7 KB** (`800×800`) |
| `/images/group-divers.webp` | 206.3 KB (`1024×1024`) | `/images/optimized/group-divers.webp` | **110.1 KB** (`800×800`) |
| `/images/gandhada-gudi-netrani.webp` | 161.8 KB (`1024×1024`) | `/images/optimized/gandhada-gudi-netrani.webp` | **100.3 KB** (`880×880`) |
| `/images/gallery/aquaride-1.webp` | 173.3 KB (`1024×1024`) | `/images/optimized/gallery/aquaride-1.webp` | **99.5 KB** (`880×880`) |
| `/images/gallery/aquaride-4.webp` | 237.2 KB (`1024×1024`) | `/images/optimized/gallery/aquaride-4.webp` | **128.3 KB** (`800×800`) |
| `/images/blog/hero-scuba-diver-netrani-reef.webp` | 235.7 KB (`1600×1067`) | `/images/optimized/blog/hero-scuba-diver-netrani-reef.webp` | **134.2 KB** (`1200×800`) |
| `/images/blog/netrani-coral-reef-fish.jpg` | 227.1 KB (`1200×675`) | `/images/optimized/blog/netrani-coral-reef-fish.webp` | **136.5 KB** (`1200×675`) |
| `/images/blog/murudeshwar-dive-boat-departure.jpg` | 99.2 KB (`1200×800`) | `/images/optimized/blog/murudeshwar-dive-boat-departure.webp` | **46.8 KB** (`1200×800`) |
| `/images/blog/scuba-instructor-hand-signal.jpg` | 139.4 KB (`1200×800`) | `/images/optimized/blog/scuba-instructor-hand-signal.webp` | **64.1 KB** (`1200×800`) |

*(Note: `/images/blog/snorkelling-fish-netrani.jpg` `175.6 KB` references in `posts.ts` were switched to existing `/images/blog/snorkelling-fish-netrani.webp` `92.6 KB`.)*

---

## 3. Step 5 Verification & HTML Content Comparison

- **Image existence on disk:** `59 / 59` unique `/images/*` and `/hero*.webp` paths referenced in `src/` and `public/llms*.txt` exist (`0` missing).
- **Pre vs Post HTML Comparison (`main` vs `speed-images`):**
  - Visible `<main>` text diffs: **0**
  - `<title>` diffs: **0**
  - `<meta name="description">` diffs: **0**
  - `<a href>` link diffs: **0**
  - JSON-LD non-image schema diffs: **0** (`22` blog-related pages updated only `BlogPosting.image` / `image` URLs to the new `< 150 KB` WebP cover paths)
- **Forbidden strings (`1,999`, `10-59`, `nitrox`, `HowTo`, `{{`, `utm_source`, `917349142750`, `₹3,499`, `₹4,499`):** **0**
- **`LocalBusiness` JSON-LD count:** `1` on `/`, `1` on `/contact`, `0` elsewhere.
