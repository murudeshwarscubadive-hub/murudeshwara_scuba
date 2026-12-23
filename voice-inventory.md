# Third-Party Operator Voice Inventory (`voice-inventory.md`)

> Branch: `voice-fixes` (branched from `main` `41d19d2` on `2026-12-23`)
> Scope: Pages and active blog posts where Murudeshwar Scuba Dive speaks in the third person (`"the operator"`, `"the Netrani Scuba Dive website"`, `"the dive centre"`, `"the website lists"`, `"they check"`, `"your operator"`, etc.) when referring to our own business, excluding genuine third-party references (bus companies, independent beach ride operators, generic comparison advice across dive operators in India, or comparison columns).

---

## 1. Per-Page Counts Summary

| File / Page | Occurrences to Rewrite | Notes / Left Untouched |
|---|---:|---|
| `src/app/scuba-diving-murudeshwar/page.tsx` | **10** | Generic safety/selection advice (`"A responsible operator never forces depth"`, `"How to choose a reliable scuba operator"`, etc.) left as generic educational copy |
| `src/app/scuba-diving-murudeshwar/scuba-diving-data.json` | **16** | Generic `"bookingComparison"` table rows (`"Direct dive center"`, `"Researching operators"`) and PADI reference (`line 442`) left untouched |
| `src/data/posts.ts` — `murudeshwar-scuba-dive-safety-packages-reef-guide` | **8** | Generic questions (`"Can an operator guarantee..."`, `"assuming every operator uses..."`) left untouched |
| `src/data/posts.ts` — `murudeshwar-scuba-dive-trip-planning-guide` | **11** | All 3 FAQ + 8 body `"operator"` references referring to our dive operation |
| `src/data/posts.ts` — `netrani-scuba-dive-guide` | **24** | Legacy `"Netrani Scuba Dive website"` / `"website lists"` / `"the operator"` / `"the dive centre"` third-person copy |
| `src/data/posts.ts` — `scuba-dive-murdeshwar-affordable-prices` | **18** | Legacy `"Netrani Scuba Dive website"` / `"The website currently lists"` / `"the operator"` copy |
| `src/data/posts.ts` — `best-scuba-dive-in-murdeshwar` | **16** | Legacy `"Netrani Scuba Dive website"` / `"on the website"` / `"the operator"` copy |
| `src/data/posts.ts` — `scuba-diving-at-murdeshwar` | **2** | `"the dive centre"` (`L334`, `L349`); generic `"verify sea conditions with your dive operator"` / `"Certified Operator"` left untouched |
| `src/data/posts.ts` — `scuba-diving-in-murudeshwar-price-per-person` | **1** | `"Booking directly with the operator"`; generic market comparison mentions left untouched |
| `src/data/posts.ts` — `scuba-dive-in-murudeshwar` | **1** | `"the dive center on Temple Main Road"` (`L712`) |
| `src/data/posts.ts` — `murudeshwar-scuba-diving-price-cost` | **14** | `"operator's eligibility assessment"`, `"the dive center"`, `"Book Directly with the Operating Dive Centre"`; `"Avoid operators that charge..."` left untouched |
| `src/data/posts.ts` — `scuba-diving-in-murudeshwar` | **1** | `"report at the dive centre in Murudeshwar"` (`L1572`); generic verification advice left untouched |
| `src/data/posts.ts` — `murudeshwar-scuba-diving-first-timer-guide` | **1** | `"The dive centre operates from Temple Main Road"` (`L1621`) |
| `src/data/posts.ts` — `scuba-diving-timings` | **1** | `"head directly to the dive center"` (`L1658`) |
| `src/data/posts.ts` — `ultimate-murudeshwar-itinerary-guide` | **1** | `"Report at your dive center office on Temple Main Road"` (`L2084`) |
| **Total Rewritten Occurrences** | **125** | Across **15** routes/articles (`2` TSX/JSON files + `13` active posts in `posts.ts`) |

---

## 2. Exact File, Line & Phrase List

### A. `src/app/scuba-diving-murudeshwar/page.tsx` (`10`)
- `L116`: `"in a current public beginner-plan example."` (plus `"compare a current slot, operator and eligibility"`) -> `"with our beginner scuba plans"` / `"compare your preferred slot and eligibility"`
- `L175`: `"A current public operator example supports the “from ₹3,500” starting point."` -> `"Our direct dive desk offers the “from ₹3,500” starting point."`
- `L422`: `"Only the roughly ₹3,500 beginner starting point was matched to a current public operator example."` / `"confirm live rates, operator, eligibility"` -> `"The roughly ₹3,500 beginner starting point applies to our entry dive tier."` / `"confirm live rates, dive options, eligibility"`
- `L658`: `"Complete the operator's recognised medical questionnaire honestly."` -> `"Complete our recognised medical questionnaire honestly."`
- `L664`: `"and booking support cannot declare you fit to dive."` -> `"and our booking team cannot declare you fit to dive."`
- `L683`: `"it is also a sign that the operator is not taking unnecessary risks."` -> `"it is also a sign that we do not take unnecessary risks."`
- `L725`: `"assessed against the operator's health, water-comfort, skills and age rules"` -> `"assessed against our health, water-comfort, skills and age rules"`
- `L1142`: `"only after the operator checks water comfort, health, required skills"` -> `"only after we check water comfort, health, required skills"`
- `L1538`: `"Ask who will operate the dive and receive payment. Pay at the dive centre on the day"` -> `"Confirm your dive slot and payment details with us. Pay at our dive centre on the day"`

### B. `src/app/scuba-diving-murudeshwar/scuba-diving-data.json` (`16`)
- `L5`: `"A current public Murudeshwar operator example starts a beginner plan at ₹3,500 and lists another plan at ₹4,500."` -> `"Our beginner scuba dive plan starts at ₹3,500 and our extended plan is ₹4,500."`
- `L9`: `"meet the operator's health and water-comfort requirements"` -> `"meet our health and water-comfort requirements"`
- `L29`: `"and whether the operator is suitable for beginners or non-swimmers."` -> `"and how we support beginners or non-swimmers."`
- `L37`: `"no universal operator calendar or visibility guarantee was found. Monsoon access may be restricted, and the operator or captain must confirm..."` -> `"no fixed visibility guarantee can be made. Monsoon access may be restricted, and our team or boat captain must confirm..."`
- `L53`: `"Pickup depends on the selected operator, your stay and the written package. First obtain the exact meeting-point pin and reporting time, then compare the operator's pickup"` -> `"Pickup depends on your stay and the written package. First obtain our exact meeting-point pin and reporting time, then compare our pickup"`
- `L57`: `"For Murudeshwar scuba diving booking support,"` -> `"To book Murudeshwar scuba diving with us,"`
- `L61`: `"If the operator pauses trips for safety, we help you check... depend on the confirmed operator policy"` -> `"If we pause trips for safety, our team helps you check... depend on the confirmed booking policy"`
- `L224`: `"refund or adjustment rule for that operator"` -> `"refund or adjustment rule for your booking"`
- `L383`: `"get the operator's written schedule"` -> `"get our written schedule"`
- `L568`: `"booking support cannot approve fitness to dive."` -> `"our booking team cannot approve fitness to dive."`
- `L573`: `"The operator may be stricter,"` -> `"We may apply stricter checks,"`
- `L592`: `"They check mask fit and regulator comfort before starting."` -> `"Our instructors check mask fit and regulator comfort before starting."`
- `L596`: `"They do not promise a “guaranteed” underwater time"` -> `"We do not promise a “guaranteed” underwater time"`
- `L600`: `"They allow extra time for breathing practice"` -> `"Our team allows extra time for breathing practice"`
- `L604`: `"stated by your operator"` -> `"we state in your confirmation"`
- `L608`: `"at the operator's condition-dependent estimate"` -> `"at our condition-dependent estimate"`

### C. `src/data/posts.ts` (`13` active posts, `99` occurrences)
- `murudeshwar-scuba-dive-safety-packages-reef-guide` (`L77, L84` — `8` occurrences): third-person `"the operator"`, `"the operator's"`, `"Murudeshwar scuba dive website"` -> `"we"`, `"our"`, `"our team"`, `"our website"`.
- `murudeshwar-scuba-dive-trip-planning-guide` (`L117, L129, L137, L140` — `11` occurrences): `"with the operator"`, `"requested by the operator"`, `"operator's decision"`, `"operator's assessment"`, `"operator's eligibility"` -> `"with our dive desk"`, `"our team"`, `"our assessment"`, `"our eligibility"`.
- `netrani-scuba-dive-guide` (`L177, L185, L189, L193, L197, L200` — `24` occurrences): `"The website lists"`, `"Netrani Scuba Dive website"`, `"Murudeshwar Scuba Dive website"`, `"the dive centre desk"`, `"the operator"` -> `"we offer"`, `"our website"`, `"our dive centre desk"`, `"our team"`.
- `scuba-dive-murdeshwar-affordable-prices` (`L225` — `18` occurrences): `"Netrani Scuba Dive website"`, `"The website currently lists"`, `"live website"`, `"the operator"` -> `"our website"`, `"we list"`, `"our team"`, `"our screening requirements"`.
- `best-scuba-dive-in-murdeshwar` (`L251` — `16` occurrences): `"Netrani Scuba Dive website"`, `"on the website"`, `"website features"`, `"the operator"` -> `"our website"`, `"our packages"`, `"our team"`.
- `scuba-diving-at-murdeshwar` (`L334, L349` — `2` occurrences): `"the dive centre"` -> `"our dive centre"`.
- `scuba-diving-in-murudeshwar-price-per-person` (`L621` — `1` occurrence): `"Booking directly with the operator guarantees transparent pricing"` -> `"Booking directly with our dive team offers transparent pricing"`.
- `scuba-dive-in-murudeshwar` (`L712` — `1` occurrence): `"report at the dive center"` -> `"report at our dive center"`.
- `murudeshwar-scuba-diving-price-cost` (`L787, L799, L803, L806` — `14` occurrences): `"operator's eligibility assessment"`, `"the dive center"`, `"Operating Dive Centre"`, `"official dive centre"`, `"dive centre desk"` -> `"our eligibility assessment"`, `"our dive center"`, `"our dive centre desk"`.
- `scuba-diving-in-murudeshwar` (`L1572` — `1` occurrence): `"report at the dive centre"` -> `"report at our dive centre"`.
- `murudeshwar-scuba-diving-first-timer-guide` (`L1621` — `1` occurrence): `"The dive centre operates"` -> `"Our dive centre operates"`.
- `scuba-diving-timings` (`L1658` — `1` occurrence): `"head directly to the dive center"` -> `"head directly to our dive center"`.
- `ultimate-murudeshwar-itinerary-guide` (`L2084` — `1` occurrence): `"Report at your dive center office"` -> `"Report at our dive center office"`.

---

## 3. Legitimate Third-Party / Generic Phrases Intentionally Preserved

- `src/app/scuba-diving-murudeshwar/scuba-diving-data.json`: `bookingComparison` comparison table comparing `"Murudeshwar Scuba Dive direct team"` vs `"Direct dive center"` vs `"Marketplace or review listing"`, plus PADI source statement (`L442`).
- `src/data/posts.ts`:
  - `water-sports-murudeshwar-beach-activities` (`L1091`): `"Independent operators on Murudeshwar beach usually offer quick rides..."` (refers to external beach jet-ski/banana boat operators, not us).
  - `bangalore-to-murudeshwar-travel-guide` (`L2028, L2035`): `"Private operators like VRL, SRS, and Sugama..."` (bus operators).
  - `scuba-diving-price-india` (`L1175`), `murudeshwar-scuba-diving-operator` (`L1778`), `scuba-diving-in-murudeshwar-price-per-person` (`L621` generic criteria), `netrani-island-guide` (`L919, L934` `"No. You go with a licensed operator."`), `scuba-diving-murudeshwar/page.tsx:1218-1261` (`"How to choose a reliable scuba operator"`): generic industry comparisons or regulatory statements.
  - `Direct Operator Support:` headings in Feb 2026 posts (`L1726..1889`), `"Our dive coordinator"` (`page.tsx`), `"their boat"` (`what-to-bring-scuba-diving-murudeshwar` referring to divers' boat).
