import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/dal";
import { getItem } from "@/lib/content/repo";
import { CONTENT_TYPES, isContentKey } from "@/lib/content/types";
import ContentForm from "../../../../_components/ContentForm";

type Props = { params: Promise<{ type: string; id: string }> };

export const metadata: Metadata = { title: "Edit item" };

// Depends on the signed-in session, so navigation may block on the server.
export const instant = false;

export default async function EditItemPage({ params }: Props) {
  await requireAdmin();
  const { type, id } = await params;
  if (!isContentKey(type)) notFound();
  const item = await getItem(id);
  if (!item || item.type !== type) notFound();
  const config = CONTENT_TYPES[type];
  return (
    <>
      <p className="admin-breadcrumb">
        <Link href={`/admin/content/${type}`}>← {config.label}</Link>
      </p>
      <header className="admin-page-head">
        <h1>Edit {config.singular}</h1>
      </header>
      <ContentForm type={type} id={item.id} initial={item.data} />
    </>
  );
}
