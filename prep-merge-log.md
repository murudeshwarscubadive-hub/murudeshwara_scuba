# `prep-merge` Change & Verification Log

**Repository:** `murudeshwara_scuba` (`https://www.murudeshwarscubadive.in`)  
**Branch:** `prep-merge`  
**Build Status:** `npm run build` (`Next.js 16.3.0 (Turbopack)`) passed with exit code `0` — generated `67/67` static pages.

---

## 1. Files Changed on Branch `prep-merge` (`murudeshwara_scuba`)

| File | Step | Summary of Change |
| :--- | :--- | :--- |
| `main-site-scan.md` | Step 1 | Generated full scan report for all 8 target string groups across `src/` and `public/llms*.txt`. |
| `src/app/page.tsx` | Step 3 | Updated line 101 depth FAQ answer to remove `"Advanced certified divers can explore deeper drop-offs down to 18–30 metres."` and reflect the confirmed `12 m` maximum depth (`2,380` rendered words). |
| `src/app/netrani-scuba-diving/page.tsx` | Step 3 | Removed the `"Is this the official Netrani scuba diving package in Murudeshwar?"` FAQ entry (`L238–241`) (`1,345` rendered words). |
| `src/app/scuba-diving-murudeshwar/page.tsx` | Step 3 | Removed the `Source check (9 August 2026)` `<p className="service-note">` block citing competitor `Scuba Spirit` and `dolphindive.net` (`6,523` rendered words). |
| `src/app/scuba-diving-murudeshwar/scuba-diving-data.json` | Step 3 | Removed competitor `Scuba Spirit` reference from FAQ #1 answer (`L13`) and removed `Scuba Spirit` + `Dolphin Dive` (`dolphindive.net`) entries from `sourcesChecked`. |
| `src/data/posts.ts` | Step 3 | Removed `"official"` wording from `[official Netrani Scuba Dive website]` / `[Netrani Scuba Dive official website]` and the `netrani-scuba-dive-guide` booking FAQ (`L197`, `L200`, `L225`, `L277`). Edited posts remain `2,795`, `2,406`, and `2,213` rendered words. |
| `src/app/bulk-scuba-booking/page.tsx` | Step 4 | Expanded page from `125` to `828` rendered words in direct dive-operator (`"we"` / `"our"`) voice covering families, offices, colleges, friend groups, booking workflow, group size tiers, FAQ (+ `FAQPage` schema), and `{{CONFIRM_GROUP_PRICE}}` placeholders. |
| `src/app/team/page.tsx` | Step 5 | Kept existing crew cards and expanded with Lead Dive Instructor verification placeholders (`{{INSTRUCTOR_*}}`) and dive-day crew workflow (`284` rendered words). |
| `src/app/contact/page.tsx` | Step 5 | Preserved real contact cards and replaced unconfirmed `7:00 AM - 8:00 PM` office hours with `{{CONFIRM_HOURS}}`, added `{{CONFIRM_REPORTING_TIME}}`, confirmed `19 km` offshore crossing note, and added a pre-booking enquiry checklist (`192` rendered words). |
| `next-env.d.ts` | Step 6 | Automatically updated by `npm run build` (`Next.js 16.3.0`). |

### Step 2 Companion Updates (`netrani_scuba_dive`)
- `redirect-map.csv`: Updated `/blog/bulk-booking-scuba-dive-in-murdeshwar` -> `https://murudeshwarscubadive.in/bulk-scuba-booking` (`similar topic, different path`, `26%`) and `/blog/murudeshwar-railway-station-to-temple-transit-guide` -> `https://murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` (`exact same path`, `51%`). Verified `67` unique `old_path` rows and `0` rule violations.
- `redirect-summary.md`: Updated summary counts (`27` exact same path, `40` similar topic different path, `0` `NEW PAGE NEEDED`) and cluster notes to match `redirect-map.csv`.

---

## 2. Placeholders Requiring Confirmation (Exact File & Line)

| Placeholder | File | Line(s) | Context |
| :--- | :--- | :--- | :--- |
| `{{CONFIRM_GROUP_PRICE}}` | `src/app/bulk-scuba-booking/page.tsx` | `50` | Group Rates benefit card description |
| `{{CONFIRM_GROUP_PRICE}}` | `src/app/bulk-scuba-booking/page.tsx` | `90` | Step 02 group booking quote |
| `{{CONFIRM_GROUP_PRICE}}` | `src/app/bulk-scuba-booking/page.tsx` | `109` | Group size tier `6 – 9 Guests` |
| `{{CONFIRM_GROUP_PRICE}}` | `src/app/bulk-scuba-booking/page.tsx` | `115` | Group size tier `10 – 20 Guests` |
| `{{CONFIRM_GROUP_PRICE}}` | `src/app/bulk-scuba-booking/page.tsx` | `121` | Group size tier `21+ Guests` |
| `{{CONFIRM_GROUP_PRICE}}` | `src/app/bulk-scuba-booking/page.tsx` | `132` | Group FAQ discount/pricing answer |
| `{{CONFIRM_GROUP_PRICE}}` | `src/app/bulk-scuba-booking/page.tsx` | `344` | Bottom CTA custom group pricing note |
| `{{CONFIRM_HOURS}}` | `src/app/contact/page.tsx` | `271` | Office & Desk Hours card |
| `{{CONFIRM_REPORTING_TIME}}` | `src/app/contact/page.tsx` | `277` | Morning Reporting Time card |
| `{{INSTRUCTOR_NAME}}` | `src/app/team/page.tsx` | `181` | Lead Instructor credential card |
| `{{INSTRUCTOR_CERTIFICATION}}` | `src/app/team/page.tsx` | `189` | Certification & Credential card |
| `{{INSTRUCTOR_EXPERIENCE_YEARS}}` | `src/app/team/page.tsx` | `197` | Years of Experience card |

---

## 3. Items Skipped & Rationale

1. **`"1,999"` pricing occurrences (`60` hits across `src/app/intro-scuba-diving/page.tsx` and `src/data/posts.ts`):**  
   Skipped because no new Intro Scuba pricing rule was confirmed for Step 3 (and `src/app/intro-scuba-diving/page.tsx:56` already redirects to `/#packages`).
2. **`"10-59"`, `"10–59"`, `"59 years"`, `"20 km"`, and `"nitrox"` (`0` hits):**  
   Already absent from `murudeshwara_scuba` (`10 to 60` age and `19 km` distance were already in place).
3. **`"Dive Netrani"` in `src/app/page.tsx:9, 44, 62` (`3` hits):**  
   Skipped as false positives — verb usage (`"Dive Netrani Island from Murudeshwar..."`), not a competitor brand.
4. **`"Scuba Spirit"` in `src/data/posts.ts:1836–1837` (`2` hits, slug `scuba-spirit-murudeshwar`):**  
   Skipped as false positive — mindfulness/culture article about `"spirit of scuba"`, not the competitor dive centre `Scuba Spirit`.
5. **`"confirm with the operator"` / booking-agent phrasing (`45` occurrences in `main-site-scan.md`):**  
   Kept untouched on existing pages/posts (`scuba-diving-murudeshwar/page.tsx`, `scuba-diving-data.json`, `posts.ts`, `src/components/BookingTicketCard.tsx`, etc.) because Step 3 scoped changes to factual depth/age/distance values, competitor-brand sections, nitrox claims, and `"official Netrani"` claims, while Steps 4–5 scoped operator-voice updates specifically to `/bulk-scuba-booking`, `/team`, and `/contact`.
6. **Existing `/team` crew profiles (`Captain Raghu`, `Vikram Shenoy`, `Pooja Hegde`):**  
   Preserved per Step 5 instruction to keep existing content without inventing replacement profiles; unverified lead instructor details are surfaced cleanly via the `{{INSTRUCTOR_*}}` placeholders.
7. **`/team` (`284` words) and `/contact` (`192` words) below 300 words:**  
   Reported here rather than padded with unconfirmed facts.


---

## Phase 2 — Pricing, Business Facts, Operator Voice, Phone Audit & Build Guard

### 1. Files Changed or Added in This Phase (`murudeshwara_scuba`, branch `prep-merge`)

| File | Step(s) | Summary |
| :--- | :--- | :--- |
| `src/app/intro-scuba-diving/page.tsx` | Step 1 | Preserved `redirect("/#packages")`, removed `"1,999"` and `"1999"` from exported metadata, and deleted all unreachable JSX and `1999` JSON-LD below the redirect. |
| `src/data/posts.ts` | Steps 1, 2, 3 | Removed Class (b)/(c) and clear own-price Class (d) `"1,999"` references (and aligned `L472` & `L488` to `₹3,500`), removed `netraniscubadive.in` price attributions (`L173`, `L200`, `L225`), removed `"custom group discounts"` (`L608`–`L621`), and rewrote `8` own-operation `"booking desk"` phrases (`L346`, `L437`, `L608`, `L621`, `L712`, `L806`, `L1301`, `L1353`) into `"we"` / `"our team"` / `"Contact Us"`. |
| `price-review-needed.md` | Step 1 | Added new report documenting the `10` remaining ambiguous/example `"1,999"` Class (d) lines left untouched plus every `₹1,500` Companion Boat Pass presence/gap. |
| `src/data/business-facts.ts` | Step 2 | Created typed `businessFacts` config with `officeHours`, `reportingTime`, `groupPrice`, and `leadInstructor` (`name`, `certification`, `experienceYears`), all initialized to `null` with format comments. |
| `src/app/bulk-scuba-booking/page.tsx` | Step 2 | Removed all `{{CONFIRM_GROUP_PRICE}}` placeholders and group-discount wording; wired `businessFacts.groupPrice` and updated quote/FAQ text (including `FAQPage` JSON-LD) to `"We quote group prices on request. Send us your group size and preferred date."` when `null`. |
| `src/app/contact/page.tsx` | Steps 2, 3 | Wired `businessFacts.officeHours` and `businessFacts.reportingTime` (hiding both cards when `null`), and updated `"Booking Desk"` in metadata titles (`L5`, `L20`) to `"WhatsApp"`. |
| `src/app/team/page.tsx` | Step 2 | Wired `businessFacts.leadInstructor`; hides the entire `"Lead Dive Instructor Details"` section when all subfields are `null`. |
| `public/llms.txt` | Step 2 | Removed `"Tiered group discounts"` (`L54`) in favour of `"Group quotes on request"`. |
| `public/llms-full.txt` | Step 2 | Removed `"Tiered group discounts"` (`L87`) in favour of `"Group quotes on request"`. |
| `src/app/page.tsx` | Steps 0, 3 | Read all `1,762` lines cleanly (`Step 0`); rewrote `4` operator-voice lines (`L125`, `L981`, `L1008`, `L1748`) into `"we"` / `"our Murudeshwar dive team"` / `"Contact Us Directly"`. Left false positive `L286` untouched. |
| `src/app/scuba-diving-murudeshwar/page.tsx` | Step 3 | Rewrote `11` remaining lines (`L138`, `L169`, `L298–304`, `L346`, `L713`, `L719`, `L853`, `L950`, `L1231`, `L1321`) from `"assigned operator"` / `"Book Murudeshwar"` / `"verify the operator"` into direct operator voice. |
| `src/app/scuba-diving-murudeshwar/scuba-diving-data.json` | Step 3 | Rewrote `10` entries (`L13`, `L21`, `L45`, `L110`, `L238`, `L329`, `L344`, `L562`, `L651`, `L656`) into `"we"` / `"our"` / `"Murudeshwar Scuba Dive"`. |
| `src/app/blog/[slug]/page.tsx` | Step 3 | Changed `Call Booking Desk` (`L916`) to `Call Our Team`. |
| `src/app/how-to-reach-murudeshwar/page.tsx` | Step 3 | Changed `Dive Booking Desk` (`L206`) to `Murudeshwar Scuba Dive`. |
| `src/components/BookingTicketCard.tsx` | Step 3 | Changed `Booking Desk Online` (`L216`) to `Direct Dive Team Online`. |
| `operator-voice-log.md` | Step 3 | Added file-by-file change count log (`38` lines across `8` files) and preserved false-positive/third-party exclusions. |
| `phone-numbers-report.md` | Step 4 | Documented all `6` occurrences of `+91 73491 42750` (`posts.ts`) and all `36` occurrences of `+91 74063 29777` without modifying any phone numbers. |
| `package.json` | Step 5 | Added `"prebuild": "node scripts/check-placeholders.mjs"` after verifying both build and guard passed. |

---

### 2. Final Verification Metrics & Notes

- **Remaining `"1,999"` / `"1999"` Count:** **`10` occurrences** of `"1,999"` (`0` of `"1999"`), all Class `(d)` indicative market overviews, destination comparisons, or weekend calculation examples in `src/data/posts.ts` (`L440`, `L531`, `L621`, `L806`, `L1175`, `L1777`), listed in `price-review-needed.md`.
- **Hidden Sections Waiting for Facts (`src/data/business-facts.ts`):**
  - **`3` hidden sections/blocks:** `Office & Desk Hours` card (`src/app/contact/page.tsx`), `Morning Reporting Time` card (`src/app/contact/page.tsx`), and the entire `Lead Dive Instructor Details` section covering `name`, `certification`, and `experienceYears` (`src/app/team/page.tsx`) — plus `3` conditional per-tier `groupPrice` lines hidden on `src/app/bulk-scuba-booking/page.tsx` (6 null fields total).
- **Build & Placeholder Guard Results:**
  1. Initial `npm run build`: **Passed** (exit code `0`, `67/67` static pages generated).
  2. Standalone `node scripts/check-placeholders.mjs`: **Passed** (exit code `0` — `OK: Scanned 610 built files in .next; no {{CONFIRM or {{INSTRUCTOR placeholders found.`).
  3. Final `npm run build` with `"prebuild"` enabled in `package.json`: **Passed** (exit code `0` — `prebuild` ran first and passed against `610` built files, followed by full Next.js `67/67` build success).
     - *Note for fresh CI builds:* `scripts/check-placeholders.mjs` exits with code `1` if `.next` does not exist yet before a build, so clean-clone CI environments that clear `.next` may prefer running it via `postbuild` instead of `prebuild`.
- **Skipped / Left Untouched & Why:**
  - **`page-tsx-pending-edits.md`:** Not created because reading the entire `src/app/page.tsx` (`L1–1762`) succeeded cleanly in Step 0.
  - **`₹3,500`, `₹4,500`, and `₹1,500` prices:** Untouched per Step 1 (`₹1,500` count remains `78`).
  - **Phone numbers (`+91 73491 42750` & `+91 74063 29777`):** Untouched per Step 4 (`6` and `36` hits logged in `phone-numbers-report.md`).
  - **3 false positives & 1 third-party line in Part C:** `src/app/page.tsx:286`, `src/data/posts.ts:1488`, `src/data/posts.ts:1520` (`"book Murudeshwar"`), and `src/data/posts.ts:200` (`"Confirm the latest package information directly with the operator"`) preserved untouched per Step 3.
  - **`netrani_scuba_dive` folder:** Untouched throughout this task.


---

## Phase 3 — Postbuild Guard, Final Cleanup, Destination Check & Commit

### 1. Files Changed or Added in This Phase (`murudeshwara_scuba`, branch `prep-merge`)

| File | Step(s) | Summary |
| :--- | :--- | :--- |
| `package.json` | Step 1 | Removed `"prebuild"` and added `"postbuild": "node scripts/check-placeholders.mjs"`. |
| `scripts/check-placeholders.mjs` | Step 1 | Updated guard to fail with exit code `1` if `.next` does not exist or `.next/server/app` has 0 `.html` pages. |
| `src/data/posts.ts` | Steps 2, 3 | Rewrote all `10` remaining `"1,999"` lines and all `30` `"netraniscubadive"` links/mentions to point internally on `Murudeshwar Scuba Dive`. |
| `price-final-report.md` | Step 2 | Added full 2-line context, before, and after log for all `10` cleaned `"1,999"` lines. |
| `old-domain-references.md` | Step 3 | Added log of all `30` `"netraniscubadive"` replacements in `src/data/posts.ts` (`0` in other files). |
| `src/app/sitemap.ts` | Step 4 | Added `{ route: "/scuba-diving-murudeshwar", priority: 0.9, changeFrequency: "weekly" }` so all live redirect destinations appear in `sitemap.xml`. |
| `destination-check.md` | Step 4 | Recorded destination verification table for all `67` rows of `netrani_scuba_dive/redirect-map.csv` (`0` remaining failures). |
| `src/app/bulk-scuba-booking/page.tsx` | Step 5 | Shortened meta description from `182` chars to `154` chars (`<= 160`). |
| `src/app/intro-scuba-diving/page.tsx` | Step 5 | Shortened meta description from `177` chars to `150` chars (`<= 160`). |

---

### 2. Final Verification Summary

- **Step 1 Guard Test Results:**
  - **Failure Proof (`{{CONFIRM_TEST}}` in `src/app/contact/page.tsx:288`):** `npm run build` exited with code **`1`** at `postbuild`, flagging 5 built files (`.next/server/app/contact.html`, `contact.rsc`, `contact.segments/contact/__PAGE__.segment.rsc`, `contact.segments/_full.segment.rsc`, and `.next/server/chunks/ssr/[root-of-the-server]__0hjflaw._.js`).
  - **Passing Proof (after test text removal & final Step 6 build):** `npm run build` exited with code **`0`** (`67/67` static pages) and `postbuild` reported: `OK: Scanned 610 built files (64 HTML pages) in .next; no {{CONFIRM or {{INSTRUCTOR placeholders found.`
- **Remaining `"1,999"` Count:** **`0`** (verified after Step 2 across `src/` and `public/llms*.txt`).
- **Remaining `"netraniscubadive"` Count:** **`0`** (verified after Step 3 across `src/` and `public/llms*.txt`).
- **Destination Failures Out of 67:** **`1` initial failure** (`/scuba-diving-murudeshwar` missing from `src/app/sitemap.ts`), fixed and rebuilt; **`0 / 67` remaining failures**.
- **Meta & Canonical Fixes:** **`2` meta description length fixes** (`/bulk-scuba-booking`: `182` -> `154` chars; `/intro-scuba-diving`: `177` -> `150` chars); **`0` canonical fixes** needed across the 7 checked pages (`/bulk-scuba-booking`, `/team`, `/contact`, `/netrani-scuba-diving`, `/scuba-diving-murudeshwar`, `/intro-scuba-diving`, `/`).
- **Commit Hash (`prep-merge`):** `935efcedfb18037b90b728fb52c0e452de8fcfff` (`935efce`) — commit message `"Prepare main site for merge: facts, prices, voice, guard"` (`28 files changed, 1961 insertions(+), 674 deletions(-)`). Not pushed, not merged.
  - *Note:* This Phase 3 section was appended after creating commit `935efce` so the final commit hash could be recorded here; `prep-merge-log.md` therefore holds this uncommitted post-commit log entry in the working tree.
- **Items Skipped & Why:**
  - `next.config.ts` existing redirect rules left untouched.
  - `/intro-scuba-diving` still issues a server-side `redirect("/#packages")` (`metaRedir=true`, `h1Count=0`, excluded from `sitemap.xml`), preserved intentionally per earlier approval; its metadata description (`150` chars) and canonical URL remain valid.
  - `netrani_scuba_dive` folder was not modified (`redirect-map.csv` was read-only input for Step 4).
