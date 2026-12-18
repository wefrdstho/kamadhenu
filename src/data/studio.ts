export interface Service {
  number: string;
  title: string;
  detail: string;
}

export interface NavigationItem {
  label: string;
  href: `/${string}`;
}

export const studio = {
  name: "Kamadhenu",
  fullName: "Kamadhenu Photography Studio",
  tagline: "Stories beyond the frame.",
};

export const navigation: readonly NavigationItem[] = [
  { label: "Our Work", href: "/portfolio/" },
  { label: "Pre-Wedding", href: "/portfolio/where-we-begin/" },
  { label: "Films", href: "/films/" },
  { label: "Services", href: "/services/" },
  { label: "The Studio", href: "/about/" },
];

export const booking = { label: "Book a Shoot", href: "/contact/" } as const satisfies NavigationItem;

// Compact Phase 1 homepage copy. Detailed service briefs live in services.ts.
export const services: readonly Service[] = [
  { number: "01", title: "Pre-wedding", detail: "A little adventure. A story that is entirely yours." },
  { number: "02", title: "Weddings", detail: "The grand celebrations. The almost-missed moments." },
  { number: "03", title: "Cinematic films", detail: "The feeling of a day, held in moving images." },
];

export const additionalServices = [
  "Portraits", "Fashion", "Maternity", "Newborn", "Events",
  "Product", "Commercial", "Corporate", "Family", "Engagements",
] as const;
