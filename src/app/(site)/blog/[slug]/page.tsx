import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPublishedPost } from "@/lib/blog/public";
import { sanitizeBody } from "@/lib/blog/sanitize";

type Props = { params: Promise<{ slug: string }> };

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Post not found | Fingpay" };
  return {
    title: `${post.title} | Fingpay`,
    description: post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      images: post.coverUrl ? [post.coverUrl] : undefined,
    },
  };
}

async function PostContent({ params }: Props) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  return (
    <article className="container blog-inner blog-post">
      <Link href="/blog" className="blog-back">
        ← All posts
      </Link>
      <h1>{post.title}</h1>
      <p className="blog-meta">
        {post.publishedAt && <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>}
        {post.author && post.publishedAt ? " · " : ""}
        {post.author}
      </p>
      {post.coverUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverUrl} alt="" className="blog-cover" />
      )}
      {/* Sanitised on save and again here, so stored HTML can never carry script. */}
      <div className="prose" dangerouslySetInnerHTML={{ __html: sanitizeBody(post.bodyHtml) }} />
    </article>
  );
}

export default function PostPage({ params }: Props) {
  return (
    <section className="blog">
      <Suspense fallback={<p className="container blog-inner blog-post">Loading…</p>}>
        <PostContent params={params} />
      </Suspense>
    </section>
  );
}
