# Price & Age Statements Review (`/scuba-diving-murudeshwar`)

> Inventory of every price, offer, and age statement across `src/app/scuba-diving-murudeshwar/page.tsx` and `src/app/scuba-diving-murudeshwar/scuba-diving-data.json` (visible text, data JSON, and structured data), plus items requiring owner confirmation.

---

## 1. Statements in `src/app/scuba-diving-murudeshwar/page.tsx`

| File | Line | Exact Text | Context | Round 1 Action |
|---|---:|---|---|---|
| `src/app/scuba-diving-murudeshwar/page.tsx` | 8 | `title: "Netrani Scuba Diving Price ₹3,500 \| Murudeshwar Booking"` | Page `<title>` metadata | Matches verified ₹3,500; kept (`55` chars) |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 10 | `"Check Netrani scuba diving from Murudeshwar from ₹3,500. Compare inclusions..."` | Meta `description` | Matches verified ₹3,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 29, 31 | `title: "Netrani Scuba Diving Price ₹3,500 \| Murudeshwar Scuba Dive"`, `"Check Netrani scuba diving from Murudeshwar from ₹3,500..."` | OpenGraph metadata | Matches verified ₹3,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 47, 49 | `title: "Netrani Scuba Diving Price ₹3,500 \| Murudeshwar Scuba Dive"`, `"Netrani scuba from ₹3,500..."` | Twitter metadata | Matches verified ₹3,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 104 | `Scuba Diving in Murudeshwar from ₹3,500: Netrani Booking & Slots` | `<h1>` hero title | Matches verified ₹3,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 107 | `<strong>about ₹3,500 per person</strong> in a current public beginner-plan example.` | Hero subtitle | Matches verified ₹3,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 131 | `<strong>₹3,500+</strong> <span>beginner scuba slots</span>` | Hero trust strip | Matches verified ₹3,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 166 | `A current public operator example supports the “from ₹3,500” starting point.` | Section intro | Matches verified ₹3,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 412 | `Only the roughly ₹3,500 beginner starting point was matched to a current public operator example.` | Pricing cards disclaimer | Matches verified ₹3,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 484 | `<strong>₹3,500 to ₹4,500 per person</strong>, depending on inclusions.` | Overview section | Matches verified ₹3,500–₹4,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 768 | `Quick answer: most people pay <strong>₹3,500 to ₹4,500 per person</strong> for beginner scuba diving in Murudeshwar.` | `#prices` quick answer | Matches verified ₹3,500–₹4,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 787 | `<td>₹3,500 to ₹4,500</td>` | `#prices` comparison table (`DSD (Beginner)`) | Matches verified ₹3,500–₹4,500; kept |
| `src/app/scuba-diving-murudeshwar/page.tsx` | 959 | `<div className="service-price-card__amount">₹3,500</div>` | `#package` DSD feature card | Matches verified ₹3,500; kept |

---

## 2. Statements in `src/app/scuba-diving-murudeshwar/scuba-diving-data.json`

### A. FAQs (`faqItems`)
| File | Line | Exact Text (Before Edit) | Context | Round 1 Action |
|---|---:|---|---|---|
| `scuba-diving-data.json` | 5 | `"A current public Murudeshwar operator example starts a beginner plan at ₹3,499 and lists another plan at ₹4,499. Use ₹3,500-₹4,500 as a comparison range..."` | FAQ #1 (`What is the Netrani Island scuba diving price...`) | Updated `₹3,499` -> `₹3,500` and `₹4,499` -> `₹4,500` |
| `scuba-diving-data.json` | 17 | `"For most beginners, the scuba diving price per person in Murudeshwar (Netrani Island DSD) starts from ₹3,500."` | FAQ #4 (`scuba diving price per person`) | Matches verified ₹3,500; kept |
| `scuba-diving-data.json` | 45 | `"PADI lists 10 as the minimum age for Discover Scuba Diving. We may apply stricter safety checks..."` | FAQ #11 (`Is there an age limit...`) | Added confirmed upper limit: `age range of 10 to 60 years` |

### B. Structured Data (`service.offers` and `product.offers`)
| File | Line | Exact Text / Values | Context | Round 1 Action & Owner Review Status |
|---|---:|---|---|---|
| `scuba-diving-data.json` | 123–130 | `"name": "Netrani Boat Ride Only"`, `"price": "1200"`, `"priceCurrency": "INR"` | `Service` Offer #1 (paired with `Boat Ride Only` card `₹1,200 - ₹1,500`) | Kept matching visible `Boat Ride Only` activity card (`₹1,200 - ₹1,500`). **Needs owner confirmation** on whether to replace with official `₹1,500` Companion Boat Pass or remove. |
| `scuba-diving-data.json` | 133–140 | `"name": "Netrani Snorkeling"`, `"price": "1500"`, `"priceCurrency": "INR"` | `Service` Offer #2 (paired with `Snorkeling` card `₹1,500 - ₹2,000`) | Kept matching visible `Snorkeling` activity card (`₹1,500 - ₹2,000`). **Needs owner confirmation**. |
| `scuba-diving-data.json` | 143–151 | `"name": "Discover Scuba Diving (Beginner / Non-swimmer friendly)"`, `"price": "3500"`, `"priceCurrency": "INR"` | `Service` Offer #3 (paired with verified ₹3,500–₹4,500 package) | Verified ₹3,500; kept |
| `scuba-diving-data.json` | 153–160 | `"name": "Fun Dive / PADI Track"`, `"price": "4000"`, `"priceCurrency": "INR"` | `Service` Offer #4 (paired with `Fun Dive / PADI Track` card `₹4,000 - ₹25,000+`) | Kept matching visible `Fun Dive / PADI Track` card (`₹4,000 - ₹25,000+`). **Needs owner confirmation**. |
| `scuba-diving-data.json` | 175–204 | `"@type": "AggregateOffer"`, `"lowPrice": "3500"`, `"highPrice": "4500"`, `"offerCount": "4"`, nested `offers`: `"3500"` (`Discover Scuba Diving`) and `"4000"` (`Fun Dive / PADI Track`) | `Product` JSON-LD | Fixed `"offerCount": "4"` -> `"offerCount": "2"` to match the 2 nested offers (`3500`, `4000`), both matching visible cards. **Needs owner confirmation** on whether `Fun Dive / PADI Track` (`4000`) should stay or become VIP Extended Dive (`4500`). |

### C. Visible Data Cards, Checklists & Sources
| File | Line | Exact Text (Before Edit) | Context | Round 1 Action & Owner Review Status |
|---|---:|---|---|---|
| `scuba-diving-data.json` | 209 | `"₹3,500-₹4,500 beginner scuba range, boat ride and exact media inclusion"` | `bookingProofChecklist[0].confirm` | Verified range; kept |
| `scuba-diving-data.json` | 318–329 | `"title": "Boat Ride Only"`, `"price": "₹1,200 - ₹1,500"`, `"priceNote": "No dive session"`, `"desc": "A planning option for companions considering an offshore boat outing around Netrani without scuba..."` | `pricingPlans[0]` card (framed as a non-scuba planning comparison option) | Left visible as market/activity option; **Needs owner confirmation** on whether to rename/fix to the confirmed `₹1,500` Companion Boat Pass or remove `₹1,200` lower bound. |
| `scuba-diving-data.json` | 332–343 | `"title": "Snorkeling"`, `"price": "₹1,500 - ₹2,000"`, `"priceNote": "Lower-commitment water option"`, `"desc": "A planning option for eligible non-divers..."` | `pricingPlans[1]` card (other activity comparison) | Left visible as other-activity planning option; **Needs owner confirmation** on whether `₹1,500 - ₹2,000` is an active standalone offer or should be removed. |
| `scuba-diving-data.json` | 346–359 | `"title": "Discover Scuba"`, `"price": "₹3,500 - ₹4,500"`, `"priceNote": "Most booked first-timer package"` | `pricingPlans[2]` card (our core beginner dive range) | Confirmed ₹3,500–₹4,500; updated `ctaLink` WhatsApp to `917406329777` |
| `scuba-diving-data.json` | 362–373 | `"title": "Fun Dive / PADI Track"`, `"price": "₹4,000 - ₹25,000+"`, `"priceNote": "Certified dives to full courses"` | `pricingPlans[3]` card (certified fun dives / multi-day course range) | Left visible as other-activity/course planning option; **Needs owner confirmation** on exact certified fun-dive and PADI course tariffs before promoting as own rates. |
| `scuba-diving-data.json` | 379 | `"label": "Starting price"`, `"value": "₹3,500 per person"` | `quickFacts[0]` | Confirmed ₹3,500; kept |
| `scuba-diving-data.json` | 442 | `"supports the minimum age of 10, water-comfort requirement and medical questionnaire."` | `sourcesChecked[0].text` (PADI DSD FAQ reference) | Added confirmed trip age range `10 to 60` (`supports the minimum age of 10, with our trips accommodating ages 10 to 60...`) |
| `scuba-diving-data.json` | 573 | `"PADI's DSD minimum age is 10. The operator may be stricter, and guardian consent, medical screening, skills and suitable conditions still apply."` | `safetyChecklist[2].desc` (`Kids:`) | Added confirmed trip age range `10 to 60` (`...and our trips follow an age range of 10 to 60 years...`) |
