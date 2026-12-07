import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/routes";
import { isProductionIndexable } from "@/lib/indexing";

export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!(await isProductionIndexable())) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: ["GPTBot", "ClaudeBot"], disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
