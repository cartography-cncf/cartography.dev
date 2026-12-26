import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { useCases } from "@/lib/use-cases";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/integrations",
    "/use-cases",
    ...useCases.map(({ slug }) => `/use-cases/${slug}`),
    "/blog",
    "/community",
    "/commercial-support",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
  }));

  const posts = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00Z`),
  }));

  return [...routes, ...posts];
}
