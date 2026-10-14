import type { MetadataRoute } from "next";
import { getAllProjects } from "@/data";
import { siteUrl } from "@/lib/siteMetadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/portfolio`, changeFrequency: "monthly", priority: 0.8 },
    ...getAllProjects("ko").map((project) => ({
      url: `${siteUrl}/portfolio/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
