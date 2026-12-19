import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/blog/public";

export const metadata: Metadata = {
  title: "Blog | Fingpay",
  description: "News, product updates and insights on digital payments from Fingpay.",
};

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" });

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts();

  return (
    <section className="blog">
      <div className="container blog-inner">
        <h1>Blog</h1>
        <p className="blog-lead">News, product updates and insights on digital payments from the Fingpay team.</p>

        {posts.length === 0 ? (
          <p className="blog-empty">No posts yet. Please check back soon.</p>
        ) : (
          <ul className="blog-grid">
            {posts.map((post) => (
              <li key={post.id}>
                <article className="blog-card">
                  {post.coverUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={post.coverUrl} alt="" className="blog-card-img" loading="lazy" />
                  )}
                  <div className="blog-card-body">
                    <p className="blog-meta">
                      {post.publishedAt && <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>}
                      {post.author && post.publishedAt ? " · " : ""}
                      {post.author}
                    </p>
                    <h2>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    {post.excerpt && <p>{post.excerpt}</p>}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
