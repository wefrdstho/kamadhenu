import { categories, type CategoryId } from "./categories";

export interface ServiceContent {
  id: CategoryId;
  title: string;
  description: string;
  discussionPoints: readonly string[];
  featured: boolean;
}

// Proposed copy and discussion prompts only; none are promised package inclusions.
const details: Record<CategoryId, { description: string; points: readonly string[] }> = {
    "pre-wedding": {
      description: "A personal visual chapter before the celebration. An editable direction for natural light, meaningful places and time to be yourselves.",
      points: ["Creative mood and location ideas", "Timing, wardrobe and comfort preferences", "Image selection and delivery expectations"],
    },
    cinematic: {
      description: "A moving-image approach to rhythm, atmosphere and connection. The final film format, sound, permissions and delivery would be discussed before any commitment.",
      points: ["Story and visual treatment", "Film length, sound and caption requirements", "Permissions, coverage and delivery scope"],
    },
    weddings: {
      description: "A proposed documentary-led approach to the gestures and gatherings that make a wedding personal. Coverage must be agreed with the studio.",
      points: ["Ceremonies and moments to prioritise", "Schedule, locations and access", "Coverage and delivery requirements"],
    },
    engagement: {
      description: "An editable direction for an intimate milestone, shaped around the people and setting involved.",
      points: ["Setting and preferred atmosphere", "Key moments and guest considerations"],
    },
    portraits: {
      description: "Character-led portraits, with a creative brief that considers expression, light and intended use.",
      points: ["Individual or group brief", "Wardrobe, setting and image usage"],
    },
    fashion: {
      description: "An editorial starting point for a visual collaboration. Styling, production roles and usage rights need an agreed brief.",
      points: ["Mood references and styling", "Production roles and licensing"],
    },
    maternity: {
      description: "A considered starting point for documenting this personal chapter, with comfort and preferences guiding the discussion.",
      points: ["Comfort, timing and privacy preferences", "Setting and participating family members"],
    },
    newborn: {
      description: "An enquiry category for a family’s earliest chapter. Suitability, handling, safety arrangements and availability must be verified directly.",
      points: ["Family preferences and timing", "Safety arrangements and suitability"],
    },
    events: {
      description: "A proposed record of the atmosphere, programme and people at a gathering, adapted to an agreed coverage brief.",
      points: ["Programme and priority moments", "Access and delivery timing"],
    },
    family: {
      description: "An editable direction for photographs that leave room for different personalities and natural connection.",
      points: ["Participants and accessibility needs", "Setting, timing and style preferences"],
    },
    products: {
      description: "A visual brief for objects and details, with scope shaped by materials, styling and intended channels.",
      points: ["Product list and styling requirements", "Backgrounds, formats and usage rights"],
    },
    corporate: {
      description: "An enquiry starting point for professional portraits or organisational imagery. No team size or production capability is assumed.",
      points: ["People, locations and schedule", "Brand guidelines and image usage"],
    },
    commercial: {
      description: "An editable category for commissioned brand imagery. Production, licensing and deliverables require a verified scope.",
      points: ["Campaign objectives and visual brief", "Production scope, permissions and licensing"],
    },
};

export const serviceContent: readonly ServiceContent[] = categories.map((category) => {
  return {
    id: category.id,
    title: category.label,
    description: details[category.id].description,
    discussionPoints: details[category.id].points,
    featured: category.id === "pre-wedding" || category.id === "cinematic",
  };
});

export const serviceGroups = [
  { title: "Celebrations", categories: ["weddings", "engagement", "events"] },
  { title: "People & families", categories: ["portraits", "family", "maternity", "newborn"] },
  { title: "Brands & editorial", categories: ["fashion", "products", "commercial", "corporate"] },
] as const satisfies readonly { title: string; categories: readonly CategoryId[] }[];
