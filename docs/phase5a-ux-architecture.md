# Phase 5A UX architecture

## Issues confirmed

The previous header used generic route labels and gave pre-wedding work no direct entry point. The mobile menu opened under the header, and its links shared the viewport with the page and fixed booking strip. The portfolio presented 13 categories, 11 of them empty, alongside two demo studies. Contact repeated enquiry guidance in a large introduction and a separate context panel before the form. The Services page still has several similarly structured sections. The homepage already places its photography ahead of the opt-in optical study.

## Sitemap and navigation

| Header item | Destination | Purpose |
| --- | --- | --- |
| Kamadhenu wordmark and emblem | `/` | Home and featured photography |
| Our Work | `/portfolio/` | Browse the two demo concepts |
| Pre-Wedding | `/portfolio/where-we-begin/` | Open the existing pre-wedding study directly |
| Films | `/films/` | Browse film concepts and their media availability |
| Services | `/services/` | Browse all proposed service categories |
| The Studio | `/about/` | Read the studio introduction |
| Book a Shoot | `/contact/` | Prepare and review an enquiry draft |

The wedding study remains at `/portfolio/a-quiet-promise/`, reachable through Our Work. The logo supplies the home link in both header modes. The footer uses the same route registry, including the direct specialty link. Project routes and the static sitemap continue to use the existing data.

## Header and responsive behavior

- At **1100px and up**, the approved SVG lockup leads a single-row header. Five text links sit between the brand and the outlined booking action. An underline and brighter text identify the current section. On Contact the booking action carries the current-page state.
- From **560px to 1099px**, the logo, Menu, and in-flow booking link share a row. Below **560px**, booking takes a second row so the brand and Menu keep their target sizes. The 1100px transition is based on the space needed by the complete desktop label set.
- On mobile and tablet, the booking action occupies its own space in the document flow and scrolls with the header. The Contact page omits that shortcut, and the open menu retains its complete sitemap. The footer and dialog account for available safe-area insets. The fixed bar and its compensating scroll padding were removed.
- The full-screen mobile menu uses the site canvas, approved brand, large text links, and a distinct booking action. It scrolls internally on short viewports. Entry transitions use a short stagger and are disabled with reduced motion.

## Active state and accessibility

Exact destinations receive `aria-current="page"`. Our Work receives `aria-current="location"` on a project without its own primary link. The direct pre-wedding destination takes precedence on its study, giving each navigation set a single current item.

The Menu button opens a named native modal dialog. Close receives initial focus. The modal makes the underlying document inert and locks background scrolling. Close and Escape return focus to Menu. Selecting a link or traversing history closes the dialog. At the desktop breakpoint it closes and focuses the visible home link. Real links support normal browser navigation, and existing visible focus outlines and reduced-motion rules apply throughout. Header actions, menu links, and portfolio filters have at least 44px targets.

## CTA hierarchy

- **Book a Shoot** opens the enquiry flow. Context-specific service links can identify and preselect a shoot type. **Review enquiry draft** and **Open WhatsApp draft** name separate actions at their respective steps.
- **Explore Our Work** opens the portfolio. **Explore Pre-Wedding** opens the featured study.
- **Explore Films** opens the film concept collection. The current posters have no playable video, and the existing disclosure stays with the action.

## Portfolio and contact

The filters are derived from the shared category registry and published demo-project data. The initial All view presents both studies, and only Pre-Wedding and Weddings have dedicated buttons. Native toggle buttons expose their selected state and announce the updated demo count. Both concepts appear in the initial HTML, with a JavaScript fallback note for filtering. The complete service catalogue remains on Services.

Contact presents a short introduction followed by the existing form in one column. The form still explains the missing verified number and retains the review, invalidation, and handoff controls. The site-wide demo disclosure remains visible, and the portfolio intro and project cards identify the imagery as demo material.
