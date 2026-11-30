import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import Section from "@/components/section";
import { getPostBySlug, getAllPosts, getPostLocales, getPostBody, type Locale } from "@/lib/posts";
import { mdxComponents } from "@/lib/mdx";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, Tag, ArrowLeft, BookOpen, Type } from "lucide-react";
import Link from "@/shims/next-link";
import { Button } from "@/components/ui/button";
import DateFormatter from "@/components/date-formatter";
import { ArticleJsonLd } from "@/components/json-ld";

interface BlogPostProps {
  slug: string;
  locale: Locale;
}

export default function BlogPost({ slug, locale }: BlogPostProps) {
  const post = getPostBySlug(slug, locale);

  if (!post) return null;
  const Body = getPostBody(post.path);

  const availableLocales = getPostLocales(slug);
  const allPosts = getAllPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug && p.tags.some((t) => post.tags.includes(t)))
    .slice(0, 3);

  const postWithThumbnail = post as typeof post & { thumbnail?: string };
  const ogImageUrl = postWithThumbnail.thumbnail
    ? postWithThumbnail.thumbnail
    : `https://www.alatlacak.com/api/og?url=${encodeURIComponent(`/blog/${post.slug}${locale === 'en' ? '/en' : ''}`)}`;

  return (
    <>
      <ArticleJsonLd
        url={`https://www.alatlacak.com/blog/${post.slug}${locale === 'en' ? '/en' : ''}`}
        title={post.title}
        description={post.excerpt}
        publishedTime={post.date}
        authorName={post.author}
        images={[ogImageUrl]}
        keywords={post.tags}
      />
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Section>
          <div className="max-w-4xl mx-auto">
            <Button variant="ghost" asChild className="mb-6">
              <Link href={'/blog'}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {locale === 'en' ? 'Back to Blog' : 'Kembali ke Blog'}
              </Link>
            </Button>

            {availableLocales.length > 1 && (
              <div className="flex gap-2 mb-6">
                {availableLocales.map((loc) => (
                  <Link key={loc} href={`/blog/${slug}${loc === 'id' ? '' : `/en`}`}>
                    <Badge variant={locale === loc ? "default" : "secondary"} className="cursor-pointer">
                      {loc === 'id' ? '🇮🇩 ID' : '🇺🇸 EN'}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}

            <div className="mb-8">
              <h1 className="text-4xl xs:text-5xl sm:text-6xl font-bold tracking-tight mb-6">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <DateFormatter dateString={post.date} />
                </div>
                <span className="text-muted-foreground/40">•</span>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <span className="text-muted-foreground/40">•</span>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  <span>
                    {locale === 'en'
                      ? `${Math.ceil(post.words / 225)} min read`
                      : `${Math.ceil(post.words / 225)} menit baca`}
                  </span>
                </div>
                <span className="text-muted-foreground/40">•</span>
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4" />
                  <span>
                    {locale === 'en'
                      ? `${post.words.toLocaleString()} words`
                      : `${post.words.toLocaleString()} kata`}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>

              <p className="text-xl text-muted-foreground">{post.excerpt}</p>
            </div>

            <article className="singlePost prose prose-lg max-w-none dark:prose-invert [&_a]:text-blue-600 [&_a]:dark:text-blue-400 [&_a]:underline [&_a]:decoration-blue-600/30 [&_a]:dark:decoration-blue-400/30 [&_a]:underline-offset-2 [&_a]:hover:text-blue-700 [&_a]:dark:hover:text-blue-300 [&_a]:hover:decoration-blue-600/60 [&_a]:dark:hover:decoration-blue-400/60 [&_a]:transition-all [&_a]:duration-200">
              <Suspense fallback={<div className="h-40 animate-pulse rounded-lg bg-muted" />}>{Body && <Body components={mdxComponents} />}</Suspense>
            </article>

            {relatedPosts.length > 0 && (
              <div className="mt-16 border-t border-border pt-12">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2">{locale === 'en' ? 'Related posts' : 'Artikel Terkait'}</h2>
                  <p className="text-muted-foreground">{locale === 'en' ? 'Other posts you may like' : 'Baca artikel lain yang mungkin menarik untuk Anda'}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedPosts.map((rp) => (
                    <article key={`${rp.slug}-${rp.lang}`} className="group rounded-lg border border-border hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 overflow-hidden bg-card">
                      <div className="p-6">
                        <div className="flex items-center text-xs text-muted-foreground mb-3">
                          <Calendar className="h-3 w-3 mr-1" />
                          <DateFormatter dateString={rp.date} />
                          <span className="mx-2">•</span>
                          <User className="h-3 w-3 mr-1" />
                          <span>{rp.author}</span>
                        </div>

                        <h3 className="text-lg font-semibold mb-3 line-clamp-2 group-hover:text-blue-500 transition-colors">
                          <Link href={`/blog/${rp.slug}${rp.lang === 'en' ? '/en' : ''}`} className="hover:underline underline-offset-2 decoration-blue-500/70 transition-all duration-200">
                            {rp.title}
                          </Link>
                        </h3>

                        {rp.excerpt && (
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{rp.excerpt}</p>
                        )}

                        <div className="flex flex-wrap gap-1 mb-4">
                          {rp.tags.slice(0, 3).map((tag) => (
                            <Badge key={`${rp.slug}-${tag}`} variant="secondary" className="text-xs">
                              <Tag className="h-2 w-2 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <Link href={`/blog/${rp.slug}${rp.lang === 'en' ? '/en' : ''}`} className="inline-flex items-center text-blue-500 hover:text-blue-400 text-sm font-medium transition-colors">
                          {locale === 'en' ? 'Read more' : 'Baca selengkapnya'}
                          <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
