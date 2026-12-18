# Phase 3A — brand integration verification

## Outcome and scope

Integrated the owner-approved source at `public/brand/kamadhenu-logo.png` into the shared header and footer. Replaced the generic K favicon with a raster derived from that source. No reconstruction, tracing or invented logo. Read AGENTS.md, design-system.md and phase2b-verification.md and inspected the existing implementation before changes. The explicit Phase 3A request supersedes the previous Phase 2B stopping point; AGENTS.md now records the new boundary.

Photography, copy disclosures, public routes, portfolio categories/slugs, films, services, enquiry review/invalidation, blank WhatsApp recipient, demo noindex/robots and the Windows export normalization remain in place. No changes to `src/components/lens/`, backend, publication or new infrastructure. Stop after Phase 3A.

## Design and implementation

- Tailwind tokens: burgundy `#35151D`, champagne `#D9B76F`, canvas `#0C0B0E`, ivory `#F5EDE0`. Supporting surface `#1C171B`, muted text `#BFB3B1`, rule `#49373D`.
- Burgundy is limited to the demo strip, footer and homepage enquiry section. Photographic regions retain their near-black setting and existing crops.
- Header uses the full approved composition at 208px wide on desktop and 176px on mobile. Footer provides the larger full-emblem treatment up to 480px. No separate improvised wordmark or motif.
- Shared typed source metadata lives in `src/data/brand.ts`. Images have explicit intrinsic dimensions, proportional CSS sizing and descriptive alternative text. The header home link retains its accessible name and existing menu behavior.
- Local unoptimized Next Image rendering is compatible with static export; assets are already resized and encoded. No runtime image service or font request. No new dependency or package change.

## Assets and licenses

The owner-supplied 2752 × 1536 PNG is the authority and is retained byte-for-byte. User authorization covers this integration; independent chain-of-title verification and an open redistribution license are not established. Full provenance is recorded in [assets.md](assets.md).

| Asset | Output | Bytes |
| --- | --- | ---: |
| Original `public/brand/kamadhenu-logo.png` | 2752 × 1536 | 6,367,702 |
| `public/brand/kamadhenu-navigation.webp` | 624px wide | 19,358 |
| `public/brand/kamadhenu-emblem.webp` | 1120px wide | 61,206 |
| `src/app/icon.png` | 64 × 64, complete source contained on burgundy | 3,656 |

Reproduce with `node scripts/prepare-brand.mjs`, using Sharp already installed with Next. No external image generator, auto-tracing or new asset license. Both page derivatives supply more than twice the rendered pixel width at the checked viewports. The original 6.4MB file is not requested by the page.

## Verification results

| Command | Result |
| --- | --- |
| `npm run lint` | Passed after changing the asset script to ES module imports |
| `npm run typecheck` | Passed |
| `npm run build` | Passed; static routes exported; eight payloads normalized |
| `node scripts/test-enquiry.mjs` | Passed, 35 assertions |
| `node scripts/browser-check.mjs` | Passed, 32 page/viewport checks, 172 interaction/static checks, 22 internal links |
| `node scripts/browser-check.mjs --lens-only` | Passed, 44 focused checks; evidence routed to Phase 3A files |

The full browser suite checks eight URLs at 1440, 390, 320 and 768 CSS pixels. Added 32 brand checks cover the two logo treatments on each page/viewport: loaded source, intrinsic resolution of at least 2× CSS width, preserved aspect ratio, viewport fit, descriptive alt, expected canvas token and PNG favicon metadata. Existing checks cover menus, keyboard/focus, filters, contextual enquiries, review invalidation, noindex, anchors, missing-project 404 and real internal links. Synthetic enquiries only; no WhatsApp message sent.

Zero uncaught exceptions, hydration errors, unexpected missing assets or third-party page requests. The intentional unknown-project 404 remains. The initial sandboxed Chrome launch failed before Page.enable because its GPU process could not initialize. Approved native execution passed; no application checks were waived.

Lens checks retain opt-in imports, reversible keyboard chapters, photographic fallback, demand rendering, reduced motion/device policy, WebGL failure/context loss and repeated route teardown. Software-renderer results do not establish real-device performance or fixed FPS.

Evidence: [full browser results](phase3a-browser-results.json), [focused browser results](phase3a-lens-browser-results.json), [lens measurements](phase3a-lens-results.json), [trace](phase3a-performance-trace.json). The first full run also refreshed the harness's legacy Phase 2B lens evidence paths; the harness now directs Phase 3A lens evidence separately.

## Screenshots and visual review

[Desktop homepage](screenshots/phase3a/desktop-home.png) · [Mobile homepage](screenshots/phase3a/mobile-home.png) · [Desktop contact](screenshots/phase3a/desktop-contact.png) · [Mobile contact](screenshots/phase3a/mobile-contact.png)

Desktop/mobile full homepage screenshots were visually inspected: photography remains dominant, the full supplied emblem/wordmark is preserved, navigation stays separate and readable, and burgundy is restrained to the intended surfaces. The same directory contains desktop/mobile captures of all existing routes and the synthetic enquiry review, plus camera/focus/story and fallback captures from the focused run.

## Limitations

- The supplied raster has a textured burgundy background and a small disconnected light ornament at lower right. Both are retained rather than retouching the approved source or asserting that a reconstructed background is authentic. A clean source export would improve integration. No transparent or vector master is available in this repository.
- The intricate full composition loses fine-detail legibility at navigation/favicon scale. The favicon intentionally preserves the whole source; it is not a newly designed simplified submark. A separately approved small-size brand master would improve browser-tab recognition. No claim of pixel-level wordmark legibility in a 16px tab.
- Original gold tones and logo/background contrast are preserved. Logo imagery is not a substitute for accessible text: the home link has an accessible name and all navigation/actions remain real HTML text with visible focus. Visual inspection is not a calibrated-display contrast audit.
- Headless desktop Chrome uses forced ANGLE SwiftShader. CSS viewport emulation is not physical mobile testing; Safari/Firefox, high-DPI hardware, screen readers and calibrated displays were not tested. No FPS, Lighthouse or production Core Web Vitals claim.
- Full-page mobile capture shows the fixed booking bar at its original viewport position, an existing screenshot-capture artifact.
- Demo content and an unconfigured contact recipient remain intentional. No production launch or indexing change.
