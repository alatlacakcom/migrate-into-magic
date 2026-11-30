import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export type Locale = "id" | "en";

export interface Post {
  slug: string;
  lang: Locale;
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  words: number;
  path: string;
  preserveSlug?: boolean;
  thumbnail?: string;
  draft?: boolean;
}

type MdxModule = { default: ComponentType<{ components?: Record<string, unknown> }> };

// Frontmatter is bundled eagerly (small); post bodies load on demand.
const frontmatters = import.meta.glob<Record<string, unknown>>("/src/content/blog/*.mdx", {
  eager: true,
  import: "frontmatter",
});
const bodies = import.meta.glob<MdxModule>("/src/content/blog/*.mdx");

function toDateString(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v ?? "");
}

const PAGINATED = ["daftar-top-tiktok", "daftar-top-youtube", "daftar-top-youtuber", "daftar-top-instagram"];

const allPosts: Post[] = Object.entries(frontmatters).map(([path, data]) => {
  const fileName = path.split("/").pop() as string;
  const m = fileName.match(/\.(id|en)\.mdx$/);
  const slug = m ? fileName.replace(/\.(id|en)\.mdx$/, "") : fileName.replace(/\.mdx$/, "");
  const lang = (m ? m[1] : "id") as Locale;
  const d = data ?? {};
  return {
    slug,
    lang,
    path,
    title: String(d.title ?? slug),
    date: toDateString(d.date),
    author: String(d.author ?? ""),
    tags: Array.isArray(d.tags) ? (d.tags as unknown[]).map(String) : [],
    excerpt: String(d.excerpt ?? ""),
    words: Number(d.__words ?? 0),
    thumbnail: d.thumbnail ? String(d.thumbnail) : undefined,
    draft: d.draft === true,
    preserveSlug: PAGINATED.includes(slug),
  } as Post;
});

export function getAllPosts(locale?: Locale): Post[] {
  return allPosts
    .filter((p) => !p.draft)
    .filter((p) => (locale ? p.lang === locale : true))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string, locale: Locale = "id"): Post | null {
  const base = slug.split("?")[0];
  const candidates = [`${base}.${locale}.mdx`, ...(locale === "id" ? [`${base}.mdx`] : [])];
  for (const name of candidates) {
    const post = allPosts.find((p) => p.path.endsWith(`/${name}`));
    if (post) return post.draft ? null : post;
  }
  return null;
}

export function getPostLocales(slug: string): Locale[] {
  const out: Locale[] = [];
  if (getPostBySlug(slug, "id")) out.push("id");
  if (getPostBySlug(slug, "en")) out.push("en");
  return out;
}

export function getPostsByTag(tag: string, locale?: Locale): Post[] {
  return getAllPosts(locale).filter((p) => p.tags.includes(tag));
}

export function getAllTags(locale?: Locale): string[] {
  return [...new Set(getAllPosts(locale).flatMap((p) => p.tags))].sort();
}

const lazyCache = new Map<string, LazyExoticComponent<MdxModule["default"]>>();

export function loadPostBody(path: string) {
  return bodies[path]?.();
}

export function getPostBody(path: string) {
  let c = lazyCache.get(path);
  if (!c) {
    const loader = bodies[path];
    if (!loader) return null;
    c = lazy(loader);
    lazyCache.set(path, c);
  }
  return c;
}
