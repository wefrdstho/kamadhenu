# Architecture

## Current scope

Phase 1 foundation, Phase 2A public content/enquiry flows and the Phase 2B Through the Lens optical study are implemented. This is local repository work, with no hosting or publication. The homepage composition and original tokens are retained. Only the old lens-placeholder region is replaced; its static role is preserved by an existing photographic fallback. Stop after Phase 2B.

## Composition

Next.js App Router, strict TypeScript and static export to out/. Server components compose all routes; client state is restricted to shared navigation/mobile enquiry visibility, portfolio filtering, the enquiry form and optical-study controls. Phase 2B adds Three.js, React Three Fiber and Three type declarations for the isolated opt-in scene. No runtime service or backend is added.

- Root layout: metadata base, skip link, shared header, asset disclosure and footer.
- Public content routes: portfolio, films, services, about, contact.
- Project routes: generateStaticParams enumerates the centralized project model; dynamicParams=false and notFound guard missing records. The exported custom 404 page is the fallback for unknown projects on a correctly configured static host.
- Homepage: existing sections adapt to the centralized project data and link into the new routes.

## Content boundary

src/data/projects.ts owns typed image descriptions/captions, project stories, categories, gallery references, related slugs and demo status. Only the two Phase 1 concepts are retained. src/data/categories.ts is the controlled taxonomy; unavailable categories have visible placeholder filter labels and truthful empty states. All service/form categories derive from that registry.

Detailed editable service briefs, film entries and about copy live in separate typed data modules. These form a future build-time CMS adapter boundary; components never fetch a hosted database. Local JPEGs keep reserved ratios and export-compatible next/image output. No runtime font or image-host request is needed.

The film model distinguishes concept posters from authorized local video records. A future authorized record must supply video, captions, transcript and rights note. Native video controls use preload=none and never autoplay. No genuine video is currently configured or claimed.

## Enquiry state and privacy

The client form is under a Suspense boundary for static-export-safe useSearchParams. Only a validated shoot category may preselect from the URL; customer data never enters page queries.

src/lib/enquiry.ts owns normalization, validation, India-time date boundaries, draft text, recipient validation and URL encoding. React text rendering escapes draft content. The form focuses an accessible error summary, links errors to inputs, and focuses the preview heading after success. Changing any field invalidates the reviewed draft.

The single public recipient is configured in src/data/site.ts and is blank until verified. No fallback number is supplied. Missing or invalid configuration leaves validation/preview available but never creates a WhatsApp link. With valid configuration, a separate explicit link opens a safely encoded wa.me draft with noopener/noreferrer and no referrer; sending remains the visitor’s action inside WhatsApp. No API endpoint, storage, analytics, payment or confirmation is implemented.

## Metadata and export

Each content page and project has contextual title/description and social metadata. Sitemap lists all eight public URLs. NEXT_PUBLIC_SITE_URL supplies a verified plain origin; until configured, sitemap/social URLs use the real localhost preview origin and canonical tags are omitted. The demo remains noindex/nofollow with robots Disallow: /, even after configuring an origin.

The installed Next.js export on Windows writes nested segment payload paths that do not match router requests. The observed mismatch matches [upstream issue 85374](https://github.com/vercel/next.js/issues/85374). npm run build therefore runs scripts/normalise-export.mjs after next build. It adds flat, byte-identical copies under out/ only, detects conflicting existing payloads and is idempotent. It does not patch node_modules, rewrite requests on the preview server or suppress missing-file checks. Linux exports with correct flat names are unchanged.

Static hosting must preserve the full out/ directory, serve directory indexes, and map unknown routes to 404.html with HTTP 404. No catch-all rewrite to the homepage.

## Accessibility and verification

Semantic landmarks, labelled form controls, visible focus, native keyboard controls, live filter counts, focus-managed errors/review, descriptive media captions and reduced-motion CSS. Portfolio filters use pressed buttons in a labelled group. Native details/summary exposes optional service planning points. Mobile enquiry action is omitted on the contact destination to keep fields unobscured.

Browser QA uses a dependency-free Node/Chrome DevTools harness with synthetic fixtures, an owned isolated browser profile and owned static preview server. It checks all routes at four CSS viewport widths, keyboard category activation/navigation, enquiries, asset/network failures and static 404 behavior. It cleans up its processes. It does not substitute for physical-device, screen-reader or cross-browser audits.

Relevant official Next.js references: [useSearchParams and Suspense](https://nextjs.org/docs/app/api-reference/functions/use-search-params), [sitemap metadata](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap).

## Phase 2B implementation

ThroughTheLens replaces only the prior lens region. Its client gate uses media/device policy and explicit activation to dynamically import R3F/Three. The existing pre-wedding photograph is server-visible, stays until the first scene frame, and remains the fallback for mobile, reduced motion, constrained devices, startup failure and context loss. Native chapter buttons and a range control a reversible camera/focus/photo progression. Scrolling stays native and independent. Portfolio/enquiry links always exist outside the canvas.

The original procedural geometry, bounded pointer damping, instanced fine details, modest lighting and shadow catcher live in src/components/lens/. R3F demand rendering stops after settling; IntersectionObserver and document visibility pause nonessential rendering. Geometry/material teardown is declarative; observers, media listeners, context listeners and callbacks clean up on unmount. No GSAP, drei, postprocessing, HDRI, external model or texture is used.

The extended browser suite checks software WebGL, fallbacks, keyboard progression, multiple route transitions and context disposal, alongside the full existing route/enquiry regressions. Local non-reactive canvas counters support QA only; there is no telemetry or customer-data storage. Current evidence and performance limits: docs/phase2b-verification.md.


## Phase 4A additions

Homepage selected work derives the featured pre-wedding project and secondary stories from the existing project registry; no new projects or routes. Typed collection copy is in `src/data/home.ts`. `src/components/motion/reveal.tsx` is the only added client boundary: visible server-rendered children plus a cleaned-up one-shot intersection animation, disabled for reduced motion. Existing header/menu, enquiry, portfolio filter and lens state boundaries are preserved. No new runtime service, dependency or publication. Older phase scope statements above are historical; current authorization stops after Phase 4A.


## Phase 4B release-readiness audit

Phase 4B adds native Chrome performance observations and temporary axe-core audit tooling, with no visitor telemetry. Browser evidence and reproducible environment limits live in `docs/phase4b-verification.md`. Shared markup gains named disclosure/contact/quick-enquiry landmarks without changing layout or behavior. Local hero/film/project image references use a same-dimension WebP derivative; preview serves its MIME correctly. The lockfile includes compatible security patches. No backend, indexing change or deployment; stop after Phase 4B.
