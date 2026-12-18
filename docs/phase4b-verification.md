# Phase 4B — QA, performance and release readiness

## Decision and scope

Local functional readiness is verified for a clearly labelled, static, draft-only demo, subject to the remaining gates below. This is not a production launch, a full WCAG conformance claim or a Core Web Vitals field pass. No deployment, indexing change, verified contact recipient or backend was introduced. Stop after Phase 4B.

The Phase 4B request supersedes the former Phase 4A stop boundary. Read AGENTS.md, architecture/design-system, assets, Phase 4A proposal and verification/evidence. Reviewed the source tree and application/script inventory, core route/content components, CSS, package/export configuration, enquiry URL/validation logic, shared navigation, image rendering and lens lifecycle/device policy. Cross-cutting searches covered external URLs, storage, DOM injection, environment variables and listener teardown. [Inventory](phase4b-source-inventory.json) records the files; an inventory is not proof of exhaustive correctness.

## Baseline

Unchanged baseline: lint, TypeScript, static build and 35 enquiry assertions passed. Browser suite passed **56 page/viewport checks, 279 interaction/static checks and 22 internal links**. [Baseline browser evidence](phase4b-baseline-browser-results.json).

Native PerformanceObserver baseline: sampled homepage mobile-lab LCP **4,824 ms**, CLS **0** at 390px with 4× CPU slowdown, 150ms latency and 200,000 bytes/s download. Desktop homepage LCP was not observed in that initial sample, not reported as zero. Portfolio/contact measurements and all resource entries are retained in [baseline metrics](phase4b-baseline-quality-results.json). The final collector explicitly foregrounds the page and waits for an LCP candidate where supported.

Initial registry audit found **8 affected dependency entries: 1 critical and 7 moderate**, including cross-spawn Windows command/argument injection and minimatch issues. [Initial audit](phase4b-npm-audit.json). These are build/lint toolchain concerns, not proof of exploitability in the exported static site. The [upstream cross-spawn advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) describes the Windows/untrusted-argument conditions.

Initial axe audit found shared landmark defects on all scanned pages: disclosure strip outside landmarks, fixed mobile enquiry link outside landmarks and an unnamed contact complementary landmark conflicting with the asset sidebar. [Baseline axe evidence](phase4b-baseline-axe-results.json).

## Confirmed fixes and files

| Change | Files / verification |
| --- | --- |
| Compatible dependency security updates; no new direct runtime dependency | `package-lock.json`, npm audit fix; cross-spawn 7.1.2, minimatch 3.1.5/11.0.10, typescript-eslint 8.74.0 and related compatible toolchain updates; final registry audit has zero known advisories |
| Same-dimension hero WebP delivery derivative | `public/images/hero.webp`, `scripts/prepare-media.mjs`, hero/home film/project/film data image references; 1800 × 1200 preserved; original JPEG retained |
| Correct WebP preview MIME | `scripts/preview.mjs`: image/webp |
| Named disclosure/contact/asset landmarks and mobile enquiry navigation | Shared header, mobile-booking, asset-note and contact page; no CSS/layout/behavior change |
| Broader performance/accessibility evidence | `scripts/quality-browser-check.mjs`, `scripts/accessibility-browser-check.mjs`, browser harness flags/reports/warning capture |
| More date-boundary coverage | `scripts/test-enquiry.mjs`: 40 assertions, including India midnight, year-end, leap and century non-leap behavior |
| Temporary audit tool isolation | `.gitignore`, `eslint.config.mjs` exclude `.qa-tools/`; no tool bundled into the website |
| Scope/provenance/documentation | AGENTS.md, architecture/assets, public asset credits, this report and evidence |

Hero JPEG was **219,713 bytes**; WebP is **116,504 bytes**, about **47% smaller**. It is a quality-90 local derivative with unchanged dimensions, crop and alt text. Original preserved; lossless pixel equivalence is not asserted. Visually inspected the WebP and final browser captures. Reproduce with `node scripts/prepare-media.mjs`; Sharp was already present with Next. No new photo or license. Existing stock/demo credits still apply.

Approved SVG artwork, cinematic composition, colors/type, portfolio categories/slugs, empty categories, films/authorized-video branch, services/about content, draft review/invalidation and procedural camera geometry/control system remain unchanged. Nonessential images still use lazy loading; priority hero remains eager. Scene engine remains behind explicit device/motion-eligible activation. No paid service or new application feature.

## Test commands and reproduction

Required commands:

```text
npm run lint
npm run typecheck
npm run build
node scripts/test-enquiry.mjs
node scripts/browser-check.mjs
```

Extended browser audit commands:

```text
node scripts/browser-check.mjs --quality
node scripts/browser-check.mjs --accessibility
node scripts/browser-check.mjs --lens-only --quality
```

`--quality` collects native lab metrics/resource entries and scoped structural/AX/contrast checks. `--accessibility` runs axe against eight routes at 390/1440px. `--lens-only` skips the general route suite but retains the existing optical-study regression suite.

Temporary axe installation used (not saved to package.json):

```text
npm pack axe-core@4.14.1 --pack-destination .qa-tools --fetch-timeout=15000 --fetch-retries=0
```

Extract that package under `.qa-tools/package/` before `--accessibility`. axe-core 4.14.1 is MPL-2.0; local package includes its license. Never publish `.qa-tools`, node_modules, audit profiles or source workspace. Lighthouse was not installed and no Lighthouse score is claimed; native browser performance tools were used instead.

Final exact run results, measurements and audit counts are appended below after completion. All screenshots refer to the exported site, not the development server.

## Functional and cross-device coverage

Seven widths: **320, 360, 390, 768, 1024, 1440, 1920 CSS px**. All eight public routes are exercised for overflow, image loading/alt attributes, one h1, labels/ARIA references, internal anchors, metadata/noindex and real internal links. Automated keyboard sequences cover filters/counts/empty categories, project and related navigation, menu open/selection/Escape focus restoration and reduced motion. The scene test additionally covers tablet width 900px.

Enquiries: empty/invalid fields, malformed phones/categories/dates, optional description, length limits, normalization, Unicode/special characters and markup escaping, India date boundaries, safe URL recipient construction, no link with blank recipient, focused error summary/review, and edits invalidating drafts. Fixtures are synthetic. No WhatsApp message/page was opened and no submission or booking was claimed.

Three.js: explicit eligible activation, lazy engine download, readiness/photographic fallback, reversible keyboard chapter/range progression, restrained pointer response, no extra settled frames, hidden/offscreen pause/resume, WebGL denial/context loss, reduced-motion changes, coarse/mobile/data-saver/constrained policies, navigation away/back and repeated canvas/context cleanup. Native scroll remains free; there is deliberately no scroll-driven camera choreography. Memory evidence is geometry/texture/context counters, not proof of an absence of every possible leak.

## Accessibility findings

Scoped structural checks and Chrome AX tree checks verify control names, duplicate IDs, field labels, hidden-menu focusability and safe new-tab links on homepage/portfolio/contact. No heading-level skips were found in those sampled structures. axe covers all public route defaults at both desktop/mobile widths, using WCAG 2 A/AA, WCAG 2.1 AA and best-practice rules.

Nine palette text/background combinations pass 4.5:1: ivory/gold/muted text on near-black/burgundy/surface. Exact ratios are in the quality report. This does not prove contrast over every photograph, animation frame or control state. axe marks some image-background contrast cases incomplete and requiring visual review. Those remain explicitly incomplete, not converted to automated passes.

Visible focus and native keyboard behavior were inspected in code and exercised through trusted Chrome CDP keyboard events, including filter activation and menu/error/review focus. These are automated keyboard checks and code review, not a physical keyboard or screen-reader session. Mobile menu is a nonmodal navigation disclosure, not a dialog; focus trapping is not appropriate. No other modal dialog exists.

The asset-credits inline text link is flagged by the custom small-target inventory (about 11px line-box height). It is an inline-prose link, which is not treated as an automatic target-size failure; no typography redesign was made. Actual menu/actions/form controls retain existing generous hit areas. Reduced-motion disables reveal/zoom and prevents 3D import. No real video is configured: no fake play button or audio. Authorized-video code retains native controls, captions/transcript and preload=none, but playback/caption quality cannot be validated without actual video assets.

No screen-reader, physical iOS/Android, Safari/Firefox, full zoom/forced-color, or calibrated-display audit was performed. Automated success is not a claim of WCAG conformance.

## Performance method and interpretation

Environment: Windows local static HTTP preview, Node 24.15.0, headless Chrome 158.0.8127.108, forced ANGLE SwiftShader, device scale factor 1, CSS viewport emulation. Desktop: 1440 × 1000, no intentional throttle. Mobile-lab: 390 × 844, **4× CPU throttle, 150ms network latency, 200,000 bytes/s download and 93,750 bytes/s upload**. This is simulated mobile, not a phone. Browser cache cleared/disabled per route; OS/filesystem caches and shared-host contention are not eliminated.

LCP/CLS use PerformanceObserver; initial eager images are decoded and the observer gets a settling interval. CLS uses the maximum session window with recent-input shifts excluded. Measurements are sampled local visits, not 75th-percentile field data or a complete long-lived session. Resource entries include Next route prefetches and may exclude later lazy loads. JS encoded size is not uniquely required boot cost. Preview serves uncompressed JavaScript; transfer sizes include protocol overhead. Static-host Brotli/gzip and caching must be measured separately.

Trusted keyboard filter events produce Event Timing entries where above the 16ms reporting threshold. These few events are insufficient for representative **INP**. An empty event array means no qualifying event was captured, not 0ms INP. Report sampled durations only; do not call them an INP pass.

Good Core Web Vitals targets are LCP ≤2.5s, CLS ≤0.1 and INP ≤200ms, assessed at the 75th percentile in real usage. [Google Web Vitals guidance](https://web.dev/articles/vitals). Local tests do not establish that field pass. The image reduction is deterministic; timing differences between individual baseline/final runs are not solely attributable to it.

## Security, privacy and demo safety

Registry vulnerability audit fixed all eight known initial dependency entries using compatible updates, then re-audited. This is a point-in-time advisory check, not a supply-chain guarantee. [Final registry evidence](phase4b-final-npm-audit.json).

Heuristic scan of source/public/exported text found no matches for the checked private-key/AWS/GitHub/OpenAI signatures; no root `.env` files or exported source maps were found. [Scan evidence](phase4b-security-scan.json). It covers limited signatures, not all possible secrets or Git history. This workspace has no usable Git history for a historical secret audit.

Source review: enquiry text is React text, not injected HTML; only validated public shoot categories enter queries; recipient is digits on a fixed wa.me origin; no customer storage/tracking/server endpoint. Studio number remains blank. Configured origin rejects credentials and paths; only a public origin uses NEXT_PUBLIC. External handoff has noopener/noreferrer/no-referrer. No real handoff request is made in browser QA. SVGs are local path/circle assets without scripts or raster embedding.

All route metadata retains noindex/nofollow; robots Disallow:/, favicon, sitemap, custom HTTP 404 and static payload routes are checked. Sitemap origin remains localhost until an actual demo origin is configured; do not publish that origin by accident. noindex is not access control or a substitute for excluding private artifacts.

## Release checklist and deployment recommendations

- [x] Static build, strict TypeScript, lint, safe synthetic enquiry tests and route/lens regression runs.
- [x] No known advisories in the final npm audit; lockfile retains compatible fixes.
- [x] Existing art direction/SVG brand, portfolio/films/services/enquiry and static fallback behavior preserved.
- [x] Shared landmark defects fixed; automated accessibility results retained with manual-review limitations.
- [x] Demo disclosures/noindex/robots, blank contact configuration, real routes and intentional 404 retained.
- [ ] Confirm real-device/Safari/Firefox and screen-reader/zoom review before declaring broad accessibility/device readiness.
- [ ] Re-measure throttled LCP/interaction responsiveness on the intended host with Brotli/gzip; do not claim a good CWV field pass yet.
- [ ] Obtain publication/asset/identity approval for the free demo and configure its real origin while retaining noindex. Contact can intentionally remain draft-only; never invent a number.
- [ ] Choose static hosting that serves directory indexes and returns 404.html with HTTP 404 for unknown URLs, without a catch-all homepage rewrite.
- [ ] Upload only the full `out/` export. Retain Windows payload copies. Exclude source, audit profiles, npm cache, QA tools and customer/private artifacts.
- [ ] Configure HTTPS, compression and cache policy (immutable hashed chunks; revalidate HTML), then inspect actual response headers and caching. Consider nosniff, a suitable referrer policy and hash-aware CSP compatible with Next inline payloads; no untested blanket CSP is installed here.
- [ ] Obtain separate deployment authorization. No host/account changes, paid infrastructure, backend or indexing enablement in Phase 4B.

The unresolved items are release gates/recommendations, not silently marked as passed. No redesign or unrelated feature has been introduced.


## Final retained evidence

Required lint/typecheck/build all passed after the fixes; static payload normalization retained eight copies. Enquiry suite passed **40 assertions**. Full final route/accessibility run passed **56 page/viewport checks, 281 interaction/static checks and 22 internal links**. The separate full performance run passed 300 interaction/static checks; final focused performance/lens evidence was refreshed after the semantic fixes and final export. No required failures were waived.

Axe: **16 route/viewport audits, zero automated violations** after fixes. **10 audits retain incomplete photograph-background contrast review items**. The structural/AX and token contrast checks are separately scoped. Re-checking physical devices and assistive technology remains a release gate.

[Full final browser results](phase4b-browser-results.json) ? [Axe results](phase4b-axe-results.json) ? [Native quality measurements](phase4b-quality-results.json) ? [Focused browser results](phase4b-lens-browser-results.json) ? [Lens measurements](phase4b-lens-results.json) ? [Chrome trace](phase4b-performance-trace.json)

### Final sampled page loads

| Profile | Route | LCP ms | CLS | Observed JS encoded bytes | Observed image encoded bytes | All resource transfer bytes |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| desktop | / | 576 | 0 | 504,554 | 174,100 | 819,663 |
| desktop | /portfolio/ | 84 | 0 | 505,325 | 187,369 | 862,849 |
| desktop | /contact/ | 112 | 0 | 504,554 | 4,593 | 649,856 |
| mobile-lab | / | 2960 | 0 | 504,554 | 301,670 | 913,682 |
| mobile-lab | /portfolio/ | 2052 | 0 | 505,325 | 185,166 | 788,191 |
| mobile-lab | /contact/ | 1796 | 0 | 500,062 | 4,593 | 577,399 |

The homepage mobile-lab LCP remains above the 2.5s good target. CLS was zero in these sampled sessions; this is not a field pass. Resource transfer totals exclude the separately recorded navigation document; raw navigation/resource entries are retained. Initial image requests can have initiator type `link` due to preload, so image byte totals classify by extension, not only `img`.

- desktop portfolio filter: 0 qualifying interaction ID(s); no events above the 16ms reporting threshold. **Not representative INP.**
- mobile-lab portfolio filter: 1 qualifying interaction ID(s); maximum sampled event duration 416ms. **Not representative INP.**

Lens software-renderer observations: activation to ready **750ms**, scene engine **931,152 bytes** / **245,288 computed gzip**, **0 extra settled frames over 700ms**, **39 reported draw calls / 16,420 triangles**, instrumented journey shift **0**. These are lab observations, not hardware GPU or fixed FPS guarantees.

Console warnings are retained in the full browser report rather than suppressed: unused CSS preload warning during navigation, software WebGL ReadPixels stall warnings associated with screenshot/readback, and the intentional missing-project 404. No uncaught JavaScript/hydration errors or unexpected missing assets were observed. No heap leak warning was observed; resource/context checks do not prove general memory safety.

### Desktop/mobile evidence

| Area | Desktop | Mobile |
| --- | --- | --- |
| Homepage | [Full page](screenshots/phase4b/desktop-home.png) | [Full page](screenshots/phase4b/mobile-home.png) |
| Hero | [Hero](screenshots/phase4b/desktop-hero.png) | [Hero](screenshots/phase4b/mobile-hero.png) |
| Navbar | [Navbar](screenshots/phase4b/desktop-navbar.png) | [Navbar](screenshots/phase4b/mobile-navbar.png) |
| Showcase | [Pre-wedding](screenshots/phase4b/desktop-pre-wedding.png) | [Pre-wedding](screenshots/phase4b/mobile-pre-wedding.png) |
| Portfolio | [Grid](screenshots/phase4b/desktop-portfolio.png) | [Grid](screenshots/phase4b/mobile-portfolio.png) |
| Film panel | [Films](screenshots/phase4b/desktop-cinematic-films.png) | [Films](screenshots/phase4b/mobile-cinematic-films.png) |
| Lens | [Section](screenshots/phase4b/desktop-lens-section.png) | [Section](screenshots/phase4b/mobile-lens-section.png) |
| Footer | [Footer](screenshots/phase4b/desktop-footer.png) | [Footer](screenshots/phase4b/mobile-footer.png) |
| Contact | [Form](screenshots/phase4b/desktop-contact.png) | [Synthetic review](screenshots/phase4b/mobile-contact-review.png) |

The directory also retains all other routes and actual camera/focus/story/fallback states. The WebP, mobile hero and desktop navbar were visually inspected in this phase; prior approved composition is unchanged. Long mobile captures can place the fixed booking bar at the capture viewport boundary; separate viewport/navbar review avoids treating that screenshot artifact as a DOM-position defect.

Final verdict: local functional/security/automated-accessibility checks support a controlled static demo, with the checklist's manual/device, photo contrast and hosted performance/publication gates still open. No deployment or indexing enablement performed. Stop after Phase 4B.
