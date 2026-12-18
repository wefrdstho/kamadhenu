# Kamadhenu Photography Studio — Phase 2B

A local, static-export-compatible Next.js design demo. The Phase 1 visual identity is retained. No paid services, database, analytics or booking backend. Phase 2B adds only Three.js, React Three Fiber and Three type declarations for an isolated optional optical study.

## Run

Node 20.9+ for the app; verification scripts need Node 22+ (validated on Node 24).

```sh
npm ci
npm run dev
```

The public routes are `/`, `/portfolio/`, the two generated project URLs, `/films/`, `/services/`, `/about/` and `/contact/`.

## Verify and preview

```sh
npm run lint
npm run typecheck
npm run build
node scripts/test-enquiry.mjs
node scripts/browser-check.mjs
```

The browser check starts its own static server and isolated installed Chrome/Edge, checks desktop/mobile/narrow/tablet widths plus the WebGL study, captures screenshots/a short trace, and closes its own processes. It explicitly uses ANGLE SwiftShader for deterministic software WebGL; those measurements are not hardware performance claims. It never downloads a browser, opens WhatsApp or sends a message. Set `CHROME_PATH` if Chrome/Edge is installed elsewhere. In a restricted sandbox, the browser process needs native tool approval.

Production output is `out/`. Build includes an idempotent Windows router-payload compatibility step; see the verification report. To view the exported site:

```sh
node scripts/preview.mjs
```

Open http://127.0.0.1:3000. Stop with Ctrl+C. `next start` does not serve a static export. Deploy to a static host that serves directory index.html files and the exported 404.html for unknown URLs.

## Edit content

| Area | Source |
| --- | --- |
| Project model, stories, gallery, related projects | src/data/projects.ts |
| Categories and labels | src/data/categories.ts |
| Detailed proposed services and inclusions to discuss | src/data/services.ts |
| Film concepts / authorized-video schema | src/data/films.ts |
| Editable studio philosophy / team placeholders | src/data/about.ts |
| Homepage summary copy / navigation | src/data/studio.ts |
| Public contact / domain configuration | src/data/site.ts |
| Original visual tokens and homepage styles | src/app/globals.css |
| New route layouts / controls | src/app/content.css |
| Photography and provenance | public/images/ and docs/assets.md |

Only the two existing stock-photo concepts are included. Other portfolio categories explicitly show placeholder states. Team and behind-the-scenes imagery await studio-supplied facts. No video was supplied, so films remain honest poster-only concepts.

## Configure enquiry handoff

Set the single `whatsappNumber` in `src/data/site.ts` to the verified studio number in international format (country code and number, optionally beginning with +), then rebuild. Never substitute a sample number.

The contact form validates locally, offers a draft preview and, only when configured, shows a separate **Open WhatsApp draft** link. The visitor decides whether to send the message inside WhatsApp. Edits clear the preview to prevent stale handoffs. No customer data is stored by the app or submitted to a studio backend. With no number, review still works but no WhatsApp link exists.

## Domain and SEO

Set `NEXT_PUBLIC_SITE_URL` to the verified plain http(s) origin before a real deployment. Without a verified origin, sitemap/social URLs use the actual local preview origin http://localhost:3000 and production canonical tags are omitted.

The demo deliberately retains noindex/nofollow and robots Disallow: /. Domain configuration alone does not remove those safeguards. Review metadata, authorized content, studio facts and indexing policy together before production publication. No fake business schema is emitted.

## Handoff

- docs/phase2b-verification.md: current changed-file inventory, tests, screenshots, measurements and limits.
- docs/phase2a-verification.md: historical content/enquiry implementation evidence.
- docs/verification.md: historical Phase 1 evidence.
- docs/architecture.md and docs/design-system.md: engineering and visual conventions.
- docs/implementation-plan.md: completed scope and Phase 2B boundary.

Stop after Phase 2B. No admin, payment system, booking backend or production indexing launch is included.

## Through the Lens

On an eligible desktop/tablet, scroll to the existing optical-study region below Films and choose **Explore in 3D**. Three chapter buttons or the native range move from an original camera-inspired form to focus/aperture and into the existing pre-wedding photograph. Pointer tilt is restrained; nothing spins or hijacks scrolling. **Use still image** exits.

Mobile/coarse-pointer, reduced-motion, data-saver and constrained-device visitors keep the photographic composition without loading the 3D runtime. Startup failure or context loss also restores that fallback. All portfolio and enquiry links remain available independently. No external model, HDRI, texture, GSAP or paid plugin is used.

Implementation: src/components/lens/. The focused QA command is `node scripts/browser-check.mjs --lens-only`; use the full command for regression verification. Performance trace and JSON evidence live under docs/phase2b-* and screenshots under docs/screenshots/phase2b/.
