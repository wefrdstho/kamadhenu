# Phase 4C ? final performance fixes

## Result

The repeated simulated-mobile LCP target was met in this environment: **3,396ms before ? 1,632ms after**, median of five cold-browser-cache runs per variant. This is a local lab result, not a real-phone or field Core Web Vitals claim. The historical Phase 4B 2,960ms figure was a single sample; it is retained as context, not substituted for the new comparable baseline.

Approved branding, imagery/crops, layout, routes, animations, portfolio/film/enquiry functionality, 3D runtime/fallbacks and demo noindex remain. No deployment, paid service, dependency or backend. Stop after Phase 4C.

## Investigation and measured bottleneck

Read AGENTS.md and Phase 4B metrics/verification, inspected the existing hero, preload/static HTML, CSS/font stacks, image preparation and performance harness. The retained Phase 4B trace instruments the optical-study journey, not homepage initial loading; it cannot by itself establish a hero load breakdown. New initial-page traces and full resource/request timing were recorded for this phase.

The actual LCP element is the homepage hero IMG. Baseline HTML had an early image preload, but no explicit fetch priority; Chrome reported **Low initial request priority in all five runs**. Discovery was already early (roughly 195?255ms after navigation), so a new hydration-based loader or delayed reveal would not address the issue.

Baseline render-blocking CSS responses generally completed around 1.5?1.7s, while the 116,504-byte hero generally completed around 3.3s on the shared throttled connection. Most baseline runs painted soon after image completion; the first run had a larger render delay and was retained rather than discarded. Hydration long tasks were not consistently present before LCP. There are no remote fonts or @font-face/font downloads; Georgia/Arial are local/system stacks. The dominant repeatable limitation was hero resource delivery, not font loading or a hidden-content animation.

Priority alone was measured separately: five-run median **3,368ms**, versus 3,396ms baseline. That small difference is not claimed as meaningful. Chrome did confirm High initial priority, but the image still completed around 3.3s. [Priority-only measurements](phase4c-priority-only-performance.json).

The static unoptimized Next Image path ignored the existing sizes hint for source selection: HTML emitted one full-resolution image, with no srcset candidates. At a 390px DPR-1 viewport the 1800px image was unnecessary. The mobile 460px-tall cover frame renders the 3:2 source at about **690 CSS px wide** before horizontal cropping, so using only a 390px sizes hint would incorrectly under-size the source.

## Changes

- `src/components/home/hero.tsx`: explicit high fetch priority; matching responsive preload/picture source with 900w and 1800w WebP candidates. Preload and picture use the same sizes policy (690px for mobile cover composition, 90vw above mobile). Eager static request discovery is preserved. The fallback image retains Next's fill sizing; its former automatic full-source priority preload is replaced by the responsive preload to prevent mismatched downloads.
- `public/images/hero-900.webp` / `scripts/prepare-media.mjs`: 900 ? 600, quality 90, **41,198 bytes**; generated from the preserved original JPEG. Existing 1800 ? 1200 WebP stays **116,504 bytes**, unchanged. The smaller candidate is a resampled derivative, not pixel-identical; full resolution remains available when display density/size requires it. No new photograph, crop, color grade or lower encoding quality.
- `src/app/globals.css`: hero image selectors now reach the picture child while retaining all fill/crop/filter rules. Added only a subtle near-black 0/1px/2px text shadow to the small hero eyebrow, for a confirmed mobile photo-contrast defect. No global gradient, typography, scene or motion redesign.
- `scripts/performance-browser-check.mjs`: repeated cold-cache load measurements, initial request priorities, navigation/resource timing, LCP, raw layout-shift/long-task entries and a first-run load trace per variant.
- `scripts/photo-contrast-check.mjs`: actual composited-photo glyph/background sampling at 390/1440px.
- `scripts/responsive-hero-check.mjs`: verifies mobile DPR 1 / DPR 2 and desktop source selection, with a high-density viewport capture.
- Browser harness: phase-specific output and optional performance/photo-contrast/responsive audit flags; original regression/accessibility behavior retained.
- AGENTS.md, design-system/assets and this report record the new authorized boundary and derivative provenance. No package change in Phase 4C.

## Comparable measurements

Both variants: local static preview; same Chrome/Windows/SwiftShader setup; **390 ? 844 CSS px, DPR 1, 4? CPU throttle, 150ms latency, 200,000 bytes/s down and 93,750 bytes/s up**. Browser cache cleared/disabled for each run, no deliberate concurrent build/lint during measurements. OS cache and shared-host load are not controlled. Five sequential samples each, first sample included; no outlier removal. The first run in each group captures a trace. Waited for hero LCP then a 3.5-second settling period. No synthetic scroll/interaction is used to create a different LCP candidate.

| Variant | Five LCP samples (ms) | Median |
| --- | --- | ---: |
| Baseline | 4448, 3976, 3336, 3396, 3356 | 3396ms |
| Final | 1636, 1632, 1596, 1632, 1648 | 1632ms |

All five final runs selected **hero-900.webp**, with High request priority. Resource completion was approximately 1.41?1.44s, followed by LCP around 1.60?1.65s. Critical CSS completion is now close to the remaining paint floor, around 1.51?1.55s. No CSS removal or hydration deferral was attempted merely to improve a score. No recorded load layout shifts in these final samples. No field INP claim is made.

[Before measurements](phase4c-before-performance.json) ? [After measurements](phase4c-after-performance.json) ? [Before load trace](phase4c-before-load-trace.json) ? [After load trace](phase4c-after-load-trace.json)

### Responsive quality verification

| Viewport / density | Actual selected source |
| --- | --- |
| 390px / DPR 1 | hero-900.webp |
| 390px / DPR 2 | hero.webp |
| 1440px / DPR 1 | hero.webp |

At mobile DPR 1 the 900px source exceeds the approximately 690px cover-image width; at DPR 2 the original 1800px source is used. Large desktop also retains the original. These checks validate browser source selection, not physical display calibration. Image dimensions, object positioning and reserved frame height remain unchanged; the mobile screenshot was visually reviewed against the approved prior composition.

## Text contrast over actual photographs

The small mobile hero eyebrow initially measured **4.26:1**, below 4.5:1. Its subtle text shadow increases its sampled effective backdrop contrast to **6.43:1** in the final composition. The shadow is part of the actual composited background, not a changed source photo. Other sampled hero text, editorial CTA, enquiry CTA and film labels/actions met their applicable thresholds.

Method: capture each text area at the same scroll position with text transparent, black and white. Infer glyph coverage from the black/white difference; sample the original rendered backdrop where glyph opacity is at least 90%. Compute luminance contrast against the original text color. This preserves actual image crops, darkening overlays, backgrounds and the label shadow. Reduced motion is enabled while capturing, and capture styles are restored. No capture color change is shipped to users. Small text requires 4.5:1; normal text at least 24px uses 3:1. This is scoped rendered evidence, not blanket WCAG conformance.

| Width | Text area | Minimum sampled ratio | Required | Result |
| --- | --- | ---: | ---: | --- |
| 390 | `.hero-image-copy .eyebrow` | 6.43:1 | 4.5:1 | Pass |
| 390 | `.hero-image-copy p` | 7.21:1 | 3:1 | Pass |
| 390 | `.hero-visual > figcaption` | 11.98:1 | 4.5:1 | Pass |
| 390 | `.hero-stamp span` | 16.89:1 | 4.5:1 | Pass |
| 390 | `.enquiry-section .text-link` | 14.16:1 | 4.5:1 | Pass |
| 390 | `.film-status` | 15.99:1 | 4.5:1 | Pass |
| 390 | `.film-caption` | 7.99:1 | 4.5:1 | Pass |
| 1440 | `.hero-image-copy .eyebrow` | 16.66:1 | 4.5:1 | Pass |
| 1440 | `.hero-image-copy p` | 16.02:1 | 3:1 | Pass |
| 1440 | `.hero-visual > figcaption` | 17.17:1 | 4.5:1 | Pass |
| 1440 | `.hero-stamp span` | 16.89:1 | 4.5:1 | Pass |
| 1440 | `.enquiry-section .text-link` | 14.16:1 | 4.5:1 | Pass |
| 1440 | `.film-status` | 15.99:1 | 4.5:1 | Pass |
| 1440 | `.film-caption` | 9.66:1 | 4.5:1 | Pass |

[Initial photograph checks](phase4c-baseline-photo-contrast.json) ? [Final rendered contrast evidence](phase4c-photo-contrast.json). Fourteen target/viewport samples are retained. Enquiry text is on solid burgundy, and the hero editorial CTA is on ivory; those existing surfaces already provide strong contrast. Not every viewport, photograph, hover/focus state, antialiased edge or future replacement image is covered. Phase 4B axe incomplete image-background findings are not falsely converted into an automated full-site conformance pass.

## Verification and screenshots

Required suites passed after implementation:

```text
npm run lint
npm run typecheck
npm run build
node scripts/test-enquiry.mjs
node scripts/browser-check.mjs --performance --photo-contrast --accessibility
node scripts/browser-check.mjs --lens-only --responsive
```

The full run includes the unchanged general browser tests plus optional audits, so it supersedes the plain browser command for coverage. Static export retains eight byte-preserving router payload copies. Enquiry suite: **40 assertions**. Final full browser run: **56 page/viewport checks, 283 interaction/static checks, 22 internal links**. Axe: **16 desktop/mobile route scans, zero automated violations**; image-background incomplete items remain scoped/manual-review cases. Accessibility helper raw output uses its legacy Phase 4B path; final output is copied to [Phase 4C axe evidence](phase4c-axe-results.json) for retention.

All existing keyboard filter/project/menu/focus, enquiry validation/review/invalidation, reduced-motion, 320/360/390/768/1024/1440/1920px layout/asset checks, noindex/robots/sitemap/favicon/404 and static-route regressions remain. The complete optical study suite still verifies explicit opt-in, reversible chapters/range, device/reduced-motion/WebGL failure fallbacks, context loss, mounting/navigation/cleanup, demand rendering and visibility pause. No scene component, interaction or animation was removed to improve scores. Synthetic enquiries only; no WhatsApp message or booking.

An initial contrast-harness attempt timed out while decoding still-unrequested lazy images. The contrast-only pass now loads those images explicitly before sampling; performance runs then hard-navigate with cache reset, preserving normal application lazy behavior. This was a QA harness correction, not an application eager-loading change. No failed attempt was included in the five-run median.

[Full browser results](phase4c-browser-results.json) ? [Responsive checks](phase4c-responsive-hero.json) ? [Lens measurements](phase4c-lens-results.json) ? [Optical-study trace](phase4c-performance-trace.json)

| Screenshot | Desktop | Mobile |
| --- | --- | --- |
| Hero | [Hero](screenshots/phase4c/desktop-hero.png) | [Hero](screenshots/phase4c/mobile-hero.png) |
| Homepage | [Full page](screenshots/phase4c/desktop-home.png) | [Full page](screenshots/phase4c/mobile-home.png) |
| Enquiry region / footer | [Footer](screenshots/phase4c/desktop-footer.png) | [Footer](screenshots/phase4c/mobile-footer.png) |
| Featured image | [Pre-wedding](screenshots/phase4c/desktop-pre-wedding.png) | [Pre-wedding](screenshots/phase4c/mobile-pre-wedding.png) |

[High-density mobile viewport](screenshots/phase4c/mobile-hidpi-viewport.png). Other route, film, lens and fallback screenshots remain in the same directory. Fixed mobile booking bars may appear at the original capture viewport boundary in long screenshots; this known capture artifact is not a change to layout.

## Limits and stopping point

- Target achieved for the **five-run simulated DPR-1 mobile median** only. The historical 2.96s single sample and the new baseline differ because timing varies. Results are not p75 field data, physical-device speed, fixed FPS or a guarantee on slower connections.
- High-density mobile intentionally retains the larger image for visual quality; its load time may differ. The DPR-2 source is checked, but no DPR-2 median or real-phone performance claim is made.
- Preview JavaScript/CSS remain uncompressed; production-host compression/cache/HTTPS behavior is not measured or changed. Remaining CSS delivery cost is documented rather than stripping styles/features. Existing release gates from Phase 4B still apply.
- No screen-reader, physical mobile, Safari/Firefox, calibrated-display or comprehensive contrast-state audit. Fourteen measured text areas and axe results do not certify full accessibility.
- No dependencies, paid service, telemetry, backend, indexing enablement or deployment. The WhatsApp recipient remains blank. Stop after Phase 4C.
