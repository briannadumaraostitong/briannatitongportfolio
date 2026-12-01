import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

// Served at /sitemap.xml. It's a one-page site, so there's a single entry.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "monthly", priority: 1 }];
}
