import type { ProjectImage } from "./projects";

export const aboutContent = {
  introduction: {
    title: "A thoughtful eye. An honest story.",
    text: "The creative direction for Kamadhenu starts with listening, observing the light and giving people room to be themselves.",
    reference: {
      src: "/images/hero.webp",
      alt: "Warm light falling across a wedding bouquet.",
      caption: "Unsplash stock photograph · A lighting reference for the design demo.",
    } satisfies ProjectImage,
  },
  philosophy: [
    { title: "Begin by listening.", text: "Understand what a moment means to the people in it before deciding how to frame it." },
    { title: "Let the light lead.", text: "Consider natural light, atmosphere and timing as part of the story." },
    { title: "Make room for feeling.", text: "Balance considered composition with the unexpected gestures that make an image personal." },
  ],
  studioDetails: "The studio’s location, history, team profiles and behind-the-scenes photography are awaiting confirmation.",
};
