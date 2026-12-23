# Large Images Report (> 500 KB) — `large-images-report.md`

**Repository:** `murudeshwara_scuba` (report-only; no images were modified)  
**Built Output (`.next/`) Images > 500 KB:** `0` (`public/` assets are served from `public/` rather than copied into `.next/`)  
**`public/` Images > 500 KB Used by a Page:** `32` (`30` rendered visually on pages or in CSS backgrounds + `2` referenced only in OG/Twitter/JSON-LD metadata; `5` additional unreferenced backup originals > 500 KB in `public/` are noted at the bottom).

---

## Images > 500 KB Used by Pages

| Image Path (`public/...`) | Dimensions | Size (KB) | Size (Bytes) | Where Used (Page / Component) | Largest Displayed Width (`sizes` / CSS) | Suggested Resize Width |
|---|---:|---:|---:|---|---|---|
| `/images/murudeshwara/netrani_island_scuba_diving.webp` | 5568×4872 | 4,114.4 KB | 4,213,170 | `/gallery` (`src/app/gallery/page.tsx`, `<Image width={800} height={600}>`, plus OG/JSON-LD) | `~720px` (1-col `<768px`) / `~485px` (3-col `1600px` container); no `sizes` prop (`100vw` default) | `1200px` (`970px–1440px` for 2×) |
| `/images/murudeshwara/murudeshwar_scuba_diving.webp` | 5568×4872 | 3,592.5 KB | 3,678,766 | `/gallery` (`src/app/gallery/page.tsx:51`) | `~720px` (1-col `<768px`) / `~485px` (`lg:columns-3` in `max-w-[1600px]`); no `sizes` (`100vw`) | `1200px` |
| `/images/murudeshwara/murudeshwar_scuba_diver.webp` | 5568×4872 | 3,538.4 KB | 3,623,356 | `/gallery` (`page.tsx:71`) & blog markdown (`posts.ts:349` via `blog/[slug]/page.tsx`) | `~750px` CSS (`sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"`) | `1200px` (up to `1600px` for 2×) |
| `/images/murudeshwara/netrani_island_underwater_diving.webp` | 5568×4872 | 3,383.9 KB | 3,465,122 | `/gallery` (`page.tsx:86`) & blog markdown (`posts.ts:349`) | `~750px` CSS (`sizes` max `800px`) | `1200px` (up to `1600px` for 2×) |
| `/images/murudeshwara/netrani_island_sea_diving.webp` | 5568×4872 | 3,369.2 KB | 3,450,088 | `/gallery` (`page.tsx:96`) & blog markdown (`posts.ts:531`) | `~750px` CSS (`sizes` max `800px`) | `1200px` (up to `1600px` for 2×) |
| `/images/murudeshwara/GP013752.webp` | 5568×4872 | 3,108.2 KB | 3,182,828 | `/gallery` (`page.tsx:116`) | `~720px` (1-col `<768px`) / `~485px` (`lg:columns-3`); no `sizes` (`100vw`) | `1200px` |
| `/images/murudeshwara/netrani_island_marine_life.webp` | 5568×4872 | 2,509.7 KB | 2,569,946 | `/gallery` (`page.tsx:76`) & blog markdown (`posts.ts:440, 712`) | `~750px` CSS (`sizes` max `800px`) | `1200px` (up to `1600px` for 2×) |
| `/images/murudeshwara/netrani_island_coral_reef.webp` | 5568×4872 | 2,432.6 KB | 2,490,984 | `/gallery` (`page.tsx:66`) & blog markdown (`posts.ts:349, 440, 531`) | `~750px` CSS (`sizes` max `800px`) | `1200px` (up to `1600px` for 2×) |
| `/images/murudeshwara/netrani_island_diving_experience.webp` | 5568×4872 | 2,429.3 KB | 2,487,646 | `/gallery` (`page.tsx:91`) | `~720px` (1-col `<768px`) / `~485px` (`lg:columns-3`); no `sizes` (`100vw`) | `1200px` |
| `/images/murudeshwara/netrani_scuba_diver_underwater.webp` | 5568×4872 | 2,429.3 KB | 2,487,646 | `/gallery` (`page.tsx:106`) & blog markdown (`posts.ts:712, 1052`) | `~750px` CSS (`sizes` max `800px`) | `1200px` (up to `1600px` for 2×) |
| `/images/murudeshwara/murudeshwar_underwater_diving.webp` | 5568×4872 | 2,373.4 KB | 2,430,404 | `/gallery` (`page.tsx:81`) | `~720px` (1-col `<768px`) / `~485px` (`lg:columns-3`); no `sizes` (`100vw`) | `1200px` |
| `/images/murudeshwara/scuba_diving_near_murudeshwar.webp` | 5568×4872 | 1,932.6 KB | 1,978,944 | `/gallery` (`page.tsx:111`) | `~720px` (1-col `<768px`) / `~485px` (`lg:columns-3`); no `sizes` (`100vw`) | `1200px` |
| `/images/murudeshwara/netrani_island_underwater_photography.webp` | 5568×4872 | 1,728.9 KB | 1,770,426 | `/gallery` (`page.tsx:101`) & blog markdown (`posts.ts:621`) | `~750px` CSS (`sizes` max `800px`) | `1200px` (up to `1600px` for 2×) |
| `/images/murudeshwara/murudeshwar_diving_experience.webp` | 5568×4872 | 1,440.4 KB | 1,474,936 | `/gallery` (`page.tsx:61`) & blog markdown (`posts.ts:440`) | `~750px` CSS (`sizes` max `800px`) | `1200px` (up to `1600px` for 2×) |
| `/images/gallery/aquaride-4.jpg` | 1024×1024 | 1,079.9 KB | 1,105,850 | Blog markdown (`posts.ts:1091` via `blog/[slug]/page.tsx`) | `~750px` CSS (`sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"`) | `800px` (or `1024px` WebP re-encode) |
| `/images/group-divers.png` | 1024×1024 | 1,045.8 KB | 1,070,898 | Blog markdown (`posts.ts:1304`) & OG/Twitter on `/bulk-scuba-booking`, `/intro-scuba-diving` | `~750px` CSS (`sizes` max `800px`) on blog post; OG `1200×630` | `800px`–`1024px` (or switch markdown to existing `/images/group-divers.webp`, `206.3 KB`) |
| `/images/netrani-scuba-cover.png` | 1024×1024 | 1,025.0 KB | 1,049,592 | `/scuba-diving-murudeshwar` hero CSS (`scuba.css:1684, 1967` `.netrani-hero`) & `/blog` OG metadata | Full-width hero `.service-hero` (`96vw` desktop / `calc(100% - 1rem)` mobile, up to `~1840px` on 1920px screens) | `1024px`–`1440px` WebP (or switch CSS `image-set` to `/images/netrani-scuba-cover.webp`, `208.7 KB`) |
| `/images/optimized/murudeshwara/netrani_island_scuba_diving.webp` | 5568×4872 | 1,011.2 KB | 1,035,456 | Homepage gallery item 1 (`src/app/page.tsx:1469`) & blog `coverImage` (`posts.ts:276, 915`) | Homepage: `sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 66vw"` (`~995px` in `max-w-[1600px]`); Blog hero: `sizes="100vw"` (`1920px` full-bleed) | `1600px` (covers `100vw` blog hero & `~1000px` bento) |
| `/images/optimized/murudeshwara/murudeshwar_scuba_diving.webp` | 5568×4872 | 942.5 KB | 965,094 | Homepage gallery item 2 (`src/app/page.tsx:1488`) | `sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"` (`~720px` `<768px` / `~485px` desktop) | `1200px` (`~970px` for 2× desktop bento) |
| `/images/gallery/aquaride-1.jpg` | 1024×1024 | 948.9 KB | 971,720 | Blog markdown (`posts.ts:621` via `blog/[slug]/page.tsx`) | `~750px` CSS (`sizes` max `800px`) | `800px`–`1024px` (or switch markdown to existing `/images/gallery/aquaride-1.webp`, `173.3 KB`) |
| `/images/gallery/gallery-8.jpg` | 1024×1024 | 876.4 KB | 897,476 | `/team` (`src/app/team/page.tsx:59`, `md:grid-cols-3`, `h-64`) | `~720px` stacked `<768px` / `320px` on desktop (`max-w-5xl` 3-col); no `sizes` (`100vw`) | `800px` (or switch to existing `/images/gallery/gallery-8.webp`, `140.4 KB` + add `sizes`) |
| `/images/optimized/murudeshwara/netrani_island_sea_diving.webp` | 5568×4872 | 854.4 KB | 874,950 | Blog `coverImage` (`posts.ts:250, 468`) rendered in `blog/[slug]` hero & `/blog` grid | Blog hero: `sizes="100vw"` (`1920px` full-bleed); Blog grid: `33vw` (`~380px`) | `1600px` |
| `/images/gallery/gallery-7.jpg` | 1024×1024 | 836.4 KB | 856,510 | `/team` (`src/app/team/page.tsx:53`, `md:grid-cols-3`, `h-64`) | `~720px` stacked `<768px` / `320px` on desktop (`max-w-5xl` 3-col); no `sizes` (`100vw`) | `800px` (or switch to existing `/images/gallery/gallery-7.webp`, `131.8 KB` + add `sizes`) |
| `/images/optimized/murudeshwara/netrani_island_underwater_diving.webp` | 5568×4872 | 831.4 KB | 851,378 | Blog `coverImage` (`posts.ts:649`) rendered in `blog/[slug]` hero & `/blog` grid | Blog hero: `sizes="100vw"` (`1920px` full-bleed); Blog grid: `33vw` (`~380px`) | `1600px` |
| `/images/optimized/murudeshwara/GP013752.webp` | 5568×4872 | 776.7 KB | 795,292 | Blog `coverImage` (`posts.ts:995`) rendered in `blog/[slug]` hero & `/blog` grid | Blog hero: `sizes="100vw"` (`1920px` full-bleed); Blog grid: `33vw` (`~380px`) | `1600px` |
| `/images/optimized/murudeshwara/netrani_island_marine_life.webp` | 5568×4872 | 670.9 KB | 686,986 | Homepage gallery item 4 (`page.tsx:1526`) & blog `coverImage` (`posts.ts:49`) | Homepage bento: `sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"` (`~485px` desktop); Blog hero: `sizes="100vw"` | `1600px` |
| `/images/optimized/murudeshwara/netrani_island_diving_experience.webp` | 5568×4872 | 633.5 KB | 648,688 | Blog `coverImage` (`posts.ts:109`) rendered in `blog/[slug]` hero & `/blog` grid | Blog hero: `sizes="100vw"` (`1920px` full-bleed); Blog grid: `33vw` (`~380px`) | `1600px` |
| `/images/optimized/murudeshwara/netrani_scuba_diver_underwater.webp` | 5568×4872 | 633.5 KB | 648,688 | Blog `coverImage` (`posts.ts:165, 1037`) rendered in `blog/[slug]` hero & `/blog` grid | Blog hero: `sizes="100vw"` (`1920px` full-bleed); Blog grid: `33vw` (`~380px`) | `1600px` |
| `/images/optimized/murudeshwara/netrani_island_coral_reef.webp` | 5568×4872 | 607.1 KB | 621,700 | Homepage gallery item 3 (`page.tsx:1507`) & blog `coverImage` (`posts.ts:829`) | Homepage bento: `sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"` (`~485px` desktop); Blog hero: `sizes="100vw"` | `1600px` |
| `/images/puneeth-rajkumar-netrani.png` | 715×462 | 579.8 KB | 593,728 | `/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar` (`blog/[slug]/page.tsx:717`) | `sizes="(max-width: 768px) 100vw, 768px"` (`~704px` inside article column) | Keep `715px` width (already smaller than `768px`; re-encode as WebP/compressed PNG) |

### Metadata / JSON-LD-Only References (> 500 KB in `public/`, not rendered visually in `<img>`)

| Image Path (`public/...`) | Dimensions | Size (KB) | Size (Bytes) | Where Referenced | Note |
|---|---:|---:|---:|---|---|
| `/hero.webp` | 1024×1024 | 1,025.0 KB | 1,049,592 | `layout.tsx`, `page.tsx`, `contact/page.tsx`, `how-to-reach-murudeshwar/page.tsx`, `business-schema.ts` | Visible hero was moved to `/images/optimized/hero.webp` (`208.7 KB`); suggest replacing metadata target with compressed `1200×630` OG JPEG/WebP. |
| `/images/netrani-diver.png` | 1024×1024 | 997.1 KB | 1,020,989 | `/netrani-scuba-diving`, `/scuba-diving-murudeshwar` OG/JSON-LD, `blog/page.tsx` fallback | Visible hero already uses `/images/netrani-diver.webp` (`179.6 KB`); suggest pointing OG/schema fallback to compressed WebP/JPEG (`1200×630` or `1024px`). |

### Unused `public/` Assets > 500 KB (Original Backups Left Untouched)

The following `5` files in `public/` exceed `500 KB` (`1024×1024` / `715×462`) and have `0` references in `src/`:
- `/heromobile.webp` (`1024×1024`, `1,025.0 KB` — replaced visibly by `/images/optimized/heromobile.webp`)
- `/images/gallery/aquaride-2.jpg` (`1024×1024`, `973.2 KB`)
- `/images/gandhada-gudi-netrani.png` (`1024×1024`, `930.2 KB` — replaced by `.webp`)
- `/images/deep-dive.png` (`1024×1024`, `695.3 KB` — replaced by `.webp`)
- `/images/puneeth-gandhada-gudi.png` (`715×462`, `579.8 KB`)
