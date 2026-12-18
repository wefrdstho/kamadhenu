# Phase 5A verification

## Implementation

The homepage logo links home. The desktop header reads Our Work, Pre-Wedding, Films, Services, The Studio, and Book a Shoot. Pre-Wedding uses the existing Where we begin demo study. Mobile uses the same destinations in a full-screen dialog. The mobile booking shortcut moved into the header flow and is hidden on Contact. Our Work exposes All, Pre-Wedding, and Weddings, with both projects visible by default. Contact puts the enquiry form directly after a short introduction.

See the [UX architecture](phase5a-ux-architecture.md) for route mapping, responsive behavior, CTA wording, and active and focus states.

## Files changed

| Files | Change |
| --- | --- |
| `src/data/studio.ts` | Shared navigation and booking action |
| `src/components/layout/header.tsx`, `src/components/layout/footer.tsx`, `src/components/layout/mobile-booking.tsx` | Desktop header, modal navigation, shared footer links, removal of the fixed booking component |
| `src/app/globals.css`, `src/app/content.css` | Header layout, modal, route indicators, focus and responsive styling, removal of strip spacing |
| `src/app/portfolio/page.tsx`, `src/components/portfolio/portfolio-browser.tsx` | Portfolio intro and populated-category filters with live demo counts |
| `src/app/contact/page.tsx` | Shorter contact introduction and single-column form layout |
| `src/components/home/hero.tsx`, `src/components/home/selected-work.tsx`, `src/components/home/films.tsx`, `src/components/home/about-enquiry.tsx`, `src/components/ui/enquiry-link.tsx`, `src/app/about/page.tsx`, `src/app/not-found.tsx` | CTA wording aligned across entry points |
| `scripts/browser-check.mjs`, `scripts/navigation-browser-check.mjs`, `scripts/accessibility-browser-check.mjs` | Navigation, portfolio, modal, viewport and axe coverage |
| `docs/phase5a-ux-architecture.md`, `docs/phase5a-verification.md`, `docs/phase5a-*.json`, `docs/screenshots/phase5a/` | Design rationale, test results and visual evidence |

The baseline run reused the lens harness's old Phase 4C output prefix. Its seven Phase 4C screenshots were restored from the existing archive. `docs/phase4c-lens-results.json` and `docs/phase4c-performance-trace.json` contain the repeat run against the pre-change export. Their original samples were unavailable for restoration. Final Phase 5A runs write to their own prefix.

## Before and after

| View | Before | After |
| --- | --- | --- |
| Desktop header | [Phase 4C export](screenshots/phase5a/before/desktop-navbar.png) | [Phase 5A export](screenshots/phase5a/after/desktop-navbar.png) |
| Mobile header, menu closed | [Phase 4C export](screenshots/phase5a/before/mobile-navbar.png) | [Phase 5A export](screenshots/phase5a/after/mobile-navbar.png) |
| Mobile menu open on portfolio | [Phase 4C export](screenshots/phase5a/before/mobile-menu-open.png) | [Phase 5A export](screenshots/phase5a/after/mobile-menu-open.png) |
| Mobile portfolio | [Phase 4C export](screenshots/phase5a/before/mobile-portfolio.png) | [Phase 5A export](screenshots/phase5a/after/mobile-portfolio.png) |
| Mobile Contact | [Phase 4C export](screenshots/phase5a/before/mobile-contact.png) | [Phase 5A export](screenshots/phase5a/after/mobile-contact.png) |

Desktop presents its navigation inline at all desktop widths, so the desktop capture shows the available desktop state. The baseline mobile open capture includes the inline menu, page content and the fixed booking strip at the same scroll position.

## Commands and results

| Command | Result |
| --- | --- |
| `node scripts/browser-check.mjs --phase5a-baseline` | Passed on the pre-change static export with a temporary capture flag. 56 page and viewport checks, 279 interaction and static checks, 22 internal links. The flag was removed after baseline capture. |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Passed. Next generated both project slugs and the export normalizer copied eight static router payloads. |
| `node scripts/test-enquiry.mjs` | Passed 40 assertions for validation, encoding, dates, and configuration. |
| `node scripts/browser-check.mjs --accessibility` | Passed 56 page and viewport checks, 270 interaction and static checks, and 22 internal links. Axe reported zero violations across 16 route and viewport combinations and one open-menu scan. The full browser command also ran the enquiry and lens regressions. |

Browser checks activated every desktop and mobile primary destination with the keyboard, checked the logo home links and exact and parent active states, and verified focus return on Close and Escape. They checked background focus exclusion and scroll lock, Back and Forward, resize across 1100px, and booking reachability in a 280px-high reduced-motion viewport. On mobile widths, hit-testing verified access to the inline booking link, portfolio filters, Contact form, and footer actions. The harness exercised the 320, 360, 390, 768, 1024, 1440, and 1920px layouts.

The suite also verified keyboard filtering, project routes, the unknown-project 404, enquiry draft review and invalidation, and the demo indexing exclusions. Enquiry fixtures were synthetic and no WhatsApp message was sent. Through the Lens checks exercised WebGL activation and fallbacks, keyboard controls, demand rendering, visibility pause, and route teardown.

[Baseline browser report](phase5a-baseline-browser-results.json) · [Final browser report](phase5a-browser-results.json) · [Axe report](phase5a-axe-results.json) · [Lens report](phase5a-lens-results.json)

## Manual visual review and limits

Reviewed the before and after desktop and mobile header captures, the open mobile menu on Our Work, and the resulting mobile portfolio and Contact layouts. The captured Close focus ring, current Our Work state, booking action, portfolio filters, form and footer were visible in their respective states. The mobile Contact capture showed the form immediately after the introduction and its configuration notice.

Verification used headless Chromium with emulated CSS viewports. Physical devices, on-screen keyboards, display cutouts, Safari, Firefox and screen readers were outside this run. Axe listed image-background color contrast as incomplete on several pages. The open menu scan had no incomplete items. Lens evidence uses forced ANGLE SwiftShader and describes a software-rendered regression run.

## Deferred to Phase 5B

Review the repeated Services section structure, refine editorial typography across routes, and reassess the film presentation when authorised playable media is available. The broader homepage, Services and Films layouts were kept within the existing design in Phase 5A. Static export retains demo indexing controls and was verified locally.
