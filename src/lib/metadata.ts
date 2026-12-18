import type { Metadata } from "next";
import { metadataOrigin, siteOrigin } from "@/data/site";

export function pageMetadata(title: string, description: string, path: string, image = "/images/hero.webp"): Metadata {
  const fullTitle = title + " | Kamadhenu Photography Studio — Demo";
  return {
    title: fullTitle,
    description,
    alternates: siteOrigin() ? { canonical: path } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      url: new URL(path, metadataOrigin),
      images: [{
        url: new URL(image, metadataOrigin),
        alt: "Unsplash stock mood reference for the Kamadhenu design demo; not studio work.",
      }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [new URL(image, metadataOrigin).toString()] },
  };
}
