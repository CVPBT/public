import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/*/account",
        "/*/admin",
        "/*/app",
        "/*/companies",
        "/*/company",
        "/*/forgot-password",
        "/*/market",
        "/*/matches",
        "/*/needs",
        "/*/offers",
        "/*/onboarding",
        "/*/reset-password",
        "/*/sign-in",
        "/*/sign-up",
        "/*/team",
      ],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
