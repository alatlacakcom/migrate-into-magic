import { useMemo, useState, type ReactNode } from "react";
import Fuse from "fuse.js";
import type { IFuseOptions } from "fuse.js";
import { ArrowUpRight, Calendar, Search, Tag, User, X } from "lucide-react";
import { cn, formatDateId } from "@/lib/utils";
import type { Post } from "@/lib/posts";

interface BlogSearchProps {
  posts: Post[];
  tags: string[];
}

const fuseOptions: IFuseOptions<Post> = {
  keys: [
    { name: "title", weight: 0.5 },
    { name: "excerpt", weight: 0.3 },
    { name: "tags", weight: 0.2 },
  ],
  minMatchCharLength: 2,
  threshold: 0.4,
  ignoreLocation: true,
};

function TagPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
        active
          ? "border-transparent bg-primary text-primary-foreground"
          : "border-border bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
      )}
    >
      <Tag className="h-3 w-3" aria-hidden="true" />
      {children}
    </button>
  );
}

function BlogCard({ post }: { post: Post }) {
  const postUrl = post.lang === "en" ? `/blog/${post.slug}/en` : `/blog/${post.slug}`;

  return (
    <a
      href={postUrl}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="aspect-video w-full shrink-0 overflow-hidden border-b border-border/60 bg-muted">
        <img
          src={post.thumb}
          alt={post.title}
          width="1200"
          height="675"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDateId(post.date)}
          </span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            {post.author}
          </span>
        </div>

        <h3 className="mt-4 text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
          <span className="decoration-primary/60 underline-offset-4 transition-colors group-hover:text-primary group-hover:underline">
            {post.title}
          </span>
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {post.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
            >
              <Tag className="h-3 w-3" aria-hidden="true" />
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 transition-colors group-hover:text-primary">
            Baca artikel
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function BlogSearch({ posts, tags }: BlogSearchProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const fuse = useMemo(() => new Fuse(posts, fuseOptions), [posts]);
  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 1;

  const results = useMemo(() => {
    const base = isSearching
      ? fuse.search(trimmedQuery).map((result) => result.item)
      : posts;
    return activeTag ? base.filter((post) => post.tags.includes(activeTag)) : base;
  }, [activeTag, fuse, isSearching, posts, trimmedQuery]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari artikel, topik, atau tag..."
            aria-label="Cari artikel"
            className="h-12 w-full rounded-full border border-input bg-background pr-11 pl-11 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <TagPill active={activeTag === null} onClick={() => setActiveTag(null)}>
            Semua
          </TagPill>
          {tags.map((tag) => (
            <TagPill
              key={tag}
              active={activeTag === tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            >
              {tag}
            </TagPill>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {isSearching ? "Ditemukan " : "Menampilkan "}
        <span className="font-semibold text-foreground">{results.length}</span> artikel
        {isSearching && <> untuk &ldquo;{trimmedQuery}&rdquo;</>}
        {activeTag && (
          <>
            {" "}
            di tag <span className="font-semibold text-foreground">{activeTag}</span>
          </>
        )}
      </p>

      {results.length > 0 ? (
        <div className="grid animate-fade-in gap-6 md:grid-cols-2 md:gap-8">
          {results.map((post) => (
            <BlogCard key={`${post.slug}-${post.lang}`} post={post} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed px-6 py-16 text-center">
          <h3 className="text-lg font-semibold">Tidak ada artikel yang cocok</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Coba kata kunci lain atau pilih tag yang berbeda.
          </p>
        </div>
      )}
    </div>
  );
}
