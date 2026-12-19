import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/dal";
import { getPostById } from "@/lib/blog/repo";
import PostForm from "../../../_components/PostForm";

export const metadata = { title: "Edit blog post" };

// Depends on the signed-in session, so navigation may block on the server.
export const instant = false;

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();
  return (
    <>
      <p className="admin-breadcrumb">
        <Link href="/admin/blog">← Blog posts</Link>
      </p>
      <header className="admin-page-head">
        <h1>Edit blog post</h1>
      </header>
      <PostForm post={post} />
    </>
  );
}
