import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "@/components/layouts/page-layout";
import { getMdxBySlug, getPageMeta } from "@/lib/mdx";
import { pageHead } from "@/lib/seo";

const meta = getPageMeta("about");

export const Route = createFileRoute("/about")({
  head: () => pageHead({ title: meta?.title || "AlatLacak.com", description: meta?.description || "", path: "/about" }),
  component: Page,
});

function Page() {
  const page = getMdxBySlug("about");
  if (!page) return null;
  return <PageLayout title={page.title}>{page.content}</PageLayout>;
}
