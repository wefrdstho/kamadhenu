# Phase 5C internal-page verification

## Initial UX audit and redesign

| Page | Before | Phase 5C decision |
| --- | --- | --- |
| Our Work | The numbered introduction, two-row mobile filters, and status block delayed the first photograph. Each study had two links to the same destination, and both prints shared the same tall crop and ruled caption. | Lead with the existing Pre-Wedding concept, place compact filters close to the photographs, and make each print and caption a single link. Use different crops and an asymmetric desktop spread, with stock labels beneath the photographs. |
| Project studies | The back link and tall introduction delayed the opening image. The pre-wedding crop cut into the subjects, and both gallery references had near-identical proportions. | Tighten the title and introductory line, then use a wide establishing image with project-specific framing. Follow it with the existing visual direction and a spread that distinguishes context images from detail images. Keep credited captions, related links, and a category-specific booking invitation. |
| Services | The text-only featured briefs resembled the long sequence of secondary service rows. | Lead with two credited stock references for Pre-Wedding and Cinematic Films. Group secondary categories into Celebrations, People & families, and Brands & editorial. Each native disclosure contains the existing description, discussion points and category-specific enquiry link. |
| Films | Two editorial headlines preceded the film title, and a dark overlay competed with the poster. The unavailable playback state was explained in several places. | Give the brighter widescreen poster space and put its media status in the caption. Place the film title and shorter treatment below it. The authorized branch retains native playback, captions, transcript and rights information. |
| The Studio | The opening headline repeated, and a large placeholder occupied the only image area. | Pair the proposed introduction with a credited lighting reference and give the creative approach three short sections. Keep a compact studio details region for verified information when supplied. |
| Contact | The configuration notice and form stacked with generous spacing even on wide screens. | Place the short invitation beside the form on desktop and above it on smaller widths. Keep the configuration note near the form, preserve labelled 16px inputs and provide a direct draft review action. Validation and WhatsApp draft construction use the existing logic. |

The Phase 5A header and Phase 5B homepage source remain intact. Internal styles load on the routes that use them. No new photography was added. The bouquet WebP is reused with the existing 900px and 1800px candidates, and the other two photographs retain their existing local sources. Captions continue to identify stock assets and the shared asset credits remain available.

## Before and after

| Page | Before desktop | After desktop | Before mobile | After mobile |
| --- | --- | --- | --- | --- |
| Portfolio | [View](screenshots/phase5b/after/desktop-portfolio.png) | [View](screenshots/phase5c/after/desktop-portfolio.png) | [View](screenshots/phase5b/after/mobile-portfolio.png) | [View](screenshots/phase5c/after/mobile-portfolio.png) |
| Where we begin | [View](screenshots/phase5b/after/desktop-portfolio-where-we-begin.png) | [View](screenshots/phase5c/after/desktop-portfolio-where-we-begin.png) | [View](screenshots/phase5b/after/mobile-portfolio-where-we-begin.png) | [View](screenshots/phase5c/after/mobile-portfolio-where-we-begin.png) |
| A quiet promise | [View](screenshots/phase5b/after/desktop-portfolio-a-quiet-promise.png) | [View](screenshots/phase5c/after/desktop-portfolio-a-quiet-promise.png) | [View](screenshots/phase5b/after/mobile-portfolio-a-quiet-promise.png) | [View](screenshots/phase5c/after/mobile-portfolio-a-quiet-promise.png) |
| Services | [View](screenshots/phase5b/after/desktop-services.png) | [View](screenshots/phase5c/after/desktop-services.png) | [View](screenshots/phase5b/after/mobile-services.png) | [View](screenshots/phase5c/after/mobile-services.png) |
| Films | [View](screenshots/phase5b/after/desktop-films.png) | [View](screenshots/phase5c/after/desktop-films.png) | [View](screenshots/phase5b/after/mobile-films.png) | [View](screenshots/phase5c/after/mobile-films.png) |
| The Studio | [View](screenshots/phase5b/after/desktop-about.png) | [View](screenshots/phase5c/after/desktop-about.png) | [View](screenshots/phase5b/after/mobile-about.png) | [View](screenshots/phase5c/after/mobile-about.png) |
| Contact | [View](screenshots/phase5b/after/desktop-contact.png) | [View](screenshots/phase5c/after/desktop-contact.png) | [View](screenshots/phase5b/after/mobile-contact.png) | [View](screenshots/phase5c/after/mobile-contact.png) |

The before captures come from the retained Phase 5B export. The after captures use the Phase 5C static preview at 1440px and 390px. Contact draft review was also captured with synthetic data. [Before draft review](screenshots/phase5b/after/mobile-contact-review.png) · [After draft review](screenshots/phase5c/after/mobile-contact-review.png)

## Pages and files changed

- Portfolio and project essays. `src/app/portfolio/page.tsx`, `src/app/portfolio/loading.tsx`, `src/app/portfolio/[slug]/page.tsx`, `src/components/portfolio/portfolio-browser.tsx`, `src/components/portfolio/project-preview.tsx`.
- Services and media. `src/app/services/page.tsx`, `src/data/services.ts`, `src/app/films/page.tsx`, `src/components/films/film-presentation.tsx`, `src/data/films.ts`.
- Studio and Contact. `src/app/about/page.tsx`, `src/data/about.ts`, `src/app/contact/page.tsx`, `src/components/contact/enquiry-form.tsx`.
- Shared internal presentation. `src/app/internal.css`, `src/app/content.css`, `src/components/ui/page-intro.tsx`, `src/components/ui/editorial-image.tsx`.
- Verification. `scripts/browser-check.mjs`, `scripts/internal-page-browser-check.mjs`, `scripts/accessibility-browser-check.mjs`, `scripts/responsive-hero-check.mjs`, `scripts/photo-contrast-check.mjs`, `scripts/performance-browser-check.mjs`, plus the Phase 5C reports and screenshots.

## Verification commands

| Command | Coverage |
| --- | --- |
| `npm run build` | Production static export with both existing slugs and eight normalized router payloads |
| `npm run lint` | ESLint |
| `npm run typecheck` | Strict TypeScript |
| `node scripts/test-enquiry.mjs` | 40 validation, encoding, date and configuration assertions |
| `node scripts/browser-check.mjs` | Core Chromium browser suite |
| `node scripts/browser-check.mjs --accessibility --responsive --photo-contrast --performance` | Core suite plus axe, image source, homepage rendered contrast and repeated load measurements |
| `node scripts/browser-check.mjs --performance-only --before` | Five baseline measurements from the saved Phase 5B export |

Browser widths were 320, 360, 390, 768, 1024, 1440 and 1920 CSS px. The expanded checks cover image load and source selection, the initial exhibition order, one focus stop per print, both populated filters, the related project and booking links, all 13 service categories, keyboard disclosure and prefill, a noninteractive concept poster, and keyboard navigation from the contact error summary to its labelled invalid field. The existing browser suite also checked mobile and desktop navigation, reduced motion, draft invalidation, static 404 and indexing exclusions, and the opt-in lens study with its fallbacks.

## Final test results

Lint, typecheck, build and the 40 enquiry assertions passed. The core browser run passed **56 page and viewport checks, 338 interaction and static checks, and 22 internal links**. The extended browser run passed **56 page and viewport checks, 350 interaction and static checks, and 22 internal links**. Both project slugs were generated and the export normalizer retained eight router payload copies. [Core browser results](phase5c-core-browser-results.json) ? [Extended browser results](phase5c-browser-results.json)

Axe reported **zero violations across 19 scans**. These included 16 desktop and mobile route combinations, the open mobile menu, an expanded service brief, and Contact with validation errors. Axe marked six contrast checks incomplete. Two were on the homepage and four were on the decorative back-arrow glyph on project pages. All 16 sampled homepage contrast checks passed. [Axe results](phase5c-axe-results.json) ? [Rendered contrast](phase5c-photo-contrast.json)

## Homepage performance

Five cold-cache visits per export on the local static preview, using 390 ? 844 CSS px at DPR 1, 4? CPU throttle, 150 ms latency and 200,000 bytes/s down. The Phase 5B export was retested immediately before the implementation. Timing variance can occur across runs on this host.

| Export | LCP samples (ms) | Median LCP | Runs with recorded load shifts |
| --- | --- | ---: | ---: |
| Phase 5B retest | 4160, 1832, 1620, 1836, 1648 | 1832 ms | 0 of 5 |
| Phase 5C final | 1860, 1532, 1504, 1540, 1528 | 1532 ms | 0 of 5 |

The Phase 5C median was lower than both the same-session baseline and the previously recorded Phase 5B median of 1648 ms. Each Phase 5C mobile sample selected the 900 px hero WebP at high priority, and homepage CSS observed during the load fell from 45,876 bytes to 43,474 bytes. The route-specific internal stylesheet was absent from the homepage's initial HTML stylesheet links. These observations are local lab measurements. [Baseline](phase5c-before-performance.json) ? [Final load results](phase5c-after-performance.json) ? [Responsive image evidence](phase5c-responsive-hero.json)

## Manual review and remaining limits

Reviewed the archived and new page compositions, including the compact exhibition opening, both project crops, the directory and its visual briefs, the unshaded film poster, the studio reference caption, and the desktop and mobile enquiry layouts. Phase 5B and Phase 5C hero screenshot files have matching SHA-256 hashes at both desktop and mobile widths. The previous composition is also checked in the browser suite.

Testing used headless Chromium with emulated CSS viewports. Physical devices, mobile software keyboards, Safari, Firefox, screen readers, and field performance were outside this run. The browser visual contrast sampler covers selected homepage text and default states. It does not replace wider contrast and assistive-technology review. Lens measurements use forced ANGLE SwiftShader. The film collection still has no authorized playback asset, and studio facts and the verified WhatsApp recipient are still pending. Enquiries were tested with synthetic data without opening WhatsApp. No deployment or indexing change was made.
