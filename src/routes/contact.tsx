import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "@/components/layouts/page-layout";
import { getMdxBySlug, getPageMeta } from "@/lib/mdx";
import { pageHead } from "@/lib/seo";

const meta = getPageMeta("contact");

export const Route = createFileRoute("/contact")({
  head: () => pageHead({ title: meta?.title || "AlatLacak.com", description: meta?.description || "", path: "/contact" }),
  component: Page,
});

function Page() {
  const page = getMdxBySlug("contact");
  if (!page) return null;
  return <PageLayout title={page.title}>{page.content}</PageLayout>;
}
