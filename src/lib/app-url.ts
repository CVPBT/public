const DEFAULT_APP_URL = "https://app.capcapacity.tech";

/**
 * Base URL of the authenticated product. Public marketing pages use this for
 * every CTA that must leave the public site.
 */
export function appUrl(path = ""): string {
  const base = (process.env.NEXT_PUBLIC_APP_URL ?? DEFAULT_APP_URL).replace(
    /\/+$/,
    "",
  );
  const normalized = path ? (path.startsWith("/") ? path : `/${path}`) : "";

  return `${base}${normalized}`;
}
