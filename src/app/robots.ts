import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  const site = getSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/portal", "/portal/", "/sign-in", "/sign-up", "/api/", "/quote/received", "/partner/received", "/consult/received"],
    },
    sitemap: `${site}/sitemap.xml`,
  };
}
