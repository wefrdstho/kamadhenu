import type { MetadataRoute } from "next";
import { metadataOrigin } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" }, sitemap: new URL("/sitemap.xml", metadataOrigin).toString() };
}
