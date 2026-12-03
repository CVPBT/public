export const publicPaths = {
  home: { pt: "/", en: "/" },
  about: { pt: "/sobre", en: "/about" },
  platform: { pt: "/plataforma", en: "/platform" },
  contact: { pt: "/contacto", en: "/contact" },
  help: { pt: "/help", en: "/help" },
  privacy: { pt: "/legal/privacidade", en: "/legal/privacy" },
  terms: { pt: "/legal/termos", en: "/legal/terms" },
} as const;

export type PublicPathKey = keyof typeof publicPaths;

export function pathFor(key: PublicPathKey, locale: string): string {
  return locale === "en" ? publicPaths[key].en : publicPaths[key].pt;
}
