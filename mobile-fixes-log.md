# Mobile Fixes Log (`mobile-fixes-log.md`)

- **Repository:** `murudeshwara_scuba`
- **Feature Branch:** `mobile-fixes`
- **Merged Commit (`main`):** `e90c71fcaa051043d75aa9ac7da62ef4d89939cb` (`e90c71f`)
- **Commit Message:** `Mobile fixes: navbar overlap and WhatsApp button`
- **Backup Tag (`pre-mobilefix-backup`):** `f87b07550d4ec5fcc77d848cf2096912a486b198` (`f87b075`)
- **Vercel Deploy Status:** `success` (`Deployment has completed`, `2026-12-20T07:53:10Z`, target URL: https://vercel.com/murudeshwarscubadive-6317s-projects/murudeshwar_scuba_dive/64xyLhgRoRMU9c5bCxiZFVJxZwL8)

---

## Problem 1 — Navbar Height Calculation & All 10 Page Templates Audit

### Measured Height of `<Navbar />` (`src/components/Navbar.tsx` at `scrollY = 0`, Mobile `< 768px`)
- **Top Contact Bar (`div` L36):** `py-2` (`16px`) + `text-[10px]` (`15px` line-height) + `border-b` (`1px`) = `32px`
- **Main Header (`div` L141):** `pt-4` (`16px`) + logo (`text-xl leading-none` `20px` + `text-[9px] leading-none` `9px` = `29px`; hamburger `w-7 h-7` = `28px`) + `pb-12` (`48px` gradient tail) = `93px`
- **Total `<nav>` DOM Height:** `32px + 93px = 125px` (`77px` visible bar to bottom of logo/hamburger + `48px` gradient tail)
- **Target Mobile Top Padding Formula:** `125px + 16px + env(safe-area-inset-top)` = **`calc(141px + env(safe-area-inset-top))`**

### Template-by-Template Audit (`10` Pages Checked; `4` Fixed, `6` Already Clear)

| Page / Template | Before (Mobile `< 768px`) | Fix Applied (`mobile only`) |
|---|---|---|
| `/blog/[slug]` (`src/app/blog/[slug]/page.tsx`) | `<main pt-20>` (`80px`) + `<section min-h-[520px] flex items-end pt-24>` | Updated `<main>` to `pt-0 md:pt-24` and `<section>` to `pt-[calc(141px+env(safe-area-inset-top))] md:pt-24` so hero content (breadcrumb + category/read-time tags) never pushes above `141px + env(safe-area-inset-top)`. Desktop `md:` unchanged. |
| `/` (`src/app/page.tsx`) | Hero content wrapper `pt-28` (`112px < 141px`) | Updated hero content wrapper to `pt-[calc(141px+env(safe-area-inset-top))] pb-20 md:pt-36 md:pb-28`. Desktop `md:pt-36` unchanged. |
| `/netrani-scuba-diving` (`src/app/netrani-scuba-diving/page.tsx`) | `<section className="relative h-[70vh] ... pt-24">` with `absolute inset-0` inner wrapper | Changed `<section>` to `relative min-h-[70vh] md:h-[70vh] ... pt-[calc(141px+env(safe-area-inset-top))] md:pt-24 flex flex-col justify-end` and removed `absolute inset-0` conflict on inner content container. |
| `/scuba-diving-murudeshwar` (`src/app/scuba-diving-murudeshwar/scuba.css`) | `.service-hero--offset` had `margin-top: 2.5rem` (`40px`) + `.service-hero` `padding-top: 3.25rem` (`52px`) = `92px < 141px` | Added `@media (max-width:767px) { .service-hero--offset { margin-top: 0; padding-top: calc(141px + env(safe-area-inset-top)); } }`. Desktop `>= 768px` unchanged. |
| `/blog`, `/team`, `/contact`, `/gallery`, `/bulk-scuba-booking`, `/how-to-reach-murudeshwar` | `<main pt-28>` (`112px`) + first `<section>`/`<div>` `pt-24` (`96px`) = **`208px`** | Already clear `141px + safe-area` by `> 60px`; left unchanged. |

---

## Problem 2 — Floating WhatsApp Button (`src/components/FloatingWhatsApp.tsx`)

- Converted to client scroll-aware behavior while preserving desktop (`>= 640px` `sm:`) appearance, spacing, and exact WhatsApp URL (`https://wa.me/917406329777?text=Hi%2C%20I%20want%20to%20book%20scuba%20diving%20in%20Murudeshwar.%20Please%20share%20details.`):
  - **Mobile (`< 640px`) dimensions & opacity:** `w-12 h-12 sm:w-auto sm:h-auto p-0 sm:p-4` (`48px × 48px`) and `opacity-90 sm:opacity-100`.
  - **Scroll fade + 800 ms restore + tap blocking:** While actively scrolling mid-page on `< 640px`, switches to `opacity-0 pointer-events-none` and fades back to `opacity-90 pointer-events-auto` `800 ms` after scrolling stops.
  - **Top/bottom edge reachability:** When `window.scrollY <= 16` or `window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24`, immediately forces visible (`opacity-90 pointer-events-auto`) so it stays reachable at the very top and bottom of the page.
  - **Safe-area & reduced motion:** Preserved `bottom-[calc(5.75rem+env(safe-area-inset-bottom))] md:bottom-6 right-[max(1rem,env(safe-area-inset-right))] sm:right-6`, plus `motion-reduce:transition-none motion-reduce:hover:scale-100` and `matchMedia("(prefers-reduced-motion: reduce)")` check to disable fade-hiding when reduced motion is enabled.

---

## Verification Results

### 1. Visual Testing (`360px` & `414px` Mobile Viewports)
- **Not performed:** Attempted to open live `/blog/murudeshwar-scuba-dive-guide` and `/contact` via the browser subagent, which failed immediately on `mcp_chrome_devtools_list_pages` (`Could not find DevToolsActivePort`, `Unexpected server response: 403` because Chrome remote debugging is disabled in this environment).

### 2. Build & Live HTML Verification (`16 / 16` Passed, `0` Failed)
- **Build (`mobile-fixes` & `main`):** Passed (`67/67` static pages; `postbuild` placeholder guard scanned `610` built files / `64` HTML pages with `0` placeholders).
- **Live checks against `https://www.murudeshwarscubadive.in` (`16` pages: `9` core routes + all `7` cluster guides):**

| Path | HTTP Status | `{{` Present | Exact WhatsApp Link Present | Result |
|---|---:|---|---|---|
| `/` | 200 | false | true (`+917406329777`) | Pass |
| `/blog` | 200 | false | true (`+917406329777`) | Pass |
| `/team` | 200 | false | true (`+917406329777`) | Pass |
| `/contact` | 200 | false | true (`+917406329777`) | Pass |
| `/gallery` | 200 | false | true (`+917406329777`) | Pass |
| `/bulk-scuba-booking` | 200 | false | true (`+917406329777`) | Pass |
| `/netrani-scuba-diving` | 200 | false | true (`+917406329777`) | Pass |
| `/scuba-diving-murudeshwar` | 200 | false | true (`+917406329777`) | Pass |
| `/how-to-reach-murudeshwar` | 200 | false | true (`+917406329777`) | Pass |
| `/blog/murudeshwar-scuba-dive-guide` | 200 | false | true (`+917406329777`) | Pass |
| `/blog/netrani-scuba-dive-guide` | 200 | false | true (`+917406329777`) | Pass |
| `/blog/best-scuba-diving-netrani-island` | 200 | false | true (`+917406329777`) | Pass |
| `/blog/ultimate-murudeshwar-itinerary-guide` | 200 | false | true (`+917406329777`) | Pass |
| `/blog/murudeshwar-scuba-diving-first-timer-guide` | 200 | false | true (`+917406329777`) | Pass |
| `/blog/murudeshwar-scuba-diving-packages` | 200 | false | true (`+917406329777`) | Pass |
| `/blog/murudeshwar-scuba-diving-from-bangalore` | 200 | false | true (`+917406329777`) | Pass |
