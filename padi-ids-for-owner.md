# PADI Certification Numbers Requiring Owner Verification

> Generated as part of SEO Fixes Round 1 (no PADI numbers were edited or removed from the site).
> Please confirm whether each PADI credential number below belongs to an active instructor on your Murudeshwar Scuba Dive team, or supply the verified instructor names, certification levels, credential IDs, and experience to populate `src/data/business-facts.ts`.

---

## 1. Confirmation Status in `src/data/business-facts.ts`

In `src/data/business-facts.ts` (lines **12–20** and **34–38**), instructor credentials are explicitly marked unconfirmed (`null`):

- **Lines 12–15** *(comments)*:
  - `leadInstructor: Verified lead dive instructor profile object (or null, or fields set to null)`
  - `certification: Active certification level and credential ID, e.g. "PADI Open Water Scuba Instructor #123456"`
- **Lines 34–38** *(active export)*:
  ```ts
  leadInstructor: {
    name: null,
    certification: null,
    experienceYears: null,
  },
  ```
- Note: `src/app/team/page.tsx` reads `businessFacts.leadInstructor` and hides its Lead Instructor Credential Verification section while `certification` is `null`. However, the blog template (`src/app/blog/[slug]/page.tsx`, line **651**) renders `post.author.padiNumber` publicly on 23 blog posts in `src/data/posts.ts`.

---

## 2. Public PADI ID Occurrences in Code

### UI Renderer
- `src/app/blog/[slug]/page.tsx:651` — Displays `{post.author.role}{post.author.padiNumber ? ` (${post.author.padiNumber})` : ""}` in the blog post hero author credit.

### Blog Author Metadata (`src/data/posts.ts`)

#### A. `PADI MSDT #384192` — **Vikram Shenoy** (`PADI Master Scuba Diver Trainer`) — 16 occurrences
| File | Line | Exact Number | Adjacent Name & Role | Post Slug |
|---|---:|---|---|---|
| `src/data/posts.ts` | 47 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `murudeshwar-scuba-dive-safety-packages-reef-guide` |
| `src/data/posts.ts` | 107 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `murudeshwar-scuba-dive-trip-planning-guide` |
| `src/data/posts.ts` | 163 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `netrani-scuba-dive-guide` |
| `src/data/posts.ts` | 248 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `best-scuba-dive-in-murdeshwar` |
| `src/data/posts.ts` | 274 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `netrani-scubadive-in-murdeshwar` *(redirected slug)* |
| `src/data/posts.ts` | 647 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `scuba-dive-in-murudeshwar` |
| `src/data/posts.ts` | 733 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `murudeshwar-scuba-dive-guide` |
| `src/data/posts.ts` | 866 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `scuba-diving-age-limit` |
| `src/data/posts.ts` | 1035 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `scuba-diving-karnataka` |
| `src/data/posts.ts` | 1196 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `scuba-diving-near-mangalore` |
| `src/data/posts.ts` | 1234 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `goa-to-murudeshwar-scuba-diving` |
| `src/data/posts.ts` | 1328 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `scuba-diving-with-glasses-periods-seasickness` |
| `src/data/posts.ts` | 1427 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `scuba-diving-vs-snorkelling-netrani-island` |
| `src/data/posts.ts` | 1475 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `murudeshwar-scuba-diving-packages` |
| `src/data/posts.ts` | 1543 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `scuba-diving-in-murudeshwar` |
| `src/data/posts.ts` | 1850 | `PADI MSDT #384192` | `Vikram Shenoy` (`PADI Master Scuba Diver Trainer`) | `scuba-spirit-murudeshwar` |

#### B. `PADI OWSI #492815` — **Pooja Hegde** (`PADI Scuba Instructor`) — 7 occurrences
| File | Line | Exact Number | Adjacent Name & Role | Post Slug |
|---|---:|---|---|---|
| `src/data/posts.ts` | 304 | `PADI OWSI #492815` | `Pooja Hegde` (`PADI Scuba Instructor`) | `scuba-diving-at-murdeshwar` |
| `src/data/posts.ts` | 827 | `PADI OWSI #492815` | `Pooja Hegde` (`PADI Scuba Instructor`) | `best-scuba-diving-netrani-island` |
| `src/data/posts.ts` | 955 | `PADI OWSI #492815` | `Pooja Hegde` (`PADI Scuba Instructor`) | `murudeshwar-scuba-diving-from-bangalore` |
| `src/data/posts.ts` | 1074 | `PADI OWSI #492815` | `Pooja Hegde` (`PADI Scuba Instructor`) | `water-sports-murudeshwar-beach-activities` |
| `src/data/posts.ts` | 1112 | `PADI OWSI #492815` | `Pooja Hegde` (`PADI Scuba Instructor`) | `netrani-island-scuba-diving-booking-how-to-book` |
| `src/data/posts.ts` | 1279 | `PADI OWSI #492815` | `Pooja Hegde` (`PADI Scuba Instructor`) | `murudeshwar-scuba-diving-with-family` |
| `src/data/posts.ts` | 1377 | `PADI OWSI #492815` | `Pooja Hegde` (`PADI Scuba Instructor`) | `what-to-bring-scuba-diving-murudeshwar` |

*(Note: `src/app/team/page.tsx` lists Vikram Shenoy and Pooja Hegde by role without numeric PADI IDs.)*
