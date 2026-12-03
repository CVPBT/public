import { pathFor } from "@/lib/public-paths";

export function siteRoutes(locale: string) {
  return {
    about: pathFor("about", locale),
    platform: pathFor("platform", locale),
    contact: pathFor("contact", locale),
    help: pathFor("help", locale),
    privacy: pathFor("privacy", locale),
    terms: pathFor("terms", locale),
  };
}
