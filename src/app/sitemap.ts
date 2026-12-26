import type { MetadataRoute } from "next";
import { getAllBrandSlugs } from "@/data/brands";
import { getAllRegionSlugs } from "@/data/regions";

export const dynamic = "force-static";

const SITE_URL = "https://xxxxlsize2027.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/disclaimer`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...getAllRegionSlugs().map((slug) => ({
      url: `${SITE_URL}/region/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...getAllBrandSlugs().map((slug) => ({
      url: `${SITE_URL}/brand/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
