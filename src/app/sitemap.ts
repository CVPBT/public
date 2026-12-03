import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { absoluteUrl, localizedPath } from "@/lib/seo";
import { siteRoutes } from "@/lib/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: absoluteUrl(localizedPath(locale)),
      changeFrequency: "weekly",
      priority: 1,
    });

    const routes = siteRoutes(locale);
    const publicPaths = [
      routes.about,
      routes.platform,
      routes.news,
      routes.contact,
      routes.help,
      routes.privacy,
      routes.terms,
    ];

    for (const path of publicPaths) {
      entries.push({
        url: absoluteUrl(localizedPath(locale, path)),
        changeFrequency: "monthly",
        priority: path === routes.about || path === routes.platform ? 0.7 : 0.5,
      });
    }
  }

  return entries;
}
