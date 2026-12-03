import { pathFor } from "@/lib/public-paths";

export function siteRoutes(locale: string) {
  return {
    contact: pathFor("contact", locale),
    privacy: pathFor("privacy", locale),
    terms: pathFor("terms", locale),
  };
}
