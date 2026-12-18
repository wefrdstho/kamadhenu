# Phase 5B homepage verification

## Visual audit and decisions

The Phase 5A hero devoted its first screen to a separate headline, introductory copy and a secondary link. The image then introduced another headline, two small labels and a studio link over the bouquet. The pre-wedding lead repeated the text-first layout. The film poster used a heavily dimmed repeat of the hero image, and the optional lens study appeared before the service offering.

Phase 5B uses the existing bouquet photograph as the first and largest visual. Desktop and tablet run the photograph edge to edge, with one directional scrim behind the serif headline and actions. Mobile places the shorter crop above a solid text panel. The stock-photo disclosure stays attached to the image. The approved lockup and Phase 5A header remain the entry point above the hero, with Book a Shoot and Explore Our Work repeated in the hero's action group.

Where we begin leads with the landscape, a short project introduction, and links to the full study and its preselected enquiry. The separate Selected work chapter gives the wedding concept its own crop and a link to the complete portfolio. Both retain their stock attribution. The film chapter places the existing still beside its description and explicit no-video disclosure. It uses the approved poster with a brighter, wider crop than the hero.

Services follows Films and retains the full category list and links to the detailed Services route. The optional optical study follows Services. The studio introduction now carries the About link previously placed over the hero. The homepage ends with an enquiry invitation on the established burgundy surface. The two project introductions reuse the existing one-shot reveal, and subtle image hover zoom is available only with hover and normal motion preferences. The hero renders without an entrance animation. No new imagery, brand assets or dependencies were added.

## Before and after

| View | Phase 5A baseline | Phase 5B |
| --- | --- | --- |
| Desktop first impression | [Homepage with header](screenshots/phase5a/after/desktop-home.png) | [First viewport](screenshots/phase5b/after/desktop-first-fold.png) · [Hero crop](screenshots/phase5b/after/desktop-hero.png) |
| Mobile first impression | [Homepage with header](screenshots/phase5a/after/mobile-home.png) | [First viewport](screenshots/phase5b/after/mobile-first-fold.png) · [Hero crop](screenshots/phase5b/after/mobile-hero.png) |
| Tablet |  | [First viewport](screenshots/phase5b/after/tablet-first-fold.png) · [Featured and selected work](screenshots/phase5b/after/tablet-pre-wedding.png) |
| Pre-wedding and selected projects | [Desktop](screenshots/phase5a/after/desktop-pre-wedding.png) · [Mobile](screenshots/phase5a/after/mobile-pre-wedding.png) | [Desktop](screenshots/phase5b/after/desktop-pre-wedding.png) · [Mobile](screenshots/phase5b/after/mobile-pre-wedding.png) |
| Film chapter | [Desktop](screenshots/phase5a/after/desktop-cinematic-films.png) | [Desktop](screenshots/phase5b/after/desktop-cinematic-films.png) · [Mobile](screenshots/phase5b/after/mobile-cinematic-films.png) |
| Full homepage | [Desktop](screenshots/phase5a/after/desktop-home.png) · [Mobile](screenshots/phase5a/after/mobile-home.png) | [Desktop](screenshots/phase5b/after/desktop-home.png) · [Mobile](screenshots/phase5b/after/mobile-home.png) |

Reviewed the desktop, tablet and mobile hero crops, the responsive landscape and wedding compositions, the film poster and its caption, and the resulting page sequence. The retained Phase 5A captures provide the visual baseline. They predate the performance run against the same pre-change export.

## Modified files

| Files | Change |
| --- | --- |
| `src/app/page.tsx`, `src/app/home.css`, `src/app/globals.css`, `src/app/content.css` | Homepage section order, route-scoped compositions, removal of superseded homepage rules |
| `src/components/home/hero.tsx`, `selected-work.tsx`, `films.tsx`, `services.tsx`, `about-enquiry.tsx` | Homepage art direction and actions |
| `src/data/home.ts` | Editable homepage copy and disclosures |
| `scripts/browser-check.mjs`, `homepage-browser-check.mjs`, `accessibility-browser-check.mjs`, `responsive-hero-check.mjs`, `photo-contrast-check.mjs`, `performance-browser-check.mjs`, `lens-browser-check.mjs` | Homepage route assertions, phase-specific evidence, updated photo contrast targets and baseline performance mode |
| `docs/phase5b-verification.md`, `docs/phase5b-*.json`, `docs/screenshots/phase5b/` | Verification evidence and captures |
## Verification commands

| Command | Coverage |
| --- | --- |
| `npm run lint` | ESLint |
| `npm run typecheck` | Strict TypeScript |
| `npm run build` | Production static export and eight normalized router payloads |
| `node scripts/test-enquiry.mjs` | 40 validation, encoding, date and configuration assertions |
| `node scripts/browser-check.mjs` | Route and navigation regressions, enquiry and lens flows, and keyboard activation of both hero actions and both project links on desktop, tablet and mobile |
| `node scripts/browser-check.mjs --accessibility --responsive --photo-contrast --performance` | Core browser suite plus axe, responsive image source, rendered contrast and cold-load measurements |
| `node scripts/browser-check.mjs --performance-only --before` | Five cold-load measurements from the Phase 5A static export |

The tests check seven viewport widths from 320px to 1920px. With the redesigned homepage they also verify section order, eager loading for the hero and lazy loading below it, image availability, stable navigation destinations, and reduced-motion behavior. The regression suite verifies draft review and invalidation with synthetic data, static 404 and indexing exclusions, the Phase 5A menu, and the lens's opt-in policy, WebGL fallback and context teardown. The enquiry fixture never opens WhatsApp.

The initial audit run exposed a stale homepage selector in the lens regression. It now points to the redesigned hero, while the route and scene assertions continue to exercise the same destinations and behaviors.

## Final results

Lint, typecheck, build and all 40 enquiry assertions passed. The core browser suite passed **56 page and viewport checks, 287 interaction and static checks, and 22 internal links**. The audit run passed the same 56 page and viewport checks, **299 interaction and static checks**, and 22 internal links. The two runs verified the requested hero links and existing navigation, enquiry and optical-study behavior. [Core browser report](phase5b-core-browser-results.json) ? [Audit browser report](phase5b-browser-results.json)

Axe reported **zero violations in 17 scans**, including the open mobile menu. Ten scans retained incomplete image-background contrast items. All **16 rendered text samples** across 390px and 1440px met their thresholds, with a minimum sampled contrast of **8.67:1**. The samples cover the hero's italic line, introductory text, attribution and actions, film action and caption, and closing booking action. [Axe results](phase5b-axe-results.json) ? [Rendered contrast results](phase5b-photo-contrast.json)

## Performance method

Local static preview, headless Chrome, 390 × 844 CSS pixels at DPR 1, 4× CPU throttling, and 150 ms latency with 200,000 bytes/s download and 93,750 bytes/s upload. Each variant used five runs with browser cache cleared and disabled. The two captures used the same harness and machine. The OS cache and background load were uncontrolled.

The existing hero WebPs remain in use. The responsive preload and picture element share source and sizing rules. The film poster can reuse the same image source in the mobile and tablet layouts. All other imagery continues to use local sources.

| Export | Five LCP samples (ms) | Median LCP | Runs with a recorded load shift |
| --- | --- | ---: | ---: |
| Phase 5A baseline | 3104, 1844, 1964, 2012, 1892 | 1964 ms | 0 / 5 |
| Phase 5B final | 2080, 1520, 1548, 1740, 1648 | 1648 ms | 0 / 5 |

Median LCP was **316 ms lower** in this local run. The observed CSS payload was 50,225 bytes before and 45,876 bytes after. Chrome selected the high-priority 41,198-byte WebP for all five final mobile samples, and those runs issued no request for the full-size WebP. The separate responsive check verified the 900px source at 390px and 768px at DPR 1, the 1800px source at 390px at DPR 2 and at 1440px at DPR 1, and source reuse by the lower poster at each profile. [Baseline measurements](phase5b-before-performance.json) ? [Final measurements](phase5b-after-performance.json) ? [Responsive image results](phase5b-responsive-hero.json)

## Limits

The results describe a local Chromium preview. Physical phones, Safari, Firefox, screen readers, production hosting and field Core Web Vitals were outside this check. Lens rendering was exercised with forced ANGLE SwiftShader. The rendered contrast samples cover specific text elements in their default states, and axe marks some image-backed areas as incomplete. The film remains an illustrative stock poster pending authorised video. Static export retains demo indexing controls. No deployment was performed.
