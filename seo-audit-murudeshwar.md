# SEO & Technical Readiness Audit — Murudeshwar Scuba Dive (`https://www.murudeshwarscubadive.in`)

**Audit Date:** 2026-12-23  
**Repository:** `Desktop/murdeshwar/murudeshwara_scuba` (branch `main`, HEAD `e90c71f`)  
**Sister Repository (Read-Only Comparison):** `Desktop/netraniscubadive/netrani_scuba_dive` (branch `differentiate-round2`)  
**Audit Mode:** Strictly read-only (live HTTP crawl + static/source inspection; no files edited, no bookings/emails/API POSTs sent).

---

## 1. Overall SEO Health Score

**Overall SEO Health Score: `71 / 100`** *(70.62 weighted points across 7 weighted pillars)*

| Area | Score (/100) | Weight | Weighted Pts | One-Line Reason |
|---|---:|---:|---:|---|
| **Technical** | 84 | 22% | 18.48 | Clean 200 sitemap and canonicals, but `/blog` & 5 posts still link to 308-redirected slugs, `/blog/gandhada-gudi-...` has `?utm_source=chatgpt.com`, and 5 security headers are missing. |
| **Content Quality** | 58 | 23% | 13.34 | 6 thin core pages (<300 words), severe multi-page cannibalization, 15+ posts in third-person/external-site voice, unverified `4K` claims, and conflicting prices/hours/phones. |
| **Titles & Headings** | 72 | 20% | 14.40 | Single `<h1>` and zero duplicates across all 58 live pages, but 35 titles exceed 60 chars, 13 descriptions miss target length, and 3 core pages skip heading levels. |
| **Structured Data** | 66 | 10% | 6.60 | Valid JSON-LD everywhere, yet `/contact` duplicates full `LocalBusiness` `#business`, `openingHours` is omitted, `/scuba-diving-murudeshwar` contradicts verified prices, and `/blog` outputs non-ISO dates. |
| **Speed *(Estimate)*** | 68 | 10% | 6.80 | Optimized WebP hero (`priority`) and moderate JS bundle (`619.6 KB`), offset by render-blocking external CSS `@import`s, 6 raw `<img>` tags, `356.8 KB` HTML on `/scuba-diving-murudeshwar`, and 35 files `>500 KB` in `public/images/`. |
| **AI Search Readiness** | 78 | 10% | 7.80 | All major AI crawlers allowed and `/llms.txt` + `/llms-full.txt` return 200, but both files link to redirecting `/intro-scuba-diving` and publish hours/credentials nullified in `business-facts.ts`. |
| **Images** | 64 | 5% | 3.20 | Zero broken URLs and zero missing non-decorative `alt` tags, but `/privacy-policy` and `/terms` lack `og:image`, `/hero.webp` (`1025 KB`) & 4 `.png` files are JPEGs in disguise, and 52 assets exceed `150 KB`. |
| **Weighted Total** | — | **100%** | **70.62 → 71** | Solid technical foundation held back by content duplication, inconsistent pricing/phone/hour facts, and sister-site cross-contamination. |

### Local SEO Score (Scored Separately)

| Area | Score (/100) | Summary Reason |
|---|---:|---|
| **Local SEO** | **52 / 100** | `LocalBusiness` schema and Temple Main Road address are present, but `openingHours` is omitted in schema and contradicts visible text, no Google Business Profile link or customer reviews exist, `73491 42750` is missing from core NAP, and sister site `netrani_scuba_dive` shares `+91 74063 29777`, email, and address in code. |

---

## 2. Biggest Risk (Two Sentences)

Your biggest organic and conversion risk is **brand, NAP, and pricing dilution caused by cross-site overlap with `netraniscubadive.in` combined with severe internal cannibalization and factual contradictions across your own pages.** Because the sister site still shares `+91 74063 29777`, `murudeshwar.scuba.dive@gmail.com`, and `Temple Main Road, 581350` in code—while `/scuba-diving-murudeshwar` is 98.2% cosine-similar (46.1% 5-shingle overlap) to the sister site and advertises conflicting ₹1,200–₹25,000+ pricing and a wrong WhatsApp number—search engines struggle to establish a single authoritative local business entity and users encounter conflicting prices, phone numbers, and booking hours across landing pages.

---

## 3. Issues Grouped by Priority

**Issue Counts:** **Critical: 4** | **High: 8** | **Medium: 9** | **Low: 6** *(Total: 27 issues)*

---

### Critical Issues (4)

#### C1. Sister-Site NAP Collision & 46.1%–98.2% Content Duplication on `/scuba-diving-murudeshwar`
- **Affected Files / Pages:**
  - `src/app/scuba-diving-murudeshwar/page.tsx` & `src/app/scuba-diving-murudeshwar/scuba-diving-data.json` vs `Desktop/netraniscubadive/netrani_scuba_dive/src/app/scuba-diving-murudeshwar/*`
  - Sister repo files: `src/components/FloatingWhatsApp.tsx`, `src/components/Footer.tsx`, `src/components/Navbar.tsx`, `src/app/contact/page.tsx`, `src/lib/business-schema.ts`, `src/lib/whatsapp.ts`, `src/lib/email.ts`, `src/app/api/booking/route.ts`, `src/data/posts.ts`, `src/data/archived-posts.ts`
- **Evidence:**
  - Live/source comparison shows `/scuba-diving-murudeshwar` shares **46.1% 5-word shingle Jaccard**, **65.7% 4-word shingle overlap**, and **98.2% word cosine similarity** with the sister site's `/scuba-diving-murudeshwar`.
  - Sister repo `netrani_scuba_dive` still contains `+91 74063 29777` (21 files), `murudeshwar.scuba.dive@gmail.com` (5 files), `Temple Main Road` / `581350` (12 files), and Instagram `@murudeshwar_scuba_dive` (5 files).
- **Fix:** Rewrite `/scuba-diving-murudeshwar` (or consolidate its distinct booking info cleanly while removing duplicate boilerplate) using first-person Murudeshwar Scuba Dive data, and coordinate with the sister-site owner to separate phone, email, address, and Instagram handles across domains.

#### C2. Conflicting Package Prices, Unverified "Boat Ride Only" & "Fun Dive / PADI" Tiers, and Wrong WhatsApp Number on `/scuba-diving-murudeshwar`
- **Affected Files / Pages:**
  - `src/app/scuba-diving-murudeshwar/scuba-diving-data.json:5, 57, 134–166, 316–375`
  - `src/app/scuba-diving-murudeshwar/page.tsx:115, 173, 241, 816, 978, 1082, 1530`
  - `src/app/scuba-diving-murudeshwar/FAQAccordion.tsx:95`
- **Evidence:**
  - Confirmed site prices are **₹3,500**, **₹4,500**, and **₹1,500 Boat Pass**, with WhatsApp on **74063 29777** and calls on **78299 75777** / **73491 42750**.
  - `/scuba-diving-murudeshwar` advertises unconfirmed prices/tiers (`Boat Ride Only ₹1,200 - ₹1,500`, `Snorkeling ₹1,500 - ₹2,000`, `Fun Dive / PADI Track ₹4,000 - ₹25,000+`, `₹3,499` and `₹4,499`), both in visible text and in `Service` / `Product` JSON-LD offers (`price: "1200"`, `"4000"`).
  - Every WhatsApp CTA on `/scuba-diving-murudeshwar` links to `https://wa.me/917829975777` (a calling number, not WhatsApp `74063 29777`), and FAQ #14 states *"call or WhatsApp +91 78299 75777"*.
- **Fix:** Update `scuba-diving-data.json`, `page.tsx`, and `FAQAccordion.tsx` so pricing matches verified tiers (`₹3,500`, `₹4,500`, `₹1,500` Boat Pass), remove `₹1,200`/`₹3,499`/`₹4,499`/`₹4,000 - ₹25,000+` unless explicitly confirmed, update `Service`/`Product` JSON-LD offers to match, and route WhatsApp links to `https://wa.me/917406329777`.

#### C3. Third Calling Number (`73491 42750`) Missing from Core Site & Miswired as WhatsApp in Blog
- **Affected Files / Pages:**
  - Core pages missing `73491 42750`: `src/app/contact/page.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/lib/business-schema.ts`, `public/llms.txt`, `public/llms-full.txt`
  - Miswired as WhatsApp: `src/data/posts.ts:346, 349` (`/blog/scuba-diving-at-murdeshwar`) and `src/data/posts.ts:437` (`/blog/scuba-dive-cost-in-murudeshwar`, redirected)
- **Evidence:**
  - Confirmed facts state all three numbers are in use (`78299 75777` for calls, `73491 42750` for calls, `74063 29777` for WhatsApp).
  - Across all 58 live pages, `73491 42750` appears on **only 1 live page** (`/blog/scuba-diving-at-murdeshwar`) and is linked as `https://wa.me/917349142750` (`Instant WhatsApp Booking (+91 73491 42750)`), instead of as a voice calling number.
- **Fix:** Display `73491 42750` as an additional `tel:+917349142750` calling option on `/contact`, `Footer.tsx`, `business-schema.ts` (`contactPoint`), and `llms.txt`/`llms-full.txt`, and fix `/blog/scuba-diving-at-murdeshwar` so `wa.me` uses `917406329777` while `73491 42750` uses `tel:`.

#### C4. Live Internal Links Pointing to 308 Redirects & AI `?utm_source=chatgpt.com` Parameter
- **Affected Files / Pages:**
  - `src/app/blog/page.tsx` & `src/app/blog/[slug]/page.tsx` (rendering 3 redirected posts from `src/data/posts.ts`: `netrani-scubadive-in-murdeshwar`, `scuba-dive-cost-in-murudeshwar`, `scuba-dive-murdeshwar-price`)
  - Live pages with 308 internal links: `/blog` (3 links), `/blog/netrani-scuba-dive-guide`, `/blog/scuba-dive-murdeshwar-affordable-prices`, `/blog/best-scuba-dive-in-murdeshwar`, `/blog/scuba-diving-in-murudeshwar-price-per-person`, `/blog/murudeshwar-scuba-diving-price-cost`
  - `public/llms.txt:30, 81` & `public/llms-full.txt:48, 128`: link to `https://www.murudeshwarscubadive.in/intro-scuba-diving` (308 redirect to `/#packages`)
  - `src/data/posts.ts:1641` (`/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar`): `https://www.murudeshwarscubadive.in/?utm_source=chatgpt.com`
- **Evidence:** Crawl confirmed 9 internal links on live 200 pages resolve through 308 redirects, `/llms.txt`/`/llms-full.txt` reference redirecting `/intro-scuba-diving`, and `gandhada-gudi-...` contains `?utm_source=chatgpt.com` twice in its body.
- **Fix:** Filter the 3 `redirectedSlugs` out of `getAllPosts()` consumers (`src/app/blog/page.tsx`, `relatedPosts` in `src/app/blog/[slug]/page.tsx`) or remove/archive them from `posts.ts` (redirects remain in `next.config.ts`); remove `?utm_source=chatgpt.com` from `src/data/posts.ts:1641`; update `llms.txt` and `llms-full.txt` to link directly to `/#packages` or `/netrani-scuba-diving`.

---

### High Issues (8)

#### H1. Severe Internal Keyword Cannibalization & 38.6% Boilerplate Overlap Across 50 Blog Posts
- **Affected Pages:**
  - Broad Murudeshwar/Netrani guides (**19 pages**): `/`, `/netrani-scuba-diving`, `/scuba-diving-murudeshwar`, `/blog/netrani-scuba-dive-guide`, `/blog/best-scuba-dive-in-murdeshwar`, `/blog/scuba-diving-at-murdeshwar`, `/blog/scuba-dive-in-murudeshwar`, `/blog/murudeshwar-scuba-dive-guide`, `/blog/best-scuba-diving-netrani-island`, `/blog/netrani-island-guide`, `/blog/scuba-diving-in-murudeshwar`, `/blog/murudeshwar-scuba-diving-first-timer-guide`, `/blog/beginner-scuba-diving-guide`, `/blog/murudeshwar-scuba-dive-trip-planning-guide`, `/blog/murudeshwar-scuba-dive-safety-packages-reef-guide`, plus 4 narrower sub-topics.
  - Pricing/Packages cluster (**7 pages**): `/blog/murudeshwar-scuba-diving-price-cost`, `/blog/murudeshwar-scuba-diving-packages`, `/blog/scuba-diving-in-murudeshwar-price-per-person`, `/blog/scuba-dive-murdeshwar-affordable-prices`, `/blog/scuba-diving-price-india`, `/blog/murudeshwar-boating-price`, `/blog/murudeshwar-scuba-dive-safety-packages-reef-guide`.
  - Duplicate travel corridors: `murudeshwar-scuba-diving-from-bangalore` vs `bangalore-to-murudeshwar-travel-guide`; `scuba-diving-near-gokarna` vs `gokarna-to-murudeshwar-travel-guide`.
- **Evidence:** Internal 5-shingle overlap hits **38.6%** (`murudeshwar-scuba-diving-operator` vs `murudeshwar-scuba-diving-safety`), **38.1%** (`scuba-diving-near-gokarna` vs `netrani-island-marine-life`), and **32.5%** (`scuba-diving-near-gokarna` vs `scuba-diving-near-udupi`), driven by repeated boilerplate templates.
- **Fix:** Designate one canonical pillar per search intent (e.g., `/scuba-diving-murudeshwar` vs `/netrani-scuba-diving` differentiated clearly; `/blog/murudeshwar-scuba-diving-price-cost` as pricing pillar), consolidate or rewrite overlapping legacy posts after checking GSC performance, and trim shared boilerplate blocks.

#### H2. Third-Person / "Website Directory" Voice in 15+ Blog Posts & `/scuba-diving-murudeshwar`
- **Affected Files / Pages:**
  - `src/data/posts.ts` (15 posts, notably `netrani-scuba-dive-guide`, `scuba-dive-murdeshwar-affordable-prices`, `best-scuba-dive-in-murdeshwar`, `murudeshwar-scuba-dive-trip-planning-guide`, `murudeshwar-scuba-dive-safety-packages-reef-guide`, `scuba-diving-in-murudeshwar-price-per-person`)
  - `src/app/scuba-diving-murudeshwar/page.tsx` & `scuba-diving-data.json`
- **Evidence:**
  - `netrani-scuba-dive-guide`, `scuba-dive-murdeshwar-affordable-prices`, and `best-scuba-dive-in-murdeshwar` repeatedly write as an outside reviewer describing *"the Netrani Scuba Dive website"*, *"The website lists these features"*, *"What Does the Netrani Scuba Dive Website Offer?"*, and *"Why Check the Netrani Scuba Dive Website Before Booking?"*—a leftover artifact from when these posts pointed to `netraniscubadive.in`.
  - 12 other posts and `/scuba-diving-murudeshwar` use third-person broker phrasing (`"confirm with the operator"`, `"the operator's eligibility requirements"`, `"a current public operator example"`).
- **Fix:** Convert brand/service references to unified first-person **Murudeshwar Scuba Dive** voice (`"we"`, `"our dive desk"`, `"our packages"`).

#### H3. Duplicate Full `LocalBusiness` Entity Schema Definition on `/contact` & Missing `openingHours`
- **Affected Files / Pages:** `src/app/contact/page.tsx:55`, `src/lib/business-schema.ts:46-48`, `src/data/business-facts.ts:31`
- **Evidence:**
  - `src/app/page.tsx:161` outputs `getBusinessSchema()` defining `@id: https://www.murudeshwarscubadive.in/#business`.
  - `src/app/contact/page.tsx:55` ALSO outputs the full `getBusinessSchema()` block alongside `ContactPage` (which already references `BUSINESS_REF` in `about` and `mainEntity`), instead of only referencing `#business`.
  - `businessFacts.officeHours` is `null`, causing `openingHours` to be omitted from `LocalBusiness` JSON-LD on both `/` and `/contact`, even though visible hours appear on `/`, `/contact`, `Footer`, and `/llms.txt`.
- **Fix:** Remove `getBusinessSchema()` from `src/app/contact/page.tsx:55` (keeping `BUSINESS_REF`), and once owner confirms daily office/support hours, populate `businessFacts.officeHours` so `openingHours` renders accurately in `LocalBusiness` schema on `/`.

#### H4. Contradictory Opening Hours, Unfinished `business-facts.ts` Sections, and Unconfirmed PADI Credential IDs
- **Affected Files / Pages:**
  - `src/data/business-facts.ts:30-39` (all 4 operational fields `null`)
  - `src/app/page.tsx:1651` (`8:00 AM to 8:00 PM` coordinator hours) vs `src/app/contact/page.tsx:284`, `src/components/Footer.tsx:82`, `public/llms.txt:8` (`8:00 AM - 3:00 PM`)
  - `src/app/team/page.tsx:114-120, 169-215` (Lead Instructor Credential Verification block hidden because `businessFacts.leadInstructor` is all `null`)
  - `src/data/posts.ts` & `src/app/blog/[slug]/page.tsx:644` (`PADI MSDT #384192` on 16 posts, `PADI OWSI #492815` on 9 posts)
- **Evidence:**
  - `team/page.tsx` hides its entire `Lead Dive Instructor Details` card because `businessFacts.leadInstructor` fields are `null`, while 25 blog posts publicly display specific PADI credential numbers (`#384192` for Vikram Shenoy, `#492815` for Pooja Hegde).
  - `/contact` hides `Office & Desk Hours` and `Morning Reporting Time` because `businessFacts.officeHours` and `reportingTime` are `null`, yet `/` FAQ & `llms.txt` hardcode `7:30 AM – 8:30 AM` reporting and `/` CTA states `8:00 AM to 8:00 PM` coordinator hours while `/contact` and `Footer` show `8:00 AM - 3:00 PM`.
- **Fix:** Obtain owner confirmation of actual PADI/SSI credential IDs, desk/calling hours, morning reporting window, and group pricing; populate `src/data/business-facts.ts` and align hardcoded text in `/`, `/contact`, `Footer`, `posts.ts`, and `llms*.txt`—or remove unverified PADI numbers until confirmed.

#### H5. Unverified `4K` Video Claims on 4 Live Blog Posts (and 2 Redirected Posts)
- **Affected Files / Pages:** `src/data/posts.ts:440, 531, 621, 712, 1402, 1794`
  - Live pages: `/blog/scuba-diving-in-murudeshwar-price-per-person`, `/blog/scuba-dive-in-murudeshwar`, `/blog/what-to-bring-scuba-diving-murudeshwar`, `/blog/murudeshwar-scuba-diving-photos-videos`
  - Redirected pages: `scuba-dive-cost-in-murudeshwar`, `scuba-dive-murdeshwar-price`
- **Evidence:** Six occurrences claim `"4K videos"` / `"GoPro 4K"`, contradicting verified business standards restricting media claims to **HD photos and videos**.
- **Fix:** Replace all `4K` references in `src/data/posts.ts` with `HD` / `1080p HD` wording matching the verified homepage and package pages.

#### H6. Intro Scuba Try Dive Contradiction (`Intro` vs `₹3,500` / Redirected `/intro-scuba-diving`)
- **Affected Files / Pages:**
  - `src/app/intro-scuba-diving/page.tsx:6-8` (metadata still says `from ₹3,500` while redirecting to `/#packages`)
  - `src/app/page.tsx:540-750` (`#packages` section shows **only** `₹3,500` Deep Reef Dive and `₹4,500` Extended Deep Dive—neither Intro Scuba nor ₹1,500 Boat Pass)
  - `src/app/blog/[slug]/page.tsx:838-849` (sidebar promotes `Intro Scuba Try Dive (10–15 min 1:1 guided dive (5–8m))` -> `/#packages` with no price)
  - `public/llms.txt:21-30` & `public/llms-full.txt:30-48` (lists Intro Scuba Try Dive and links to redirecting `/intro-scuba-diving`)
- **Evidence:** Confirmed business prices for this site are `₹3,500` and `₹4,500` with `₹1,500` Boat Pass, yet sidebar, `llms*.txt`, and multiple posts promote an unpriced `Intro Scuba Try Dive (10–15 min, 5–8m)` pointing to `/#packages` where no Intro package exists.
- **Fix:** Clarify with the owner whether Intro Scuba (`10–15 min, 5–8m`) is currently offered and at what confirmed price; if not offered, remove it from `[slug]/page.tsx` sidebar, `posts.ts`, and `llms*.txt`, and add the `₹1,500` Boat Pass cleanly to `/#packages`.

#### H7. Six Thin Core Pages (<300 Words) Including Commercial/Navigational Hubs
- **Affected Pages:**
  - `/privacy-policy` (**150 words**)
  - `/contact` (**183 words**)
  - `/how-to-reach-murudeshwar` (**223 words**)
  - `/terms` (**232 words**)
  - `/team` (**240 words**)
  - `/gallery` (**272 words**)
- **Evidence:** Crawl word counts inside `<main>` fall under 300 words for all 6 non-blog routes. `/contact`, `/how-to-reach-murudeshwar`, `/team`, and `/gallery` are important conversion and E-E-A-T pages with minimal contextual copy.
- **Fix:** Expand `/contact`, `/how-to-reach-murudeshwar`, `/team`, and `/gallery` with helpful unique copy (landmark check-in instructions, parking/harbour directions, dive equipment & camera specs on `/gallery`, safety roles on `/team`).

#### H8. Render-Blocking External CSS `@import`s & Unoptimized `<img>` / Oversized Images
- **Affected Files / Pages:**
  - `src/app/globals.css:1`: `@import "https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css";` (sitewide render-blocking CSS)
  - `src/app/scuba-diving-murudeshwar/scuba.css:1`: `@import url('https://fonts.googleapis.com/css2?family=Montserrat+Alternates:wght@400;500;600;700&display=swap');` + line `1972` `image-set(url(/images/netrani-scuba-cover.webp))` (`208.7 KB`)
  - `src/app/scuba-diving-murudeshwar/page.tsx:270, 318, 349, 441, 1152, 1489`: 6 raw `<img>` tags without `next/image` optimization; HTML weight is `356.8 KB`
  - `public/hero.webp` (`1025.0 KB`, actually JPEG-encoded `1024×1024`) & `public/images/netrani-diver.png` (`997.1 KB`, JPEG-encoded `1024×1024`) used in metadata/schema across `/`, `/contact`, `/how-to-reach-murudeshwar`, `/netrani-scuba-diving`, `/scuba-diving-murudeshwar`
  - `public/images/murudeshwara/*.webp` (14 uncompressed `5568×4872` source files from `1.44 MB` to `4.11 MB` remaining in `public/`)
- **Fix:** Self-host or bundle only used Remixicon SVGs and load `Montserrat_Alternates` via `next/font/google`; convert the 6 raw `<img>` tags on `/scuba-diving-murudeshwar` to `next/image`; re-encode `/hero.webp` and `.png` mislabeled JPEGs as true lightweight `<150 KB` WebP/PNG assets; remove unused multi-MB source originals from `public/images/murudeshwara/`.

---

### Medium Issues (9)

#### M1. 35 Page Titles Exceed 60 Characters & 13 Meta Descriptions Miss Optimal 110–160 Character Length
- **Affected Pages:**
  - **Titles > 60 chars (35 pages):** Includes `/netrani-scuba-diving` (61), `/contact` (62), `/blog` (68), `/bulk-scuba-booking` (70), and 31 blog posts (61–76 chars, e.g. `gandhada-gudi-...` 76 chars, `water-sports-...` 75 chars, `netrani-island-scuba-diving-booking-how-to-book` 75 chars).
  - **Descriptions too long (> 160 chars, 9 pages):** `gandhada-gudi-...` (181), `murudeshwar-scuba-diving-first-timer-guide` (179), `best-scuba-diving-netrani-island` (177), `goa-to-murudeshwar-scuba-diving` (166), `scuba-diving-near-mangalore` (164), `murudeshwar-scuba-diving-price-cost` (163), `scuba-diving-at-murdeshwar` (163), `best-scuba-dive-in-murdeshwar` (162), `murudeshwar-railway-station-to-temple-transit-guide` (162), `scuba-diving-price-india` (162). *(10 pages total >160 chars)*
  - **Descriptions too short (< 110 chars, 4 pages):** `/privacy-policy` (93), `/blog/scuba-diving-timings` (97), `/blog` (100), `/blog/scuba-diving-murudeshwar-non-swimmers` (106). *(Total >160 or <110: 14 pages; note `/terms` is 110 chars borderline).*
- **Fix:** Trim `metaTitle` / `title` to `<= 60` chars and normalize descriptions into the `120–158` character band, keeping primary keyword at the front.

#### M2. Broken Heading Hierarchy (Skipped Heading Levels) on 3 Core Pages + Markdown Heading Bugs in Blog Posts
- **Affected Files / Pages:**
  - `src/app/page.tsx:407`: `H1 ("Scuba Diving in Murudeshwar") -> H3 ("Signature Package")` (skips `H2` in mobile carousel & bottom desktop bar)
  - `src/app/netrani-scuba-diving/page.tsx:520`: `H2 ("What You Get") -> H4` (skips `H3`)
  - `src/app/how-to-reach-murudeshwar/page.tsx:180, 198`: `H1 -> H3 ("By Train")` (skips `H2`) and `H2 ("Reporting Point Location") -> H4` (skips `H3`)
  - `src/data/posts.ts:309-310` (`best-scuba-dive-in-murdeshwar`): `"* Can Non-Swimmers Try Scuba Diving in Murudeshwar?"` (rendered as bullet instead of H2) and `"## Butterflyfish"` (rendered as H2 instead of first bullet)
  - `src/data/posts.ts:1794` (`murudeshwar-scuba-diving-photos-videos`): contains redundant `# H1` inside markdown body (suppressed by template renderer, but unclean data)
- **Fix:** Adjust card/icon headings on `/`, `/netrani-scuba-diving`, and `/how-to-reach-murudeshwar` to sequential `H2 -> H3` order (using CSS classes for size rather than skipping levels), and fix the two markdown typos in `src/data/posts.ts`.

#### M3. Missing `og:image` on Legal Pages (`/privacy-policy`, `/terms`) & Unsized `<Image fill>` on `/team`
- **Affected Files / Pages:** `src/app/privacy-policy/page.tsx:14-28`, `src/app/terms/page.tsx:14-28`, `src/app/team/page.tsx:139`
- **Evidence:** Crawl confirmed `/privacy-policy` and `/terms` emit zero `og:image` meta tags. `team/page.tsx:139` renders `<Image src={m.image} ... fill />` without a `sizes` attribute.
- **Fix:** Add `images: ["/images/optimized/hero.webp"]` to OpenGraph/Twitter metadata in `/privacy-policy` and `/terms`, and add `sizes="(max-width: 768px) 100vw, 33vw"` to `<Image fill>` in `src/app/team/page.tsx`.

#### M4. Missing Security Headers (`X-Frame-Options`, `X-Content-Type-Options`, `CSP`, `Referrer-Policy`, `Permissions-Policy`)
- **Affected Files / Config:** `next.config.ts` (no `headers()` configured)
- **Evidence:** Live HTTP headers on `https://www.murudeshwarscubadive.in/` return `strict-transport-security: max-age=63072000` (from Vercel), while `x-frame-options`, `x-content-type-options`, `content-security-policy`, `referrer-policy`, and `permissions-policy` are all `MISSING`.
- **Fix:** Add a `headers()` function in `next.config.ts` setting `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

#### M5. `Blog` JSON-LD on `/blog` & `Product` / `Service` JSON-LD Defects
- **Affected Files / Pages:**
  - `src/app/blog/page.tsx:71-87`: `Blog` schema lists all 50 posts (including the 3 redirected slugs!), omits `publisher: BUSINESS_REF`, omits `author` and `dateModified` on each `BlogPosting`, and outputs non-ISO `datePublished` strings like `"06 Oct 2026"` for posts lacking `isoDate`.
  - `src/app/scuba-diving-murudeshwar/scuba-diving-data.json:197-220`: `Product` `AggregateOffer` declares `"offerCount": "4"` while the nested `offers` array has only **2** items, and omits `review`/`aggregateRating`.
  - `src/app/netrani-scuba-diving/page.tsx:332-345`: `Service` JSON-LD lists only ₹3,500 (omitting ₹4,500 VIP Extended Dive and ₹1,500 Boat Pass).
- **Fix:** Filter redirected slugs on `/blog` and use `toSchemaIsoDate` + `BUSINESS_REF` (`publisher`) + `author`; fix `offerCount` / offers on `/scuba-diving-murudeshwar` (or remove redundant `Product` schema in favor of `Service`); add all verified offers on `/netrani-scuba-diving`.

#### M6. No Customer Reviews, No Google Business Profile Link, and No Map Embed/Link on `/contact`
- **Affected Files / Pages:** `src/app/contact/page.tsx`, `src/app/how-to-reach-murudeshwar/page.tsx:206`, `src/app/page.tsx`
- **Evidence:** Zero customer reviews or Google rating summaries appear anywhere on the site. Only `/how-to-reach-murudeshwar` links to a raw lat/lng Google Maps query (`https://www.google.com/maps?q=14.0946,74.4838`), which differs slightly from `business-schema.ts` (`14.0945, 74.4844`), and no Google Business Profile (`g.page` / GBP Place URL) link exists anywhere.
- **Fix:** Obtain the verified GBP Place URL and authentic Google reviews from the owner; add the GBP link to `/contact`, `Footer`, and `LocalBusiness.sameAs`, align GeoCoordinates (`14.0945, 74.4844` vs `14.0946, 74.4838`), and display verified reviews cleanly.

#### M7. Weak Internal Linking to 6 Valid Indexable Blog Guides (1–2 Inbound Links)
- **Affected Pages:**
  - `/blog/scuba-diving-karnataka` (**1** inbound link)
  - `/blog/scuba-diving-near-mangalore` (**2** inbound links)
  - `/blog/goa-to-murudeshwar-scuba-diving` (**2** inbound links)
  - `/blog/murudeshwar-scuba-diving-with-family` (**2** inbound links)
  - `/blog/murudeshwar-scuba-diving-packages` (**2** inbound links)
  - `/blog/scuba-spirit-murudeshwar` (**2** inbound links)
- **Evidence:** Internal link graph analysis across all 58 live pages shows these 6 pages receive only 1–2 internal links while priority cluster posts linked from `Footer` receive 61 inbound links.
- **Fix:** Add contextual internal links to `/blog/murudeshwar-scuba-diving-packages` from `/` and `/netrani-scuba-diving`, and link the regional/family/spirit guides from `/how-to-reach-murudeshwar`, `/bulk-scuba-booking`, and pillar articles.

#### M8. Mobile Layout Risks (Code-Level Only): Scroll-Hiding WhatsApp Button, Tablet Header Overlap (`641–768px`), and Sub-1.0 Heading Line Heights
- **Affected Files / Lines:**
  - `src/components/FloatingWhatsApp.tsx:28-33, 64-66`: sets `isScrolling = true` for `800ms` during scroll and applies `opacity-0 pointer-events-none sm:opacity-100 sm:pointer-events-auto`, making the floating WhatsApp CTA invisible and unclickable on mobile after every scroll.
  - `src/app/scuba-diving-murudeshwar/scuba.css:1129-1149`: `.service-hero--offset` applies `padding-top: calc(141px + env(safe-area-inset-top))` only at `max-width: 640px`, leaving viewports between `641px` and `768px` with only `margin-top: 2.5rem` (`40px`) beneath the ~140px fixed navbar.
  - `src/app/page.tsx:322, 1646`: Hero `<h1>` (`leading-[0.92]`) and CTA `<h2>` (`leading-[0.9]`) risk vertical crowding on wrapped mobile lines.
  - `src/app/globals.css:62-66`: adds `padding-bottom: calc(5rem + env(safe-area-inset-bottom))` to `<main>` globally for a sticky mobile bar that only exists on `/`.
- **Evidence:** Code inspection only (**not tested visually in a browser**).
- **Fix:** Remove `pointer-events-none` / fade-out during scroll on `FloatingWhatsApp.tsx` (or keep it visible), apply `padding-top` consistently up to `768px` in `scuba.css`, raise `leading-[0.9]` / `leading-[0.92]` to `leading-[1.05]` on mobile, and scope extra bottom padding cleanly.

#### M9. `ageNot10to60` & `1.5-hour boat duration` Legacy Phrasing on `/scuba-diving-murudeshwar`
- **Affected File:** `src/app/scuba-diving-murudeshwar/scuba-diving-data.json:33, 45`
- **Evidence:** FAQ #11 on `/scuba-diving-murudeshwar` cites minimum age `10` (PADI DSD) but omits the confirmed **upper age limit of `60`** (`10 to 60 years`). FAQ #8 still references *"no verified universal 7:30 AM-4:30 PM timetable or 1.5-hour boat duration"* instead of clearly stating verified `60–75 minutes` crossing / `19 km`.
- **Fix:** Update `/scuba-diving-murudeshwar` FAQ #8 and #11 to reflect confirmed `10 to 60 years` eligibility and `19 km` (`~60–75 min`) offshore crossing.

---

### Low Issues (6)

#### L1. Bare `http://` -> `https://` -> `www` Takes 2 Redirect Hops
- **Affected URL:** `http://murudeshwarscubadive.in/`
- **Evidence:** `http://murudeshwarscubadive.in/` -> `308 https://murudeshwarscubadive.in/` -> `301 https://www.murudeshwarscubadive.in/` (2 hops; whereas `https://murudeshwarscubadive.in/` takes 1 hop `301 -> www`). Standard Vercel/CDN behavior, minor crawl-efficiency impact.
- **Fix:** Optional Cloudflare/DNS edge rule if 1-hop `http://apex -> https://www` is desired; low priority.

#### L2. Geo Coordinates Slight Variance (`business-schema.ts` vs `/how-to-reach-murudeshwar`)
- **Affected Files:** `src/lib/business-schema.ts:28-29` (`14.0945, 74.4844`) vs `src/app/how-to-reach-murudeshwar/page.tsx:206` (`14.0946, 74.4838`).
- **Evidence:** ~65m coordinate difference between schema and Google Maps link.
- **Fix:** Use the exact verified Google Business Profile pin coordinates in both places.

#### L3. Template Meta Description Repetition on Older February 2026 Blog Posts
- **Affected Pages:** `/blog/murudeshwar-boating-price`, `/blog/scuba-diving-near-gokarna`, `/blog/scuba-diving-near-udupi`, `/blog/murudeshwar-scuba-diving-operator`, `/blog/murudeshwar-scuba-diving-photos-videos`, `/blog/murudeshwar-scuba-diving-safety`, `/blog/netrani-island-marine-life`, `/blog/murudeshwar-temple-travel-guide`
- **Evidence:** All 8 use an auto-generated pattern (`"Complete guide on <lowercase title>. Learn prices, timings, and rules for Murudeshwar scuba."`), including an uncapitalized title echo and `"rules for Murudeshwar scuba"` even on `/blog/murudeshwar-temple-travel-guide`.
- **Fix:** Write bespoke, natural meta descriptions for each of these 8 articles.

#### L4. Auto-Revalidated Cache Headers on Static Pages & 40-Image Weight on `/blog`
- **Affected Pages:** `/blog` (`40` rendered `<img>` tags on one index page); all pages serve `cache-control: public, max-age=0, must-revalidate`.
- **Evidence:** `/blog` loads 40 post cards simultaneously without pagination or category filtering; `/images/blog/*.jpg` assets remain in JPEG format rather than WebP.
- **Fix:** Add `loading="lazy"` verification/pagination on `/blog` beyond the fold and convert remaining `.jpg` blog covers to optimized WebP.

#### L5. `datePublished` / `dateModified` Mix & Future-Dated December/November 2026 Posts vs `sitemap.ts` Static Fallback
- **Affected Files:** `src/app/sitemap.ts:27` (static routes hardcoded to `2026-11-03T08:00:00+05:30`), `src/app/scuba-diving-murudeshwar/scuba-diving-data.json:103` (`dateModified: "2026-08-09"`).
- **Evidence:** Static routes in `sitemap.xml` never reflect edits after `2026-11-03`, and `/scuba-diving-murudeshwar` schema shows `2026-08-09` despite December commits.
- **Fix:** Update `sitemap.ts` `lastModified` dates and `/scuba-diving-murudeshwar` `dateModified` when substantive content changes are made.

#### L6. Untracked Audit/Log Markdown Files in Working Tree
- **Affected Files:** `deploy-method.md`, `large-images-report.md`, `live-missing-images-test.md`, `live-resize-test.md`, `live-techfixes-test.md`, `live-verification.md`, `mobile-fixes-log.md`, `technical-fixes-log.md`
- **Evidence:** `git status` shows 8 untracked log `.md` files sitting in the repo root (and 8 similar untracked `.md` files in the sister repo).
- **Fix:** Clean up or move scratch verification logs out of the repository root once reviewed.

---

## STEP 1: Complete Crawl Inventory (Live `sitemap.xml` + Built Routes)

- **Robots.txt (`200 OK`):** Allows `*` and explicitly allows `GPTBot`, `ChatGPT-User`, `Google-Extended`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended`, `Amazonbot`, `cohere-ai`, `CCBot`, `Googlebot`, `Bingbot`; references `Sitemap: https://www.murudeshwarscubadive.in/sitemap.xml`.
- **Sitemap (`200 OK`):** `58` URLs — **58 / 58 (100%) return HTTP 200 with 0 redirect hops and `index, follow`**.
- **Domain Variants & Trailing-Slash & 404 Tests:**
  - `https://www.murudeshwarscubadive.in/` → `200` (0 hops)
  - `https://murudeshwarscubadive.in/` → `301` → `https://www.murudeshwarscubadive.in/` (1 hop)
  - `http://www.murudeshwarscubadive.in/` → `308` → `https://www.murudeshwarscubadive.in/` (1 hop)
  - `http://murudeshwarscubadive.in/` → `308` → `https://murudeshwarscubadive.in/` → `301` → `https://www.murudeshwarscubadive.in/` (2 hops)
  - `https://www.murudeshwarscubadive.in/netrani-scuba-diving/` → `308` → `/netrani-scuba-diving` (`200`, 1 hop)
  - `https://www.murudeshwarscubadive.in/blog/` → `308` → `/blog` (`200`, 1 hop)
  - `https://www.murudeshwarscubadive.in/this-page-does-not-exist-404-test` → `404` (0 hops)
  - `https://www.murudeshwarscubadive.in/blog/non-existent-slug-404-test` → `404` (0 hops)
- **Built Routes Not in Sitemap (4):** `/intro-scuba-diving` (308 → `/#packages`), `/blog/netrani-scubadive-in-murdeshwar` (308 → `/blog/netrani-scuba-dive-guide`), `/blog/scuba-dive-cost-in-murudeshwar` (308 → `/blog/murudeshwar-scuba-diving-price-cost`), `/blog/scuba-dive-murdeshwar-price` (308 → `/blog/murudeshwar-scuba-diving-price-cost`).
- **Configured Redirects (`next.config.ts`):** All `28` redirect rules resolve in `1` hop (`308` → `200`). *(Note: Metrics in rows 59–62 below reflect the destination page after following the 1-hop 308 redirect; `In Links` counts inbound links from live 200 pages to that route before redirect).*

| # | URL | Status | Hops | Title (Len) | Meta Description (Len) | Canonical | Robots | H1 Count & Text | H2 Count | Words | In Links | Out Links | Imgs (Missing Alt) | Schema Types | In Sitemap |
|---:|---|---:|---:|---|---|---|---:|---|---:|---:|---:|---:|---|---|---|
| 1 | `/` | 200 | 0 | Scuba Diving in Murudeshwar, Netrani Island \| ₹3,500 (52) | Dive Netrani Island from Murudeshwar with a 1:1 certified divemaster. Beginners welcome. Boat, gear, snorkeling and HD video included. Book on WhatsApp. (152) | `/` | default (index, follow) | 1: Scuba Diving in Murudeshwar | 9 | 2384 | 61 | 29 | 22 (0) | LocalBusiness, SportsActivityLocation, WebSite, BreadcrumbList, FAQPage | Yes |
| 2 | `/netrani-scuba-diving` | 200 | 0 | Netrani Island Scuba Diving Guide: Season, Depth, Marine Life (61) | Everything about diving at Netrani Island: best months, visibility, what you'll see, and how to get there from Murudeshwar. (123) | `/netrani-scuba-diving` | default (index, follow) | 1: Netrani Scuba Diving in Murudeshwar | 7 | 1345 | 61 | 25 | 3 (0) | Service, TouristTrip, BreadcrumbList, FAQPage | Yes |
| 3 | `/scuba-diving-murudeshwar` | 200 | 0 | Netrani Scuba Diving Price ₹3,500 \| Murudeshwar Booking (55) | Check Netrani scuba diving from Murudeshwar from ₹3,500. Compare inclusions, operator credentials, eligibility, booking steps and weather terms. (144) | `/scuba-diving-murudeshwar` | default (index, follow) | 1: Scuba Diving in Murudeshwar from ₹3,500: Netrani Booking & Slots | 29 | 6497 | 61 | 28 | 19 (0) | BreadcrumbList, FAQPage, WebPage, Service, Product | Yes |
| 4 | `/bulk-scuba-booking` | 200 | 0 | Group & Bulk Scuba Diving in Murudeshwar: College & Corporate Packages (70) | Organizing a group dive trip to Netrani Island? Dedicated boat charters and coordinated dive logistics for families, colleges, offices, and friend groups. (154) | `/bulk-scuba-booking` | default (index, follow) | 1: Group & Bulk Bookings | 9 | 812 | 61 | 25 | 2 (0) | WebPage, FAQPage, BreadcrumbList | Yes |
| 5 | `/contact` | 200 | 0 | Contact Murudeshwar Scuba Dive: Direct Phone Number & WhatsApp (62) | Get the direct Murudeshwar scuba diving contact number, WhatsApp desk, map directions, and reporting location details for Netrani Island bookings. (146) | `/contact` | default (index, follow) | 1: Contact Us | 7 | 183 | 61 | 25 | 2 (0) | ContactPage, LocalBusiness, SportsActivityLocation, BreadcrumbList | Yes |
| 6 | `/how-to-reach-murudeshwar` | 200 | 0 | How to Reach Murudeshwar: Directions, Map & Travel Info (55) | Easiest ways to reach Murudeshwar for scuba diving. Travel guidelines from Bangalore, Mangalore, Gokarna, and Udupi by bus, train, or road. (139) | `/how-to-reach-murudeshwar` | default (index, follow) | 1: How to Reach Murudeshwar | 2 | 223 | 61 | 25 | 2 (0) | WebPage, BreadcrumbList | Yes |
| 7 | `/gallery` | 200 | 0 | Netrani Underwater Gallery: Scuba Diving Photos & Videos (56) | See what awaits you beneath the waves. Browse real underwater photos and videos from our daily scuba diving trips at Netrani Island, Murudeshwar. (145) | `/gallery` | default (index, follow) | 1: Netrani Underwater Gallery | 2 | 272 | 61 | 25 | 16 (0) | ImageGallery, BreadcrumbList | Yes |
| 8 | `/team` | 200 | 0 | Meet the Team: PADI Certified Instructors & Guides (50) | Meet the experienced PADI certified scuba instructors, divemasters, and boat captains at Murudeshwar Scuba Dive. (112) | `/team` | default (index, follow) | 1: Meet Our Team | 5 | 240 | 61 | 25 | 5 (0) | AboutPage, BreadcrumbList | Yes |
| 9 | `/blog` | 200 | 0 | Murudeshwar Scuba Guides (2026): Price, Timings, Age Limit & Booking (68) | Price, timings, booking, age limit, travel planning, and safety guides for Murudeshwar scuba diving. (100) | `/blog` | default (index, follow) | 1: Explore The Deep Blue | 3 | 2166 | 61 | 61 | 40 (0) | Blog, BreadcrumbList | Yes |
| 10 | `/privacy-policy` | 200 | 0 | Privacy Policy: Murudeshwar Scuba Dive (38) | Learn how we collect, store, and protect your information when booking scuba diving packages. (93) | `/privacy-policy` | default (index, follow) | 1: Privacy Policy | 5 | 150 | 61 | 25 | 2 (0) | BreadcrumbList | Yes |
| 11 | `/terms` | 200 | 0 | Terms and Conditions: Booking & Cancellations (45) | Review our booking policy, cancellation terms, refund procedures, and weather-related rescheduling guidelines. (110) | `/terms` | default (index, follow) | 1: Terms & Conditions | 5 | 232 | 61 | 25 | 2 (0) | BreadcrumbList | Yes |
| 12 | `/blog/murudeshwar-scuba-dive-safety-packages-reef-guide` | 200 | 0 | Murudeshwar Scuba Dive: Safety, Packages & Reef Guide (53) | Planning a Murudeshwar scuba dive? Learn how to compare dive packages, check safety procedures, prepare for your dive and protect Netrani Island's reef. (152) | `/blog/murudeshwar-scuba-dive-safety-packages-reef-guide` | default (index, follow) | 1: Murudeshwar Scuba Dive: How to Choose the Right Diving Experience | 14 | 1955 | 21 | 30 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 13 | `/blog/murudeshwar-scuba-dive-trip-planning-guide` | 200 | 0 | Murudeshwar Scuba Dive: Netrani Island Trip Planning Guide (58) | Planning a Murudeshwar scuba dive? Discover travel tips, boat journey details, what to carry, dive-day preparation and Netrani Island activities. (145) | `/blog/murudeshwar-scuba-dive-trip-planning-guide` | default (index, follow) | 1: Murudeshwar Scuba Dive: How to Plan Your Perfect Netrani Island Adventure | 14 | 1891 | 19 | 31 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 14 | `/blog/netrani-scuba-dive-guide` | 200 | 0 | Netrani Scuba Dive: Packages, Prices & Netrani Island Guide (59) | Discover Netrani Scuba Dive in Murudeshwar. Explore Netrani Island scuba diving packages, prices, beginner options, booking details and travel tips. (148) | `/blog/netrani-scuba-dive-guide` | default (index, follow) | 1: Netrani Scuba Dive: Explore the Underwater Beauty of Netrani Island | 17 | 2798 | 20 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 15 | `/blog/scuba-dive-murdeshwar-affordable-prices` | 200 | 0 | Scuba Dive Murdeshwar with Affordable Prices \| Netrani Scuba Dive (65) | Looking for scuba dive Murdeshwar with affordable prices? Explore Netrani Island scuba diving packages, beginner options, pricing details and booking guidance. (159) | `/blog/scuba-dive-murdeshwar-affordable-prices` | default (index, follow) | 1: Scuba Dive Murdeshwar with Affordable Prices: Explore Netrani Island with Netrani Scuba Dive | 15 | 2395 | 6 | 28 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 16 | `/blog/best-scuba-dive-in-murdeshwar` | 200 | 0 | Best Scuba Dive in Murdeshwar: Netrani Island Diving Guide (58) | Looking for the best scuba dive in Murdeshwar? Explore Netrani Island scuba diving packages, beginner options, boat trips, underwater photos and booking guidance. (162) | `/blog/best-scuba-dive-in-murdeshwar` | default (index, follow) | 1: Best Scuba Dive in Murdeshwar: Discover Netrani Island with Netrani Scuba Dive | 14 | 2185 | 5 | 28 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 17 | `/blog/scuba-diving-at-murdeshwar` | 200 | 0 | Scuba Diving at Murdeshwar: Complete Guide to Netrani Island (60) | Discover scuba diving at Murdeshwar, including Netrani Island, diving experiences for beginners, safety tips, best season, travel information and booking guidance. (163) | `/blog/scuba-diving-at-murdeshwar` | default (index, follow) | 1: Scuba Diving at Murdeshwar: Complete Guide to Netrani Island | 15 | 2160 | 3 | 29 | 7 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 18 | `/blog/scuba-diving-in-murudeshwar-price-per-person` | 200 | 0 | Scuba Diving in Murudeshwar Price Per Person: Complete Cost Guide (65) | Find the scuba diving in Murudeshwar price per person, package options, Netrani Island costs, inclusions, beginner rates and booking tips. (138) | `/blog/scuba-diving-in-murudeshwar-price-per-person` | default (index, follow) | 1: Scuba Diving in Murudeshwar Price Per Person: Complete Cost Guide | 15 | 2065 | 5 | 28 | 7 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 19 | `/blog/scuba-dive-in-murudeshwar` | 200 | 0 | Scuba Dive in Murudeshwar: Complete Netrani Island Guide (56) | Planning to scuba dive in Murudeshwar? Explore Netrani Island, diving packages, prices, beginner tips, best time to visit and booking advice. (141) | `/blog/scuba-dive-in-murudeshwar` | default (index, follow) | 1: Scuba Dive in Murudeshwar: Complete Netrani Island Guide | 19 | 2393 | 5 | 31 | 7 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 20 | `/blog/murudeshwar-scuba-dive-guide` | 200 | 0 | Murudeshwar Scuba Diving 2026: Price, Timings, Age Limit & How It Works (71) | Murudeshwar scuba diving at Netrani Island from ₹3,500. 19 km boat ride, 30–55 min dive, ages 10–60, no swimming needed. Season, timings and booking explained. (159) | `/blog/murudeshwar-scuba-dive-guide` | default (index, follow) | 1: Murudeshwar Scuba Diving 2026: Price, Timings, Age Limit & How It Works | 14 | 1485 | 8 | 29 | 6 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 21 | `/blog/murudeshwar-scuba-diving-price-cost` | 200 | 0 | Murudeshwar Scuba Diving Price 2026: ₹3,500 & ₹4,500 Packages (61) | Murudeshwar scuba diving prices for 2026: Full Netrani Dive ₹3,500 (30–40 min) and Extended Dive ₹4,500. Complete inclusions, trip budget, hotels and booking tips. (163) | `/blog/murudeshwar-scuba-diving-price-cost` | default (index, follow) | 1: Murudeshwar Scuba Diving Price (2026): Packages, Cost Per Person & Trip Budget Guide | 12 | 4027 | 61 | 30 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 22 | `/blog/best-scuba-diving-netrani-island` | 200 | 0 | Netrani Island Scuba Diving: Reef, Price, Season & What to Expect (2026) (72) | Netrani Island scuba diving from Murudeshwar: 19 km boat ride, coral reef up to 12 m, ₹3,500–₹4,500 packages, Oct–May season. A first-timer's guide to Karnataka's top dive site. (177) | `/blog/best-scuba-diving-netrani-island` | default (index, follow) | 1: Netrani Island Scuba Diving: Reef, Price, Season & What to Expect (2026) | 12 | 1220 | 61 | 30 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 23 | `/blog/scuba-diving-age-limit` | 200 | 0 | Scuba Diving Age Limit: Minimum 10, Maximum 60 (Netrani Rules, 2026) (68) | Scuba diving age limit at Netrani Island, Murudeshwar: minimum 10 years, maximum 60, medically fit. Rules for kids, seniors, health conditions and pregnancy. (157) | `/blog/scuba-diving-age-limit` | default (index, follow) | 1: Scuba Diving Age Limit: Minimum 10, Maximum 60 (Netrani Rules, 2026) | 8 | 1016 | 61 | 30 | 5 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 24 | `/blog/netrani-island-guide` | 200 | 0 | Netrani Island Guide: Distance from Murudeshwar, Boat Ride & How to Visit (73) | Netrani Island is about 19 km from Murudeshwar, a 60–75 min boat ride. How to visit, what you can and can't do, best season, and scuba or snorkelling options. (158) | `/blog/netrani-island-guide` | default (index, follow) | 1: Netrani Island Guide: Distance from Murudeshwar, Boat Ride & How to Visit | 13 | 1039 | 61 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 25 | `/blog/murudeshwar-scuba-diving-from-bangalore` | 200 | 0 | Bangalore to Netrani Island: Distance, Route & 2-Day Scuba Trip Plan (68) | Bangalore to Netrani Island: about 480–500 km to Murudeshwar by road, then 19 km by boat. Bus, train and car options plus a 2-day weekend scuba plan. (149) | `/blog/murudeshwar-scuba-diving-from-bangalore` | default (index, follow) | 1: Bangalore to Netrani Island: Distance, Route & 2-Day Scuba Trip Plan | 12 | 1069 | 61 | 29 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 26 | `/blog/murudeshwar-railway-station-to-temple-transit-guide` | 200 | 0 | Murudeshwar Railway Station (MRDW): Distance to Temple, Beach & Transport (73) | Murudeshwar Railway Station (MRDW) is about 3 km from the temple and beach. Auto fares, walking route, nearest stations, and tips for reaching an 8 AM scuba dive. (162) | `/blog/murudeshwar-railway-station-to-temple-transit-guide` | default (index, follow) | 1: Murudeshwar Railway Station (MRDW): Distance to Temple, Beach & Transport | 11 | 926 | 3 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 27 | `/blog/scuba-diving-karnataka` | 200 | 0 | Scuba Diving in Karnataka: Netrani Island & Other Coastal Options (2026) (72) | Scuba diving in Karnataka: Netrani Island off Murudeshwar is the state's main reef dive site. Compare coastal options, season, prices and how to plan your trip. (160) | `/blog/scuba-diving-karnataka` | default (index, follow) | 1: Scuba Diving in Karnataka: Netrani Island & Other Coastal Options (2026) | 11 | 999 | 1 | 33 | 5 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 28 | `/blog/water-sports-murudeshwar-beach-activities` | 200 | 0 | Murudeshwar Water Activities: Scuba, Snorkelling, Boat Rides & Beach Sports (75) | Murudeshwar water activities: scuba diving and snorkelling at Netrani Island, boat rides, and beach water sports. What each involves, season and safety tips. (157) | `/blog/water-sports-murudeshwar-beach-activities` | default (index, follow) | 1: Murudeshwar Water Activities: Scuba, Snorkelling, Boat Rides & Beach Sports | 12 | 1010 | 5 | 31 | 5 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 29 | `/blog/netrani-island-scuba-diving-booking-how-to-book` | 200 | 0 | How to Book Netrani Island Scuba Diving: ₹500 Advance, Steps & Refund Rules (75) | How to book Netrani Island scuba diving in 4 steps: call or WhatsApp, pay ₹500 advance, get confirmation, report at 8 AM. Cost, refund and weather rules. (153) | `/blog/netrani-island-scuba-diving-booking-how-to-book` | default (index, follow) | 1: How to Book Netrani Island Scuba Diving: ₹500 Advance, Steps & Refund Rules | 11 | 1026 | 61 | 27 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 30 | `/blog/scuba-diving-price-india` | 200 | 0 | Scuba Diving Price in India 2026: Andaman, Goa, Netrani & More Compared (71) | Scuba diving price in India for 2026: typical charges for Andaman, Goa, Lakshadweep, Pondicherry and Netrani (Karnataka). What's included and how to compare cost. (162) | `/blog/scuba-diving-price-india` | default (index, follow) | 1: Scuba Diving Price in India 2026: Andaman, Goa, Netrani & More Compared | 10 | 1253 | 5 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 31 | `/blog/scuba-diving-near-mangalore` | 200 | 0 | Scuba Diving Near Mangalore: Netrani Island Trip Guide & Distance (2026) (72) | Scuba diving near Mangalore: the nearest reef dive is Netrani Island, about 160–170 km north via Murudeshwar. Distance, bus and train options, price and a day plan. (164) | `/blog/scuba-diving-near-mangalore` | default (index, follow) | 1: Scuba Diving Near Mangalore: Netrani Island Trip Guide & Distance (2026) | 11 | 1021 | 2 | 29 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 32 | `/blog/goa-to-murudeshwar-scuba-diving` | 200 | 0 | Goa to Murudeshwar Distance: Route, Train & Netrani Scuba Trip from Goa (71) | Goa to Murudeshwar is roughly 200–240 km by road (4–6 hrs) or a few hours by Konkan Railway. How to plan a Netrani Island scuba trip from Goa, with price and timings. (166) | `/blog/goa-to-murudeshwar-scuba-diving` | default (index, follow) | 1: Goa to Murudeshwar Distance: Route, Train & Netrani Scuba Trip from Goa | 11 | 1085 | 2 | 30 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 33 | `/blog/murudeshwar-scuba-diving-with-family` | 200 | 0 | Murudeshwar Scuba Diving with Family: Kids, Parents & Non-Divers (64) | Taking family to Netrani Island? Age rules (10 to 60), what kids and non-divers can do, prices, and how to plan one boat trip for everyone. (139) | `/blog/murudeshwar-scuba-diving-with-family` | default (index, follow) | 1: Murudeshwar Scuba Diving with Family: Kids, Parents & Non-Divers | 11 | 1332 | 2 | 31 | 5 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 34 | `/blog/scuba-diving-with-glasses-periods-seasickness` | 200 | 0 | Scuba Diving with Glasses, Periods or Seasickness: Netrani FAQ (62) | Can you scuba dive at Netrani with glasses, during your period, if you get seasick, or with a cold? Straight answers from Murudeshwar instructors. (146) | `/blog/scuba-diving-with-glasses-periods-seasickness` | default (index, follow) | 1: Scuba Diving with Glasses, Periods or Seasickness: Netrani FAQ | 13 | 1596 | 5 | 29 | 5 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 35 | `/blog/what-to-bring-scuba-diving-murudeshwar` | 200 | 0 | What to Bring for Scuba Diving in Murudeshwar: Checklist (56) | Packing list for scuba diving at Netrani Island: what to wear, ID to carry, what to eat before diving, and what to leave in your hotel. (135) | `/blog/what-to-bring-scuba-diving-murudeshwar` | default (index, follow) | 1: What to Bring for Scuba Diving in Murudeshwar: Checklist | 12 | 1282 | 10 | 30 | 5 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 36 | `/blog/scuba-diving-vs-snorkelling-netrani-island` | 200 | 0 | Scuba Diving vs Snorkelling at Netrani Island: Which to Choose (62) | Scuba or snorkelling at Netrani Island? Compare depth, what you see, swimming needs, age rules and cost so you pick the right Murudeshwar trip. (143) | `/blog/scuba-diving-vs-snorkelling-netrani-island` | default (index, follow) | 1: Scuba Diving vs Snorkelling at Netrani Island: Which to Choose | 11 | 1327 | 7 | 28 | 6 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 37 | `/blog/murudeshwar-scuba-diving-packages` | 200 | 0 | Murudeshwar Scuba Diving Packages (2026): Compare Tiers & Inclusions (68) | Compare official 2026 Murudeshwar scuba diving packages: Full Netrani Reef Dive (₹3,500), VIP Dive (₹4,500), and Companion Boat Pass (₹1,500). (142) | `/blog/murudeshwar-scuba-diving-packages` | default (index, follow) | 1: Murudeshwar Scuba Diving Packages: Complete 2026 Package Selection Guide | 10 | 2117 | 2 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 38 | `/blog/scuba-diving-in-murudeshwar` | 200 | 0 | Scuba Diving in Murudeshwar: Complete Netrani Island Overview (2026) (68) | Planning scuba diving in Murudeshwar? Learn how Netrani Island diving works, what beginners see, boat departures, season, safety, and booking essentials. (153) | `/blog/scuba-diving-in-murudeshwar` | default (index, follow) | 1: Scuba Diving in Murudeshwar: Complete Netrani Island Overview (2026) | 12 | 1949 | 6 | 29 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 39 | `/blog/murudeshwar-scuba-diving-first-timer-guide` | 200 | 0 | Murudeshwar Scuba Diving: First-Timer's Trip Guide 2026 (55) | Planning your first scuba dive in Murudeshwar? A complete 2026 first-timer's guide - how to reach, best time, prices, dive-day steps, what to pack, and how to book Netrani Island. (179) | `/blog/murudeshwar-scuba-diving-first-timer-guide` | default (index, follow) | 1: Murudeshwar Scuba Diving: The Complete First-Timer's Trip Guide (2026) | 13 | 1758 | 9 | 27 | 8 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 40 | `/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar` | 200 | 0 | Gandhada Gudi & Netrani Scuba Diving \| Puneeth Rajkumar's Underwater Journey (76) | Discover the connection between Puneeth Rajkumar's Gandhada Gudi, Amoghavarsha and Netrani Island. Explore the underwater world and experience Netrani scuba diving from Murudeshwar. (181) | `/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar` | default (index, follow) | 1: Gandhada Gudi, Netrani & the Underwater World of Karnataka: Where Puneeth Rajkumar Met the Sea | 11 | 1303 | 61 | 29 | 5 (0) | BlogPosting, BreadcrumbList | Yes |
| 41 | `/blog/scuba-diving-timings` | 200 | 0 | Murudeshwar Scuba Timings (2026): Netrani Boat Schedule (55) | Daily reporting times, Netrani Island boat departure schedules, dive durations, and return times. (97) | `/blog/scuba-diving-timings` | default (index, follow) | 1: Murudeshwar Scuba Timings (2026): Netrani Boat Schedule | 8 | 869 | 61 | 27 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 42 | `/blog/scuba-diving-murudeshwar-non-swimmers` | 200 | 0 | Scuba Diving in Murudeshwar for Non‑Swimmers: Complete Guide (60) | Can you do scuba diving without knowing how to swim? Learn how instructor-guided dives work for beginners. (106) | `/blog/scuba-diving-murudeshwar-non-swimmers` | default (index, follow) | 1: Scuba Diving in Murudeshwar for Non‑Swimmers: Complete Guide | 7 | 884 | 61 | 26 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 43 | `/blog/beginner-scuba-diving-guide` | 200 | 0 | Beginner Scuba Diving in Murudeshwar: First-Time Guide 2026 (59) | First time diving? Learn what to wear, what to pack, safety guidelines, and tips for your first underwater trip. (112) | `/blog/beginner-scuba-diving-guide` | default (index, follow) | 1: Beginner Scuba Diving in Murudeshwar: First-Time Guide 2026 | 7 | 854 | 61 | 27 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 44 | `/blog/best-time-scuba-diving-murudeshwar` | 200 | 0 | Best Time for Murudeshwar Scuba Diving (2026) (45) | Analyze the month-by-month weather, visibility, and ocean conditions to choose the perfect time for your dive. (110) | `/blog/best-time-scuba-diving-murudeshwar` | default (index, follow) | 1: Best Time for Murudeshwar Scuba Diving (2026) | 6 | 736 | 61 | 27 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 45 | `/blog/murudeshwar-boating-price` | 200 | 0 | Murudeshwar Boating Price (2026): Local Ride & Netrani Seat (59) | Complete guide on murudeshwar boating price (2026): local ride & netrani seat. Learn prices, timings, and rules for Murudeshwar scuba. (134) | `/blog/murudeshwar-boating-price` | default (index, follow) | 1: Murudeshwar Boating Price (2026): Local Ride & Netrani Seat | 7 | 743 | 6 | 26 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 46 | `/blog/scuba-diving-near-gokarna` | 200 | 0 | Scuba Trip From Gokarna (2026): Same-Day vs Overnight Plan (58) | Complete guide on scuba trip from gokarna (2026): same-day vs overnight plan. Learn prices, timings, and rules for Murudeshwar scuba. (133) | `/blog/scuba-diving-near-gokarna` | default (index, follow) | 1: Scuba Trip From Gokarna (2026): Same-Day vs Overnight Plan | 7 | 737 | 4 | 28 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 47 | `/blog/scuba-diving-near-udupi` | 200 | 0 | Scuba Trip From Udupi & Manipal (2026): Cab, Bus & Group Plan (61) | Complete guide on scuba trip from udupi & manipal (2026): cab, bus & group plan. Learn prices, timings, and rules for Murudeshwar scuba. (136) | `/blog/scuba-diving-near-udupi` | default (index, follow) | 1: Scuba Trip From Udupi & Manipal (2026): Cab, Bus & Group Plan | 7 | 736 | 3 | 28 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 48 | `/blog/murudeshwar-scuba-diving-operator` | 200 | 0 | Scuba Operator in Murudeshwar: How to Choose (2026) (51) | Complete guide on scuba operator in murudeshwar: how to choose (2026). Learn prices, timings, and rules for Murudeshwar scuba. (126) | `/blog/murudeshwar-scuba-diving-operator` | default (index, follow) | 1: Scuba Operator in Murudeshwar: How to Choose (2026) | 6 | 707 | 61 | 26 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 49 | `/blog/murudeshwar-scuba-diving-photos-videos` | 200 | 0 | Murudeshwar Scuba Photos & Videos: Complete Guide (2026) (56) | Complete guide on murudeshwar scuba photos & videos: complete guide (2026). Learn prices, timings, and rules for Murudeshwar scuba. (131) | `/blog/murudeshwar-scuba-diving-photos-videos` | default (index, follow) | 1: Murudeshwar Scuba Photos & Videos: Complete Guide (2026) | 7 | 727 | 4 | 28 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 50 | `/blog/murudeshwar-scuba-diving-safety` | 200 | 0 | Scuba Diving Safety in Murudeshwar: Rules & Tips (2026) (55) | Complete guide on scuba diving safety in murudeshwar: rules & tips (2026). Learn prices, timings, and rules for Murudeshwar scuba. (130) | `/blog/murudeshwar-scuba-diving-safety` | default (index, follow) | 1: Scuba Diving Safety in Murudeshwar: Rules & Tips (2026) | 6 | 694 | 61 | 26 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 51 | `/blog/netrani-island-marine-life` | 200 | 0 | Netrani Island Marine Life: Complete Underwater Guide (53) | Complete guide on netrani island marine life: complete underwater guide. Learn prices, timings, and rules for Murudeshwar scuba. (128) | `/blog/netrani-island-marine-life` | default (index, follow) | 1: Netrani Island Marine Life: Complete Underwater Guide | 7 | 740 | 61 | 28 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 52 | `/blog/scuba-spirit-murudeshwar` | 200 | 0 | Scuba Spirit in Murudeshwar: The Coastal Heritage & Underwater Experience (73) | Discover the unique atmosphere of Murudeshwar: where the 123-foot Lord Shiva statue on Kanduka Hill meets the peaceful, silent coral reefs of Netrani Island. (157) | `/blog/scuba-spirit-murudeshwar` | default (index, follow) | 1: Scuba Spirit in Murudeshwar: Why Netrani Feels Different (2026) | 10 | 1595 | 2 | 29 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 53 | `/blog/murudeshwar-temple-travel-guide` | 200 | 0 | Murudeshwar Temple Timings & Complete Travel Guide (2026) (57) | Complete guide on murudeshwar temple timings & complete travel guide (2026). Learn prices, timings, and rules for Murudeshwar scuba. (132) | `/blog/murudeshwar-temple-travel-guide` | default (index, follow) | 1: Murudeshwar Temple Timings & Complete Travel Guide (2026) | 8 | 765 | 3 | 25 | 4 (0) | BlogPosting, BreadcrumbList | Yes |
| 54 | `/blog/murudeshwar-adventure-activities-things-to-do` | 200 | 0 | 10 Best Murudeshwar Adventure Activities & Things to Do (2026) (62) | Discover the ultimate Murudeshwar adventure activities! From scuba diving at Netrani Island to Honnavar kayaking, beach treks, and historic forts. (146) | `/blog/murudeshwar-adventure-activities-things-to-do` | default (index, follow) | 1: 10 Best Murudeshwar Adventure Activities & Things to Do (2026) | 17 | 2101 | 6 | 29 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 55 | `/blog/gokarna-to-murudeshwar-travel-guide` | 200 | 0 | Gokarna to Murudeshwar Travel Guide: Route & Stopovers (54) | Planning a trip from Gokarna to Murudeshwar? Detailed guide on distance, routes, trains, buses, and scenic stops like Honnavar and Apsarakonda. (143) | `/blog/gokarna-to-murudeshwar-travel-guide` | default (index, follow) | 1: Gokarna to Murudeshwar Travel Guide: Route, Distance & Stops (2026) | 10 | 2046 | 9 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 56 | `/blog/bangalore-to-murudeshwar-travel-guide` | 200 | 0 | Bangalore to Murudeshwar: Complete Route & Travel Guide (55) | The complete guide on how to travel from Bangalore to Murudeshwar. Compare road trip routes, train options like Panchaganga Express, bus fares, and stops. (154) | `/blog/bangalore-to-murudeshwar-travel-guide` | default (index, follow) | 1: Bangalore to Murudeshwar Travel Guide: Routes, Trains & Road Trips (2026) | 9 | 1494 | 3 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 57 | `/blog/ultimate-murudeshwar-itinerary-guide` | 200 | 0 | The Ultimate Murudeshwar Itinerary: 2 to 3 Days Plan (52) | How to spend 2 or 3 days in Murudeshwar. A detailed daily itinerary covering temple darshan, Netrani Island scuba diving, Honnavar kayaking, and Gokarna. (153) | `/blog/ultimate-murudeshwar-itinerary-guide` | default (index, follow) | 1: The Ultimate Murudeshwar Itinerary: 2 to 3 Days Plan (2026) | 8 | 1358 | 12 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 58 | `/blog/best-places-to-visit-near-murudeshwar` | 200 | 0 | 12 Best Places to Visit Near Murudeshwar (Within 100 km) (56) | Discover the best places to visit near Murudeshwar. A comprehensive guide to nearby attractions like Honnavar, Gokarna, Bhatkal, Mirjan Fort, and Jog Falls. (156) | `/blog/best-places-to-visit-near-murudeshwar` | default (index, follow) | 1: 12 Best Places to Visit Near Murudeshwar: Nearby Sights (2026) | 8 | 1233 | 7 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | Yes |
| 59 | `/intro-scuba-diving` | 200 | 1 | Scuba Diving in Murudeshwar, Netrani Island \| ₹3,500 (52) | Dive Netrani Island from Murudeshwar with a 1:1 certified divemaster. Beginners welcome. Boat, gear, snorkeling and HD video included. Book on WhatsApp. (152) | `/` | default (index, follow) | 1: Scuba Diving in Murudeshwar | 9 | 2384 | 0 | 29 | 22 (0) | LocalBusiness, SportsActivityLocation, WebSite, BreadcrumbList, FAQPage | No |
| 60 | `/blog/netrani-scubadive-in-murdeshwar` | 200 | 1 | Netrani Scuba Dive: Packages, Prices & Netrani Island Guide (59) | Discover Netrani Scuba Dive in Murudeshwar. Explore Netrani Island scuba diving packages, prices, beginner options, booking details and travel tips. (148) | `/blog/netrani-scuba-dive-guide` | default (index, follow) | 1: Netrani Scuba Dive: Explore the Underwater Beauty of Netrani Island | 17 | 2798 | 4 | 28 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | No |
| 61 | `/blog/scuba-dive-cost-in-murudeshwar` | 200 | 1 | Murudeshwar Scuba Diving Price 2026: ₹3,500 & ₹4,500 Packages (61) | Murudeshwar scuba diving prices for 2026: Full Netrani Dive ₹3,500 (30–40 min) and Extended Dive ₹4,500. Complete inclusions, trip budget, hotels and booking tips. (163) | `/blog/murudeshwar-scuba-diving-price-cost` | default (index, follow) | 1: Murudeshwar Scuba Diving Price (2026): Packages, Cost Per Person & Trip Budget Guide | 12 | 4027 | 4 | 30 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | No |
| 62 | `/blog/scuba-dive-murdeshwar-price` | 200 | 1 | Murudeshwar Scuba Diving Price 2026: ₹3,500 & ₹4,500 Packages (61) | Murudeshwar scuba diving prices for 2026: Full Netrani Dive ₹3,500 (30–40 min) and Extended Dive ₹4,500. Complete inclusions, trip budget, hotels and booking tips. (163) | `/blog/murudeshwar-scuba-diving-price-cost` | default (index, follow) | 1: Murudeshwar Scuba Diving Price (2026): Packages, Cost Per Person & Trip Budget Guide | 12 | 4027 | 2 | 30 | 4 (0) | BlogPosting, BreadcrumbList, FAQPage | No |

---

## STEP 2: Detailed Area Audits (A–K)

### A. Technical SEO — `84 / 100`
- **Status Codes & Sitemap:** All 58 sitemap URLs return `200 OK`, 0 redirect hops, no `noindex`.
- **Domain Redirects:** `https://murudeshwarscubadive.in/` → 1-hop `301` to `www`; `http://www` → 1-hop `308` to `https://www`; `http://` bare domain → 2 hops (`308` → `301`).
- **Trailing Slashes & 404:** Trailing slashes (`.../blog/`, `.../netrani-scuba-diving/`) return 1-hop `308` to non-trailing-slash URLs. Unknown URLs return HTTP `404`.
- **Canonicals & Viewport & Hreflang:** All 58 live 200 pages have exact self-referencing canonicals and `<meta name="viewport">`. Zero `hreflang` tags (appropriate for single-locale `en-IN`).
- **Internal Redirect Leaks & AI UTM:** `/blog` and 5 live blog posts link to 3 redirected slugs still sitting in `src/data/posts.ts`; `llms.txt` & `llms-full.txt` link to redirecting `/intro-scuba-diving`; `/blog/gandhada-gudi-...` has `?utm_source=chatgpt.com`.
- **Security Headers:** `strict-transport-security: max-age=63072000` is present; `X-Frame-Options`, `X-Content-Type-Options`, `Content-Security-Policy`, `Referrer-Policy`, and `Permissions-Policy` are missing.

### B. Content Quality & Confirmed-Facts Audit — `58 / 100`
- **Word Counts & Thin Content:** Average `<main>` word count across 58 live pages is `1,400` words. **6 core pages are thin (<300 words):** `/privacy-policy` (150), `/contact` (183), `/how-to-reach-murudeshwar` (223), `/terms` (232), `/team` (240), `/gallery` (272).
- **Duplicates:** `0` duplicate titles, `0` duplicate meta descriptions, `0` duplicate H1s.
- **Confirmed Facts Mismatch Report:**
  - **Age 10 to 60:** Matched on core guides, but `/scuba-diving-murudeshwar` (`FAQ #11`) mentions minimum age `10` without the `60` upper limit, and 5 legacy posts (`netrani-scuba-dive-guide`, `scuba-dive-murdeshwar-affordable-prices`, `best-scuba-dive-in-murdeshwar`, `scuba-diving-price-india`, `murudeshwar-scuba-dive-safety-packages-reef-guide`) cite age criteria generically or minimum `10` without `60`.
  - **Max Depth 12 m:** Zero pages claim scuba dive depth >12 m (`15–30m` mentions refer strictly to underwater visibility).
  - **Island Distance 19 km:** Consistent across all Netrani references (`19 km` / `~10 nautical miles`).
  - **Prices (`₹3,500`, `₹4,500`, `₹1,500 Boat Pass`):**
    - `/scuba-diving-murudeshwar` contradicts this with `Boat Ride Only ₹1,200 - ₹1,500`, `Snorkeling ₹1,500 - ₹2,000`, `Fun Dive / PADI Track ₹4,000 - ₹25,000+`, `₹3,499`, and `₹4,499`.
    - `blog/[slug]/page.tsx` sidebar, `llms.txt`, `llms-full.txt`, and several posts list `Intro Scuba Try Dive (10–15 min, 5–8m)` with no price (and `intro-scuba-diving/page.tsx` metadata says `from ₹3,500`), while `/#packages` omits both Intro Scuba and the `₹1,500` Boat Pass.
    - 2 redirected posts (`scuba-dive-cost-in-murudeshwar`, `scuba-dive-murdeshwar-price`) still state `₹4,499+`.
  - **Three Phone Numbers (`78299 75777` calls, `73491 42750` calls, `74063 29777` WhatsApp):**
    - `78299 75777` (calls) is correctly used on sitewide `tel:` links, EXCEPT `/scuba-diving-murudeshwar` (`page.tsx`, `FAQAccordion.tsx`, `scuba-diving-data.json`) uses `wa.me/917829975777` for **WhatsApp**.
    - `73491 42750` (calls) is **absent** from `/contact`, `Navbar`, `Footer`, `/` and schema; appears only on `/blog/scuba-diving-at-murdeshwar` (plus redirected `scuba-dive-cost-in-murudeshwar`), where it is miswired as **`wa.me/917349142750`** (`WhatsApp`).
    - `74063 29777` (WhatsApp) is used in `FloatingWhatsApp`, `BookingTicketCard`, `/contact`, `/bulk-scuba-booking`, and `blog/[slug]` sidebar, but is missing from `/scuba-diving-murudeshwar` and `/blog/scuba-diving-at-murdeshwar`.
- **Voice & Cannibalization:** 15 blog posts + `/scuba-diving-murudeshwar` speak in third-person ("confirm with the operator" / "the Netrani Scuba Dive website"), and multiple multi-post clusters compete for identical queries (19 broad guides, 7 pricing/package pages, 2 Bangalore, 2 Gokarna).

### C. Titles and Headings — `72 / 100`
- Every live page has **exactly 1 `<h1>`** and primary keywords are well placed.
- **35 / 58** pages have `<title>` > 60 chars (up to `76` chars).
- **14 / 58** pages have meta descriptions outside `110–160` chars (`10` > 160 up to `181` chars; `4` < 110 down to `93` chars; `/terms` is `110` chars).
- **3 core pages** skip heading levels (`/`: `H1 -> H3`; `/netrani-scuba-diving`: `H2 -> H4`; `/how-to-reach-murudeshwar`: `H1 -> H3` & `H2 -> H4`).
- `best-scuba-dive-in-murdeshwar` has `"## Butterflyfish"` (accidental H2) and `"* Can Non-Swimmers Try..."` (bullet instead of H2).

### D. Structured Data — `66 / 100`
- Zero JSON syntax errors across all 58 pages.
- **Single `#business` rule violated:** `LocalBusiness` + `SportsActivityLocation` (`@id: https://www.murudeshwarscubadive.in/#business`) is fully emitted on **both** `/` (`src/app/page.tsx:161`) and `/contact` (`src/app/contact/page.tsx:55`). All other pages correctly use `BUSINESS_REF` (`@id` reference only) where referenced.
- **Missing `openingHours`:** `LocalBusiness` schema omits `openingHours` because `businessFacts.officeHours` is `null`.
- **Contradictions & Incomplete Offers:** `/scuba-diving-murudeshwar` emits `₹1,200` and `₹4,000` `Service` offers and `Product` `AggregateOffer` with `offerCount: "4"` vs `2` offers in array; `/netrani-scuba-diving` `Service` only lists `₹3,500`; `/blog` (`Blog` schema) includes the 3 redirected posts, non-ISO dates, and lacks `publisher`, `author`, and `dateModified`.

### E. Speed (Code & Network Payload Estimates — Offline, No PageSpeed API) — `68 / 100`
- *All speed observations below are estimates from HTML payload, built bundles, and image sizes; no live CrUX/Lighthouse measurements were run.*
- **Built JS/CSS Bundles:** `.next/static` contains `13` JS chunks totaling **619.6 KB raw** (largest chunk `223.5 KB`) and `3` CSS files totaling **143.7 KB raw**.
- **HTML Weights:** Avg **160.1 KB**, Min **62.0 KB**, Max **356.8 KB** (`/scuba-diving-murudeshwar`).
- **Render-Blocking External CSS:** `src/app/globals.css:1` imports Remixicon from `cdn.jsdelivr.net` globally; `src/app/scuba-diving-murudeshwar/scuba.css:1` imports `Montserrat Alternates` via Google Fonts `@import`.
- **Image/DOM Impacts:** `/scuba-diving-murudeshwar` uses `6` raw `<img>` tags without `next/image`; `/blog` renders `40` cover images on initial DOM; `/team` `<Image fill>` lacks `sizes`; `/hero.webp` is `1025.0 KB`.

### F. AI Search Readiness — `78 / 100`
- `robots.txt` allows all major AI bots (`GPTBot`, `ChatGPT-User`, `Google-Extended`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended`, `Amazonbot`, `cohere-ai`, `CCBot`). `<link rel="alternate" type="text/plain" href="/llms.txt">` present in `layout.tsx`.
- `/llms.txt` (`200 OK`, `5,711` bytes) and `/llms-full.txt` (`200 OK`, `8,744` bytes) are structured with quick answers, packages, FAQs, and directory links—EXCEPT both link to redirecting `/intro-scuba-diving` (`308 -> /#packages`), publish `8:00 AM – 3:00 PM` operating hours & `7:30–8:30 AM` reporting times that are set to `null` in `business-facts.ts`, and list `Intro Scuba Try Dive` ("Contact desk").
- Quick answers appear near the top of key pages; `33` pages carry `FAQPage` schema; blog posts display author and `datePublished`/`dateModified`.

### G. Images — `64 / 100`
- **Broken URLs & Alt Text:** `0` broken image/OG/schema URLs across 116 checked URLs; `0` missing or empty non-decorative `alt` tags; `0` weak alts.
- **OG Images Missing:** `/privacy-policy` and `/terms` have no `og:image`.
- **Large Assets (`public/images/`):** `52` files > `150 KB`, `35` files > `500 KB`, led by 14 `5568×4872` `murudeshwara/*.webp` source files (`1,440 KB` – `4,114 KB`). On live pages/OG/schemas, `16` unique URLs exceed `150 KB` (up to `1,025.0 KB` `/hero.webp` and `997.1 KB` `/images/netrani-diver.png`, both `1024×1024`).
- **Format Mismatches:** `/hero.webp`, `/images/netrani-scuba-cover.png`, `/images/group-divers.png`, `/images/netrani-diver.png`, `/images/gandhada-gudi-netrani.png` are actually **JPEG files** saved with `.webp`/`.png` extensions.

### H. Local SEO — `52 / 100` *(Separate Score)*
- **NAP & Schema:** `Murudeshwar Scuba Dive`, `Temple Main Road, Murudeshwar Beach, Karnataka 581350`, `murudeshwar.scuba.dive@gmail.com`, and `+91 78299 75777` appear consistently on `/`, `/contact`, and `Footer`, but `+91 73491 42750` is missing from core NAP and sister site `netrani_scuba_dive` collides on `+91 74063 29777`, email, address, and Instagram handle.
- **Opening Hours:** Contradictory (`8:00 AM - 3:00 PM` on `/contact` & `Footer`, `8:00 AM to 8:00 PM` on `/` CTA, `null` in `businessFacts.officeHours` / omitted in `LocalBusiness` schema).
- **GBP, Maps & Reviews:** Zero Google Business Profile links, zero reviews/ratings displayed on site, no map link/embed on `/contact` (only a coordinate query link on `/how-to-reach-murudeshwar`: `14.0946, 74.4838` vs schema `14.0945, 74.4844`).
- **Team & Trust:** `/team` showcases Captain Raghu, Vikram Shenoy, and Pooja Hegde, though `Lead Dive Instructor Details` card is hidden (`null` in `business-facts.ts`).

### I. Mobile Layout *(Code-Level Only — Not Visually Tested)*
- *Disclaimer: No visual browser/device rendering was executed; findings are from `.tsx` and `.css` source analysis.*
- **Fixed / Floating Elements:** `Navbar` (`fixed top-0 z-50`, ~140px unscrolled height), `FloatingWhatsApp` (`fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] md:bottom-6 right-... z-50`), and homepage-only sticky mobile bar (`fixed bottom-4 left-4 right-4 z-[60]`).
- **Navbar Overlap Risk:** `scuba-diving-murudeshwar/scuba.css:1129-1149` applies `padding-top: calc(141px + env(safe-area-inset-top))` only at `<= 640px`, leaving `641px–768px` tablet widths with `margin-top: 2.5rem` (`40px`) underneath the fixed ~140px navbar.
- **WhatsApp Button Behavior:** `FloatingWhatsApp.tsx:28-33, 64-66` hides the WhatsApp icon (`opacity-0 pointer-events-none`) for `800ms` during and after every scroll on mobile (`< 640px`).
- **Heading Line Heights:** `src/app/page.tsx:322` (`leading-[0.92]`) and `1646` (`leading-[0.9]`) are below `1.0` and can crowd wrapped lines on narrow viewports.
- **Global Bottom Padding:** `src/app/globals.css:62-66` applies `calc(5rem + env(safe-area-inset-bottom))` to `<main>` on all pages even though the bottom call bar only renders on `/`.

### J. Hidden or Unfinished Content
- **`src/data/business-facts.ts:30-39`:** All 4 fields are `null` (`officeHours`, `reportingTime`, `groupPrice`, `leadInstructor: { name: null, certification: null, experienceYears: null }`).
- **Hidden Sections Waiting on Facts:**
  - `src/app/contact/page.tsx:264-279`: hides **Office & Desk Hours** and **Morning Reporting Time** blocks.
  - `src/app/team/page.tsx:114-215`: hides **Instructor Credential Verification / Lead Dive Instructor Details** section.
  - `src/app/bulk-scuba-booking/page.tsx:52, 318`: hides explicit group pricing and displays fallback *"We quote group prices on request."*
  - `src/lib/business-schema.ts:46`: hides `openingHours` from `LocalBusiness` JSON-LD.
- **Placeholders / Artifacts:** Zero `{{`, `TODO`, `FIXME`, or `XXX` strings found in UI source; however `src/data/posts.ts:1641` retains `?utm_source=chatgpt.com`.

### K. Competitor Mentions & Risky Claims
- **Other Dive Operators:** Zero competing external operator domains/names found on live pages. However, 3 posts (`netrani-scuba-dive-guide`, `scuba-dive-murdeshwar-affordable-prices`, `best-scuba-dive-in-murdeshwar`) still speak about *"the Netrani Scuba Dive website"* as a separate entity (sister-brand artifact).
- **Nitrox Claims:** `0` occurrences across the entire site and codebase.
- **Certification Numbers Shown Publicly (Owner Verification Required):**
  - `PADI MSDT #384192` (Vikram Shenoy, `PADI Master Scuba Diver Trainer`) — shown publicly on **16** blog posts in `src/data/posts.ts` and rendered in the blog hero credit (`src/app/blog/[slug]/page.tsx:644`).
  - `PADI OWSI #492815` (Pooja Hegde, `PADI Scuba Instructor`) — shown publicly on **9** blog posts in `src/data/posts.ts` and rendered in the blog hero credit (`src/app/blog/[slug]/page.tsx:644`).
  - *(Note: Despite publishing these 2 PADI numbers on 25 blog posts, `src/data/business-facts.ts:36` keeps `leadInstructor.certification: null` as unconfirmed!)*
- **"Official" & Guarantee Claims:**
  - `src/data/posts.ts`: `"Official 2026 Murudeshwar scuba diving packages"`, `"confirmed official prices"`, `"official diving season"` (`murudeshwar-scuba-diving-price-cost`, `murudeshwar-scuba-diving-packages`, `scuba-diving-in-murudeshwar`, `scuba-dive-cost-in-murudeshwar`); `"transparent pricing is guaranteed"` (`scuba-dive-in-murudeshwar`); `Official Dive Journal` (`blog/page.tsx:128`).
- **Contradicting Pricing / Media Claims:** `/scuba-diving-murudeshwar` (`₹1,200`, `₹3,499`, `₹4,499`, `₹4,000–₹25,000+`) vs core site (`₹3,500`, `₹4,500`, `₹1,500`); 6 posts (`4 live` + `2 redirected`) claiming `4K` / `GoPro 4K` video vs `HD`-only standard.

---

## STEP 3: Overlap With Sister Site (`Desktop/netraniscubadive/netrani_scuba_dive`)

Comparison across **61 matched routes** (`11` static routes + `50` blog posts matched by exact slug or closest semantic counterpart):
- **Average 5-word shingle Jaccard similarity:** **`2.5%`**
- **Average 4-word shingle overlap coefficient:** **`6.6%`**
- **Average word-bag cosine similarity:** **`79.9%`** *(reflects shared Murudeshwar/Netrani/scuba vocabulary across independently rewritten guides)*

### Pages at `>= 45%` Similarity
- **`/scuba-diving-murudeshwar` ↔ `/scuba-diving-murudeshwar`:**
  - **5-word shingle Jaccard:** **`46.1%`**
  - **4-word shingle overlap coefficient:** **`65.7%`**
  - **Word cosine similarity:** **`98.2%`**
  - *(All other 60 matched pages are well below 45% exact shingle overlap; the next highest static pages are `/terms` at `18.1%` 5-shingle / `39.8%` 4-shingle overlap and `/gallery` at `12.1%` / `31.6%`.)*

### Shared Phone, Email, Address & Social Handles (Code Check)
**Yes — the sister site (`netrani_scuba_dive`) still shares almost every contact identifier with this site:**
- **Phone / WhatsApp `+91 74063 29777`:** Used in **21 files** in `netrani_scuba_dive` (`Navbar`, `Footer`, `FloatingWhatsApp`, `BookingSection`, `contact`, `business-schema.ts`, `whatsapp.ts`, `api/booking/route.ts`, `posts.ts`, etc.) AND on `murudeshwara_scuba`. *(Sister site does NOT contain `78299 75777` or `73491 42750`, and uses placeholder `+91 98765 43210` in one file).*
- **Email `murudeshwar.scuba.dive@gmail.com`:** Used in **5 files** in `netrani_scuba_dive` (`contact/page.tsx`, `Footer.tsx`, `business-schema.ts`, `email.ts`, `archived-posts.ts`) AND across `murudeshwara_scuba`. *(Sister site also has `bookings@netraniscubadive.in` in some files).*
- **Address `Temple Main Road` / `581350`:** Used in **12 files** in `netrani_scuba_dive` (`contact`, `Footer`, `business-schema.ts`, `how-to-reach-murudeshwar`, `page.tsx`, `netrani-scuba-diving`, `scuba-diving-murudeshwar`, `bulk-scuba-booking`, `team`, `posts.ts`) AND across `murudeshwara_scuba`.
- **Instagram `@murudeshwar_scuba_dive`:** Used in **5 files** in `netrani_scuba_dive` (`business-schema.ts`, `Footer.tsx`, `gallery`, `page.tsx`, `posts.ts`) AND across `murudeshwara_scuba`.

---

## 4. Prioritized Action Plan

Execute strictly in sequence because later verification depends on earlier business decisions and technical cleanups:

1. **Owner Fact & Entity Sign-Off *(Prerequisite — blocks Steps 2–4)***
   - Confirm exact desk/calling hours, morning reporting window, status of Intro Scuba (`10–15 min`), PADI credential IDs (`#384192`, `#492815`), exact Google Maps GBP link, and which brand keeps `74063 29777` / `murudeshwar.scuba.dive@gmail.com` / `@murudeshwar_scuba_dive`.
   - *Failure check:* Proceeding without owner confirmation will re-introduce unverified claims or contradict schema/visible copy.

2. **Decontaminate Sister Site & Rewrite `/scuba-diving-murudeshwar` *(Depends on Step 1)***
   - Rewrite `/scuba-diving-murudeshwar` (`page.tsx` + `scuba-diving-data.json`) to eliminate the 46.1%–98.2% sister-site overlap, remove unverified `₹1,200`/`₹3,499`/`₹4,499`/`₹4,000–₹25,000+` tiers, add upper age `60`, and point WhatsApp to `917406329777`. Separately, clean shared phone/email/address/Instagram out of `netrani_scuba_dive`.
   - *Failure check:* Re-run `check_sister_overlap.js`; `/scuba-diving-murudeshwar` must drop `< 15%` 5-shingle Jaccard overlap and pass price/phone grep checks.

3. **Unify Phone Numbers, Hours, `business-facts.ts`, `LocalBusiness` Schema & `llms*.txt` *(Depends on Step 1)***
   - Populate `src/data/business-facts.ts` with verified hours, reporting window, group quote copy, and verified instructor credentials (or strip unverified PADI numbers `#384192` & `#492815` from `posts.ts`).
   - Add calling number `+91 73491 42750` (`tel:`) alongside `+91 78299 75777` on `/contact`, `Footer.tsx`, and `business-schema.ts`, and fix `wa.me/917349142750` in `scuba-diving-at-murdeshwar`.
   - Remove duplicate `getBusinessSchema()` from `src/app/contact/page.tsx` (keep `BUSINESS_REF` only).
   - Remove `/intro-scuba-diving` redirect link from `llms.txt` & `llms-full.txt` and align hours/packages.
   - *Failure check:* Crawl JSON-LD across all 58 URLs to confirm exactly 1 full `LocalBusiness` `#business` node sitewide, valid `openingHours`, and `0` redirecting links in `llms*.txt`.

4. **Technical Link, Blog Cleanup & `4K` / AI-Artifact Scrub *(Independent after Step 1)***
   - Filter out the 3 redirected slugs (`netrani-scubadive-in-murdeshwar`, `scuba-dive-cost-in-murudeshwar`, `scuba-dive-murdeshwar-price`) in `src/app/blog/page.tsx` (grid + JSON-LD) and `relatedPosts` in `src/app/blog/[slug]/page.tsx`.
   - Remove `?utm_source=chatgpt.com` from `src/data/posts.ts:1641`, fix `"## Butterflyfish"` & `"* Can Non-Swimmers Try..."` in `best-scuba-dive-in-murdeshwar`, fix first-person voice in `netrani-scuba-dive-guide` / `scuba-dive-murdeshwar-affordable-prices` / `best-scuba-dive-in-murdeshwar`, and replace `4K` with `HD` across the 6 posts in `posts.ts`.
   - Add security headers in `next.config.ts`.
   - *Failure check:* Crawl all 58 pages and assert 0 internal links hit 3xx/4xx/UTM parameters, `0` matches for `\b4k\b`, and `curl -I` shows security headers present.

5. **Image, Speed & Mobile Layout Fixes *(Independent)***
   - Convert `/hero.webp` (`1025 KB` JPEG) and mislabeled `.png` JPEGs to true compressed `<150 KB` WebP files; remove unused `5568×4872` originals in `public/images/murudeshwara/`; convert 6 raw `<img>` tags on `/scuba-diving-murudeshwar` to `next/image`; add `sizes` on `/team`.
   - Self-host/inline Remixicon icons, migrate `Montserrat Alternates` to `next/font/google`, and add `og:image` to `/privacy-policy` & `/terms`.
   - Fix `FloatingWhatsApp.tsx` scroll disappearance, `scuba.css` `641–768px` hero top offset, heading line heights (`>= 1.05`), and skip-level headings on `/`, `/netrani-scuba-diving`, and `/how-to-reach-murudeshwar`.
   - *Failure check:* `npm run build` passes cleanly, `media_audit.json` shows `0` live served images `> 150 KB` (or `> 200 KB`), `0` missing `og:image`, and visual inspection on mobile/tablet (`375px` & `768px`) confirms no navbar overlap or hidden WhatsApp CTA.

6. **Thin-Page Expansion, Title/Meta Tuning & Cannibalization Consolidation *(Depends on Step 1 + Search Console Data)***
   - Expand `/contact`, `/how-to-reach-murudeshwar`, `/team`, and `/gallery` beyond `300+` unique words.
   - Trim 35 overlong titles to `<= 60` chars and normalize 14 out-of-range meta descriptions (`120–158` chars).
   - Export 3–16 month GSC data before consolidating remaining cannibalized guide/pricing/route clusters via canonical pillars or 301s.
   - *Failure check:* Re-crawl word counts (`>= 300` on core pages), title lengths (`<= 60`), and monitor GSC impressions/clicks over 4–8 weeks post-deploy.

---

## 5. Information Only the Owner Can Supply

1. **Daily Office / Phone Support Hours** *(resolves `businessFacts.officeHours: null` vs `8 AM–3 PM` vs `8 AM–8 PM` conflict).*
2. **Exact Morning Check-In Reporting Window** *(confirm `7:30 AM – 8:30 AM` vs `8:00 AM – 8:30 AM` for `businessFacts.reportingTime`).*
3. **Intro Scuba Try Dive Status & Price** *(confirm whether a `10–15 min` Intro Dive is offered and at what price, or confirm removal everywhere so only `₹3,500`, `₹4,500`, and `₹1,500` Boat Pass remain).*
4. **Verified PADI / SSI Instructor Names, Certification Levels & Credential Numbers** *(confirm whether `#384192` and `#492815` belong to actual instructors and approve publishing them in `businessFacts.leadInstructor` and `/team`, or instruct removal from `posts.ts`).*
5. **Group / Bulk Discount Pricing Policy** *(fill `businessFacts.groupPrice` or confirm `"Quote on request"` stays).*
6. **Phone / Brand Separation Between Sites** *(confirm exact routing of `78299 75777` [calls], `73491 42750` [calls], `74063 29777` [WhatsApp] across pages, and supply distinct contact details for `netraniscubadive.in`).*
7. **Verified Google Business Profile (GBP) URL & Exact Reporting Pin Coordinates** *(reconcile `14.0945, 74.4844` vs `14.0946, 74.4838` and supply the official GBP URL + embed).*
8. **Authentic Customer Reviews / Testimonials** *(screenshots or verified Google review permissions to resolve 0-review Local SEO gap).*

---

## 6. Limits of This Audit

- **No Google Search Console Data:** No organic clicks, impressions, CTR, average positions, index coverage errors, or manual action status were available during this repo/live audit. Any cannibalization consolidation must be cross-checked against live GSC URL exports before adding new 301s.
- **No PageSpeed Insights / CrUX / Lighthouse Run:** Core Web Vitals (`LCP`, `INP`, `CLS`, `TTFB`) and exact runtime blocking times are **not measured**; all Speed observations in Section 2E are code- and asset-level **estimates** derived from HTML byte weights, `.next/static` chunk sizes, CSS `@import`s, and image dimensions/file sizes.
- **No Keyword Rankings or Backlink Profile:** Live SERP positions, competitor backlink metrics, and external anchor-text equity are **not measured** (no third-party SEO API/GSC Links export connected).
- **No Visual Browser Rendering:** Mobile layout, touch target spacing, font rendering, and fixed-element clearances (`375px` / `768px`) were **not tested visually** in a live browser; Section 2I reflects static `.tsx` and `.css` inspection only.
- **No Log-File / Crawl-Budget Data:** Server access logs and Googlebot crawl frequency were **not measured**.
