import type { ProjectImage } from "./projects";

interface FilmBase {
  id: string;
  title: string;
  description: string;
  poster: ProjectImage;
}

// An authorized video requires a real local source, rights note and captions.
export type Film = FilmBase & (
  | { status: "concept"; video?: never }
  | { status: "authorized"; video: { src: string; captions: string; transcript: string; rightsNote: string } }
);

export const films: readonly Film[] = [
  {
    id: "light-in-motion",
    title: "Light, held in motion.",
    description: "An illustrative treatment built around warm backlight, quiet details and an unhurried pace.",
    status: "concept",
    poster: {
      src: "/images/hero.webp",
      alt: "Sunlight on a wedding bouquet, used as a stock poster reference for a film concept.",
      caption: "Demo poster · Unsplash stock photograph.",
    },
  },
];
