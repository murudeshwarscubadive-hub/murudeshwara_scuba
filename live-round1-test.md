# Live Round 1 Production Verification (`live-round1-test.md`)

- **Live URL:** `https://www.murudeshwarscubadive.in`
- **Verified Date:** `2026-12-23`
- **Backup Tag (`pre-round1-backup`):** `e90c71fcaa051043d75aa9ac7da62ef4d89939cb` (`e90c71f`)
- **Branch / Merge Commit (`main`):** `c9da3afd51adfc2da2f86e33428b3e41c4fa8734` (`c9da3af`, merging `seo-fixes-round1` `4ba8562`)
- **Vercel Deploy Status:** Live (`Age: 0` -> `PRERENDER`, new `headers()` active on edge)

---

## 1. Failures & Caveats (Top Summary)

1. **Meta descriptions below `115` chars on `3 / 58` sitemap pages (FAIL):**
   - `https://www.murudeshwarscubadive.in/team`: **112 chars** (`"Meet the experienced PADI certified scuba instructors, divemasters, and boat captains at Murudeshwar Scuba Dive."`)
   - `https://www.murudeshwarscubadive.in/blog/beginner-scuba-diving-guide`: **112 chars** (`"First time diving? Learn what to wear, what to pack, safety guidelines, and tips for your first underwater trip."`)
   - `https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar`: **110 chars** (`"Analyze the month-by-month weather, visibility, and ocean conditions to choose the perfect time for your dive."`)
   *(Root cause: Round 1 targeted the `< 110` threshold from Audit M1 rather than `115–160`.)*

2. **`tel:+917349142750` does not render as `<a href="tel:+917349142750">` in the 2 blog post HTML outputs (FAIL `0 / 2`):**
   - `https://www.murudeshwarscubadive.in/blog/scuba-diving-at-murdeshwar` (`HTTP 200`): `src/data/posts.ts` was updated to `[**Instant Call Booking (+91 73491 42750)**](tel:+917349142750)` inside a `👉` CTA line, **but** `src/app/blog/[slug]/page.tsx` intercepts lines starting with `👉` and renders a hardcoded template CTA block pointing to `/netrani-scuba-diving` and `tel:+917829975777` instead of parsing inline links (`+91 73491 42750` appears in FAQ #10 prose/JSON-LD only, not as an anchor).
   - `https://www.murudeshwarscubadive.in/blog/scuba-dive-cost-in-murudeshwar`: returns **HTTP `308`** -> `/blog/murudeshwar-scuba-diving-price-cost` per `next.config.ts` redirect rules, so the old slug is not served as HTML.

3. **`redirect-map.csv` file not present on disk (CAVEAT):**
   - Searched `Desktop` and `Desktop/netraniscubadive/netrani_scuba_dive`; `redirect-map.csv` does not exist on disk. Verified instead all **32 / 32** unique `www.murudeshwarscubadive.in` destination URLs recorded in read-only `Desktop/netraniscubadive/netrani_scuba_dive/live-redirect-test.md` — **32 / 32 return HTTP 200 OK** with 0 redirects.

4. **Search-phrase shortenings in trimmed `<= 60` char `<title>` tags (REVIEW NEEDED):**
   - `/blog/murudeshwar-scuba-diving-price-cost`: `"Murudeshwar Scuba Diving Price 2026..."` -> `"Murudeshwar Scuba Price 2026: ₹3,500 & ₹4,500 Plans"` (**"diving"** dropped from *"Murudeshwar Scuba Diving Price"*).
   - `/blog/netrani-island-scuba-diving-booking-how-to-book`: `"How to Book Netrani Island Scuba Diving..."` -> `"Book Netrani Scuba Diving: ₹500 Advance & Refund Rules"` (**"Island"** dropped from *"Netrani Island Scuba Diving"*).
   - `/blog/netrani-island-guide`: `"Netrani Island Guide: Distance from Murudeshwar..."` -> `"Netrani Island Guide: Distance, Boat Ride & How to Visit"` (**"Murudeshwar"** dropped).
   - `/blog/murudeshwar-scuba-diving-packages` *(non-cluster)*: `"Murudeshwar Scuba Diving Packages..."` -> `"Murudeshwar Scuba Packages (2026): Tiers & Inclusions"` (**"diving"** dropped).

---

## 2. Group Pass / Fail Summary

| Verification Group | Checked | Pass | Fail / Caveat | Result |
|---|---:|---:|---:|---|
| Sitemap URLs (`curl -sI`, `200`, no redirect) | 58 | 58 | 0 | **PASS** |
| Redirected slugs absent from `/sitemap.xml` & `/blog` | 3 | 3 | 0 | **PASS** |
| Netrani redirect destinations (`live-redirect-test.md`, `200`) | 32 | 32 | 0 *(CSV missing on disk)* | **PASS (Caveat)** |
| Internal `<a href>` crawl across all sitemap pages (`curl -sI`) | 58 unique | 58 | 0 | **PASS** |
| Live HTML forbidden strings (9 patterns across 58 pages) | 9 | 9 | 0 | **PASS** |
| `LocalBusiness` JSON-LD count (`1` on `/`, `1` on `/contact`, `0` elsewhere) | 58 | 58 | 0 | **PASS** |
| Single `<h1>` & `<title>` `<= 60` chars | 58 | 58 | 0 | **PASS** |
| Meta description `115–160` chars | 58 | 55 | 3 (`/team`, `beginner-scuba-diving-guide`, `best-time-scuba-diving-murudeshwar`) | **FAIL (3)** |
| Security headers + Homepage UI (`FloatingWhatsApp`, `BookingTicketCard`, images) | 1 | 1 | 0 | **PASS** |
| Image URLs (`200` + `image/*` across all 58 pages) | 92 unique | 92 | 0 | **PASS** |
| Core endpoints (`/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`) & 30 internal URLs | 34 | 34 | 0 | **PASS** |
| `tel:+917349142750` rendered HTML links in 2 blog posts | 2 | 0 | 2 (`[slug]/page.tsx` overrides `👉` line; 2nd URL is 308) | **FAIL (2)** |
| `917406329777` WhatsApp links (`/` unchanged, `/scuba-diving-murudeshwar` 100% migrated) | 2 | 2 | 0 | **PASS** |
| `HEAD /api/booking` (status reported only) | 1 | — | Status: `404` | **INFO** |

---

## 3. Detailed Results

### 3.1 Core Endpoints & `robots.txt` / `llms*.txt` URLs
- `https://www.murudeshwarscubadive.in/`: **200 OK**
- `https://www.murudeshwarscubadive.in/sitemap.xml`: **200 OK** (`58` `<loc>` URLs; `58 / 58` return HTTP `200`, `0` redirects)
- `https://www.murudeshwarscubadive.in/robots.txt`: **200 OK**
- `https://www.murudeshwarscubadive.in/llms.txt`: **200 OK**
- `https://www.murudeshwarscubadive.in/llms-full.txt`: **200 OK**
- `https://www.murudeshwarscubadive.in/intro-scuba-diving`: **308 Permanent Redirect** -> `/#packages` (not linked anywhere in `src/` or `llms*.txt`)
- `https://www.murudeshwarscubadive.in/blog/scuba-dive-cost-in-murudeshwar`: **308 Permanent Redirect** -> `/blog/murudeshwar-scuba-diving-price-cost`
- `HEAD https://www.murudeshwarscubadive.in/api/booking`: **HTTP 404**
- URLs inside `/robots.txt`, `/llms.txt`, and `/llms-full.txt`: **30 / 30** return HTTP **200 OK** with 0 redirects.

### 3.2 Security Headers & Homepage Visual Components (`https://www.murudeshwarscubadive.in/`)
Live response headers returned by `curl -sI https://www.murudeshwarscubadive.in/`:
- `HTTP/1.1 200 OK`
- `Accept-Ranges: bytes`
- `Access-Control-Allow-Origin: *`
- `Cache-Control: public, max-age=0, must-revalidate`
- `Content-Type: text/html; charset=utf-8`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Server: Vercel`
- `Strict-Transport-Security: max-age=63072000`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `X-Matched-Path: /`
- `X-Nextjs-Prerender: 1`

Homepage interactive & media checks:
- `FloatingWhatsApp`: rendered in live HTML (`aria-label="Chat on WhatsApp"`, `wa.me/917406329777`).
- `BookingTicketCard`: rendered in live HTML (`id="booking-card"`, `wa.me/917406329777`, total `2` `wa.me/917406329777` links on `/`).
- `/scuba-diving-murudeshwar` WhatsApp buttons: `24` links to `wa.me/917406329777`, `0` links to `wa.me/917829975777`, `0` links to `wa.me/917349142750`.
- All `92` unique image URLs across all 58 sitemap pages (`<img>` src, `og:image`, `twitter:image`): **92 / 92** return HTTP `200` with `Content-Type: image/*`.

### 3.3 Live Forbidden String Scan (58 Sitemap Pages)
- `"1,999"`: **0**
- `"10-59"`: **0**
- `"nitrox"`: **0**
- `"HowTo"`: **0**
- `"{{"`: **0**
- `"utm_source"`: **0**
- `"917349142750"`: **0**
- `"₹3,499"`: **0**
- `"₹4,499"`: **0**

---

## 4. Title & Search-Phrase Comparison (`pre-round1-backup` vs Live Production)

### 4.1 The 12 Core Pages
*(Note: `/intro-scuba-diving` is a 308 redirect -> `/#packages`; its pre-round1 title `"Beginner Scuba Diving in Murudeshwar | Murudeshwar Scuba Dive"` is unchanged in metadata.)*

| Page | Previous Title (`pre-round1-backup`) | New Live Title | Len | Phrase Impact |
|---|---|---|---:|---|
| `/` | `Scuba Diving in Murudeshwar, Netrani Island \| ₹3,500` | `Scuba Diving in Murudeshwar, Netrani Island \| ₹3,500` | 52 | Unchanged (`scuba diving in murudeshwar` preserved) |
| `/netrani-scuba-diving` | `Netrani Island Scuba Diving Guide: Season, Depth, Marine Life` | `Netrani Island Scuba Diving: Season, Depth & Reef Guide` | 55 | `netrani island scuba diving` preserved (`Marine Life` -> `Reef`) |
| `/scuba-diving-murudeshwar` | `Netrani Scuba Diving Price ₹3,500 \| Murudeshwar Booking` | `Netrani Scuba Diving Price ₹3,500 \| Murudeshwar Booking` | 55 | Unchanged |
| `/bulk-scuba-booking` | `Group & Bulk Scuba Diving in Murudeshwar: College & Corporate Packages` | `Group & Bulk Scuba Diving Murudeshwar: Boat & Trip Plans` | 56 | Dropped `in` (`Scuba Diving Murudeshwar`) & `College & Corporate Packages` |
| `/contact` | `Contact Murudeshwar Scuba Dive: Direct Phone Number & WhatsApp` | `Contact Murudeshwar Scuba Dive: Direct Phone & WhatsApp` | 55 | `Number` trimmed; main intent preserved |
| `/how-to-reach-murudeshwar` | `How to Reach Murudeshwar: Directions, Map & Travel Info` | `How to Reach Murudeshwar: Directions, Map & Travel Info` | 55 | Unchanged |
| `/gallery` | `Netrani Underwater Gallery: Scuba Diving Photos & Videos` | `Netrani Underwater Gallery: Scuba Diving Photos & Videos` | 56 | Unchanged |
| `/team` | `Meet the Team: PADI Certified Instructors & Guides` | `Meet the Team: PADI Certified Instructors & Guides` | 50 | Unchanged |
| `/blog` | `Murudeshwar Scuba Guides (2026): Price, Timings, Age Limit & Booking` | `Murudeshwar Scuba Guides (2026): Price, Timings & Booking` | 57 | Dropped `Age Limit` modifier |
| `/privacy-policy` | `Privacy Policy: Murudeshwar Scuba Dive` | `Privacy Policy: Murudeshwar Scuba Dive` | 38 | Unchanged |
| `/terms` | `Terms and Conditions: Booking & Cancellations` | `Terms and Conditions: Booking & Cancellations` | 45 | Unchanged |
| `/intro-scuba-diving` *(308)* | `Beginner Scuba Diving in Murudeshwar \| Murudeshwar Scuba Dive` | `308 -> /#packages` | — | Redirect rule preserved |

### 4.2 The 7 Cluster Guides
| Cluster Guide | Previous Title (`pre-round1-backup`) | New Live Title | Len | Phrase Impact |
|---|---|---|---:|---|
| `/blog/murudeshwar-scuba-dive-guide` | `Murudeshwar Scuba Diving 2026: Price, Timings, Age Limit & How It Works` | `Murudeshwar Scuba Diving 2026: Price, Timings & Rules` | 53 | `murudeshwar scuba diving` preserved; `Age Limit & How It Works` shortened |
| `/blog/murudeshwar-scuba-diving-price-cost` | `Murudeshwar Scuba Diving Price 2026: ₹3,500 & ₹4,500 Packages` | `Murudeshwar Scuba Price 2026: ₹3,500 & ₹4,500 Plans` | 51 | **Lost `"diving"`** from `"murudeshwar scuba diving price"` |
| `/blog/best-scuba-diving-netrani-island` | `Netrani Island Scuba Diving: Reef, Price, Season & What to Expect (2026)` | `Netrani Island Scuba Diving: Reef, Price & Season` | 49 | `netrani island scuba diving` preserved |
| `/blog/scuba-diving-age-limit` | `Scuba Diving Age Limit: Minimum 10, Maximum 60 (Netrani Rules, 2026)` | `Scuba Diving Age Limit: 10 to 60 at Netrani (2026)` | 50 | `scuba diving age limit` + `Netrani` preserved |
| `/blog/netrani-island-guide` | `Netrani Island Guide: Distance from Murudeshwar, Boat Ride & How to Visit` | `Netrani Island Guide: Distance, Boat Ride & How to Visit` | 56 | `netrani island guide` preserved; **dropped `"Murudeshwar"`** |
| `/blog/murudeshwar-scuba-diving-from-bangalore` | `Bangalore to Netrani Island: Distance, Route & 2-Day Scuba Trip Plan` | `Bangalore to Netrani Island: Route & Scuba Trip Plan` | 52 | `Bangalore to Netrani Island` + `Scuba` preserved |
| `/blog/netrani-island-scuba-diving-booking-how-to-book` | `How to Book Netrani Island Scuba Diving: ₹500 Advance, Steps & Refund Rules` | `Book Netrani Scuba Diving: ₹500 Advance & Refund Rules` | 54 | **Lost `"Island"`** from `"netrani island scuba diving"` |
