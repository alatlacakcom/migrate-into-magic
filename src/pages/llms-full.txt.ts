import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getAllPosts } from "@/lib/content";
import { faq } from "@/components/faq";
import { serviceInfo } from "@/components/service-info";
import { SITE_URL } from "@/lib/site";

export const GET: APIRoute = async () => {
  const [pages, posts] = await Promise.all([getCollection("pages"), getAllPosts()]);
  const indexPage = pages.find((p) => p.id === "index");

  const serviceSection = serviceInfo
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");

  const faqSection = faq
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");

  const postsSection = posts
    .map((post) => {
      const base = `${SITE_URL}/blog/${post.slug}`;
      const url = post.lang === "en" ? `${base}/en` : base;
      return `### [${post.title}](${url})\n\n${post.excerpt}`;
    })
    .join("\n\n");

  const body = `# AlatLacak — Konten Lengkap

> Versi lengkap dari ${SITE_URL}/llms.txt — seluruh konten teks halaman utama, penjelasan layanan, FAQ, dan daftar artikel dalam satu file.

${indexPage?.body ?? ""}

## Penjelasan Layanan

${serviceSection}

## FAQ: Lacak Nomor, Cek Posisi, dan Nomor Penipu

${faqSection}

## Artikel

${postsSection}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
