import { createFileRoute, redirect } from "@tanstack/react-router";
import BlogPost from "@/components/blog-post";
import { getPostBySlug, loadPostBody } from "@/lib/posts";
import { postHead } from "@/lib/post-head";

export const Route = createFileRoute("/blog/$slug/en")({
  loader: async ({ params }) => {
    const post = getPostBySlug(params.slug, "en");
    // Fall back to the Indonesian version when no English file exists.
    if (!post) throw redirect({ to: "/blog/$slug", params: { slug: params.slug } });
    await loadPostBody(post.path);
    return { post };
  },
  head: ({ loaderData }) => postHead(loaderData?.post, "en"),
  component: () => {
    const { slug } = Route.useParams();
    return <BlogPost slug={slug} locale="en" />;
  },
});
