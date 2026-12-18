# Phase 3C — circular SVG identity and premium visual refinement

## Outcome

Implemented Option A as an original simplified circular vector interpretation of the supplied Kamadhenu artwork. The crowned, right-facing cow, long ears, curved neck/mane, integrated camera and lotus retain the recognizable identity. A single champagne-gold circle encloses the composition. The SVG is transparent, contains paths and circles only, and has no embedded bitmap, rectangular background, corner diamond, external resource or script.

This supersedes the interrupted central-crop/raster-wrapper work. The supplied original PNG remains unchanged for reference; the temporary raster-in-SVG file is removed. The explicit Phase 3C request supersedes the earlier Phase 3A scope boundary in AGENTS.md. Stop after Phase 3C; no publication or production indexing change.

## Changes and decisions

- `public/brand/kamadhenu-emblem.svg`: 256 × 256 viewBox, 2,168 bytes, rounded champagne strokes. Reuses simple paths rather than traced texture or thousands of generated points. `src/app/icon.svg` uses the same vector. Regenerate the favicon with `node scripts/prepare-brand.mjs`.
- `src/components/brand/brand.tsx`: BrandMark, BrandWordmark and BrandLockup. A standalone BrandMark exposes a size and descriptive alt; lockups use a decorative image alongside real accessible brand text. Header home link retains its accessible name. Width/height reserve the emblem's square space.
- `src/data/brand.ts`: shared name, descriptor and SVG source. Wordmark uses existing local Georgia/Arial stacks; no runtime font.
- Desktop header: horizontal 64px emblem and wordmark, quieter separator, balanced spacing, 44px CTA. Smaller desktop widths use a 56px mark; mobile uses a compact 48px lockup and retains the disclosure menu.
- Footer: 96px mark and larger type; horizontal desktop and stacked mobile composition.
- Hero: retained editorial headline and photographic composition, refined vertical spacing and supporting copy placement, slightly brighter/warmer photographic treatment. Existing photographic crops and demo captions remain.
- Burgundy, champagne, near-black and ivory tokens remain consistent; burgundy is confined to demo strip, enquiry and footer. Subtle color/border transitions respect existing reduced-motion rules. No glow, glass, extra gradient effects, automatic animation or added dependency.

Shared header/footer integration and global styles changed. No changes to the isolated lens components, portfolio data, category registry, project static generation/notFound behavior, film behavior, services or enquiry logic. Static export normalization, demo noindex/robots and blank WhatsApp configuration remain.

## Source and rights

The supplied `public/brand/kamadhenu-logo.png` remains the visual reference and is not requested by UI markup. The new vector is authored for the user's explicitly requested simplified treatment, not a generic icon-library cow or camera. No paid tool, API, font, external graphic or infrastructure. See [assets.md](assets.md) for provenance. Source ownership is user-supplied and not independently audited; no open redistribution license is asserted. Approval of the original logo does not mean this new simplification has received separate owner approval.

## Verification

| Command | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Passed; static export, eight router payloads normalized |
| `node scripts/test-enquiry.mjs` | Passed, 35 assertions |
| `node scripts/browser-check.mjs` | Passed, 32 page/viewport checks, 173 interaction/static checks, 22 internal links |

Full browser suite covers eight URLs at 1440, 390, 320 and 768 CSS pixels. Updated brand checks verify loaded square marks, accessible lockups, viewport fit, palette and SVG favicon across all routes/viewports. Added a served-source check for the expected viewBox and absence of embedded images, scripts, foreign objects and background rectangles. Actual Chrome screenshots capture 32, 48, 96 and 192px emblem renders on near-black and burgundy backgrounds, without adding a public QA page.

Existing tests exercise navigation/menus, keyboard/focus, portfolio filters/related links, query-based enquiry selection, validation/review/edit invalidation, static URLs and unknown-project 404, noindex/robots, and the complete Through the Lens opt-in, demand rendering, progression, reduced-motion/device fallbacks, context loss and route teardown coverage. Synthetic enquiry fixtures only. No WhatsApp message sent.

Zero uncaught exceptions, hydration errors, unexpected missing assets or third-party page requests. The sole missing-project 404 is intentional. Chrome ran with approved native execution and forced ANGLE SwiftShader, as required for the existing harness.

Evidence: [browser report](phase3c-browser-results.json), [lens measurements](phase3c-lens-results.json), [performance trace](phase3c-performance-trace.json).

## Screenshots and visual review

- [Desktop homepage](screenshots/phase3c/desktop-home.png)
- [Mobile homepage](screenshots/phase3c/mobile-home.png)
- [32 / 48 / 96 / 192px emblem on near-black](screenshots/phase3c/emblem-sizes-dark.png)
- [32 / 48 / 96 / 192px emblem on burgundy](screenshots/phase3c/emblem-sizes-burgundy.png)
- [Desktop contact](screenshots/phase3c/desktop-contact.png) and [mobile contact](screenshots/phase3c/mobile-contact.png)

The screenshot directory also includes desktop/mobile captures of every existing route, synthetic enquiry review, active 3D chapters and fallbacks. Visually inspected the supplied central-logo reference, rendered vector, desktop/mobile homepage and size comparisons. The new artwork preserves the characteristic silhouette and camera integration while eliminating the image panel and corner ornament. Photography remains dominant; header/footer branding is proportional and unclipped in the inspected captures.

## Limits

- This is a simplified interpretation, not a line-for-line reconstruction. Fine ornamental lens details, double ring and original lettering are intentionally simplified or separately typeset. The original artwork is retained for comparison; no claim that the new version is already owner-approved.
- SVG geometry scales without bitmap blur. At 32px, antialiasing and detail density still limit the visibility of fine interior strokes; 48px and above give better recognition. No claim that every decorative feature is legible at favicon size.
- Headless Chrome CSS viewport emulation and SwiftShader are not physical-device, Safari/Firefox, calibrated-display, screen-reader or hardware-GPU validation. No FPS, Lighthouse or Core Web Vitals claim.
- The mobile full-page screenshot shows the existing fixed booking bar at its original viewport bottom; this is a capture artifact.
- Stock/demo disclosures, unverified studio contact configuration and production noindex remain intentional. No launch, backend, payment system or new infrastructure.
