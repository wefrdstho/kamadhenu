# Phase 2B — Through the Lens verification

## Outcome and scope

Through the Lens replaces only the existing homepage lens-placeholder region, in the same position after Films. The hero, selected works, all public routes, navigation, project content, enquiry logic, static export and demo noindex/robots policy are preserved. No backend, admin, payment flow, paid asset/service or production launch is introduced. Stop after Phase 2B.

The desktop presentation is an original stylized camera/lens study, not a photorealistic camera or a branded product reproduction. It is explicitly optional. The photograph and real portfolio/enquiry links remain present without activation or WebGL.

## Baseline before changes

Read AGENTS.md and all relevant architecture/design/plan/verification/asset documents, inspected package dependencies, homepage composition, existing photos and export scripts.

The unchanged baseline passed npm run lint, npm run typecheck, npm run build, node scripts/test-enquiry.mjs (35 assertions), and node scripts/browser-check.mjs (32 page/viewport checks, 106 interaction/static checks, 22 internal links). Baseline browser evidence is preserved in phase2b-baseline-browser-results.json. The proposed integration was documented in phase2b-integration.md before implementation.

## Files changed

| Area | Files |
| --- | --- |
| Dependency declarations and reproducibility | package.json, package-lock.json |
| Homepage integration | src/app/page.tsx |
| Replaced old region | Removed src/components/home/lens-placeholder.tsx |
| New isolated client/server boundary | src/components/lens/through-the-lens.tsx, lens-experience.tsx, use-lens-policy.ts |
| Procedural model, renderer and types | src/components/lens/camera-model.tsx, lens-canvas.tsx, lens-types.ts |
| Responsive optical-study styles | src/components/lens/lens.css |
| Regression and 3D browser QA | scripts/browser-check.mjs, scripts/lens-browser-check.mjs |
| Current conventions and operation | AGENTS.md, README.md, docs/architecture.md, docs/design-system.md, docs/implementation-plan.md, docs/assets.md |
| Proposal and verification | docs/phase2b-integration.md, this report |
| Evidence | docs/phase2b-baseline-browser-results.json, phase2b-browser-results.json, phase2b-lens-browser-results.json, phase2b-lens-results.json, phase2b-performance-trace.json, screenshots/phase2b/ |

No enquiry, service, portfolio/project, contact, metadata, sitemap or robots implementation was replaced. The existing Windows static-router-payload normalization is retained.

## Dependencies and asset rights

- **three 0.187.0** — procedural geometry, materials, lighting, shadows and rendering. MIT; installed node_modules/three/LICENSE. [Source](https://github.com/mrdoob/three.js).
- **@react-three/fiber 9.8.2** — React renderer, declarative resource lifecycle and demand rendering. MIT declared by the installed package manifest. [Source](https://github.com/pmndrs/react-three-fiber).
- **@types/three 0.187.0** — strict development-time Three.js types. MIT; installed node_modules/@types/three/LICENSE. [Source](https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/three).

The lockfile includes their transitive packages. No drei, GSAP, postprocessing, model loader or test/browser download was added. GSAP would not simplify this short normalized user-controlled timeline; ref-based damping and CSS clipping provide the required behavior without another library.

All camera housing/rings/blades/machining geometry is authored in camera-model.tsx. No external mesh, camera-brand logo/geometry, texture, HDRI, font or audio is used. The fallback/reveal reuses public/images/couple.jpg, the same labelled Unsplash mood reference already documented in assets.md. No photograph is presented as Kamadhenu work. Preserve upstream software license notices when redistributing.

## Implementation

### Original optical form and art direction

Bevelled graphite housing, grip, viewfinder, two small control details, layered metallic rings, instanced machining/index marks, recessed dark glass accents and seven aperture blades. Blade depths are separated to avoid z-fighting. Lighting uses warm restrained studio key/rim/fill and a transparent shadow catcher; no artificial floor horizon, neon, bloom, floating particles or continuous spin.

Desktop uses 64 radial segments, instanced fine details, capped DPR 1–1.5 and one 512px soft shadow map. Tablet uses 40 segments, fewer machining details, DPR 1, no pointer tilt and no shadow map. No large binary 3D asset is downloaded.

### Three controlled chapters

1. **The camera:** stable three-quarter assembly with bounded damped pointer response.
2. **Find the focus:** the assembly faces forward and moves to a lens-macro composition; the focus ring and aperture shift.
3. **The story:** a lightweight circular clip reveals the existing pre-wedding stock photograph and its project link.

Native chapter buttons and a labelled range control a deterministic reversible progression. Enter/Space and range Home/End work without pointer input. No scroll event, scroll pinning, hijacking, autoplay or compulsory interaction is used. Native scrolling and all existing homepage sections remain independent.

### Lifecycle and semantic boundary

The server-visible photographic surface reserves its dimensions. A small client gate evaluates media/device policy after hydration. Only explicit activation imports the optional R3F/Three runtime. The poster stays visible through chunk loading and initialization; canvas visibility waits for the first rendered frame, including remounts.

The canvas is decorative, aria-hidden and not a keyboard stop. Headings, status, control labels, stock disclosure and links are ordinary HTML. Control space is reserved to keep surrounding section dimensions stable when activated.

R3F demand rendering invalidates after input and while motion settles, then stops. Pointer/progression state is held in refs within the frame loop; no per-frame React state updates. IntersectionObserver and document visibility switch nonessential rendering off outside the viewport/hidden page. Observers, media/visibility/context listeners, wake callbacks and pending readiness callbacks clean up. R3F disposes declarative geometry/materials and releases the renderer/context after unmount. Tests account for its deferred teardown.

The canvas exposes non-reactive local QA counters only: frames, pose, geometry/texture counts and reported renderer counters. No telemetry, persistence, backend call or customer data is involved.

## Fallback behavior

| Condition | Behavior |
| --- | --- |
| Server render / before opt-in | Existing photograph, disclosures and working HTML links |
| Desktop/tablet eligible | Explicit Explore in 3D activation; Use still image exits |
| Width below 760px or coarse pointer | Static photographic composition; no 3D import/control |
| prefers-reduced-motion | Static composition; no canvas or choreography; normal scrolling |
| Data saver, reported memory below 4 GB, or fewer than 4 logical cores | Static composition; no runtime import |
| WebGL2 API unavailable | Static composition without context creation |
| Renderer cannot obtain a context | Error boundary restores static surface; no blank canvas |
| Context lost while active | Static fallback; no automatic retry loop |
| Scene outside viewport / document hidden | Rendering paused; resumes only when active/visible |
| Motion preference changes live | Immediately static while reduced; a previously opted-in study may resume after preference restoration, waiting for its first new frame |

There is no opt-in persistence across route unmounts. Restored preferences do not bypass the original user activation requirement.

## Commands run and results

Required verification:

```text
npm run lint
npm run typecheck
npm run build
node scripts/test-enquiry.mjs
node scripts/browser-check.mjs
```

Final application lint/typecheck/build and 35 enquiry assertions passed. The full browser suite passed **32 page/viewport checks, 140 interaction/static checks and 22 internal links**. Eight public URLs were checked at 1440, 390, 320 and 768 CSS pixels. The full suite reports zero uncaught browser exceptions, zero hydration errors, zero unexpected missing assets/router payloads, zero third-party page requests and no enquiry-data submission. The intentional missing-project request is the only HTTP 404.

Additional focused verification/profiling command:

```text
node scripts/browser-check.mjs --lens-only
```

The focused suite passes 44 interaction/static checks and collects the scene screenshots/trace. Full regression evidence is retained separately from the focused report.

Dependency commands:

```text
npm install three @react-three/fiber --cache .npm-cache --no-fund --no-audit --fetch-retries=0
npm install --save-dev @types/three --cache .npm-cache --no-fund --no-audit --fetch-retries=0
```

The first registry attempt was blocked by the sandbox; the same required install succeeded with approved execution. Browser QA also required approved native execution, as in Phase 2A. No browser was installed.

### Browser coverage

- Actual desktop WebGL context/first frame, one canvas/context on activation, decorative/keyboard semantics, reserved section dimensions, lazy script loading and bounded pointer tilt.
- Native keyboard chapter selection and range progression/reversal; photo reveal and real project/enquiry links.
- Demand rendering stops after settling; offscreen and hidden-document pause; visible-document resume.
- Live reduced-motion changes, context loss, renderer startup denial, no-WebGL API, mobile, data-saver and low-memory fallbacks.
- Three route activation/unmount cycles: one canvas per mount, context released on leave, no automatic duplicate scene on return. Actual contextual enquiry links are exercised.
- All Phase 2A portfolio filters, project/related links, mobile menus, labels/ARIA, responsive overflow, noindex/robots and synthetic WhatsApp enquiry validation/review checks.
- No real WhatsApp app/session was opened and no message was sent.

### Issues corrected

Initial validation caught mutable QA values passed as props; instrumentation now uses ref-owned counters and a numeric callback, preserving the no-per-frame-state requirement. The shadow prop was corrected to R3F’s supported soft-shadow setting. Visual inspection removed the distracting floor horizon and aperture overlap artifacts.

The browser harness was synchronized with scheduled focus/visibility effects, explicitly focuses the range after screenshot capture, uses click activation for repeated route lifecycle tests after keyboard activation is independently tested, and waits for a new document time origin on hard navigations so old page resources cannot contaminate fallback measurements. Scene-engine chunks are identified separately from ordinary route prefetches. A transient tool-runtime interruption was recovered by inspecting outcomes before retrying. Startup/remount readiness was hardened so the poster remains until a fresh frame is available. Final failures were resolved; none are waived.

## Screenshots

[Full homepage desktop](screenshots/phase2b/desktop-home.png) · [Full homepage mobile](screenshots/phase2b/mobile-home.png)

| State | Screenshot |
| --- | --- |
| Camera reveal | [Desktop](screenshots/phase2b/desktop-camera.png) |
| Focus and aperture | [Desktop](screenshots/phase2b/desktop-focus.png) |
| Photography reveal | [Desktop](screenshots/phase2b/desktop-story.png) |
| Simplified tablet | [Scene](screenshots/phase2b/tablet-optical-study.png) |
| Mobile static composition | [Mobile](screenshots/phase2b/mobile-still.png) |
| Reduced motion | [Desktop](screenshots/phase2b/desktop-reduced-motion.png) |
| WebGL unavailable | [Desktop](screenshots/phase2b/desktop-no-webgl.png) |

The directory also retains desktop/mobile screenshots for all existing pages and a synthetic enquiry review. Desktop camera/focus/story and mobile still renders were visually inspected during refinement. Interactive camera/focus/story/tablet captures use the actual viewport so capture does not resize the scene. Static/full-page screenshots may place a fixed booking bar at the original viewport bottom; this is a capture artifact, not a content-positioning change.

## Known limitations and final refinement recommendations

- Performance evidence is local headless Chrome with forced ANGLE SwiftShader software rendering. It is not a hardware-GPU, physical-mobile, thermal/battery, Safari/Firefox, screen-reader or Lighthouse audit. No fixed FPS or Core Web Vitals claim.
- The model is an authored stylized approximation. Real-device visual review should tune dark-surface contrast, glass roughness, rim intensity and framing across display brightness. If a future art direction needs product realism, review a suitably licensed lightweight optical model or keep the photographic composition rather than claiming realism.
- Mobile intentionally never renders 3D; no profiling here justifies increasing its cost.
- The optional runtime is substantial compared with the static page. It is never imported before explicit eligible activation; use normal static-host compression/caching when eventually deploying. Keep the no-runtime mobile/data-saver gates.
- Header/public routes, noindex/robots, placeholder content and unconfigured studio number retain their Phase 2A limits. There is still no production booking channel, backend, payment system or real studio asset set.
- The short trace reflects shared execution-host conditions and software rasterization; timing varied substantially across runs. It cannot predict production user-device smoothness. Retain opt-in and static fallback until real-hardware profiling is available.
- Device capability is based on reported browser signals and is deliberately conservative; it is not a GPU benchmark. GPU initialization failures remain safe.
- Context loss returns to the still composition rather than repeatedly retrying. Route re-entry or a reload is available for a fresh attempt.
- No external 3D asset, paid infrastructure or production indexing change is included. No further phase is started.

## Measured performance

Final focused measurements and exact collection limits are appended below from the retained JSON evidence. The Chrome trace can be opened in DevTools Performance or a compatible trace viewer.

| Measurement | Recorded value |
| --- | --- |
| Renderer | Headless Chrome / ANGLE SwiftShader software WebGL; DPR 1 in the captured desktop test |
| Explicit activation to ready | 2299 ms on local cached/test infrastructure |
| Identified scene-engine JavaScript, uncompressed | 931152 bytes |
| Identified scene-engine JavaScript, computed gzip | 245288 bytes |
| All additional observed JS after activation | 931152 encoded bytes; 245288 bytes computed gzip |
| Reported last-frame draw calls / triangles | 39 / 16420 |
| Live geometry / texture counters | 27 / 3 (includes renderer internals) |
| Extra settled frames across 700 ms | 0 |
| Observed layout shift in instrumented journey | 0 |
| Profile wall duration | 10555.93 ms |
| CPU TaskDuration / ScriptDuration deltas in that interval | 5993.19 / 2779.38 ms |
| Retained trace event count | 538 |

Timing is measured, not a promise: the profile changes three chapters with nominal 450 ms gaps and records actual wall duration plus Chrome CPU counters. These values do not measure GPU execution time or establish FPS. Other runs varied significantly under shared-host load. The local preview serves uncompressed JavaScript; gzip sizes above are computed with Node zlib, not compressed transfer measurements. Observed additional JS can include ordinary Next.js route prefetches; engine-only chunks are separately identified by scene/renderer code signatures. The mobile test verifies those scene-engine chunks are absent, alongside no canvas/context.

Final full-suite evidence: 32 page/viewport checks; 140 interaction/static checks; 22 internal links; 0 uncaught exceptions; 0 hydration errors. The only failed HTTP response is the intentional missing-project 404.

Evidence: [full browser results](phase2b-browser-results.json), [focused browser results](phase2b-lens-browser-results.json), [scene/profile counters](phase2b-lens-results.json), [Chrome trace](phase2b-performance-trace.json).
