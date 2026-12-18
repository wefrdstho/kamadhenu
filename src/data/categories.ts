export const categories = [
  { id: "pre-wedding", label: "Pre-Wedding" },
  { id: "cinematic", label: "Cinematic" },
  { id: "weddings", label: "Weddings" },
  { id: "engagement", label: "Engagement" },
  { id: "portraits", label: "Portraits" },
  { id: "fashion", label: "Fashion" },
  { id: "maternity", label: "Maternity" },
  { id: "newborn", label: "Newborn" },
  { id: "events", label: "Events" },
  { id: "family", label: "Family" },
  { id: "products", label: "Products" },
  { id: "corporate", label: "Corporate" },
  { id: "commercial", label: "Commercial" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export type PortfolioFilter = "all" | CategoryId;

export function categoryLabel(id: CategoryId): string {
  return categories.find((category) => category.id === id)!.label;
}
