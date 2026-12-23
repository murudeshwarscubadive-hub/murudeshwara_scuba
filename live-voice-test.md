# Live Voice & `/contact` Call Number Verification (`live-voice-test.md`)

> Date: 2026-12-23
> Target: `https://www.murudeshwarscubadive.in`
> Merge commit: `037124bec3e05b3e95ea2e423919d9eac2e62307` (`037124b`)
> Feature branch commit: `9169e9df2f1d9d635858316a11277e3ef91f6d4d` (`9169e9d`, `voice-fixes`)
> Pre-voice backup tag on `main`: `pre-voice-backup` at `41d19d2209f6edcbcade9122ce1d32e81ea74068` (`41d19d2`)

---

## 1. Failures (0)

None. Every live check and every post-build diff check passed with zero unintended regressions.

---

## 2. Live Verification Summary (`https://www.murudeshwarscubadive.in`)

| Check | Result | Evidence |
|---|---:|---|
| `/sitemap.xml` | PASS | HTTP `200`, `58` URLs listed |
| All sitemap URLs HTTP status | PASS | `58 / 58` returned HTTP `200` (no redirects) |
| Internal `<a href>` links across sitemap pages | PASS | `58 / 58` unique internal paths returned HTTP `200` |
| Image assets across sitemap pages | PASS | `61 / 61` unique image URLs returned HTTP `200` with `Content-Type: image/*` |
| Single `<h1>` per page | PASS | `58 / 58` pages have `h1Count === 1` |
| `<title>` length `<= 60` | PASS | `58 / 58` pages pass |
| Meta `description` length `115–160` | PASS | `58 / 58` pages pass |
| `LocalBusiness` JSON-LD count | PASS | `1` on `/`, `1` on `/contact`, `0` on all other `56` pages |
| Forbidden terms (`1,999`, `10-59`, `nitrox`, `HowTo`, `{{`, `utm_source`, `₹3,499`, `₹4,499`) | PASS | `0` hits across all `58` live pages |
| `917349142750` scan | PASS (Scoped) | `wa.me/917349142750`: `0` hits sitewide; `tel:+917349142750`: present **only** on `/contact` (per Step 3) |
| `/contact` phone & WhatsApp links | PASS | Renders both `tel:+917829975777` and `tel:+917349142750` plus unchanged `https://wa.me/917406329777` |
| Live operator voice deployment check | PASS | `/scuba-diving-murudeshwar` renders `"Our direct dive desk"`; `/blog/netrani-scuba-dive-guide` renders `"our dive desk"` / `"our team"` and `0` `"the operator"` |

---

## 3. Built HTML Diff Summary (`61` Static HTML Pages vs `main` `41d19d2` Baseline)

- **Word count ratios (`95%–105%` requirement):** All `15` text-changed pages measured between `97.75%` (`/blog/netrani-scuba-dive-guide`, `3063 -> 2994`) and `100.67%` (`/contact`, `450 -> 453`). Zero pages outside `95%–105%`.
- **Metadata / H1 / Images:** `0` changes across all `61` built HTML pages.
- **Links (`<a href>`):** `0` changes across all `61` pages except `/contact` adding `tel:+917349142750`.
- **JSON-LD schemas:** `LocalBusiness`, `WebPage`, `Service`, `Product`, `BreadcrumbList`, `BlogPosting` had `0` diffs. On `6` pages (`scuba-diving-murudeshwar` + `5` FAQ-enabled blog posts), `FAQPage.mainEntity.*.acceptedAnswer.text` updated to remain synchronized with the rewritten visible FAQ text.
- **New numbers / units / currency / proper nouns:** Only `73491` and `42750` on `/contact` (the added Step 3 phone number) and sentence-initial/heading case tokens (`We`, `When`, `On`, `To`, `Exploring`, `Options`) — zero new facts, prices, units, or proper nouns introduced.
