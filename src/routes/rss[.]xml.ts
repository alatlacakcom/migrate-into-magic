import { createFileRoute } from "@tanstack/react-router";
import { getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: () => {
        const items = getAllPosts()
          .map((post) => {
            const url = `${SITE_URL}/blog/${post.slug}${post.lang === "en" ? "/en" : ""}`;
            return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <description><![CDATA[${post.excerpt}]]></description>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <author><![CDATA[${post.author}]]></author>
      ${post.tags.map((t) => `<category><![CDATA[${t}]]></category>`).join("")}
    </item>`;
          })
          .join("");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[Blog Cek Nomor HLR - Alat Lacak]]></title>
    <description><![CDATA[Informasi lengkap seputar pengecekan nomor HLR, panduan penggunaan, dan artikel terkait tools tracking.]]></description>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
