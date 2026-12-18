# Implementation conventions

- Current authorized scope: Phase 4C final performance fixes and photo contrast review. Preserve all Phase 1/2A content, Phase 2B Through the Lens, navigation and enquiry behavior. Stop after brand integration and its verification.
- Use Next.js App Router, strict TypeScript, Tailwind tokens, and static export. Server components are the default; isolate interactive state in small client components.
- Keep editable content in `src/data`; typed models form the future CMS adapter boundary.
- Never imply that stock imagery, concept projects, placeholder copy, films, or services are verified studio work. Keep demo disclosures visible and asset provenance in docs/assets.md.
- All navigation must resolve to implemented routes or real homepage anchors. Do not add dead buttons.
- No paid services, secrets, tracking, customer records, fake submissions, testimonials, pricing, awards, or metrics.
- Accessible semantic markup, visible focus, keyboard controls, reduced motion, touch targets, and mobile layouts are required.
- Reserve media dimensions. Use local assets and static-compatible image rendering. No runtime font or stock-photo dependencies.
- Three.js and React Three Fiber are authorized for the isolated optical study. Keep a static photographic fallback and lazy opt-in runtime. Add GSAP only if justified by an actual motion need; no paid plugins.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` after changes. Record limits honestly; builds do not prove visual QA.

- Project slugs must be generated from src/data/projects.ts; retain unknown-project notFound handling and static-host 404 behavior.
- Categories derive from the shared registry. Do not populate empty categories with invented commissions.
- The single studio WhatsApp recipient is public configuration in src/data/site.ts; leave it blank until verified. Review and explicit handoff are separate actions. Edits must invalidate reviewed drafts.
- Retain demo noindex and robots exclusions until authorized content and publication policy are reviewed.
- npm run build includes a byte-preserving static-payload normalization step for the observed Windows Next.js export issue. Do not remove it without passing router/network checks.
- Verify Phase 2A with node scripts/test-enquiry.mjs and node scripts/browser-check.mjs in addition to lint/typecheck/build. Browser QA uses synthetic fixtures and must never send a WhatsApp message.
- Through the Lens is implemented only inside src/components/lens/. Keep the heavy runtime behind explicit activation and device/motion policy. Preserve the static photograph and real HTML links throughout loading/failure.
- Use demand rendering, ref-based damping and proper listener/resource teardown; do not add per-frame React state or automatic spinning.
- Browser tests force SwiftShader to verify WebGL deterministically. Report those software-renderer measurements with their limits; never claim fixed FPS or real-device performance from them.
- Stop after Phase 4C. Do not add an admin, backend, payments, paid infrastructure or production indexing change.