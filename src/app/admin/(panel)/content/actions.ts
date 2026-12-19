"use server";

import { put } from "@vercel/blob";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/dal";
import { createItem, deleteItem, getItem, moveItem, setPublished, updateItem } from "@/lib/content/repo";
import { contentTag } from "@/lib/content/tags";
import { CONTENT_TYPES, isContentKey, parseContent } from "@/lib/content/types";
import { sniffImageType, validateImage } from "@/lib/upload";

export type SaveState = { message?: string; errors?: Record<string, string> };

export async function saveItemAction(_previous: SaveState, formData: FormData): Promise<SaveState> {
  await requireAdmin();
  const type = String(formData.get("type") ?? "");
  if (!isContentKey(type)) return { message: "Unknown content type." };

  const raw: Record<string, string> = {};
  for (const [key, value] of formData.entries()) if (typeof value === "string") raw[key] = value;

  const parsed = parseContent(type, raw);
  if (!parsed.ok) return { message: "Some fields need attention.", errors: parsed.errors };

  const id = raw.id ?? "";
  if (id) {
    const existing = await getItem(id);
    if (!existing || existing.type !== type) return { message: "That item no longer exists." };
    await updateItem(id, parsed.data);
  } else {
    try {
      await createItem(type, parsed.data, CONTENT_TYPES[type].singleton);
    } catch (error) {
      return { message: error instanceof Error ? error.message : "Could not save." };
    }
  }

  updateTag(contentTag(type));
  redirect(`/admin/content/${type}?saved=1`);
}

export async function deleteItemAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const item = await getItem(String(formData.get("id") ?? ""));
  if (!item) return;
  await deleteItem(item.id);
  updateTag(contentTag(item.type));
  redirect(`/admin/content/${item.type}?deleted=1`);
}

export async function moveItemAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const direction = formData.get("direction");
  if (direction !== "up" && direction !== "down") return;
  const item = await getItem(String(formData.get("id") ?? ""));
  if (!item) return;
  await moveItem(item.type, item.id, direction);
  updateTag(contentTag(item.type));
}

export async function togglePublishedAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const item = await getItem(String(formData.get("id") ?? ""));
  if (!item) return;
  await setPublished(item.id, formData.get("published") === "true");
  updateTag(contentTag(item.type));
}

export type UploadResult = { url?: string; error?: string };

export async function uploadImageAction(formData: FormData): Promise<UploadResult> {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File)) return { error: "Choose an image file first." };

  const problem = validateImage(file);
  if (problem) return { error: problem };

  const detected = sniffImageType(new Uint8Array(await file.slice(0, 16).arrayBuffer()));
  if (!detected || detected !== file.type) {
    return { error: "That file isn’t a valid PNG, JPEG, WebP or GIF image." };
  }

  const extension = detected.split("/")[1].replace("jpeg", "jpg");
  const base =
    file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "image";

  try {
    const blob = await put(`site-uploads/${base}.${extension}`, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: detected,
    });
    return { url: blob.url };
  } catch {
    return { error: "The upload failed. Try again in a moment." };
  }
}
