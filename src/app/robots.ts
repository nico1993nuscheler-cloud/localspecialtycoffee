import type { MetadataRoute } from "next";

// AI *training* crawlers and low-value scrapers. They re-crawl all ~840 pages
// repeatedly and each hit counts toward the Vercel edge-request cap (Firewall
// blocks still count on Hobby — only a robots.txt opt-out stops the request).
// Deliberately NOT blocked: Googlebot, Bingbot, and AI search/assistant agents
// (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot),
// since those send visitors / citations. SemrushBot + AhrefsBot stay allowed
// for SEO tooling.
const BLOCKED_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "meta-externalagent",
  "Meta-ExternalAgent",
  "FacebookBot",
  "Amazonbot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "Diffbot",
  "ImagesiftBot",
  "Omgilibot",
  "Timpibot",
  "PetalBot",
  "MJ12bot",
  "DotBot",
  "DataForSeoBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: BLOCKED_BOTS, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: "https://www.localspecialtycoffee.com/sitemap.xml",
  };
}
