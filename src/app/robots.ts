import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const CRAWL_RULE = {
  allow: "/",
  disallow: ["/api/", "/_next/"],
};

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        ...CRAWL_RULE,
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
        ],
        ...CRAWL_RULE,
      },
    ],
    sitemap: "https://xxxxlsize2027.com/sitemap.xml",
    host: "https://xxxxlsize2027.com",
  };
}
