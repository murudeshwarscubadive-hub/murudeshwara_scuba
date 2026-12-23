# Technical Fixes Log (`technical-fixes-log.md`)

**Repository:** `murudeshwara_scuba`  
**Branch:** `technical-fixes`  
**Commit Hash:** `6402da47634e4442dee13314895090a7f03646c5` (`6402da4`)  
**Commit Message:** `Technical fixes: schema, mobile layout, speed, llms links, dates`  
**Not merged, not pushed.** (`netrani_scuba_dive` untouched; `src/data/business-facts.ts`, phone numbers, prices, and hours untouched.)

---

## STEP 1 — One Business Entity (`@id: https://www.murudeshwarscubadive.in/#business`)

- **Shared helper created:** `src/lib/business-schema.ts` exporting `BUSINESS_ID`, `BUSINESS_REF`, and `getBusinessSchema()`.
  - Outputs `["LocalBusiness", "SportsActivityLocation"]` with `@id: "https://www.murudeshwarscubadive.in/#business"` and only adds `openingHours` when `businessFacts.officeHours` is non-null (currently `null`, so `0` `openingHours` blocks are output anywhere).
- **Previously output a full business block (`53` pages total):**
  - `/` (`src/app/page.tsx` — `#location` `LocalBusiness`/`SportsActivityLocation` + separate `#organization` + inline `SportsActivityLocation` in `Offer.itemOffered.provider`)
  - `/scuba-diving-murudeshwar` (`src/app/scuba-diving-murudeshwar/page.tsx` + `scuba-diving-data.json` — `#scuba` `LocalBusiness` with conflicting address/hours)
  - `/netrani-scuba-diving` (`src/app/netrani-scuba-diving/page.tsx` — inline `SportsActivityLocation` with phone & address inside `Service.provider`)
  - All `50` blog posts (`/blog/[slug]`, `src/app/blog/[slug]/page.tsx` — standalone `LocalBusiness` + full `Organization` `publisher`)
  - *(Note: `/contact` previously repeated phone/email via inline `ContactPage.contactPoint`)*
- **Now output the full business block (`2` pages only):**
  - `/` (`src/app/page.tsx`) and `/contact` (`src/app/contact/page.tsx`).
- **Pages referencing `{ "@id": "https://www.murudeshwarscubadive.in/#business" }` only (`0` repeated address/phone/hours):**
  - `/scuba-diving-murudeshwar` (`webPage.publisher`, `webPage.about`, `service.provider`, `product.offers.seller`)
  - `/netrani-scuba-diving` (`Service.provider`)
  - All `50` `/blog/[slug]` pages (`BlogPosting.publisher`, `BlogPosting.about`, and fallback `author`)
  - `/blog` (`Blog.publisher`), `/gallery` (`ImageGallery.publisher`), `/bulk-scuba-booking` (`WebPage.about`), `/how-to-reach-murudeshwar` (`WebPage.about`), `/team` (`AboutPage.about`)

---

## STEP 2 — Remove Leftover `HowTo` Schema

- **Files changed (`2`):**
  1. `src/app/scuba-diving-murudeshwar/page.tsx`: removed `pageData.howTo` from `schemas`.
  2. `src/app/scuba-diving-murudeshwar/scuba-diving-data.json`: removed the `"howTo"` JSON object while keeping `BreadcrumbList`, `FAQPage`, `WebPage`, `Service`, and `Product`.
- **Verification across all `64` built HTML pages:** `Total HowTo schemas across all HTML: 0`.

---

## STEP 3 — Mobile Layout (`WhatsApp` Floating Button & `/contact`)

- **Browser visual inspection status:** Could **not** visually test at `320px`, `375px`, and `414px` in Chrome because Chrome DevTools remote debugging (`chrome://inspect/#remote-debugging`) is not enabled in the local browser (`DevToolsActivePort` missing / `Unexpected server response: 403`). Described strictly in CSS terms below:
- **WhatsApp button (`src/components/FloatingWhatsApp.tsx`):**
  - Button padding `p-4` (`16px` × 2) + icon `w-6 h-6` (`24px`) = `56px` height.
  - Updated fixed positioning to `bottom-[calc(5.75rem+env(safe-area-inset-bottom))] md:bottom-6 right-[max(1rem,env(safe-area-inset-right))] sm:right-6`, keeping it inside viewport safe-area insets on `< 640px` while still clearing the homepage mobile sticky CTA bar (`bottom-4`, `~64px` high).
- **Main & footer bottom padding (`src/app/globals.css` & `src/components/Footer.tsx`):**
  - Added `@media (max-width: 639px) { main { padding-bottom: calc(5rem + env(safe-area-inset-bottom)); } }` (`5rem = 80px`, exceeding `56px + 16px = 72px`) so `<main>` bottom content clears fixed bottom controls on narrow viewports.
  - Updated `<footer>` bottom padding from `pb-12` to `pb-28 sm:pb-12` (`112px` below `640px`).
- **`/contact` heading & phone/email cards (`src/app/contact/page.tsx`):**
  - Changed `<h1>` from `leading` default + `tracking-tight` to `leading-[1.2] md:leading-[1.1] tracking-normal md:tracking-tight` so wrapped uppercase lines have generous vertical clearance and positive/neutral tracking.
  - Changed `<h2>` cards to `leading-snug tracking-wider`, card padding from `p-8` to `p-6 sm:p-8` (more horizontal breathing room at `320px`/`375px`/`414px`), phone `<p>` to `text-xl sm:text-2xl leading-snug`, and email `<p>` to `text-base sm:text-xl leading-snug break-all` so long email text does not overflow at `320px`.

---

## STEP 4 — Homepage Heading Spacing

- Searched `src/` and `.next/server/app/*.html`: `"INNETRANI"` does **not** exist in `murudeshwara_scuba`.
- **Homepage `<h1>` (`src/app/page.tsx` -> `.next/server/app/index.html`):**
  - **Before:** `<h1>Scuba Diving in <br/><span ...>Murudeshwar</span></h1>` -> stripped text: `"Scuba Diving in Murudeshwar"` (already had a space after `in`).
  - **After:** Unchanged (`"Scuba Diving in Murudeshwar"` — verified in `.next/server/app/index.html`).
- **Two package-card `<h3>` double-space fixes (`src/app/page.tsx`):**
  - **Before:** `"Netrani Island <br /> Deep Reef Dive"` and `"Netrani Island <br /> Extended Deep Dive"` (produced `"Netrani Island  Deep Reef Dive"` / `"Netrani Island  Extended Deep Dive"`).
  - **After:** `"Netrani Island <br />Deep Reef Dive"` and `"Netrani Island <br />Extended Deep Dive"` -> verified in `.next/server/app/index.html` as `"Netrani Island Deep Reef Dive"` and `"Netrani Island Extended Deep Dive"`.

---

## STEP 5 — Speed & Image Compression

- **Homepage `<h1>` visibility:** Verified `src/app/page.tsx` `<h1>` already had **no** fade-in class or `opacity: 0` animation (`opacity: 1` immediately on load).
- **Priority & `sizes` attributes:**
  - Added `fetchPriority="high"` and `sizes="100vw"` alongside `priority` on the first visible images of `/` (`/images/optimized/hero.webp` & `/images/optimized/heromobile.webp`), `/netrani-scuba-diving` (`/images/netrani-diver.webp`), `/blog/[slug]` (hero `coverImage`, removing `priority` from mid-article newspaper image), `/scuba-diving-murudeshwar` (`<img>` `/images/netrani-diver.webp`), and index `0` of `/blog`.
  - Added responsive `sizes` to all lower homepage `<Image>` components (package cards `(max-width: 1024px) 100vw, 512px`, gallery bento grid `66vw`/`33vw` desktop vs `100vw`/`50vw` mobile/tablet, CTA fish `(max-width: 768px) 256px, 380px`, decorative icons) and footer decorative images (`192px`, `128px`).
- **`27` compressed WebP assets (`43,831.8 KB` -> `10,552.4 KB`, `-75.9%`, exact dimensions & original files preserved untouched, alt text unchanged):**
  - `/images/netrani-diver.png` -> `/images/netrani-diver.webp` (`1024x1024`): `997.1 KB` -> `179.6 KB` (`-82.0%`)
  - `/images/deep-dive.png` -> `/images/deep-dive.webp` (`1024x1024`): `695.3 KB` -> `71.9 KB` (`-89.7%`)
  - `/images/netrani-scuba-cover.png` -> `/images/netrani-scuba-cover.webp` (`1024x1024`): `1025.0 KB` -> `208.7 KB` (`-79.6%`)
  - `/images/group-divers.png` -> `/images/group-divers.webp` (`1024x1024`): `1045.8 KB` -> `206.3 KB` (`-80.3%`)
  - `/images/gandhada-gudi-netrani.png` -> `/images/gandhada-gudi-netrani.webp` (`1024x1024`): `930.2 KB` -> `161.8 KB` (`-82.6%`)
  - `/images/sideimg.png` -> `/images/sideimg.webp` (`620x1165`): `172.9 KB` -> `99.0 KB` (`-42.8%`)
  - `/images/tropical-fish1.png` -> `/images/tropical-fish1.webp` (`500x500`): `158.1 KB` -> `15.8 KB` (`-90.0%`)
  - `/images/blog/hero-scuba-diver-netrani-reef.jpg` -> `.webp` (`1600x1067`): `368.9 KB` -> `235.7 KB` (`-36.1%`)
  - `/images/blog/snorkelling-fish-netrani.jpg` -> `.webp` (`1200x800`): `175.6 KB` -> `92.6 KB` (`-47.3%`)
  - `/images/gallery/aquaride-1.jpg` -> `.webp` (`1024x1024`): `948.9 KB` -> `173.3 KB` (`-81.7%`)
  - `/images/gallery/aquaride-4.jpg` -> `.webp` (`1024x1024`): `1079.9 KB` -> `237.2 KB` (`-78.0%`)
  - `/images/gallery/gallery-7.jpg` -> `.webp` (`1024x1024`): `836.4 KB` -> `131.8 KB` (`-84.2%`)
  - `/images/gallery/gallery-8.jpg` -> `.webp` (`1024x1024`): `876.4 KB` -> `140.4 KB` (`-84.0%`)
  - `/hero.webp` -> `/images/optimized/hero.webp` (`1024x1024`): `1025.0 KB` -> `208.7 KB` (`-79.6%`)
  - `/heromobile.webp` -> `/images/optimized/heromobile.webp` (`1024x1024`): `1025.0 KB` -> `208.7 KB` (`-79.6%`)
  - `12` `/images/murudeshwara/*.webp` files (`5568x4872`) -> `/images/optimized/murudeshwara/*.webp`:
    - `netrani_island_scuba_diving.webp`: `4114.4 KB` -> `1011.2 KB` (`-75.4%`)
    - `murudeshwar_scuba_diving.webp`: `3592.5 KB` -> `942.5 KB` (`-73.8%`)
    - `netrani_island_underwater_diving.webp`: `3383.9 KB` -> `831.4 KB` (`-75.4%`)
    - `netrani_island_sea_diving.webp`: `3369.2 KB` -> `854.4 KB` (`-74.6%`)
    - `GP013752.webp`: `3108.2 KB` -> `776.7 KB` (`-75.0%`)
    - `netrani_island_marine_life.webp`: `2509.7 KB` -> `670.9 KB` (`-73.3%`)
    - `netrani_island_coral_reef.webp`: `2432.6 KB` -> `607.1 KB` (`-75.0%`)
    - `netrani_island_diving_experience.webp`: `2429.3 KB` -> `633.5 KB` (`-73.9%`)
    - `netrani_scuba_diver_underwater.webp`: `2429.3 KB` -> `633.5 KB` (`-73.9%`)
    - `scuba_diving_near_murudeshwar.webp`: `1932.6 KB` -> `444.7 KB` (`-77.0%`)
    - `netrani_island_underwater_photography.webp`: `1728.9 KB` -> `414.5 KB` (`-76.0%`)
    - `murudeshwar_diving_experience.webp`: `1440.4 KB` -> `360.6 KB` (`-75.0%`)

---

## STEP 6 — `llms.txt` & `llms-full.txt` Key Pages

- Added `## Key Pages` (`public/llms.txt`) and `## 5. Key Pages` (`public/llms-full.txt`) containing all `14` verified `https://www.murudeshwarscubadive.in/...` links (`7` main pages + `7` cluster guides), every one confirmed to exist in `.next/server/app`.

---

## STEP 7 — Last-Updated Dates on Blog Posts

- **Audited all `50` posts in `src/data/posts.ts`:**
  - All `50` have `"date"` (published date); `28` have `"isoDate"`; `4` have `"dateModified"` (`murudeshwar-scuba-diving-price-cost`, `murudeshwar-scuba-diving-packages`, `scuba-diving-in-murudeshwar`, `scuba-spirit-murudeshwar`).
- **Updated `src/data/posts.ts` & `src/app/blog/[slug]/page.tsx`:**
  - Added deterministic date helpers (`formatPostDisplayDate`, `toSchemaIsoDate`, `getPostLastUpdatedDisplay`).
  - Displayed `Last updated: <date>` visibly on every blog post page (`post.dateModified` formatted for the `4` modified posts; `post.date` for the `46` published-only posts).
  - Normalized `BlogPosting` JSON-LD `datePublished` and `dateModified` (`dateModified` uses `post.dateModified` when present, else `post.isoDate || post.date`) and OpenGraph `publishedTime` / `modifiedTime`.

---

## STEP 8 — Build & Built HTML Verification

- `npm run build`: **Passed** (`exit code 0`, `67/67` static pages; `postbuild` guard scanned `610` built files / `64` HTML pages and found `0` placeholders).
- Built HTML scan across all `64` `.next/server/app/*.html` files:
  - Full `LocalBusiness`: `2` pages (`index.html`, `contact.html`), `0` on `/scuba-diving-murudeshwar`, `/netrani-scuba-diving`, and all `50` `/blog/[slug]` pages.
  - `HowTo` schemas: `0` globally.
  - `openingHours` / `openingHoursSpecification`: `0` globally.
  - `{{` placeholders: `0` on all verified pages.
