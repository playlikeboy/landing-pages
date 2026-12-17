import type { MetadataRoute } from "next";
import { categories, getAllSlugs } from "@/data/apps";
import { getAllCompetitorSlugs } from "@/data/competitors";
import { getBlogPosts } from "@/lib/blog";

export const baseUrl = "https://midday.ai";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date().toISOString().split("T")[0];

  // Static routes
  const staticRoutes = [
    "",
    "/agents",
    "/assistant",
    "/about",
    "/bank-coverage",
    "/compare",
    "/computer",
    "/customers",
    "/download",
    "/file-storage",
    "/inbox",
    "/integrations",
    "/invoicing",
    "/mcp",
    "/mcp/chatgpt",
    "/mcp/claude",
    "/mcp/copilot",
    "/mcp/cursor",
    "/mcp/make",
    "/mcp/n8n",
    "/mcp/opencode",
    "/mcp/perplexity",
    "/mcp/raycast",
    "/mcp/zapier",
    "/pre-accounting",
    "/policy",
    "/sdks",
    "/story",
    "/support",
    "/terms",
    "/time-tracking",
    "/testimonials",
    "/transactions",
    "/updates",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
  }));

  // Blog/updates posts
  const blogPosts = getBlogPosts().map((post) => ({
    url: `${baseUrl}/updates/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  // Integration pages
  const allSlugs = getAllSlugs();
  const integrations = allSlugs.map((slug) => ({
    url: `${baseUrl}/integrations/${slug}`,
    lastModified,
  }));

  // Integration category pages
  const integrationCategories = categories
    .filter((c) => c.id !== "all")
    .map((c) => ({
      url: `${baseUrl}/integrations/category/${c.id}`,
      lastModified,
    }));

  // Comparison pages
  const comparisonPages = getAllCompetitorSlugs().map((slug) => ({
    url: `${baseUrl}/compare/${slug}`,
    lastModified,
  }));

  return [
    ...staticRoutes,
    ...blogPosts,
    ...integrations,
    ...integrationCategories,
    ...comparisonPages,
  ];
}
