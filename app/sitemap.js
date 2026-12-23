export default function sitemap() {
  return [];
}
import { getAllProjects } from "@/lib/projects";
import { getPublishedPosts } from "@/lib/posts";

export const revalidate = 3600;

export default async function sitemap() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
    "http://localhost:3000";

  const staticRoutes = ["", "/projects", "/blog", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  let projectRoutes = [];
  let postRoutes = [];

  try {
    const [projects, posts] = await Promise.all([
      getAllProjects(),
      getPublishedPosts(),
    ]);

    projectRoutes = projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: project.createdAt ? new Date(project.createdAt) : new Date(),
    }));

    postRoutes = posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
    }));
  } catch (error) {
    console.error("Sitemap dynamic lookup failed:", error);
  }

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}