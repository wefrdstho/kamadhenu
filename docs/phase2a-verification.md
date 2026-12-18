# Phase 2A verification

## Outcome and boundary

Phase 2A is implemented and verified locally. The original homepage structure, palette, typography, image treatment and static lens placeholder remain. New routes and contextual links extend that foundation. No dependencies were installed, no real customer data was used, no message was sent and no site was published. Phase 2B 3D work is not started.

## Files changed

### New application files

- src/data/categories.ts — controlled category registry and labels.
- src/data/projects.ts — centralized Project/ProjectImage model, two retained demo concepts, story/gallery/related data and lookup helpers.
- src/data/services.ts, films.ts, about.ts, site.ts — proposed service briefs, honest film model, editable studio placeholders, single public WhatsApp/domain configuration.
- src/lib/enquiry.ts — normalization, validation, India-date handling, draft text and safe URL construction.
- src/lib/metadata.ts — per-page/project metadata helper.
- src/components/ui/page-intro.tsx, enquiry-link.tsx — shared editorial page heading and contextual enquiry action.
- src/components/portfolio/project-preview.tsx, portfolio-browser.tsx — image previews and accessible filter state.
- src/components/contact/enquiry-form.tsx — local form, error summary, review and configured explicit handoff.
- src/components/films/film-presentation.tsx — honest concept posters and conditional authorized-video presentation.
- src/components/layout/asset-note.tsx, mobile-booking.tsx — global disclosures and destination-aware mobile CTA.
- src/app/portfolio/page.tsx, portfolio/loading.tsx, portfolio/[slug]/page.tsx — collection, loading state and generated project pages.
- src/app/films/page.tsx, services/page.tsx, about/page.tsx, contact/page.tsx — public content/enquiry routes.
- src/app/not-found.tsx, sitemap.ts, robots.ts — missing-route handling and static metadata endpoints.
- src/app/content.css — responsive route/control styles using existing tokens.

### Modified existing files

- src/data/studio.ts — route navigation and retained homepage summaries; projects now have a dedicated model.
- src/app/layout.tsx — metadata base, shared asset note and new route CSS.
- src/components/layout/header.tsx, footer.tsx — working route links, active states, mobile navigation and footer links.
- src/components/home/hero.tsx, selected-work.tsx, films.tsx, services.tsx, about-enquiry.tsx — centralized data, real route destinations and current enquiry copy; no homepage redesign.
- package.json — build now includes router payload normalization.
- scripts/preview.mjs — owned-port support, correct static 404 rendering, GET/HEAD-only behavior and metadata/media content types.
- scripts/browser-check.mjs — self-contained expanded Chrome DevTools suite.
- AGENTS.md, README.md, docs/architecture.md, docs/design-system.md, docs/implementation-plan.md, docs/assets.md, public/asset-credits.txt — current scope, operation and content replacement guidance.

### New verification files

- scripts/normalise-export.mjs — idempotent generated-payload compatibility step.
- scripts/test-enquiry.mjs — tests the actual TypeScript helper without a new test dependency.
- docs/phase2a-browser-results.json — raw browser/route assertions.
- docs/screenshots/phase2a/ — full-page desktop/mobile evidence, including a synthetic draft review.
- This report.

The Phase 1 verification report and screenshots remain historical artifacts.

## Functionality completed

- Portfolio includes All plus the 13 requested categories. Only Pre-Wedding and Weddings have samples (one each); the other eleven explicitly say Placeholder and show truthful empty states.
- Category buttons support Tab, Enter/Space, aria-pressed, live result counts and visible focus. No fake client projects were added.
- Both project slugs are statically generated with title, category, hero, story, captioned stock mood gallery, related project and contextual enquiry action. Missing slugs render a useful HTTP 404.
- Films page contains one explicitly labelled visual treatment, not a finished film. It has no pretend play button, duration or audio. The model/presentation supports captioned native playback when authorized assets are later supplied.
- Services feature pre-wedding and cinematic directions, then ruled editorial rows for the other categories. Editable proposed inclusions are discussion prompts, not guaranteed packages.
- About contains editable introduction/philosophy and honest team/BTS placeholders, with no invented people or history.
- Contact validates customer name, phone, shoot type, date, location and optional description; supports service preselection, accessible error summary/input references, focused draft review and stale-preview removal.
- A verified configured recipient would enable a separate user-confirmed WhatsApp draft link. The default configuration-needed state permits review but creates no link. No backend, storage, automatic send or booking confirmation exists.
- All routes have contextual titles/descriptions, useful social metadata, sitemap entries, consistent global navigation and disclosures. Demo noindex/robots exclusions are retained.

## Commands and final results

Executed from D:\Docs\Port with the existing installation:

| Command | Final result |
| --- | --- |
| npm run lint | PASS, exit 0, no warnings/errors |
| npm run typecheck | PASS, exit 0 |
| npm run build | PASS, exit 0; eight public page URLs, custom 404, icon, sitemap and robots exported |
| node scripts/test-enquiry.mjs | PASS, 35 assertions |
| node scripts/normalise-export.mjs | PASS; second invocation added 0 payloads, confirming idempotency |
| node scripts/browser-check.mjs | PASS, 32 page/viewport checks, 106 interaction/static checks, 22 discovered internal links |

The browser command starts/ends its own installed headless Chrome and static preview on unused loopback ports; no separate server command or browser installation is needed. The sandbox initially prevented Chrome renderer/GPU startup; rerunning the same local-only suite with approved native execution resolved that environment limitation.

Browser evidence includes four exact CSS widths: 1440x1000, 390x844, 320x740 and 768x1024. All eight public URLs were checked at every width. Assertions include one h1, metadata, no document overflow, no broken images, label and ARIA references, anchor destinations, required categories, native keyboard filtering, live counts, project/related navigation, menu Escape focus, menu selection/close, and reduced motion.

Desktop/mobile enquiry checks cover empty required fields, phone/date errors, valid review, input/error associations, focus on errors/review, context preselection, unknown-category rejection, escaped Unicode/markup text, no app storage, no unconfigured handoff and invalidating a draft after edits. Synthetic fixtures only. Pure helper checks verify the configured URL branch, fixed WhatsApp origin, special-character round trips, recipient rejection, optional description, lengths and India-date/leap-day boundaries. A fictional reserved test number is used only in a local URL assertion and is never contacted.

Final browser run: zero uncaught JavaScript exceptions, zero unexpected HTTP failures, zero third-party page requests. The sole recorded HTTP 404 is the intentionally requested /portfolio/not-a-project/. The preview rejects POST with 405, and enquiry data never appeared in a request.

## Failures resolved

1. Headless Chrome could not start correctly within the restricted executor; approved native execution was used.
2. The browser harness needed a carriage-return text field for native Enter activation and explicit waits for the scheduled form-focus updates. Tests now use real keyboard events and wait for observable focus.
3. Network assertions exposed real Windows export payload 404s. Exported nested __next segment paths differed from the flat router requests, matching [Next.js issue 85374](https://github.com/vercel/next.js/issues/85374). The post-build script adds eight byte-identical flat payload files on this Windows build; all router requests then passed. No dependency was changed, missing requests were not suppressed, and the preview server has no special payload rewrite.

## Screenshots

Desktop at 1440px and mobile at 390px. Full-page captures place the fixed mobile enquiry bar at the original viewport bottom; in normal use it remains at the current screen bottom. The bar is omitted on contact so it cannot cover form controls.

| Page | Desktop | Mobile |
| --- | --- | --- |
| Home | [Screenshot](screenshots/phase2a/desktop-home.png) | [Screenshot](screenshots/phase2a/mobile-home.png) |
| Portfolio | [Screenshot](screenshots/phase2a/desktop-portfolio.png) | [Screenshot](screenshots/phase2a/mobile-portfolio.png) |
| A quiet promise | [Screenshot](screenshots/phase2a/desktop-portfolio-a-quiet-promise.png) | [Screenshot](screenshots/phase2a/mobile-portfolio-a-quiet-promise.png) |
| Where we begin | [Screenshot](screenshots/phase2a/desktop-portfolio-where-we-begin.png) | [Screenshot](screenshots/phase2a/mobile-portfolio-where-we-begin.png) |
| Films | [Screenshot](screenshots/phase2a/desktop-films.png) | [Screenshot](screenshots/phase2a/mobile-films.png) |
| Services | [Screenshot](screenshots/phase2a/desktop-services.png) | [Screenshot](screenshots/phase2a/mobile-services.png) |
| About | [Screenshot](screenshots/phase2a/desktop-about.png) | [Screenshot](screenshots/phase2a/mobile-about.png) |
| Contact | [Screenshot](screenshots/phase2a/desktop-contact.png) | [Screenshot](screenshots/phase2a/mobile-contact.png) |
| Synthetic draft review | — | [Screenshot](screenshots/phase2a/mobile-contact-review.png) |

Desktop portfolio/contact and mobile portfolio/contact/project/films/services/about/draft screenshots were visually inspected. All page captures are retained for review. Browser checks are CSS viewport emulation, not a claim of physical-device or touch testing.

## Known limitations and configuration

- No verified studio WhatsApp number: set whatsappNumber in src/data/site.ts and rebuild before enabling a real handoff. The configured URL helper is tested, but a real WhatsApp app/session handoff is deliberately untested and no message was sent.
- No verified production domain: NEXT_PUBLIC_SITE_URL must be supplied before publication. Sitemap/social links currently use http://localhost:3000; canonical tags are omitted. The demo remains noindex/nofollow and robots Disallow: / even after an origin is configured.
- Only two existing stock mood concepts, with reused gallery references explicitly captioned. No authorized videos, real team profiles or BTS photographs are available. Conditional authorized-video rendering is not playback-tested without an asset.
- The contact form and filters require JavaScript. Static content remains available; contact has an honest script-required loading fallback and portfolio has a no-script note.
- A real backend/CMS, confirmations, payments and enquiry persistence are intentionally absent.
- No measured Lighthouse/Core Web Vitals budget, physical mobile, Safari/Firefox, screen-reader audit or formal WCAG certification is claimed.
- The inherited ESLint 9 maintenance notice and Next plugin peer constraints remain as documented in Phase 1; no incompatible upgrade was forced.
- The Windows compatibility step should be revisited after an upstream fix, with router network checks retained.

## Performance considerations

No new runtime dependencies, animations, fonts, images, videos or third-party service requests. Client code is isolated to navigation/filter/form behavior; other content is statically rendered. All photographs are local, with only three unique JPEGs totaling 402,489 bytes, reused across routes and cacheable. Explicit aspect ratios reserve layout space; offscreen galleries use lazy loading. Real authorized video, if added, uses preload=none and native controls.

The portfolio currently serializes two small records to the filter component; a future larger CMS should supply lightweight summaries instead of entire story/gallery records. The Windows normalization copies generated payloads without adding browser code. QA screenshots/profile artifacts are outside runtime assets. Browser screenshot checks force images eager for inspection; that is test behavior, not production loading policy.

## Phase 2B integration notes

The original static LensPlaceholder remains untouched. Do not implement the interactive scene without instruction. When authorized: dynamically load an optional client scene, preserve the static poster, respect reduced motion and device/WebGL capability, cap pixel ratio and dispose resources. Keep category/form functionality independent of WebGL, and extend this verification suite for fallback and resource behavior. GSAP core only if purposeful; no paid plugins.

Before any real launch, supply authorized content and verified contact/domain details, review proposed services, test a real user-confirmed handoff, and complete accessibility/cross-browser/performance audits.
