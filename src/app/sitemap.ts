import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/config";
import { COUNTRY_PAGES } from "@/lib/country-pages";
import { TREATMENT_GUIDES } from "@/lib/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const pages = [
    "/",
    "/start",
    "/treatments",
    "/quote",
    "/consult",
    "/teleconsult",
    "/nri-parent-care",
    "/health-checkups",
    "/dental-eye-care",
    "/corporate-partnerships",
    "/partner",
    "/privacy",
  ];

  return [
    ...pages.map((path) => ({
      url: `${site}${path === "/" ? "" : path}`,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...COUNTRY_PAGES.map((country) => ({
      url: `${site}/countries/${country.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...TREATMENT_GUIDES.map((guide) => ({
      url: `${site}/treatments/${guide.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
