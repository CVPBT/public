import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { type PublicPathKey, pathFor } from "@/lib/public-paths";

const DEFAULT_SITE_URL = "http://localhost:3001";

export const DEFAULT_OG_IMAGE = {
  url: "/images/cnc-machining.webp",
  width: 1600,
  height: 817,
  alt: "CapCapacity — capacidade industrial partilhada",
};

const OG_LOCALES: Record<string, string> = {
  pt: "pt_PT",
  en: "en_GB",
};

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(
    /\/+$/,
    "",
  );
}

export function absoluteUrl(path: string): string {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Caminho localizado, sem barra final (exceto a raiz do locale). */
export function localizedPath(locale: string, path = ""): string {
  const normalized = path === "/" ? "" : path;
  const suffix = normalized
    ? normalized.startsWith("/")
      ? normalized
      : `/${normalized}`
    : "";

  return `/${locale}${suffix}`;
}

export function localeAlternates(
  locale: string,
  pathKey: PublicPathKey,
): NonNullable<Metadata["alternates"]> {
  const languages = Object.fromEntries(
    routing.locales.map((item) => [
      item,
      absoluteUrl(localizedPath(item, pathFor(pathKey, item))),
    ]),
  );

  return {
    canonical: absoluteUrl(localizedPath(locale, pathFor(pathKey, locale))),
    languages: {
      ...languages,
      "x-default": absoluteUrl(
        localizedPath(
          routing.defaultLocale,
          pathFor(pathKey, routing.defaultLocale),
        ),
      ),
    },
  };
}

export function publicPageMetadata(args: {
  locale: string;
  pathKey: PublicPathKey;
  title: string;
  description: string;
  type?: "website" | "article";
}): Metadata {
  const { locale, pathKey, title, description, type = "website" } = args;
  const url = absoluteUrl(localizedPath(locale, pathFor(pathKey, locale)));

  return {
    title: title.includes("CapCapacity") ? title : `${title} · CapCapacity`,
    description,
    alternates: localeAlternates(locale, pathKey),
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: "CapCapacity",
      locale: OG_LOCALES[locale] ?? OG_LOCALES.pt,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
    robots: { index: true, follow: true },
  };
}
