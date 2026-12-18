import type { MetadataRoute } from "next";
import { metadataOrigin } from "@/data/site";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/portfolio/", "/films/", "/services/", "/about/", "/contact/",
    ...projects.map((project) => `/portfolio/${project.slug}/`),
  ].map((path) => ({ url: new URL(path, metadataOrigin).toString() }));
}
