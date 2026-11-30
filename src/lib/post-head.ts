import { SITE_URL } from "@/lib/site";
import type { Post } from "@/lib/posts";
import { pageHead } from "@/lib/seo";

export function postHead(post: Post | undefined, locale: "id" | "en") {
  if (!post) return { meta: [{ title: "Post Not Found" }] };
  const idUrl = `${SITE_URL}/blog/${post.slug}`;
  const enUrl = `${idUrl}/en`;
  const path = `/blog/${post.slug}${locale === "en" ? "/en" : ""}`;
  const image = post.thumbnail ? (post.thumbnail.startsWith("http") ? post.thumbnail : `${SITE_URL}${post.thumbnail}`) : undefined;
  const head = pageHead({ title: post.title, description: post.excerpt, path, type: "article", ...(image ? { image } : {}) });
  head.meta.push({ property: "article:published_time", content: post.date });
  head.links.push(
    { rel: "alternate", hrefLang: "id", href: idUrl } as never,
    { rel: "alternate", hrefLang: "en", href: enUrl } as never,
    { rel: "alternate", hrefLang: "x-default", href: idUrl } as never,
  );
  return head;
}
