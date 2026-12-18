# Demo assets

All photos below are local Unsplash stock mood references, not Kamadhenu work. The Unsplash license permits free copyright use, including commercial use: https://unsplash.com/license . No API, account, paid asset or image-host request is needed at runtime. This demo does not imply that depicted people endorse the studio.

| Local file | Original source | Usage |
| --- | --- | --- |
| public/images/hero.jpg | https://images.unsplash.com/photo-1519741497674-611481863552 | Sunlit wedding detail, hero and film poster |
| public/images/wedding.jpg | https://images.unsplash.com/photo-1511285560929-80b456fea0bc | Couple releasing balloons at a wedding, concept 01 |
| public/images/couple.jpg | https://images.unsplash.com/photo-1532712938310-34cb3982ef74 | Couple walking on hills, concept 02 |

Downloaded as JPEG, width 1800 for hero and 1000 for collection images, quality 85/82. Retain this source record with the demo. Photographer identities are not asserted where unverified. Before real commercial publication, replace these mood references with studio-authorized work and confirm applicable personality/property permissions.

## Replacement

Replace files or update image paths in src/data/projects.ts, src/data/films.ts and the hero/film components. Update accurate alt descriptions and focal positioning. Preserve reserved aspect ratios to prevent layout shift. Store appropriately compressed sizes rather than camera originals. Remove concept labels only after verified studio content replaces every associated asset and claim.

Fonts use system Georgia and Arial stacks; no font downloads or licenses are required. The original CSS lens placeholder is superseded in Phase 2B by an original procedural camera/lens study, not a branded or photorealistic model. No videos, audio, paid graphics or third-party logos are included.

Phase 2A reuses these same three stock references in project mood galleries and the film concept poster. Captions identify reused references; no new studio work or video is implied. About-page behind-the-scenes imagery is an explicit empty placeholder, not a stock image attributed to the team.

## Phase 2B geometry and dependencies

The camera housing, optical rings, machining instances, glass accents and aperture blades are authored procedurally in src/components/lens/camera-model.tsx. No external mesh, texture, HDR environment, camera-brand geometry, logo, font, audio or new photograph is introduced. The static fallback and story reveal reuse couple.jpg from the table above, labelled as a demo reference.

Direct software dependencies: Three.js 0.187.0 (MIT, local node_modules/three/LICENSE), React Three Fiber 9.8.2 (MIT as declared in its installed package.json), and @types/three 0.187.0 (MIT, local node_modules/@types/three/LICENSE). Sources: https://github.com/mrdoob/three.js , https://github.com/pmndrs/react-three-fiber , https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/three . No external 3D asset license or paid asset is needed. package-lock.json records transitive dependencies. Retain upstream software notices when redistributing bundles.
## Phase 3A ? Kamadhenu identity

`public/brand/kamadhenu-logo.png` is the user-supplied, owner-approved brand source (2752 ? 1536 RGBA PNG, 6,367,702 bytes). Approval to integrate is stated in the Phase 3A request; copyright ownership and any third-party elements have not been independently audited. It is not stock photography or an open-license graphic. No broader redistribution license is asserted.

Derived locally with the existing Sharp installation via `node scripts/prepare-brand.mjs`: `kamadhenu-navigation.webp` (624px wide, 19,358 bytes), `kamadhenu-emblem.webp` (1120px wide, 61,206 bytes), and `src/app/icon.png` (64 ? 64, contained full source on burgundy). No auto-trace, reconstruction, crop or generative edit. Preserve the original as the visual authority. Its textured background remains because removal could affect fine details. The original is retained locally and is not requested by page markup. No new dependencies, external asset service, font or license fee.


## Phase 3C ? original circular vector treatment

`public/brand/kamadhenu-emblem.svg` is an authored, simplified vector interpretation of the user-provided Kamadhenu reference, explicitly requested in Phase 3C. Crown/horns, right-facing cow profile, long ears, draped neck, integrated camera and lotus preserve the visual identity; fine ornament has been simplified. SVG contains paths/circles only, no embedded bitmap, background rectangle, corner diamond or external resource. The same vector is copied to `src/app/icon.svg` by `node scripts/prepare-brand.mjs`. No purchased graphics, icon library, paid tooling, generative image or new dependency.

The original PNG remains unchanged for reference and provenance, and is not loaded by the UI. The transitional raster-in-SVG wrapper from the interrupted crop request has been removed. BrandWordmark uses existing system Georgia/Arial and is a new typeset treatment, not a recreation of proprietary letter outlines. The user authorized this interpretation; approval of the original source does not establish separate final approval of this simplified version. No broader logo redistribution license or independent chain-of-title verification is asserted. Prior Phase 3A raster treatment notes describe historical assets, superseded here.


## Phase 3D ? polished full and small vectors

The approved Phase 3C vector is preserved verbatim at `docs/brand/phase3c-emblem.svg` for comparison. `public/brand/kamadhenu-emblem.svg` is its polished full variant (2,203 bytes); `public/brand/kamadhenu-emblem-small.svg` is the small-size derivative (1,195 bytes). Both retain `#D9B76F`, a transparent background and path/circle geometry only. No bitmap, background rectangle, external asset or paid/new dependency. The favicon copies the small variant via `node scripts/prepare-brand.mjs`. Existing source/rights notes still apply. No new owner-approval claim beyond the user's approved baseline and requested polish.


## Phase 4A reuse

No new image, video, font, logo or dependency. The large pre-wedding showcase reuses `couple.jpg` and existing project captions as an explicitly labelled stock mood study; the secondary row reuses `wedding.jpg`. Hero and film poster reuse `hero.jpg`. Existing Unsplash provenance and demo limitations apply. Camera remains procedural and the approved Phase 3D SVG variants are unchanged.


## Phase 4B delivery optimization

`public/images/hero.webp` (116,504 bytes, 1800 ? 1200) is a quality-90 WebP derivative of the unchanged `hero.jpg` (219,713 bytes). Reproduce with `node scripts/prepare-media.mjs`, using the existing Sharp installation. Used by the hero, concept film posters and reused project detail; same dimensions, alt text and CSS crops. No new photograph or license: original Unsplash attribution above still applies. The original JPEG remains for provenance; the delivery reduction is about 47%. The local preview now serves WebP with `image/webp` MIME type.

Temporary audit tooling: axe-core 4.14.1, MPL-2.0, downloaded with npm pack into ignored `.qa-tools/` solely for local browser injection. It is not an application dependency, not included in static output and not requested by visitors. Retain its LICENSE within the local package; do not upload QA tooling with the demo. Reproduction commands are in the Phase 4B verification report.


## Phase 4C responsive hero

`hero-900.webp` (900 ? 600, 41,198 bytes) is generated from the preserved `hero.jpg` using the same quality-90 WebP encoding. `hero.webp` (1800 ? 1200, 116,504 bytes) remains unchanged and remains the fallback/high-density/large-display source. `scripts/prepare-media.mjs` reproduces both. Original license/stock attribution applies; no new photograph or dependency. Only the homepage picture's responsive source selection changes; film/project references keep their original full-resolution delivery source. No new crop or color edit.
