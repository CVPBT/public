import { pathFor } from "@/lib/public-paths";

export function siteRoutes(locale: string) {
  return {
    privacy: pathFor("privacy", locale),
    terms: pathFor("terms", locale),
  };
}
