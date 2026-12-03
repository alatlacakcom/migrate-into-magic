import { existsSync } from "node:fs";
import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale, Post } from "@/lib/posts";

// Generated OG/thumbnail assets live in /public; posts without a generated
// file fall back to the default assets so cards and og:image never 404.
function assetOrDefault(path: string, fallback: string): string {
  return existsSync(`public${path}`) ? path : fallback;
}

function parseId(id: string): { slug: string; lang: Locale } {
  const m = id.match(/\.(id|en)$/);
  const slug = m ? id.replace(/\.(id|en)$/, "") : id;
  const lang = (m ? m[1] : "id") as Locale;
  return { slug, lang };
}

function toDateString(d: Date | undefined): string {
  return d ? d.toISOString().slice(0, 10) : "";
}

// Approximate word count of the raw MDX body (code fences and JSX tags ignored),
// used for the reading-time stat on the post page.
export function countWords(body: string | undefined): number {
  const text = (body ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[|#>*_`~\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text ? text.split(" ").filter(Boolean).length : 0;
}

export function toPost(entry: CollectionEntry<"blog">): Post {
  const { slug, lang } = parseId(entry.id);
  const generatedThumb = `/thumb/${slug}-${lang}.webp`;
  const generatedOg = `/og/${slug}-${lang}.png`;
  return {
    slug,
    lang,
    title: entry.data.title,
    date: toDateString(entry.data.date),
    author: entry.data.author ?? "",
    tags: entry.data.tags ?? [],
    excerpt: entry.data.excerpt ?? "",
    words: countWords(entry.body),
    thumbnail: entry.data.thumbnail,
    thumb: entry.data.thumbnail ?? assetOrDefault(generatedThumb, "/thumb/default.webp"),
    ogImage: entry.data.thumbnail ?? assetOrDefault(generatedOg, "/og/default.png"),
    draft: entry.data.draft === true,
  };
}

export async function getAllPosts(locale?: Locale): Promise<Post[]> {
  const entries = await getCollection("blog");
  return entries
    .filter((e) => e.data.draft !== true)
    .map(toPost)
    .filter((p) => (locale ? p.lang === locale : true))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostLocales(posts: Post[], slug: string): Locale[] {
  const out: Locale[] = [];
  if (posts.some((p) => p.slug === slug && p.lang === "id")) out.push("id");
  if (posts.some((p) => p.slug === slug && p.lang === "en")) out.push("en");
  return out;
}

export function getRelatedPosts(posts: Post[], post: Post, count = 3): Post[] {
  return posts
    .filter((p) => p.slug !== post.slug && p.tags.some((t) => post.tags.includes(t)))
    .slice(0, count);
}

export function getAllTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((p) => p.tags))].sort();
}

export function parseEntryId(id: string): { slug: string; lang: Locale } {
  return parseId(id);
}

// Mirrors the legacy getPostBySlug: drafts are treated as not found.
export async function getPostEntry(
  slug: string,
  locale: Locale,
): Promise<CollectionEntry<"blog"> | null> {
  const entries = await getCollection("blog");
  const entry = entries.find((e) => {
    const parsed = parseId(e.id);
    return parsed.slug === slug && parsed.lang === locale;
  });
  if (!entry || entry.data.draft === true) return null;
  return entry;
}

export async function getEntryLocales(slug: string): Promise<Locale[]> {
  const entries = await getCollection("blog");
  const out: Locale[] = [];
  const has = (lang: Locale) =>
    entries.some((e) => {
      const parsed = parseId(e.id);
      return parsed.slug === slug && parsed.lang === lang && e.data.draft !== true;
    });
  if (has("id")) out.push("id");
  if (has("en")) out.push("en");
  return out;
}
