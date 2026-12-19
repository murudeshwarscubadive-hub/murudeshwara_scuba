# Operator Voice Rewrite Log (Step 3)

**Repository:** `murudeshwara_scuba` (`https://www.murudeshwarscubadive.in`)  
**Branch:** `prep-merge`

---

## Files Updated to Direct Operator Voice (`we` / `our` / `Murudeshwar Scuba Dive`)

| File | Step 3 Lines Changed | Summary of Rewrites |
| :--- | ---: | :--- |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 11 | Rewrote `assigned operator`, `assigned centre`, `verify the operator`, and `Book Murudeshwar` phrasing (`L138`, `L169`, `L298–304`, `L346`, `L713`, `L719`, `L853`, `L950`, `L1231`, `L1321`) into direct `we` / `our` / `Murudeshwar Scuba Dive` voice. |
| `src/app/scuba-diving-murudeshwar/scuba-diving-data.json` | 10 | Rewrote `assigned operator`, `assigned centre`, and `Book Murudeshwar` entries (`L13`, `L21`, `L45`, `L110`, `L238`, `L329`, `L344`, `L562`, `L651`, `L656`) into direct `we` / `our` / `Murudeshwar Scuba Dive` voice. |
| `src/data/posts.ts` | 8 | Rewrote `"booking desk"` / `"Booking Desk"` / `"bulk booking desk"` phrasing at `L346`, `L437`, `L712`, `L806`, `L1301`, `L1353` (plus `L608`–`L621` updated alongside Step 2 group-quote edits) into `"message us"` / `"Contact Us"` / `"our team"` / `"bulk scuba booking page"`. Preserved `+91 73491 42750` and `+91 74063 29777` unchanged. |
| `src/app/page.tsx` | 4 | Rewrote `L125` (`booking desk` -> `dive team`), `L981` (`verify your operator's direct contact` -> `contact us directly...`), `L1008` (`Contact our direct booking desk` -> `Contact our team directly`), and `L1748` (`Direct Booking Desk` -> `Contact Us Directly`). |
| `src/app/contact/page.tsx` | 2 | Rewrote `Booking Desk` in metadata `title` (`L5`) and `openGraph.title` (`L20`) to `WhatsApp`. |
| `src/app/blog/[slug]/page.tsx` | 1 | Rewrote `Call Booking Desk` (`L916`) to `Call Our Team`. |
| `src/app/how-to-reach-murudeshwar/page.tsx` | 1 | Rewrote `Dive Booking Desk` (`L206`) to `Murudeshwar Scuba Dive`. |
| `src/components/BookingTicketCard.tsx` | 1 | Rewrote `Booking Desk Online` (`L216`) to `Direct Dive Team Online`. |
| **Total** | **38** | All prices, facts, phone numbers, and URLs preserved unchanged. |

---

## Intentionally Untouched Lines (False Positives & Third-Party Context)

- **3 False Positives (verb `"book"` + destination/packages):**
  - `src/app/page.tsx:286` (`"Book Murudeshwar scuba diving with Netrani Island packages."`)
  - `src/data/posts.ts:1488` (`"Can non-swimmers book Murudeshwar scuba diving packages?"`)
  - `src/data/posts.ts:1520` (`### Can non-swimmers book Murudeshwar scuba diving packages?`)
- **1 Third-Party / External-Site Reference:**
  - `src/data/posts.ts:200` (`"Confirm the latest package information directly with the operator before booking."` — inside `netrani-scuba-dive-guide`, which refers externally to `netraniscubadive.in`).
