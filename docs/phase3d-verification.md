# Phase 3D — final emblem polish verification

## Result and scope

Polished the approved Phase 3C identity without changing the cow, crown, camera, lotus or circular silhouette. Archived the previous vector unchanged at [phase3c-emblem.svg](brand/phase3c-emblem.svg). No unrelated website, content, animation, infrastructure or indexing change. The explicit Phase 3D request supersedes the previous stop boundary; AGENTS.md reflects it. Stop after verification.

## Artwork changes

- Full emblem: shortened inner neck and lower mane strokes so they stop clear of the camera rather than crossing its left edge. The foreground-camera reading is deliberate without a background fill or mask.
- Camera shutter-button endpoints meet its top edge consistently. Existing round caps/joins and 2-unit champagne strokes remain.
- Lotus: removed overlapping camera/lotus lines, unified the petal contour, and placed its top at y=217 against camera bottom y=211. Its base ends at y=242, inside the circular border at y=247; visible stroke widths leave breathing room. Lower right mane ends stop clear of the lotus.
- Small variant: same viewBox and characteristic silhouette, fewer interior ear/mane/face strokes, concentric lens circles instead of dense aperture polygons, 4-unit interior strokes and 3-unit circle/lotus. All five identity elements remain.
- Both variants use `#D9B76F`, transparent backgrounds, rounded joins/caps and only SVG paths/circles. No raster, background rectangle or external resource.

The full SVG is 2,203 bytes and small SVG is 1,195 bytes. No added dependency, paid tool, font or API. [Asset provenance](assets.md) and [design system](design-system.md) record the derivatives and usage policy.

## Integration

`src/data/brand.ts` exposes both SVG URLs. BrandMark chooses small for requested sizes up to 64px and full above, with an explicit variant override. Navbar renders at 48/56/64px, so uses small; footer remains 96px full. `scripts/prepare-brand.mjs` copies the small vector to `src/app/icon.svg`. Accessible names, decorative lockup images, intrinsic dimensions and surrounding typography/spacing are preserved. No new media-query listener, animation or layout shift is introduced.

Only logo assets/component selection, evidence scripts and documentation changed. Portfolio, categories/slugs/static 404 behavior, films, services, enquiry and WhatsApp validation/review behavior, all lens components, static payload normalization, demo disclosures and noindex/robots remain intact.

## Verification results

| Command | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Passed; static export and eight normalized router payloads |
| `node scripts/test-enquiry.mjs` | Passed; 35 assertions |
| `node scripts/browser-check.mjs` | Passed; 32 page/viewport checks, 176 interaction/static checks, 22 internal links |

Browser coverage includes eight URLs at 1440, 390, 320 and 768 CSS pixels. Brand checks verify navbar small variant/footer full variant, square sizing, loaded sources, accessible lockups, viewport fit and SVG favicon on each page/viewport. Additional checks verify all comparison vectors contain no embedded images/scripts/background rectangles and that served favicon bytes match the small variant.

The same full suite exercises keyboard/menu navigation, portfolio filters and related routes, enquiry validation/review invalidation and configuration gates, noindex/robots, unknown-project 404, all internal links, and Through the Lens activation/progression, keyboard controls, reduced-motion/device fallbacks, context loss, demand rendering and repeated route cleanup. Zero uncaught exceptions, hydration errors, unexpected missing assets or third-party page requests. Only intentional missing-project 404. Synthetic enquiry fixtures only; no WhatsApp message sent.

Evidence: [browser results](phase3d-browser-results.json), [lens counters](phase3d-lens-results.json), [software-renderer trace](phase3d-performance-trace.json).

## Visual comparison and screenshots

[Previous / polished / small at 32, 48, 96 and 256px — near-black](screenshots/phase3d/emblem-comparison-dark.png)

[Same comparison — burgundy](screenshots/phase3d/emblem-comparison-burgundy.png)

[Desktop navbar](screenshots/phase3d/desktop-navbar.png) · [Mobile navbar](screenshots/phase3d/mobile-navbar.png)

[Desktop homepage](screenshots/phase3d/desktop-home.png) · [Mobile homepage](screenshots/phase3d/mobile-home.png)

The comparisons render the unchanged previous SVG and both new variants at exactly the requested CSS sizes in Chrome, without a public QA route. Visually inspected the near-black three-way comparison and desktop/mobile navbars. At 96/256px the polished full variant preserves the baseline detail while separating camera/neck and lotus. At 32/48px small has clearer camera/cow shapes and less congested linework; at 256px its stronger, reduced linework is visibly simpler, which is why it is restricted to small UI use. Both navbar captures show unclipped horizontal branding and the existing navigation/menu controls. The screenshot directory also retains all route captures and 3D/fallback evidence.

## Limits

- At favicon sizes fine crown/lotus details still depend on pixel density and antialiasing; vector geometry does not guarantee every feature is readable at 16px. Requested 32/48/96/256px comparisons were captured at device scale factor 1.
- Headless Chrome uses forced ANGLE SwiftShader and CSS viewport emulation. This is not physical mobile, Safari/Firefox, calibrated-display, screen-reader or hardware-GPU validation. No FPS or production performance claim.
- Full-page mobile screenshots can place the existing fixed booking bar at the original viewport bottom; separate navbar captures avoid that capture artifact.
- No final approval of the derivatives is inferred beyond authorization to polish the approved baseline. Original source and prior vector are retained. No launch or production indexing change.
