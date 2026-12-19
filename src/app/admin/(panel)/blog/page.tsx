import Link from "next/link";
import { requireAdmin } from "@/lib/auth/dal";
import { listAllPosts } from "@/lib/blog/repo";
import DeleteButton from "../../_components/DeleteButton";
import { deletePostAction } from "./actions";

export const metadata = { title: "Blog posts" };

// Depends on the signed-in session, so navigation may block on the server.
export const instant = false;

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export default async function BlogListPage({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  await requireAdmin();
  const { saved, deleted } = await searchParams;
  const posts = await listAllPosts();

  return (
    <>
      <header className="admin-page-head">
        <div>
          <h1>Blog posts</h1>
          <p className="admin-muted">Write posts, keep drafts, and publish when ready. Published posts appear at /blog.</p>
        </div>
        <Link href="/admin/blog/new" className="admin-btn admin-btn-primary">
          Write a blog post
        </Link>
      </header>

      {saved === "published" && <div className="admin-alert admin-alert-ok" role="status">Published. It is live on the website.</div>}
      {saved === "draft" && <div className="admin-alert admin-alert-ok" role="status">Saved as a draft. Visitors can’t see it yet.</div>}
      {deleted && <div className="admin-alert admin-alert-ok" role="status">Post deleted.</div>}

      {posts.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>No posts yet. Write your first one.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption className="sr-only">Blog posts, most recently changed first</caption>
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Status</th>
                <th scope="col">Last changed</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td className="admin-row-title">
                    <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
                  </td>
                  <td>
                    <span className={`admin-badge ${post.status === "published" ? "admin-badge-live" : "admin-badge-draft"}`}>
                      {post.status === "published" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td>{dateFormat.format(new Date(post.updatedAt))}</td>
                  <td>
                    <div className="admin-row-actions">
                      <Link href={`/admin/blog/${post.id}`} className="admin-btn admin-btn-secondary admin-btn-small">
                        Edit<span className="sr-only"> {post.title}</span>
                      </Link>
                      {post.status === "published" && (
                        <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn-secondary admin-btn-small">
                          View<span className="sr-only"> {post.title} on the website (opens in a new tab)</span>
                        </a>
                      )}
                      <DeleteButton id={post.id} label={post.title} action={deletePostAction} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
