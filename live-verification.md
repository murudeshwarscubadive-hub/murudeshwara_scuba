# Live Deployment Verification (`live-verification.md`)

**Production Domain:** `https://www.murudeshwarscubadive.in` (Apex `https://murudeshwarscubadive.in` redirects `301` -> `www`)  
**Verified Commit on `main`:** `1ae4780f1375fffd4c5ece3d13b30902b84b6ab9` (`vercel[bot]` deployment `F5i9yh9H3s379tHPW5yMSMjtM8FU` — `Deployment has completed`)  
**Source URLs Checked:** `32` unique `new_url` destinations covering all `67` rows of `netrani_scuba_dive/redirect-map.csv`

---

## Failures & Redirect-Hop Notice (Top Summary)

- **Strict non-`www` apex check (`https://murudeshwarscubadive.in/...` from `redirect-map.csv`):** **0 / 32 direct `200` (`32 / 32` fail the "no redirect" check)**. Every non-`www` apex URL returns **`301`** to `https://www.murudeshwarscubadive.in/...` before returning **`200`**.
  - **Actionable note:** Update `new_url` targets from `https://murudeshwarscubadive.in/...` to `https://www.murudeshwarscubadive.in/...` before applying redirects on `netraniscubadive.in` to avoid a 2-hop redirect chain.
- **Canonical `www` host check (`https://www.murudeshwarscubadive.in/...`):** **32 / 32 PASS** (`200 OK` with `0` redirects; covers all `67 / 67` CSV rows).
- **Extra checks:** **All PASS** (`/contact`, `/team`, `/bulk-scuba-booking`, `/` have `0` `{{` and `0` `"1,999"`; `/sitemap.xml` returns `200` with `58` URLs including `/scuba-diving-murudeshwar`; `/robots.txt` returns `200` with `Allow: /`; `/intro-scuba-diving` returns `308` -> `https://www.murudeshwarscubadive.in/#packages`).

---

## 1. Unique `new_url` Checks (Exact Apex URLs from `redirect-map.csv` — Fails Direct-200 Rule)

| URL | status | final URL | pass/fail |
|---|---:|---|---|
| `https://murudeshwarscubadive.in/` | 301 (final 200) | `https://www.murudeshwarscubadive.in/` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/bulk-scuba-booking` | 301 (final 200) | `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-boating-price` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-boating-price` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-safety` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-safety` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/netrani-island-guide` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/netrani-island-guide` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/netrani-island-marine-life` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/netrani-island-marine-life` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/scuba-diving-age-limit` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/scuba-diving-age-limit` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/scuba-diving-karnataka` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/scuba-diving-karnataka` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/scuba-diving-near-udupi` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/scuba-diving-near-udupi` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/scuba-diving-timings` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/scuba-diving-timings` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/blog/scuba-diving-vs-snorkelling-netrani-island` | 301 (final 200) | `https://www.murudeshwarscubadive.in/blog/scuba-diving-vs-snorkelling-netrani-island` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/contact` | 301 (final 200) | `https://www.murudeshwarscubadive.in/contact` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/gallery` | 301 (final 200) | `https://www.murudeshwarscubadive.in/gallery` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/how-to-reach-murudeshwar` | 301 (final 200) | `https://www.murudeshwarscubadive.in/how-to-reach-murudeshwar` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/netrani-scuba-diving` | 301 (final 200) | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/privacy-policy` | 301 (final 200) | `https://www.murudeshwarscubadive.in/privacy-policy` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/scuba-diving-murudeshwar` | 301 (final 200) | `https://www.murudeshwarscubadive.in/scuba-diving-murudeshwar` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/team` | 301 (final 200) | `https://www.murudeshwarscubadive.in/team` | FAIL (301 to www) |
| `https://murudeshwarscubadive.in/terms` | 301 (final 200) | `https://www.murudeshwarscubadive.in/terms` | FAIL (301 to www) |

---

## 2. Canonical Host Checks (`https://www.murudeshwarscubadive.in/...`) — `32 / 32 PASS`

| URL | status | final URL | pass/fail |
|---|---:|---|---|
| `https://www.murudeshwarscubadive.in/` | 200 | `https://www.murudeshwarscubadive.in/` | PASS |
| `https://www.murudeshwarscubadive.in/blog` | 200 | `https://www.murudeshwarscubadive.in/blog` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore` | PASS |
| `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | 200 | `https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages` | PASS |
| `https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar` | 200 | `https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar` | PASS |
| `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | 200 | `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide` | PASS |
| `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | 200 | `https://www.murudeshwarscubadive.in/blog/netrani-scuba-dive-guide` | PASS |
| `https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide` | 200 | `https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide` | PASS |
| `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | 200 | `https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-boating-price` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-boating-price` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-safety` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-safety` | PASS |
| `https://www.murudeshwarscubadive.in/blog/netrani-island-guide` | 200 | `https://www.murudeshwarscubadive.in/blog/netrani-island-guide` | PASS |
| `https://www.murudeshwarscubadive.in/blog/netrani-island-marine-life` | 200 | `https://www.murudeshwarscubadive.in/blog/netrani-island-marine-life` | PASS |
| `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos` | 200 | `https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos` | PASS |
| `https://www.murudeshwarscubadive.in/blog/scuba-diving-age-limit` | 200 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-age-limit` | PASS |
| `https://www.murudeshwarscubadive.in/blog/scuba-diving-karnataka` | 200 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-karnataka` | PASS |
| `https://www.murudeshwarscubadive.in/blog/scuba-diving-near-udupi` | 200 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-near-udupi` | PASS |
| `https://www.murudeshwarscubadive.in/blog/scuba-diving-timings` | 200 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-timings` | PASS |
| `https://www.murudeshwarscubadive.in/blog/scuba-diving-vs-snorkelling-netrani-island` | 200 | `https://www.murudeshwarscubadive.in/blog/scuba-diving-vs-snorkelling-netrani-island` | PASS |
| `https://www.murudeshwarscubadive.in/contact` | 200 | `https://www.murudeshwarscubadive.in/contact` | PASS |
| `https://www.murudeshwarscubadive.in/gallery` | 200 | `https://www.murudeshwarscubadive.in/gallery` | PASS |
| `https://www.murudeshwarscubadive.in/how-to-reach-murudeshwar` | 200 | `https://www.murudeshwarscubadive.in/how-to-reach-murudeshwar` | PASS |
| `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | 200 | `https://www.murudeshwarscubadive.in/netrani-scuba-diving` | PASS |
| `https://www.murudeshwarscubadive.in/privacy-policy` | 200 | `https://www.murudeshwarscubadive.in/privacy-policy` | PASS |
| `https://www.murudeshwarscubadive.in/scuba-diving-murudeshwar` | 200 | `https://www.murudeshwarscubadive.in/scuba-diving-murudeshwar` | PASS |
| `https://www.murudeshwarscubadive.in/team` | 200 | `https://www.murudeshwarscubadive.in/team` | PASS |
| `https://www.murudeshwarscubadive.in/terms` | 200 | `https://www.murudeshwarscubadive.in/terms` | PASS |

---

## 3. Extra Live Checks

| URL | status | final URL | Details | pass/fail |
|---|---:|---|---|---|
| `https://www.murudeshwarscubadive.in/contact` | 200 | `https://www.murudeshwarscubadive.in/contact` | `83,167` bytes; `{{` count: `0`; `"1,999"` count: `0` | PASS |
| `https://www.murudeshwarscubadive.in/team` | 200 | `https://www.murudeshwarscubadive.in/team` | `79,313` bytes; `{{` count: `0`; `"1,999"` count: `0` | PASS |
| `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | 200 | `https://www.murudeshwarscubadive.in/bulk-scuba-booking` | `92,845` bytes; `{{` count: `0`; `"1,999"` count: `0` | PASS |
| `https://www.murudeshwarscubadive.in/` | 200 | `https://www.murudeshwarscubadive.in/` | `276,456` bytes; `{{` count: `0`; `"1,999"` count: `0` | PASS |
| `https://www.murudeshwarscubadive.in/sitemap.xml` | 200 | `https://www.murudeshwarscubadive.in/sitemap.xml` | `58` URLs; includes `/scuba-diving-murudeshwar` | PASS |
| `https://www.murudeshwarscubadive.in/robots.txt` | 200 | `https://www.murudeshwarscubadive.in/robots.txt` | `Allow: /` (no Disallow rules) | PASS |
| `https://www.murudeshwarscubadive.in/intro-scuba-diving` | 308 | `https://www.murudeshwarscubadive.in/#packages` | Redirects via `Location: https://www.murudeshwarscubadive.in/#packages` | PASS |
