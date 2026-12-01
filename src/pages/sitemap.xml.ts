import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getAllPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// `sourceId` maps a static page to its file id in the `pages` collection so the
// optional `lastmod` frontmatter can be surfaced in the sitemap.
const staticPages: {
  path: string;
  sourceId?: string;
  changefreq: string;
  priority: string;
}[] = [
  { path: "", sourceId: "index", changefreq: "weekly", priority: "1.0" },
  { path: "/blog", changefreq: "daily", priority: "0.8" },
  { path: "/about", sourceId: "about", changefreq: "monthly", priority: "0.5" },
  { path: "/contact", sourceId: "contact", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy-policy", sourceId: "privacy-policy", changefreq: "yearly", priority: "0.3" },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = async () => {
  const [pages, posts] = await Promise.all([getCollection("pages"), getAllPosts()]);

  const lastmodById = new Map(
    pages.map((page) => [
      page.id,
      page.data.lastmod ? page.data.lastmod.toISOString().slice(0, 10) : "",
    ]),
  );

  const staticUrls = staticPages.map((page) => {
    const lastmod = page.sourceId ? lastmodById.get(page.sourceId) : "";
    const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
    return `  <url>
    <loc>${escapeXml(`${SITE_URL}${page.path}`)}</loc>${lastmodTag}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  });

  // Group locales per slug so bilingual posts can emit hreflang alternates.
  const localesBySlug = new Map<string, Set<string>>();
  for (const post of posts) {
    const set = localesBySlug.get(post.slug) ?? new Set<string>();
    set.add(post.lang);
    localesBySlug.set(post.slug, set);
  }

  const postUrls = posts.map((post) => {
    const base = `${SITE_URL}/blog/${post.slug}`;
    const loc = post.lang === "en" ? `${base}/en` : base;
    const locales = localesBySlug.get(post.slug) ?? new Set([post.lang]);

    let alternates = "";
    if (locales.size > 1) {
      const links = [...locales].map((lang) => {
        const href = lang === "en" ? `${base}/en` : base;
        return `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(href)}" />`;
      });
      const xDefault = locales.has("id") ? base : `${base}/en`;
      links.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xDefault)}" />`,
      );
      alternates = `\n${links.join("\n")}`;
    }

    return `  <url>
    <loc>${escapeXml(loc)}</loc>${alternates}
    <lastmod>${post.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...staticUrls, ...postUrls].join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
