import Link from "next/link";
import { requireAdmin } from "@/lib/auth/dal";
import PostForm from "../../../_components/PostForm";

export const metadata = { title: "Write a blog post" };

// Depends on the signed-in session, so navigation may block on the server.
export const instant = false;

export default async function NewPostPage() {
  await requireAdmin();
  return (
    <>
      <p className="admin-breadcrumb">
        <Link href="/admin/blog">← Blog posts</Link>
      </p>
      <header className="admin-page-head">
        <h1>Write a blog post</h1>
      </header>
      <PostForm />
    </>
  );
}
