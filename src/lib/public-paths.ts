export const publicPaths = {
  home: { pt: "/", en: "/" },
  contact: { pt: "/contacto", en: "/contact" },
  privacy: { pt: "/legal/privacidade", en: "/legal/privacy" },
  terms: { pt: "/legal/termos", en: "/legal/terms" },
} as const;

export type PublicPathKey = keyof typeof publicPaths;

export function pathFor(key: PublicPathKey, locale: string): string {
  return locale === "en" ? publicPaths[key].en : publicPaths[key].pt;
}
