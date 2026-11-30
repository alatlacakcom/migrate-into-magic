import { createFileRoute } from "@tanstack/react-router";
import Home from "@/components/home";
import { getAllPosts } from "@/lib/posts";
import { getMdxBySlug, getPageMeta } from "@/lib/mdx";
import { pageHead } from "@/lib/seo";

const meta = getPageMeta("index");

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: meta?.title || "Jasa Lacak Nomor HP | Cari Lokasi HLR, All Operator | AlatLacak.com",
      description: meta?.description || "Lacak nomor HP semua operator. Cek lokasi HLR, kode area, dan provider dengan mudah.",
      path: "",
    }),
  component: Index,
});

function Index() {
  return <Home latestPosts={getAllPosts().slice(0, 3)} indexContent={getMdxBySlug("index")} />;
}
