export function siteRoutes(locale: string) {
  const pt = locale !== "en";

  return {
    about: pt ? "/sobre" : "/about",
    platform: pt ? "/plataforma" : "/platform",
    news: pt ? "/novidades" : "/news",
    contact: pt ? "/contacto" : "/contact",
    help: "/help",
    privacy: pt ? "/legal/privacidade" : "/legal/privacy",
    terms: pt ? "/legal/termos" : "/legal/terms",
  };
}
