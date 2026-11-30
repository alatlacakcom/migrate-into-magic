import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "@/components/layouts/page-layout";
import { getMdxBySlug, getPageMeta } from "@/lib/mdx";
import { pageHead } from "@/lib/seo";

const meta = getPageMeta("privacy-policy");

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead({ title: meta?.title || "AlatLacak.com", description: meta?.description || "", path: "/privacy-policy" }),
  component: Page,
});

function Page() {
  const page = getMdxBySlug("privacy-policy");
  if (!page) return null;
  return <PageLayout title={page.title}>{page.content}</PageLayout>;
}
