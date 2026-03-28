import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://codeverse.kr";

  const staticPages = [
    "",
    "/dashboard",
    "/tracks",
    "/challenges",
    "/playground",
    "/projects",
    "/leaderboard",
    "/rpg",
  ];

  const trackSlugs = [
    "html-css",
    "javascript",
    "python",
    "react",
    "algorithms",
  ];
  const projectIds = ["1", "2", "3", "4", "5", "6"];

  return [
    ...staticPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...trackSlugs.map((slug) => ({
      url: `${baseUrl}/tracks/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...projectIds.map((id) => ({
      url: `${baseUrl}/projects/${id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
