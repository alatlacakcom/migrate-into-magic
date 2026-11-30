import { createFileRoute, notFound } from "@tanstack/react-router";
import BlogPost from "@/components/blog-post";
import { getPostBySlug, loadPostBody } from "@/lib/posts";
import { postHead } from "@/lib/post-head";

export const Route = createFileRoute("/blog/$slug/")({
  loader: async ({ params }) => {
    const post = getPostBySlug(params.slug, "id");
    if (!post) throw notFound();
    await loadPostBody(post.path);
    return { post };
  },
  head: ({ loaderData }) => postHead(loaderData?.post, "id"),
  component: () => {
    const { slug } = Route.useParams();
    return <BlogPost slug={slug} locale="id" />;
  },
});
