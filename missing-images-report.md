# Missing Images Investigation & Replacement Report (`missing-images-report.md`)

- **Repository:** `murudeshwara_scuba` (`fix-missing-images` branch)
- **Full `src/` Scan Summary:** `66` distinct `/images/*` / root asset paths referenced across `src/`; **`5` missing paths found** (the `5` target paths below) and **`0` additional missing paths**.

---

## 1. Investigation of the 5 Missing Image Files

| Missing Path | Present in `public/` or `src/` (any folder/ext)? | Git History (`git log --all --stat` & `--diff-filter=D`) | Resolution |
|---|---|---|---|
| `/images/gallery/gallery-9.jpg` | No (`gallery-1..6.webp`, `gallery-7/8.{jpg,webp}` exist; no `gallery-9.*`) | **Never existed in git** | Replaced with existing asset |
| `/images/blog/gokarna-murudeshwar.jpg` | No (neither path nor similar filename) | **Never existed in git** | Replaced with existing asset |
| `/images/blog/bangalore-murudeshwar.jpg` | No (neither path nor similar filename) | **Never existed in git** | Replaced with existing asset |
| `/images/blog/murudeshwar-itinerary.jpg` | No (neither path nor similar filename) | **Never existed in git** | Replaced with existing asset |
| `/images/blog/places-near-murudeshwar.jpg` | No (neither path nor similar filename) | **Never existed in git** | Replaced with existing asset |

*(Note: `git log --all --diff-filter=D --name-only` across the entire repository history shows only `parse_odt_1_nov15.js` deleted in `a360d93`; none of these 5 image files were ever committed or deleted.)*

---

## 2. Exact Source Replacements Applied (`4` distinct blog covers + `/team` portrait)

| Source File & Line | Old Path | New Path | Size & Dimensions | Why This Existing Image Fits |
|---|---|---|---|---|
| `src/app/team/page.tsx:65` | `/images/gallery/gallery-9.jpg` | `/images/gallery/gallery-1.webp` | 91.7 KB (768×878) | Authentic Netrani underwater diver portrait; already serves as `/team` OpenGraph image and matches the existing `alt` text for Pooja Hegde (`PADI Scuba Instructor`). |
| `src/data/posts.ts:1958` (`gokarna-to-murudeshwar-travel-guide`) | `/images/blog/gokarna-murudeshwar.jpg` | `/images/blog/murudeshwar-dive-boat-departure.jpg` | 99.2 KB (1200×800) | Scenic coastal ocean vessel heading offshore along the Arabian Sea corridor, fitting the coastal Gokarna-to-Murudeshwar journey and dive planning topic. |
| `src/data/posts.ts:2007` (`bangalore-to-murudeshwar-travel-guide`) | `/images/blog/bangalore-murudeshwar.jpg` | `/images/optimized/hero.webp` | 208.7 KB (1024×1024) | Flagship Murudeshwar & Netrani underwater scuba diving hero image (previously unused on `/blog`), directly fitting the Bangalore weekend scuba trip guide. |
| `src/data/posts.ts:2056` (`ultimate-murudeshwar-itinerary-guide`) | `/images/blog/murudeshwar-itinerary.jpg` | `/images/blog/netrani-coral-reef-fish.jpg` | 227.1 KB (1200×675) | Wide `16:9` Netrani coral reef ecosystem photograph (previously unused on `/blog`), serving cleanly for the blog hero card and resolving the `/blog/ultimate-murudeshwar-itinerary-guide` `og:image` `404`. |
| `src/data/posts.ts:2105` (`best-places-to-visit-near-murudeshwar`) | `/images/blog/places-near-murudeshwar.jpg` | `/images/blog/snorkelling-fish-netrani.webp` | 92.6 KB (1200×800) | Crisp `1200×800` marine life & snorkelling scene off Murudeshwar, highlighting Netrani Island alongside land-based Uttara Kannada sightseeing. |

---

## 3. Additional Missing Paths Found in Step 3 (`src/` Full Scan)

- **Additional missing paths found:** `0` (`61` remaining distinct references across TSX, CSS `url()`/`image-set()`, JSON data, metadata, and JSON-LD all resolve on disk in `public/`).
