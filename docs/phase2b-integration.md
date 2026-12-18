# Through the Lens — proposed Phase 2B integration

## Baseline and scope

Retain the hero, SelectedWork, film section, services, navigation, enquiry and noindex policy. Replace only the existing LensPlaceholder region in its current homepage position. Use the existing pre-wedding stock reference (couple.jpg), with visible demo attribution and unchanged project destinations. No backend or new model/texture asset.

Baseline commands: lint, typecheck, build, enquiry helper tests and existing browser checks. Preserve results before changing the browser suite.

## Art direction and interaction

An original unbranded optical assembly: graphite camera housing behind a layered macro lens, bevelled machined rings, fine knurling, aperture blades, recessed glass and restrained champagne trim. Geometry is procedural and intentionally stylized, not described as photorealistic. A fixed three-quarter studio composition responds with small damped pointer movements; no continuous rotation.

Three deliberate chapters: Camera (assembled object), Focus (lens macro and aperture adjustment), Story (lightweight circular image reveal into the existing stock pre-wedding photograph). A native range and three buttons control a deterministic reversible timeline. No scroll listener, page pinning or scroll hijacking. Native scrolling remains entirely independent; portfolio/enquiry links always work.

## Delivery and rendering

Small client gate renders a server-visible static photographic composition first. Mobile/coarse pointers, reduced motion, data saver and constrained devices remain static and do not import the 3D runtime. Eligible desktop/tablet visitors explicitly activate the optical study. Only that action dynamically imports the R3F runtime; the poster stays until the first rendered frame. Desktop pointer tilt is damped and bounded; tablet has fewer segments/details, DPR 1 and no pointer tilt.

Use Three.js and React Three Fiber plus Three TypeScript declarations only. No drei, GSAP, postprocessing, model loader, HDRI, remote texture or paid dependency. GSAP would add no value for a short user-controlled normalized timeline with demand rendering, so it is deliberately omitted.

One canvas, demand rendering and ref-based damping. Invalidate only after input or while settling. IntersectionObserver and document visibility pause the loop outside the viewport/hidden page; resume only when visible. Cap pixel ratio at 1.5 desktop / 1 tablet. Simple studio lighting and one modest shadow map. Declarative geometries/materials are disposed by R3F; event handlers/observers and pending callbacks clean up on unmount. Context loss/error restores the static poster, with no retry loop. No browser APIs in server components.

## Verification

Retain all Phase 2A route/enquiry checks. Extend the browser harness with explicit SwiftShader WebGL profiling (report software-renderer limits), desktop activation and pointer/progression/reversal, keyboard control, offscreen/hidden pause, repeated route transitions/context lifecycle, mobile/reduced-motion/data-saver/no-WebGL fallbacks, layout stability and existing CTAs. Capture focused scene screenshots and a short browser performance trace. Do not claim fixed FPS or hardware performance based on headless software rendering.