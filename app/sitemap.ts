import type { MetadataRoute } from "next";
import { BRANDS } from "@/lib/sizing";
import { getCanonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/checker", priority: 0.95, changeFrequency: "weekly" },
    { path: "/size-chart", priority: 0.9, changeFrequency: "weekly" },
    { path: "/profile", priority: 0.9, changeFrequency: "monthly" },
    { path: "/brands", priority: 0.85, changeFrequency: "monthly" },
    { path: "/dashboard", priority: 0.75, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" },
  ];

  const brandRoutes: MetadataRoute.Sitemap = BRANDS.map((brand) => ({
    url: getCanonicalUrl(`/size-chart/${brand.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: getCanonicalUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...brandRoutes,
  ];
}
