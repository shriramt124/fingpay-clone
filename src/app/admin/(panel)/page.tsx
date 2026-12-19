import Link from "next/link";
import { query } from "@/lib/db";
import { CONTENT_KEYS, CONTENT_TYPES } from "@/lib/content/types";
import { requireAdmin } from "@/lib/auth/dal";

export const metadata = { title: "Dashboard" };

// Depends on the signed-in session, so navigation may block on the server.
export const instant = false;

export default async function DashboardPage() {
  await requireAdmin();
  const [content, posts] = await Promise.all([
    query("SELECT type, count(*)::int AS total, count(*) FILTER (WHERE published)::int AS live FROM content_items GROUP BY type"),
    query("SELECT count(*)::int AS total, count(*) FILTER (WHERE status = 'published')::int AS live FROM posts"),
  ]);
  const counts = new Map(content.map((row) => [String(row.type), { total: Number(row.total), live: Number(row.live) }]));
  const postTotal = Number(posts[0]?.total ?? 0);
  const postLive = Number(posts[0]?.live ?? 0);

  return (
    <>
      <header className="admin-page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="admin-muted">Write blog posts and edit the content shown on the website. Changes go live within seconds.</p>
        </div>
        <Link href="/admin/blog/new" className="admin-btn admin-btn-primary">
          Write a blog post
        </Link>
      </header>

      <ul className="admin-tiles">
        <li className="admin-card">
          <h2>Blog posts</h2>
          <p className="admin-tile-num">{postLive}</p>
          <p className="admin-muted">
            published{postTotal - postLive > 0 ? `, ${postTotal - postLive} draft${postTotal - postLive === 1 ? "" : "s"}` : ""}
          </p>
          <Link href="/admin/blog">Manage blog posts</Link>
        </li>
        {CONTENT_KEYS.map((key) => {
          const c = counts.get(key) ?? { total: 0, live: 0 };
          return (
            <li className="admin-card" key={key}>
              <h2>{CONTENT_TYPES[key].label}</h2>
              <p className="admin-tile-num">{c.live}</p>
              <p className="admin-muted">
                shown{c.total - c.live > 0 ? `, ${c.total - c.live} hidden` : ""}
              </p>
              <Link href={`/admin/content/${key}`}>Edit {CONTENT_TYPES[key].label.toLowerCase()}</Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
