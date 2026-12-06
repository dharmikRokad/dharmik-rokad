import type { MetadataRoute } from "next";
import { SITE_META } from "@/content/site";
import { PROJECTS } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_META.url;
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/resume`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const caseStudies: MetadataRoute.Sitemap = PROJECTS.filter(
    (p) => p.hasCaseStudy
  ).map((p) => ({
    url: `${base}/work/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...caseStudies];
}
