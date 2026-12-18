import type { CategoryId } from "./categories";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  category: CategoryId;
  note: string;
  hero: ProjectImage;
  introduction: string;
  story: readonly string[];
  gallery: readonly ProjectImage[];
  relatedSlugs: readonly string[];
  status: "demo-concept";
}

// Existing Phase 1 concepts only. These are mood studies, never client commissions.
export const projects: readonly Project[] = [
  {
    slug: "a-quiet-promise",
    title: "A quiet promise",
    category: "weddings",
    note: "Concept 01 · Stock photography",
    status: "demo-concept",
    hero: {
      src: "/images/wedding.jpg",
      alt: "Wedding couple releasing balloons beside a pool, shown as a stock mood reference.",
      caption: "Unsplash stock photograph · Illustrative wedding mood, not Kamadhenu work.",
    },
    introduction: "A study in celebration, togetherness and the small gestures that give a gathering its meaning.",
    story: [
      "This is an editorial concept built from stock photography, not the record of a studio commission. The title describes a visual direction rather than a real couple or event.",
      "The reference pairs a wide, communal celebration with a quieter detail in warm light. A future authorized studio story could explore that balance between the scale of a day and the feeling of being there.",
    ],
    gallery: [
      {
        src: "/images/hero.webp",
        alt: "Sunlight falling across a wedding bouquet held between a couple; stock photography.",
        caption: "Light & detail · Existing stock mood reference, reused from the homepage.",
      },
      {
        src: "/images/wedding.jpg",
        alt: "Guests gathered around a pool as a couple releases balloons; stock photography.",
        caption: "Togetherness · The hero reference revisited, not a second commissioned image.",
      },
    ],
    relatedSlugs: ["where-we-begin"],
  },
  {
    slug: "where-we-begin",
    title: "Where we begin",
    category: "pre-wedding",
    note: "Concept 02 · Stock photography",
    status: "demo-concept",
    hero: {
      src: "/images/couple.jpg",
      alt: "Couple walking hand in hand over sunlit hills, shown as a stock mood reference.",
      caption: "Unsplash stock photograph · Pre-wedding mood direction, not Kamadhenu work.",
    },
    introduction: "An open landscape. Unhurried light. A visual direction centred on the space between two people.",
    story: [
      "This pre-wedding mood study reuses the stock reference introduced in Phase 1. The people, setting and occasion are not represented as a Kamadhenu shoot.",
      "The creative direction is deliberately quiet: allow the landscape to breathe, leave room for movement and follow natural light. The supporting detail is another stock reference, not an image from the same session.",
    ],
    gallery: [
      {
        src: "/images/couple.jpg",
        alt: "A couple seen from behind walking towards distant hills in evening light; stock photography.",
        caption: "Room to breathe · The hero reference revisited.",
      },
      {
        src: "/images/hero.webp",
        alt: "Warm backlight on a bouquet and wedding attire; a separate stock reference.",
        caption: "A study in light · Separate stock image, not part of the same shoot.",
      },
    ],
    relatedSlugs: ["a-quiet-promise"],
  },
];

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function relatedProjects(project: Project): readonly Project[] {
  return project.relatedSlugs.flatMap((slug) => {
    const related = findProject(slug);
    return related && related.slug !== project.slug ? [related] : [];
  });
}
