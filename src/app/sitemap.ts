import type { MetadataRoute } from "next";
import { getAllBrandSlugs } from "@/data/brands";
import { getAllRegionSlugs } from "@/data/regions";

export const dynamic = "force-static";

const SITE_URL = "https://xxxxlsize2027.com";
const LAST_MODIFIED = "2026-12-27";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/disclaimer`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...getAllRegionSlugs().map((slug) => ({
      url: `${SITE_URL}/region/${slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...getAllBrandSlugs().map((slug) => ({
      url: `${SITE_URL}/brand/${slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
