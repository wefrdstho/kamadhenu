# Phase 4A — cinematic experience and portfolio refinement

## Outcome and initial audit

The homepage now prioritizes the existing pre-wedding concept through a wide photographic lead, asymmetric caption and real project/enquiry links. Wedding photography remains a secondary editorial story; all service discovery and routes remain available. No new commissions, imagery, video, customer claims or dependencies.

Read AGENTS.md, architecture/design-system and Phase 3D verification; inspected homepage, portfolio/project, film and lens presentation, dependencies, tokens and retained screenshots. The explicit Phase 4A request extends the prior Phase 3D stop boundary. [Proposal](phase4a-proposal.md) was recorded before implementation.

Audit findings: the oversized hero headline delayed photography; equal portrait cards placed pre-wedding second; long reserved lens space weakened page rhythm; repeated card/panel layouts needed more varied compositions. The approved SVG identity and existing safe enquiry/lens architecture did not require replacement.

Baseline lint, TypeScript, export build and 35 enquiry assertions passed. Browser route/filter/navigation/reduced-motion/WebGL/lifecycle checks passed, but the final network assertion failed twice. Diagnostic evidence in [baseline report](phase4a-baseline-browser-results.json) identified same-origin HEAD requests to public routes, with no fixture data, rather than enquiry submissions. The assertion now accepts GET/HEAD while still rejecting other methods and fixture-bearing URLs. No application privacy code was changed. The legacy harness refreshed Phase 3D evidence paths during baseline; Phase 4A output is now separate.

## Implementation and files

| Files | Change and purpose |
| --- | --- |
| `src/components/home/selected-work.tsx` | Existing pre-wedding concept becomes wide lead; wedding becomes secondary row; image/title/story/enquiry links use real existing destinations |
| `src/data/home.ts` | Typed editable collection heading/introduction/disclosure boundary |
| `src/components/motion/reveal.tsx` | Small reusable client wrapper; server content remains visible; observer/listener cleanup |
| `src/components/home/films.tsx` | Existing film panel gains restrained intersection reveal; retains clear nonplayable concept state |
| `src/components/portfolio/project-preview.tsx` | Reveal wrapper around existing semantic article and links; filtering behavior unchanged |
| `src/app/globals.css` | Smaller grid-based hero heading, prominent photo, asymmetric showcase, responsive track bounds, navigation underlines and subtle motion |
| `src/app/content.css` | Editorial portfolio proportions, stable 4:5 images, ruled captions/focus feedback, gallery spacing and wide film poster |
| `src/components/lens/lens.css` | Section spacing, restrained canvas/button palette and desktop reserved copy space reduced from 800 to 760px |
| `scripts/browser-check.mjs` | Seven viewport widths, showcase/reveal/reduced-motion/film composition checks, section captures and HEAD-aware network assertion |
| `AGENTS.md`, architecture/design-system/assets docs | Current authorized boundary, client component behavior and existing asset reuse |
| Phase 4A proposal, report, JSON evidence and screenshots | Reviewable intent, results and limitations |

No geometry, lighting implementation, rendering loop, scroll control or lens state/lifecycle code changed. No project/category registry, enquiry logic, film player branch, services/about content, brand SVG, sitemap, robots or production metadata changes. No new route or package. Next App Router, strict TypeScript, static export and Windows payload normalization remain.

## Design and motion decisions

Hero: a smaller fluid serif headline and bounded supporting column bring the photograph higher. On tablet/mobile the introduction becomes a compact row; mobile heading stays readable rather than splitting into four lines. Existing photographic shade and ivory editorial note remain.

Showcase: the same pre-wedding stock image has room for the landscape on desktop and a deliberate vertical crop on mobile. Bottom alignment preserves the couple in the wide crop. Caption hierarchy separates category/disclosure from title and short story. The secondary wedding story balances photograph and copy. Empty categories are not populated.

Portfolio: retained staggered native grid with consistent 4:5 images, a slightly wider lead column and ruled caption endings. Existing hover zoom and keyboard focus remain; subtle arrow movement reinforces focus. Project detail galleries retain aspect ratios and captions, with tighter stagger/gutters.

Films: wide desktop composition, full-width mobile panel, reserved space between CTA and stock/no-video disclosure. No fake playback, new video or autoplay. Existing authorized-video branch remains intact.

Lens: tighter outer spacing and button palette connect the panel to adjacent sections. Reserved copy height still prevents opt-in layout movement. No scroll pinning, scroll-linked camera choreography or model rebuild; native scrolling and reversible chapter/range controls remain independent.

Reveal: a cleaned-up IntersectionObserver adds a one-shot 650ms animation from 65% opacity/12px offset. Content is fully visible by default before hydration or without observer support. No navigation waits for animation. Reduced-motion disconnects observation/removes the animation class; CSS also disables motion. Featured photo zoom runs only on hover-capable devices with no reduced-motion preference. No animation library, per-frame React state, scroll listener or hidden-content gate.

## Verification

Required commands run after implementation and refinements:

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; static routes exported and eight router payloads normalized.
- `node scripts/test-enquiry.mjs` — passed, 35 assertions.
- `node scripts/browser-check.mjs` — final results and evidence are appended below.

Browser suite covers eight URLs at 320, 360, 390, 768, 1024, 1440 and 1920 CSS pixels. Extended checks cover featured project/enquiry links, visible intersection reveals, reduced-motion static rendering, full-width mobile film panel and disclosure/CTA separation. Existing keyboard filters, counts/empty states, navigation/menu, related projects, contact review/focus/edit invalidation, safe unconfigured handoff, static 404, all internal links, SVG variants and noindex/robots remain covered.

The complete lens suite still checks opt-in import, first frame, chapter/range reversal, bounded pointer tilt, demand settling, offscreen/document pause, context loss, initialization failure, reduced motion/device policies and repeated route teardown. Synthetic enquiries only; no WhatsApp message opened or sent.

Issues corrected: initial build caught a Windows text-encoding error in the new component, corrected to UTF-8; initial responsive run exposed tablet intrinsic grid/aspect-ratio overflow, corrected using bounded tracks and poster width; visual inspection improved the feature crop and corrected mobile film width/disclosure spacing. The expanded run also exposed a pre-existing URL-before-heading navigation timing race; project checks now wait for the actual destination heading/related link rather than the URL alone. Full-width film checks use clientWidth to account for native scrollbar space. These were corrected, not waived.

## Screenshot evidence and visual QA

| Area | Desktop | Mobile |
| --- | --- | --- |
| Hero | [Hero](screenshots/phase4a/desktop-hero.png) | [Hero](screenshots/phase4a/mobile-hero.png) |
| Featured pre-wedding / secondary wedding | [Collection](screenshots/phase4a/desktop-pre-wedding.png) | [Collection](screenshots/phase4a/mobile-pre-wedding.png) |
| Portfolio grid | [Portfolio](screenshots/phase4a/desktop-portfolio.png) | [Portfolio](screenshots/phase4a/mobile-portfolio.png) |
| Cinematic film section | [Film panel](screenshots/phase4a/desktop-cinematic-films.png) | [Film panel](screenshots/phase4a/mobile-cinematic-films.png) |
| Through the Lens | [Section](screenshots/phase4a/desktop-lens-section.png) | [Section](screenshots/phase4a/mobile-lens-section.png) |
| Footer | [Footer](screenshots/phase4a/desktop-footer.png) | [Footer](screenshots/phase4a/mobile-footer.png) |

Full homepage, other routes, synthetic review and actual camera/focus/story/fallback screenshots are also retained in `docs/screenshots/phase4a/`. Visually inspected the prior desktop homepage and new desktop/mobile hero/showcase, desktop portfolio/lens and mobile film section during refinement. Builds and screenshots alone are not comprehensive visual QA.

## Performance observations and accessibility

The retained local software-renderer measurements are linked below. Engine size remains 931,152 uncompressed bytes / 245,288 computed gzip; engine activation remains opt-in and absent on mobile/data-saver fallbacks. Gzip is computed, not measured compressed transfer. Demand rendering still stops after settling. Observed layout shift applies only to the instrumented lens journey, not all page visits or field Core Web Vitals.

Semantic headings/figures/articles, descriptive existing image alt text, visible stock disclosures, native links/buttons/range/filter states and global focus remain. New images reserve dimensions through aspect ratios and fill containers. Controls stay in HTML, not canvas. Mobile enquiries remain discoverable; the contact route still omits the fixed booking action. No runtime font/image host, third-party service, tracking or storage added.

## Limits and Phase 4B recommendations

- Chrome uses forced ANGLE SwiftShader and CSS viewport emulation. No physical mobile, Safari/Firefox, thermal/battery, hardware GPU, screen-reader or calibrated-display audit. No fixed FPS, Lighthouse or field-performance claim.
- Existing demo source photos are 1000px-class assets; the wider presentation can expose softness on high-DPI displays. Replace with authorized appropriately sized studio exports before treating this as a finished studio portfolio. All original rights/disclosures remain in [assets.md](assets.md).
- Only two projects and three stock references exist. Reuse is visible; no invented variety, client work or film is implied. Cinematic playback waits for authorized video/captions/transcript.
- One-shot reveals progressively enhance visible content, so first-paint/offscreen content is not deliberately hidden. Native scrolling has no scroll choreography.
- Full-page/section mobile screenshots may place the fixed booking bar at the capture viewport boundary; this is a known capture artifact. Inspect real scrolling in Phase 4B.
- Phase 4B should run real-device iOS/Android and Safari/Firefox checks, keyboard/screen-reader and zoom/contrast review, throttled loading/CLS/LCP measurements, and hardware-GPU/battery profiling. Confirm asset rights, contact recipient and publication policy separately before any demo deployment. No deployment authorized or performed here.

Stop after Phase 4A. No backend, paid service, indexing change or Phase 4B implementation.


## Final retained run

All five required commands passed. Final full suite: **56 page/viewport checks, 279 interaction/static checks and 22 internal links**. No uncaught exceptions, hydration errors, unexpected missing assets or external page requests. Only the intentional missing-project 404. Exported homepage HTML was separately checked for the featured copy, project/enquiry links, stock disclosure and noindex; those do not depend on the reveal observer to exist.

[Full browser report](phase4a-browser-results.json) ? [Lens measurements](phase4a-lens-results.json) ? [Chrome trace](phase4a-performance-trace.json)

| Local software-renderer observation | Final value |
| --- | ---: |
| Explicit lens activation to ready | 941 ms |
| Scene-engine JavaScript | 931,152 uncompressed bytes |
| Computed scene-engine gzip | 245,288 bytes |
| Extra settled frames over 700 ms | 0 |
| Reported draw calls / triangles | 39 / 16,420 |
| Instrumented lens-journey layout shift | 0 |

These numbers describe local headless Chrome/SwiftShader only; activation varies with host load/cache. They do not establish fixed FPS, real-device speed, GPU time or full-site field CLS. No production change or Phase 4B work started.
