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
  preserveSlug?: boolean;
  /** Optional manual override from frontmatter (used for both thumbnail & OG). */
  thumbnail?: string;
  /** WebP thumbnail shown in the UI (`/thumb/<slug>-<lang>.webp`). */
  thumb: string;
  /** PNG social image used in meta tags (`/og/<slug>-<lang>.png`). */
  ogImage: string;
  draft?: boolean;
}
