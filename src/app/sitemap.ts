import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/pecas`, lastModified: now, priority: 0.9 },
    { url: `${site.url}/aviso-legal`, lastModified: now, priority: 0.2 },
    { url: `${site.url}/politica-de-cookies`, lastModified: now, priority: 0.2 },
  ];
}
