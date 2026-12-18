
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.dellve.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/consulting", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/product-development", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/digital-solutions", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/marketing-growth", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/industrial-automation", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/aquaculture-automation", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/insights", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/careers", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
