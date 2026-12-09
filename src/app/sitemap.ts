import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { type PublicPathKey, pathFor } from "@/lib/public-paths";
import { absoluteUrl, localizedPath } from "@/lib/seo";

const PUBLIC_PATH_KEYS: PublicPathKey[] = ["home", "privacy", "terms"];

const PRIORITY: Record<PublicPathKey, number> = {
  home: 1,
  privacy: 0.3,
  terms: 0.3,
};

const CHANGE_FREQUENCY: Record<
  PublicPathKey,
  MetadataRoute.Sitemap[number]["changeFrequency"]
> = {
  home: "weekly",
  privacy: "yearly",
  terms: "yearly",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const pathKey of PUBLIC_PATH_KEYS) {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [
        locale,
        absoluteUrl(localizedPath(locale, pathFor(pathKey, locale))),
      ]),
    ) as Record<string, string>;
    languages["x-default"] = absoluteUrl(
      localizedPath(
        routing.defaultLocale,
        pathFor(pathKey, routing.defaultLocale),
      ),
    );

    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(localizedPath(locale, pathFor(pathKey, locale))),
        lastModified: new Date(),
        changeFrequency: CHANGE_FREQUENCY[pathKey],
        priority: PRIORITY[pathKey],
        alternates: { languages },
      });
    }
  }

  return entries;
}
