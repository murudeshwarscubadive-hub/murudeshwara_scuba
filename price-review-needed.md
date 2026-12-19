# Price Review Needed & `₹1,500` Companion Pass Report

**Repository:** `murudeshwara_scuba` (`https://www.murudeshwarscubadive.in`)  
**Branch:** `prep-merge`

---

## 1. Remaining `"1,999"` / `"1999"` Class (d) Sentences (Requires Owner Review)

After cleaning up Class (a), (b), (c), and clear own-price Class (d) lines, **10 `"1,999"` occurrences** (across 5 blog posts in `src/data/posts.ts`) remain untouched because they appear inside general market overviews, indicative destination tables, or hypothetical budget examples:

| # | File | Line | Post Slug | Exact Sentence / Line | Reason Left Untouched |
| ---: | :--- | ---: | :--- | :--- | :--- |
| 1 | `src/data/posts.ts` | 440 | `scuba-dive-cost-in-murudeshwar` | `The scuba dive cost in Murudeshwar starts from **₹1,999** for the introductory Netrani Island Try Dive, while comprehensive **Netrani Island deep diving packages are ₹3,500 (Full Dive) and ₹4,500 (VIP Extended Dive) per person**. Non-diving companions can join the boat for **₹1,500**. These are indicative rates, and your final cost depends on the operator, dive duration, inclusions, and booking date.` | Market overview paragraph (`"indicative rates, and your final cost depends on the operator"`) |
| 2 | `src/data/posts.ts` | 440 | `scuba-dive-cost-in-murudeshwar` | `\| **Intro Scuba Try Dive** \| ₹1,999 \| 10–15 min guided trial dive at Netrani (5–8m depth) \|` | General category table (`"Indicative Advertised Cost"`, alongside external PADI Open Water & Fun Dive estimates) |
| 3 | `src/data/posts.ts` | 531 | `scuba-dive-murdeshwar-price` | `Scuba diving packages around Murudeshwar are advertised across different tiers. The introductory Netrani Island Try Dive starts at **₹1,999**, while full offshore **Netrani Island scuba diving experiences are ₹3,500 (Full Dive) and ₹4,500 (VIP Extended Dive) per person**, with companion boat passes at **₹1,500**. The final amount depends on the dive duration, instructor supervision, and package inclusions.` | General Murudeshwar market overview (`"advertised across different tiers"`) |
| 4 | `src/data/posts.ts` | 531 | `scuba-dive-murdeshwar-price` | `\| Intro Scuba Try Dive \| ₹1,999 \| 10–15 min guided trial dive at Netrani (5–8m) \|` | General Murudeshwar market overview table (`"Indicative advertised price"`) |
| 5 | `src/data/posts.ts` | 621 | `scuba-diving-in-murudeshwar-price-per-person` | `The price of scuba diving in Murudeshwar starts at **₹1,999** for the Intro Scuba Try Dive, **₹3,500** for the Full Netrani Deep Reef Dive, and **₹4,500** for the VIP Extended Deep Dive, with a **₹1,500** companion boat pass. The final cost depends on the dive duration, instructor supervision, boat transit, and included media.` | General Murudeshwar market overview |
| 6 | `src/data/posts.ts` | 621 | `scuba-diving-in-murudeshwar-price-per-person` | `\| Intro Scuba Try Dive \| ₹1,999 \| 10–15 min guided trial dive at Netrani (5–8m) \|` | General comparison table (`"Standard rates at authorized Murudeshwar dive centres"`) |
| 7 | `src/data/posts.ts` | 806 | `murudeshwar-scuba-diving-price-cost` | `*Package Choice Comparison:* If you choose the Intro Scuba Try Dive (₹1,999) instead of the Full Netrani Dive (₹3,500), your total estimated solo weekend budget is approximately **~₹5,500 to ~₹8,100**. For divers wanting maximum underwater exploration time, choosing the VIP Extended Dive (₹4,500) increases the total trip budget by ₹1,000 to approximately **~₹8,000 to ~₹10,600**.` | Weekend trip budget calculation example (changing ₹1,999 alters the `~₹5,500–₹8,100` arithmetic example) |
| 8 | `src/data/posts.ts` | 1175 | `scuba-diving-price-india` | `\| **Netrani Island, Karnataka (from Murudeshwar)** \| ₹1,999 (Intro) / ₹3,500 (Full) / ₹4,500 (VIP) \| Yes, about 60–75 min \| Oct – May \|` | Pan-India destination comparison table (`"approximate ranges... gathered from typical operator prices"`) |
| 9 | `src/data/posts.ts` | 1175 | `scuba-diving-price-india` | `\| Intro Scuba Try Dive \| 10–15 min \| 5–8 metres \| ₹1,999 \|` | Package comparison table row inside `scuba-diving-price-india` |
| 10 | `src/data/posts.ts` | 1777 | `murudeshwar-scuba-diving-operator` | `* Direct operators include the boat ride, gear rental, instructor fee, and high-definition underwater photos/videos in one transparent price (Intro Dive ₹1,999 / Full Netrani Dive ₹3,500).` | Industry comparison example (`"Direct operators include..."`) |

*(Zero occurrences of `1999` without a comma remain anywhere in `src/` or `public/llms*.txt`.)*

---

## 2. `₹1,500` Companion Boat Pass Coverage Report (Unmodified)

All existing `₹1,500` references were preserved without adding or removing any Companion Boat Pass price (`78` total `1,500`/`1500` string hits across `src/` and `public/llms*.txt`, of which `72` refer to the `₹1,500` Non-Diver / Snorkeler Boat Pass and `6` refer to train/hotel/bus/temple-age figures).

### Places Where the `₹1,500` Companion Boat Pass Appears Today
- `src/app/page.tsx`: Lines `71` (FAQ #1) and `161` (FAQ #16).
- `src/app/blog/[slug]/page.tsx`: Line `900` (blog sidebar package summary card).
- `src/app/scuba-diving-murudeshwar/scuba-diving-data.json`: Line `200` (`"price": "1500"` in JSON-LD `Offer`) and line `449` (`"₹1,500 - ₹2,000"` snorkeling comparison range).
- `public/llms.txt` (`L46`) and `public/llms-full.txt` (`L76`).
- `src/data/posts.ts`: Mentioned across 14 blog guides (`netrani-scuba-dive-guide`, `scuba-dive-murdeshwar-affordable-prices`, `scuba-dive-cost-in-murudeshwar`, `scuba-dive-murdeshwar-price`, `scuba-diving-in-murudeshwar-price-per-person`, `murudeshwar-scuba-diving-price-cost`, `scuba-diving-price-india`, `murudeshwar-scuba-diving-with-family`, `scuba-diving-with-glasses-periods-seasickness`, `scuba-diving-vs-snorkelling-netrani-island`, `murudeshwar-scuba-diving-packages`, `scuba-diving-in-murudeshwar`, `murudeshwar-scuba-diving-first-timer-guide`, `murudeshwar-boating-price`).

### Places Where `₹1,500` Companion Boat Pass Is Missing Today
- `src/app/page.tsx` Hero mobile cards, desktop bottom bar, main `#packages` section cards (`L468–633`), and `LocalBusiness.hasOfferCatalog` schema (`priceRange: "₹3500 - ₹4500"`, `L208–260`).
- `src/components/BookingTicketCard.tsx`: Package selector only offers `₹3,500` and `₹4,500`.
- `src/app/netrani-scuba-diving/page.tsx`: Only presents `₹3,500` and `₹4,500` dive packages (no `₹1,500` pass card or schema `Offer`).
- `src/app/contact/page.tsx`: Quick booking buttons (`L305–323`) list `Full Dive ₹3,500`, `Intro Dive`, and `Group Booking` with no `₹1,500` option.
- `src/app/bulk-scuba-booking/page.tsx`: Mentions non-diving companions but displays no `₹1,500` rate.
- `src/app/scuba-diving-murudeshwar/page.tsx`: Visible JSX body does not list the `₹1,500` Companion Boat Pass.
