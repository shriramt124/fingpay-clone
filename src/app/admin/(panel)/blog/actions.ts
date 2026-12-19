"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/dal";
import { POSTS_TAG } from "@/lib/blog/public";
import { deletePost, getPostById, savePost } from "@/lib/blog/repo";
import { parsePost } from "@/lib/blog/schema";

export type PostSaveState = { message?: string; errors?: Record<string, string> };

export async function savePostAction(_previous: PostSaveState, formData: FormData): Promise<PostSaveState> {
  await requireAdmin();
  const raw: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) if (typeof value === "string") raw[key] = value;

  const parsed = parsePost(raw);
  if (!parsed.ok) return { message: "Some fields need attention.", errors: parsed.errors };

  const id = typeof raw.id === "string" && raw.id ? raw.id : null;
  if (id && !(await getPostById(id))) return { message: "That post no longer exists." };

  const result = await savePost(id, parsed.data);
  if (!result.ok) return { message: result.error, errors: { slug: result.error } };

  updateTag(POSTS_TAG);
  redirect(`/admin/blog?saved=${parsed.data.status}`);
}

export async function deletePostAction(formData: FormData): Promise<void> {
  await requireAdmin();
  await deletePost(String(formData.get("id") ?? ""));
  updateTag(POSTS_TAG);
  redirect("/admin/blog?deleted=1");
}
