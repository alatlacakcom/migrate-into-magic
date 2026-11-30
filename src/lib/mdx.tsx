import type { ComponentType } from "react";
import PhoneTable from "@/components/PhoneTable";
import PhoneTableFromJson from "@/components/mdx/PhoneTableFromJson";
import DataTableFromJson from "@/components/mdx/DataTableFromJson";
import TikTokTableFromJson from "@/components/mdx/TikTokTableFromJson";
import YouTubeTableFromJson from "@/components/mdx/YouTubeTableFromJson";
import InstagramTableFromJson from "@/components/mdx/InstagramTableFromJson";

export const mdxComponents = {
  PhoneTable,
  PhoneTableFromJson,
  DataTableFromJson,
  TikTokTableFromJson,
  YouTubeTableFromJson,
  InstagramTableFromJson,
};

type MdxModule = {
  default: ComponentType<{ components?: Record<string, unknown> }>;
  frontmatter?: Record<string, unknown>;
};

// Static pages (index, about, contact, privacy-policy) are small; bundle them eagerly.
const pages = import.meta.glob<MdxModule>("/src/content/*.mdx", { eager: true });

export interface PageContent {
  slug: string;
  title: string;
  description: string;
  content: React.ReactNode;
}

export function getPageMeta(slug: string): { title: string; description: string } | null {
  const mod = pages[`/src/content/${slug}.mdx`];
  if (!mod) return null;
  const fm = mod.frontmatter ?? {};
  return { title: String(fm.title ?? ""), description: String(fm.description ?? "") };
}

export function getMdxBySlug(slug: string): PageContent | null {
  const mod = pages[`/src/content/${slug}.mdx`];
  if (!mod) return null;
  const meta = getPageMeta(slug)!;
  const Body = mod.default;
  return { slug, ...meta, content: <Body components={mdxComponents} /> };
}
