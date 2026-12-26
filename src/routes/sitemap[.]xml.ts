import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

import { getPublicArticles, mergeContent } from "@/content/defaults";
import { RETIRED_INSIGHT_SLUGS } from "@/data/insights";
import { getSiteContentRows } from "@/lib/site-content.functions";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL;

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        // Use the same CMS-aware article list as the article route, including new publications.
        const rows = await getSiteContentRows().catch(() => ({}));
        const articleSlugs = [...new Set(getPublicArticles(mergeContent(rows)).map((a) => a.slug))]
          .filter((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && !(slug in RETIRED_INSIGHT_SLUGS));
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/services/investment-assessment", changefreq: "monthly", priority: "0.9" },
          { path: "/services/technical-specification", changefreq: "monthly", priority: "0.9" },
          { path: "/services/product-audit", changefreq: "monthly", priority: "0.8" },
          { path: "/services/independent-control", changefreq: "monthly", priority: "0.8" },
          { path: "/services/ai-product-review", changefreq: "monthly", priority: "0.8" },
          { path: "/services/dispute-expertise", changefreq: "monthly", priority: "0.8" },
          { path: "/services/legal-support", changefreq: "monthly", priority: "0.8" },
          { path: "/services/legal-partners", changefreq: "monthly", priority: "0.8" },
          { path: "/services/engineering-efficiency", changefreq: "monthly", priority: "0.8" },
          { path: "/services/technology-commercialization", changefreq: "monthly", priority: "0.8" },
          { path: "/services/decision-sprint", changefreq: "monthly", priority: "0.8" },

          { path: "/insights", changefreq: "weekly", priority: "0.7" },
          ...articleSlugs.map((slug) => ({
            path: `/insights/${slug}`,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
          { path: "/consent", changefreq: "yearly", priority: "0.3" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
