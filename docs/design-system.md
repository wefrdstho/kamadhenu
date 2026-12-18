# Design system

## Direction
An editorial film journal: near-black canvas, warm ivory typography, champagne hairlines, generous negative space and large photographic compositions. No glass panels, decorative glows or fabricated social proof. Phase 3A uses the owner-approved, supplied Kamadhenu raster emblem and wordmark intact.

## Tokens
Canvas #0C0B0E; surface #1C171B; ink #F5EDE0; muted #BFB3B1; accent #D9B76F; line #49373D; brand burgundy #35151D. Ivory and muted text are intended for dark surfaces. Gold is used sparingly for labels and actions. Display type uses the local Georgia serif stack; utility text uses the system sans stack. No font service or paid license.

Spacing follows 4/8/12/16/24/32/48/64/96/128px. Content width is 1440px with fluid 24–80px gutters. Serif headlines use fluid clamp sizes, tight tracking and intentional line breaks. Uppercase utility labels are small with expanded tracking; body copy stays readable.

## Layout and behavior
Hero pairs a monumental heading with a tall landscape photograph and an overlapping ivory editorial note. Selected work uses an asymmetric two-column gallery with staggered portraits. Films use a quiet full-width photographic panel; services use ruled rows rather than repeated cards. About is a restrained closing statement.

Motion is limited to focus, hover and a short menu entrance. Reduced-motion disables transforms and transitions. Controls have at least 44px touch areas. Mobile collapses to a single column, retains readable imagery, and provides a fixed enquiry link with reserved footer space.

## Honesty
Global demo strip, local image captions, concept labels and editable-copy labels distinguish all sample material. The enquiry form validates and previews a draft. Without a verified number it shows a configuration-needed state and no handoff link. Do not expose a fake contact channel.

## Phase 2A extensions

Preserve the original tokens and homepage composition. New route styling lives in src/app/content.css. Shared PageIntro uses the same serif/ivory/champagne vocabulary with smaller page-scale headlines; project stories use an editorial text column and ruled captions. Services use two featured briefs and horizontal rows, not repeated generic cards.

Portfolio controls are square, native pressed buttons with an ivory selected state, visible counts and explicit Placeholder labels. The grid uses staggered portrait crops on desktop and one column on mobile. Surfaces reserve aspect ratios while local images load; no animated shimmer or fake loading delay.

Forms use 16px input text, visible labels, 50px controls, warm neutral borders and a restrained warm error colour. Error/review focus is visible. Draft text wraps safely; the handoff action is visually separate from review. Mobile booking is omitted on the contact destination. The navigation switches to its disclosure menu at tablet widths to keep links comfortably spaced.

Transitions remain subtle CSS hover/focus treatments. Existing reduced-motion rules cover the new styles, and the project preview zoom is explicitly disabled under reduced motion. No 3D or GSAP motion is added in Phase 2A.
## Phase 2B — Through the Lens

The existing lens region becomes an optional editorial optical study, with a charcoal camera/lens, muted machined champagne trim, recessed dark glass and restrained studio rim lighting. The original procedural form is stylized, not photorealistic, and uses no camera-brand marks. A shadow catcher avoids a visible artificial floor horizon; aperture blades have separated depths to avoid flicker.

The three chapters are Camera, Focus and Story. A native range and pressed buttons give deliberate, reversible progression. Pointer tilt is small and damped; there is no idle spin. A lightweight circular clip reveals the existing pre-wedding stock reference. Photography, serif hierarchy and real project/enquiry links remain the purpose of the section.

The photographic fallback is meaningful HTML on every device. Mobile/coarse pointers, reduced motion, data saver and constrained hardware do not import the 3D runtime. Eligible desktop/tablet visitors activate it explicitly; a still-image action exits the scene. Tablet uses fewer geometric segments, DPR 1, no pointer tilt and no shadow map. Desktop DPR is capped at 1.5 with one 512px shadow map. No bloom, particles, neon, postprocessing or audio.

Control space and image ratios are reserved. The canvas is decorative and not a keyboard stop. Labels and status live in ordinary HTML; portfolio and enquiry links never depend on activation. Existing reduced-motion rules remain, with the entire study static when that preference is enabled. See the Phase 2B report for measured evidence and remaining hardware/visual review needs.
## Phase 3A ? approved identity

The complete supplied logo appears in the header (208px wide desktop / 176px mobile) and footer (up to 480px). Its raster background and ornate composition remain intact; no tracing, recoloring, motif extraction or background removal is attempted. Navigation uses a 624px WebP; footer uses a 1120px WebP, both downsampled from the 2752 ? 1536 original. Intrinsic dimensions reserve the aspect ratio. The 64px favicon contains the full source on burgundy; small-size detail is limited by the intricate full composition.

Burgundy is reserved for the demo strip, footer and homepage enquiry close. Photography remains on near-black; existing compositions, lens runtime and interaction policies are preserved. Champagne labels/focus and warm ivory type carry the identity throughout routes. Source values in the optical model are intentionally unchanged.


## Phase 3C ? circular vector identity and visual refinement

Supersedes the Phase 3A raster UI treatments. The source PNG remains the reference. The new authored SVG simplifies its distinctive crowned right-facing cow, long ears, draped neck, camera and lotus within a single thin champagne circle. This is an original simplified interpretation, not an exact reproduction of every ornamental line. No raster embedding, rectangular background or corner diamond. The separate wordmark uses local Georgia and Arial, not a claim to reproduce the original custom lettering.

BrandMark, BrandWordmark and BrandLockup are shared in `src/components/brand/brand.tsx`. Header uses 64px emblem and horizontal typography (56px at smaller desktop widths, 48px mobile). Footer uses 96px emblem with a horizontal desktop lockup and stacked mobile treatment. Fixed square dimensions reserve space; duplicate emblem images are decorative alongside real text. Standalone BrandMark has descriptive alt text.

Header has a quiet hairline, balanced gutters and a 44px CTA; mobile retains its native menu and focus behavior. Hero retains its heading/copy/photograph with more deliberate top spacing and a slightly brighter, warmer photograph. Near-black remains dominant; burgundy is reserved for demo strip, enquiry and footer. Hover transitions affect color/borders; reduced-motion rules remain. No added animation, runtime font, effects or dependency.


## Phase 3D ? final emblem polish

The Phase 3C emblem is the approved baseline, archived unchanged in `docs/brand/phase3c-emblem.svg`. Full variant keeps its silhouette and details while shortening the inner neck/mane strokes clear of the foreground camera, joining the shutter-button ends to its top edge, and moving the lotus below the body with a six-unit gap. Lower lotus has a unified rounded outline; right lower mane ends stop clear of it.

`kamadhenu-emblem-small.svg` retains the same cow/crown/camera/lotus/circle and 256-square viewBox. It removes fine mane, duplicate facial/ear strokes and aperture polygons, using stronger 4-unit interior strokes and a 3-unit circle/lotus for small displays. BrandMark automatically uses small at requested sizes up to 64px and full above, with an explicit variant override. Thus navbar (48?64px) and favicon use small; footer (96px) uses full. No layout, animation, palette or content change.


## Phase 4A ? photographic hierarchy and restrained reveals

The explicit Phase 4A request supersedes prior stopping points. Homepage leads with a smaller, bounded editorial headline and grid-based introduction above a large local photograph. Pre-wedding is now the wide lead study, followed by a compact asymmetric wedding row; both use existing typed project data and stock disclosures. `src/data/home.ts` owns the new collection editorial copy. No invented work or media.

Portfolio retains native filters, staggered two-column grid and 4:5 images with a slightly larger lead column, ruled captions and focus feedback. Film presentation retains no-video disclosures and a wide poster; mobile concept typography scales within 16:9. Lens integration only tightens outer spacing, desktop reserved copy space and button palette. Its model/control/runtime policy remains unchanged, with reserved activation space verified in browser tests.

Reusable Reveal is a small client wrapper around server-rendered content. Content starts fully visible; IntersectionObserver adds a one-shot 650ms transition from 65% opacity/12px offset when entering. No scroll listener or hiding gate. Reduced-motion disables it; listeners/observer clean up. Small hover zooms use pointer-hover and motion policy, with normal visible keyboard focus. No animation library or dependency.


## Phase 4C performance/contrast

Homepage uses a matching high-priority responsive preload and picture source candidates (900/1800px). At mobile the image covers a 460px-tall frame, so its intrinsic 3:2 image occupies about 690px of CSS width before cropping; source/preload sizes account for this rather than using only the visible 390px width. At DPR 2 it selects the preserved 1800px source. Existing figure dimensions, fill behavior, object positioning and overlays remain. The small hero image eyebrow gains a subtle near-black 1px/2px text shadow for the confirmed bright mobile-crop contrast defect. No other design/motion/control changes.
