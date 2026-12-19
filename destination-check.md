# Redirect Destination Verification (`destination-check.md`)

Verification of all 67 redirect destinations in `netrani_scuba_dive/redirect-map.csv` against built HTML output in `murudeshwara_scuba/.next/server/app`, `next.config.ts` redirects, and `sitemap.xml.body`.

## Failures Summary

- **Remaining failures:** **0 / 67**
- **Initial failure (fixed before final check):** `/scuba-diving-murudeshwar` initially failed `in sitemap` (`false`) because `src/app/sitemap.ts` omitted `"/scuba-diving-murudeshwar"`. Added `{ route: "/scuba-diving-murudeshwar", priority: 0.9, changeFrequency: "weekly" }` to `src/app/sitemap.ts`, rebuilt, and verified `in sitemap = true` (`58` sitemap URLs total).

## All 67 Redirect Destinations

| # | old_path | destination path | exists | redirected | noindex | in sitemap | word count |
|---:|---|---|---:|---:|---:|---:|---:|
| 1 | `/`| `/` | true | false | false | true | 2384 |
| 2 | `/blog` | `/blog` | true | false | false | true | 2166 |
| 3 | `/blog/bangalore-to-murudeshwar-travel-guide` | `/blog/murudeshwar-scuba-diving-from-bangalore` | true | false | false | true | 1064 |
| 4 | `/blog/best-places-to-visit-near-murudeshwar` | `/blog/ultimate-murudeshwar-itinerary-guide` | true | false | false | true | 1353 |
| 5 | `/blog/best-scuba-diving-in-murudeshwar-from-bangalore` | `/blog/murudeshwar-scuba-diving-from-bangalore` | true | false | false | true | 1064 |
| 6 | `/blog/best-scuba-diving-in-murudeshwara` | `/blog/murudeshwar-scuba-diving-packages` | true | false | false | true | 2112 |
| 7 | `/blog/best-time-scuba-diving-murudeshwar` | `/blog/best-time-scuba-diving-murudeshwar` | true | false | false | true | 731 |
| 8 | `/blog/bulk-booking-scuba-dive-in-murdeshwar` | `/bulk-scuba-booking` | true | false | false | true | 812 |
| 9 | `/blog/can-non-swimmers-do-scuba-diving-in-murudeshwar` | `/blog/murudeshwar-scuba-diving-first-timer-guide` | true | false | false | true | 1753 |
| 10 | `/blog/discover-underwater-world-netrani-island` | `/blog/netrani-scuba-dive-guide` | true | false | false | true | 2793 |
| 11 | `/blog/first-time-scuba-diving-in-murudeshwar` | `/blog/murudeshwar-scuba-diving-first-timer-guide` | true | false | false | true | 1753 |
| 12 | `/blog/gokarna-to-murudeshwar-travel-guide` | `/blog/gokarna-to-murudeshwar-travel-guide` | true | false | false | true | 2041 |
| 13 | `/blog/how-to-choose-best-murudeshwar-scuba-dive` | `/blog/murudeshwar-scuba-diving-packages` | true | false | false | true | 2112 |
| 14 | `/blog/how-to-choose-right-scuba-diving-experience-murudeshwar` | `/blog/murudeshwar-scuba-diving-packages` | true | false | false | true | 2112 |
| 15 | `/blog/how-to-plan-netrani-island-scuba-diving` | `/blog/best-scuba-diving-netrani-island` | true | false | false | true | 1215 |
| 16 | `/blog/murdeshwar-scuba-dive-discover-netrani-island` | `/blog/netrani-scuba-dive-guide` | true | false | false | true | 2793 |
| 17 | `/blog/murdeshwar-scuba-dive-netrani-island` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 18 | `/blog/murudeshwar-adventure-activities-things-to-do` | `/blog/ultimate-murudeshwar-itinerary-guide` | true | false | false | true | 1353 |
| 19 | `/blog/murudeshwar-boating-price` | `/blog/murudeshwar-boating-price` | true | false | false | true | 738 |
| 20 | `/blog/murudeshwar-railway-station-to-temple-transit-guide` | `/blog/murudeshwar-railway-station-to-temple-transit-guide` | true | false | false | true | 921 |
| 21 | `/blog/murudeshwar-scuba-dive-booking-guide` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 22 | `/blog/murudeshwar-scuba-dive-discover-underwater-world` | `/blog/netrani-scuba-dive-guide` | true | false | false | true | 2793 |
| 23 | `/blog/murudeshwar-scuba-dive-experience-guide` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 24 | `/blog/murudeshwar-scuba-dive-near-netrani-island` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 25 | `/blog/murudeshwar-scuba-diving-complete-guide-netrani-island` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 26 | `/blog/murudeshwar-scuba-diving-first-timer-guide` | `/blog/murudeshwar-scuba-diving-first-timer-guide` | true | false | false | true | 1753 |
| 27 | `/blog/murudeshwar-scuba-diving-from-bangalore` | `/blog/murudeshwar-scuba-diving-from-bangalore` | true | false | false | true | 1064 |
| 28 | `/blog/murudeshwar-scuba-diving-packages` | `/blog/murudeshwar-scuba-diving-packages` | true | false | false | true | 2112 |
| 29 | `/blog/murudeshwar-scuba-diving-price-cost` | `/blog/murudeshwar-scuba-diving-price-cost` | true | false | false | true | 4022 |
| 30 | `/blog/murudeshwar-scuba-diving-safety` | `/blog/murudeshwar-scuba-diving-safety` | true | false | false | true | 689 |
| 31 | `/blog/murudeshwar-temple-travel-guide` | `/blog/ultimate-murudeshwar-itinerary-guide` | true | false | false | true | 1353 |
| 32 | `/blog/murudeshwar-to-netrani-island-distance-boat-journey` | `/blog/netrani-island-guide` | true | false | false | true | 1034 |
| 33 | `/blog/murudeshwar-water-sports-guide` | `/blog/ultimate-murudeshwar-itinerary-guide` | true | false | false | true | 1353 |
| 34 | `/blog/netrani-island-marine-life` | `/blog/netrani-island-marine-life` | true | false | false | true | 735 |
| 35 | `/blog/netrani-island-scuba-diving` | `/blog/best-scuba-diving-netrani-island` | true | false | false | true | 1215 |
| 36 | `/blog/netrani-island-scuba-diving-adventure-guide` | `/blog/best-scuba-diving-netrani-island` | true | false | false | true | 1215 |
| 37 | `/blog/netrani-island-scuba-diving-photos-and-videos` | `/blog/murudeshwar-scuba-diving-photos-videos` | true | false | false | true | 722 |
| 38 | `/blog/netrani-karnataka-underwater-world` | `/blog/netrani-scuba-dive-guide` | true | false | false | true | 2793 |
| 39 | `/blog/netrani-scuba-dive` | `/blog/best-scuba-diving-netrani-island` | true | false | false | true | 1215 |
| 40 | `/blog/netrani-scuba-dive-beyond-the-first-dive` | `/blog/murudeshwar-scuba-diving-first-timer-guide` | true | false | false | true | 1753 |
| 41 | `/blog/netrani-scuba-dive-explore-underwater-beauty` | `/blog/netrani-scuba-dive-guide` | true | false | false | true | 2793 |
| 42 | `/blog/netrani-scuba-dive-underwater-world` | `/blog/netrani-scuba-dive-guide` | true | false | false | true | 2793 |
| 43 | `/blog/netrani-scuba-diving-explore-underwater-world` | `/blog/netrani-scuba-dive-guide` | true | false | false | true | 2793 |
| 44 | `/blog/netrani-scuba-diving-first-underwater-adventure` | `/blog/murudeshwar-scuba-diving-first-timer-guide` | true | false | false | true | 1753 |
| 45 | `/blog/reef-adventures-murudeshwar` | `/blog/best-scuba-diving-netrani-island` | true | false | false | true | 1215 |
| 46 | `/blog/scuba-dive-in-murdeshwar` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 47 | `/blog/scuba-dive-in-murdeshwar-netrani-island` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 48 | `/blog/scuba-dive-in-murudeshwar-guide` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 49 | `/blog/scuba-diving-age-limit` | `/blog/scuba-diving-age-limit` | true | false | false | true | 1011 |
| 50 | `/blog/scuba-diving-in-murudeshwar` | `/blog/murudeshwar-scuba-dive-guide` | true | false | false | true | 1480 |
| 51 | `/blog/scuba-diving-karnataka` | `/blog/scuba-diving-karnataka` | true | false | false | true | 994 |
| 52 | `/blog/scuba-diving-murudeshwar-netrani-island-guide` | `/blog/best-scuba-diving-netrani-island` | true | false | false | true | 1215 |
| 53 | `/blog/scuba-diving-near-udupi` | `/blog/scuba-diving-near-udupi` | true | false | false | true | 731 |
| 54 | `/blog/scuba-diving-timings` | `/blog/scuba-diving-timings` | true | false | false | true | 864 |
| 55 | `/blog/scuba-diving-vs-snorkelling-netrani-island` | `/blog/scuba-diving-vs-snorkelling-netrani-island` | true | false | false | true | 1322 |
| 56 | `/blog/scubadive-in-netrani-island` | `/blog/best-scuba-diving-netrani-island` | true | false | false | true | 1215 |
| 57 | `/blog/ultimate-murudeshwar-itinerary-guide` | `/blog/ultimate-murudeshwar-itinerary-guide` | true | false | false | true | 1353 |
| 58 | `/bulk-scuba-booking` | `/bulk-scuba-booking` | true | false | false | true | 812 |
| 59 | `/contact` | `/contact` | true | false | false | true | 183 |
| 60 | `/gallery` | `/gallery` | true | false | false | true | 272 |
| 61 | `/how-to-reach-murudeshwar` | `/how-to-reach-murudeshwar` | true | false | false | true | 223 |
| 62 | `/intro-scuba-diving` | `/netrani-scuba-diving` | true | false | false | true | 1345 |
| 63 | `/netrani-scuba-diving` | `/netrani-scuba-diving` | true | false | false | true | 1345 |
| 64 | `/privacy-policy` | `/privacy-policy` | true | false | false | true | 150 |
| 65 | `/scuba-diving-murudeshwar` | `/scuba-diving-murudeshwar` | true | false | false | true | 6497 |
| 66 | `/team` | `/team` | true | false | false | true | 240 |
| 67 | `/terms` | `/terms` | true | false | false | true | 232 |
