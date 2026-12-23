# Speed & Image Baseline (`speed-baseline.md`)

- **Branch / Commit Measured:** `main` (`a7a74d5`, built on `2026-12-23`)
- **Note on Measurements:**
  - *Measured from build output:* `.next/static` JS/CSS chunk totals, CSS `@import` directives in `src/`, stylesheet `<link>` and `<script src>` counts in built HTML, rendered `<img>` tag counts, and exact source file bytes & pixel dimensions on disk (`public/`).
  - *Estimated:* Rendered display widths (`max-width` / grid column widths derived from CSS & Tailwind classes; not measured in a live browser viewport).

---

## 1. Bundle & Global CSS Summary *(Measured from Build Output)*

- **Total `.next/static` JS Chunks:** `13` files, **619.7 KB** (`634,542` bytes)
- **Total `.next/static` CSS Chunks:** `3` files, **143.7 KB** (`147,198` bytes)
- **Render-Blocking External CSS `@import` Statements in `src/` (`2`):**
  1. `src/app/globals.css:1` — `@import "https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css";` (affects all pages globally)
  2. `src/app/scuba-diving-murudeshwar/scuba.css:1` — `@import url('https://fonts.googleapis.com/css2?family=Montserrat+Alternates:wght@400;500;600;700&display=swap');` (affects `/scuba-diving-murudeshwar`)

---

## 2. Per-Page Baseline Metrics

### A. `/` (Homepage)
- **Images rendered in HTML *(measured)*:** `22` `<img>` tags (`16` unique images, all via `next/image`)
- **Sum of underlying source image bytes *(measured)*:** **1,695.1 KB** across the 22 `<img>` tags
- **Render-blocking CSS *(measured)*:** `2` local `<link rel="stylesheet">` bundles + `1` global external CSS `@import` (`remixicon@4.2.0`)
- **Referenced JS bundle size *(measured)*:** `9` chunks, **616.7 KB**
- **Top 5 largest images:**

| Image Path | Source Size *(Measured)* | Real Dimensions *(Measured)* | Largest Display Width *(Estimate)* | Delivery |
|---|---:|---:|---:|---|
| `/images/optimized/murudeshwara/murudeshwar_diving_experience.webp` | 360.6 KB | 5568 × 4872 (`webp`) | ~440 px (`lg:grid-cols-3` card) | `next/image` |
| `/images/optimized/hero.webp` | 208.7 KB | 1024 × 1024 (`webp`) | 100vw / ~1440 px (desktop hero) | `next/image` (`priority`) |
| `/images/optimized/heromobile.webp` | 208.7 KB | 1024 × 1024 (`webp`) | 100vw / <= 767 px (mobile hero) | `next/image` (`priority`) |
| `/images/netrani-diver.webp` | 179.6 KB | 1024 × 1024 (`webp`) | ~640 px (`lg:grid-cols-2` card) | `next/image` |
| `/images/optimized/murudeshwara/netrani_island_scuba_diving-1600.webp` | 143.3 KB | 1600 × 1400 (`webp`) | ~440 px (`lg:grid-cols-3` card) | `next/image` |

---

### B. `/blog` (Blog Index)
- **Images rendered in HTML *(measured)*:** `37` `<img>` tags (`24` unique images, all via `next/image`; only `idx === 0` has `priority`, remaining `36` use default `loading="lazy"`)
- **Sum of underlying source image bytes *(measured)*:** **6,245.4 KB** across the 37 `<img>` tags
- **Render-blocking CSS *(measured)*:** `2` local `<link rel="stylesheet">` bundles + `1` global external CSS `@import` (`remixicon@4.2.0`)
- **Referenced JS bundle size *(measured)*:** `8` chunks, **595.0 KB**
- **Top 5 largest images:**

| Image Path | Source Size *(Measured)* | Real Dimensions *(Measured)* | Largest Display Width *(Estimate)* | Delivery |
|---|---:|---:|---:|---|
| `/images/optimized/murudeshwara/scuba_diving_near_murudeshwar.webp` | 444.7 KB | 5568 × 4872 (`webp`) | ~440 px (`lg:grid-cols-3` card) | `next/image` |
| `/images/optimized/murudeshwara/netrani_island_underwater_photography.webp` | 414.5 KB | 5568 × 4872 (`webp`) | ~440 px (`lg:grid-cols-3` card) | `next/image` |
| `/images/gallery/aquaride-4.webp` | 237.2 KB | 1024 × 1024 (`webp`) | ~440 px (`lg:grid-cols-3` card) | `next/image` |
| `/images/blog/hero-scuba-diver-netrani-reef.webp` | 235.7 KB | 1600 × 1067 (`webp`) | ~440 px (`lg:grid-cols-3` card) | `next/image` |
| `/images/blog/netrani-coral-reef-fish.jpg` | 227.1 KB | 1200 × 675 (`jpeg`) | ~440 px (`lg:grid-cols-3` card) | `next/image` |

---

### C. `/netrani-scuba-diving` (Package Page)
- **Images rendered in HTML *(measured)*:** `3` `<img>` tags (`3` unique images, all via `next/image`)
- **Sum of underlying source image bytes *(measured)*:** **196.8 KB**
- **Render-blocking CSS *(measured)*:** `2` local `<link rel="stylesheet">` bundles + `1` global external CSS `@import` (`remixicon@4.2.0`)
- **Referenced JS bundle size *(measured)*:** `8` chunks, **595.0 KB**
- **Images present (all `3`):**

| Image Path | Source Size *(Measured)* | Real Dimensions *(Measured)* | Largest Display Width *(Estimate)* | Delivery |
|---|---:|---:|---:|---|
| `/images/netrani-diver.webp` | 179.6 KB | 1024 × 1024 (`webp`) | 100vw / ~1440 px (hero backdrop) | `next/image` (`priority`) |
| `/images/fisher-men.png` | 15.5 KB | 243 × 275 (`png`) | ~192 px (footer icon) | `next/image` |
| `/images/packages-fish.png` | 1.7 KB | 65 × 25 (`png`) | ~128 px (footer icon) | `next/image` |

---

### D. `/scuba-diving-murudeshwar` (Service Page)
- **Images rendered in HTML *(measured)*:** `19` `<img>` tags (`14` unique images — **all 19** from `6` raw `<img>` JSX elements without `next/image`)
- **Sum of underlying source image bytes *(measured)*:** **2,469.6 KB** (served unoptimized at full source resolution because raw `<img>` bypasses `/_next/image`)
- **Render-blocking CSS *(measured)*:** `3` local `<link rel="stylesheet">` bundles + `2` external CSS `@import`s (`remixicon@4.2.0` + Google Fonts `Montserrat Alternates`)
- **Referenced JS bundle size *(measured)*:** `9` chunks, **597.6 KB**
- **Top 5 largest images:**

| Image Path | Source Size *(Measured)* | Real Dimensions *(Measured)* | Largest Display Width *(Estimate)* | Delivery |
|---|---:|---:|---:|---|
| `/images/blog/hero-scuba-diver-netrani-reef.webp` | 235.7 KB | 1600 × 1067 (`webp`) | ~440 px (`.netrani-links` card) | Raw `<img>` |
| `/images/blog/netrani-coral-reef-fish.jpg` | 227.1 KB | 1200 × 675 (`jpeg`) | ~440 px (`.netrani-links` card) | Raw `<img>` |
| `/images/netrani-scuba-cover.webp` | 208.7 KB | 1024 × 1024 (`webp`) | ~440 px (preview / guide card) | Raw `<img>` |
| `/images/group-divers.webp` | 206.3 KB | 1024 × 1024 (`webp`) | ~440 px (`.netrani-links` card) | Raw `<img>` |
| `/images/netrani-diver.webp` | 179.6 KB | 1024 × 1024 (`webp`) | ~640 px (`.netrani-split__img`) | Raw `<img>` |

---

### E. `/blog/murudeshwar-scuba-dive-guide` (Representative Blog Post)
- **Images rendered in HTML *(measured)*:** `6` `<img>` tags (`6` unique images, all via `next/image`)
- **Sum of underlying source image bytes *(measured)*:** **785.4 KB**
- **Render-blocking CSS *(measured)*:** `2` local `<link rel="stylesheet">` bundles + `1` global external CSS `@import` (`remixicon@4.2.0`)
- **Referenced JS bundle size *(measured)*:** `8` chunks, **595.0 KB**
- **Top 5 largest images:**

| Image Path | Source Size *(Measured)* | Real Dimensions *(Measured)* | Largest Display Width *(Estimate)* | Delivery |
|---|---:|---:|---:|---|
| `/images/blog/hero-scuba-diver-netrani-reef.webp` | 235.7 KB | 1600 × 1067 (`webp`) | ~820 px (article cover / inline) | `next/image` |
| `/images/blog/netrani-coral-reef-fish.jpg` | 227.1 KB | 1200 × 675 (`jpeg`) | ~440 px (related card) | `next/image` |
| `/images/group-divers.webp` | 206.3 KB | 1024 × 1024 (`webp`) | ~360 px (sidebar banner) | `next/image` |
| `/images/blog/murudeshwar-dive-boat-departure.jpg` | 99.2 KB | 1200 × 800 (`jpeg`) | ~820 px (inline article image) | `next/image` |
| `/images/fisher-men.png` | 15.5 KB | 243 × 275 (`png`) | ~192 px (footer icon) | `next/image` |
