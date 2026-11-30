import { createFileRoute } from "@tanstack/react-router";
import BlogIndex from "@/components/blog-index";
import { pageHead } from "@/lib/seo";

const description =
  "Analisis data 100 akun dengan follower terbanyak di YouTube, TikTok, Instagram, dan X. Temukan tren dan strategi di balik popularitas mereka.";

export const Route = createFileRoute("/blog/")({
  head: () => pageHead({ title: "Blog - AlatLacak.com", description, path: "/blog" }),
  component: BlogIndex,
});
