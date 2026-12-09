import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

const DEFAULT_APP_URL = "https://app.capcapacity.tech";

// Cada locale tem um slug canónico. Os slugs do outro locale continuam a
// existir como ficheiros, mas são redirecionados para evitar conteúdo duplicado.
const CANONICAL_SLUGS: Record<string, Record<string, string>> = {
  pt: {
    "/legal/privacy": "/legal/privacidade",
    "/legal/terms": "/legal/termos",
  },
  en: {
    "/legal/privacidade": "/legal/privacy",
    "/legal/termos": "/legal/terms",
  },
};

// A página de contacto foi removida; os URLs antigos passam a apontar para a
// secção de contacto da homepage.
const REMOVED_CONTACT_SLUGS = new Set(["/contact", "/contacto"]);

// These paths belong to the authenticated product. The public deployment must
// never render them; it forwards them to the app domain, preserving locale,
// path and query string.
const APP_SEGMENTS = [
  "app",
  "account",
  "onboarding",
  "team",
  "company",
  "companies",
  "market",
  "offers",
  "needs",
  "accept-invitation",
  "admin",
  "matches",
  "sign-in",
  "sign-up",
  "forgot-password",
  "reset-password",
] as const;

function getLocaleFromPathname(pathname: string): string | null {
  for (const locale of routing.locales) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return null;
}

function getSegmentAfterLocale(pathname: string, locale: string): string {
  return pathname.replace(`/${locale}`, "") || "/";
}

function isAppPath(segment: string): boolean {
  return APP_SEGMENTS.some(
    (item) => segment === `/${item}` || segment.startsWith(`/${item}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = getLocaleFromPathname(pathname);

  if (locale) {
    const segment = getSegmentAfterLocale(pathname, locale);
    const normalizedSegment = segment.replace(/\/$/, "");

    if (REMOVED_CONTACT_SLUGS.has(normalizedSegment)) {
      const target = request.nextUrl.clone();
      target.pathname = `/${locale}`;
      target.hash = "contact";

      return NextResponse.redirect(target, 308);
    }

    const canonicalSegment = CANONICAL_SLUGS[locale]?.[normalizedSegment];

    if (canonicalSegment) {
      const target = request.nextUrl.clone();
      target.pathname = `/${locale}${canonicalSegment}`;

      return NextResponse.redirect(target, 308);
    }

    if (isAppPath(segment)) {
      const appBase = (
        process.env.NEXT_PUBLIC_APP_URL ?? DEFAULT_APP_URL
      ).replace(/\/+$/, "");
      const target = new URL(
        `/${locale}${segment}${request.nextUrl.search}`,
        appBase,
      );

      return NextResponse.redirect(target, 308);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
