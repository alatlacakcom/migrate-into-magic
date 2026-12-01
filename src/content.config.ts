import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Blog posts: slug + language are derived from the file name (`*.mdx` => id, `*.en.mdx` => en).
// A custom generateId keeps the dotted `*.en` suffix intact; the default github-slugger id
// would strip the dot (`vietnam-top-tiktok.en` -> `vietnam-top-tiktoken`).
const blog = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: "./src/content/blog",
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
    excerpt: z.string().optional(),
    thumbnail: z.string().optional(),
    draft: z.boolean().optional(),
    locale: z.enum(["id", "en"]).optional(),
  }),
});

// Static pages living directly in src/content (index, about, contact, privacy-policy).
const pages = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content" }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    lastmod: z.coerce.date().optional(),
  }),
});

export const collections = { blog, pages };
