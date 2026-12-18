
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://www.dellve.in/sitemap.xml",
    host: "https://www.dellve.in",
  };
}
