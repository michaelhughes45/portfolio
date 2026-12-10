import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProjects } from "@/lib/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...getAllProjects().map(({ slug }) => `/projects/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteConfig.siteUrl).href }));
}
