import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/dal";
import { listItems } from "@/lib/content/repo";
import { CONTENT_TYPES, isContentKey, type Field } from "@/lib/content/types";
import DeleteButton from "../../../_components/DeleteButton";
import { deleteItemAction, moveItemAction, togglePublishedAction } from "../actions";

type Props = {
  params: Promise<{ type: string }>;
  searchParams: Promise<{ saved?: string; deleted?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  return { title: isContentKey(type) ? CONTENT_TYPES[type].label : "Content" };
}

function displayTitle(value: string | undefined, isImage: boolean): string {
  if (!value) return "(untitled)";
  return isImage ? decodeURIComponent(value.split("/").pop() ?? value) : value;
}

// Depends on the signed-in session, so navigation may block on the server.
export const instant = false;

export default async function ContentListPage({ params, searchParams }: Props) {
  await requireAdmin();
  const { type } = await params;
  if (!isContentKey(type)) notFound();
  const { saved, deleted } = await searchParams;

  const config = CONTENT_TYPES[type];
  const fields = config.fields as readonly Field[];
  const imageField = fields.find((field) => field.kind === "image");
  const titleIsImage = fields.find((field) => field.name === config.titleField)?.kind === "image";
  const items = await listItems(type);
  const canAdd = !config.singleton || items.length === 0;

  return (
    <>
      <header className="admin-page-head">
        <div>
          <h1>{config.label}</h1>
          <p className="admin-muted">{config.description}</p>
        </div>
        {canAdd && (
          <Link href={`/admin/content/${type}/new`} className="admin-btn admin-btn-primary">
            Add {config.singular}
          </Link>
        )}
      </header>

      {saved && <div className="admin-alert admin-alert-ok" role="status">Saved. The website shows your change now.</div>}
      {deleted && <div className="admin-alert admin-alert-ok" role="status">Deleted.</div>}

      {items.length === 0 ? (
        <div className="admin-card admin-empty">
          <p>Nothing here yet, so the website shows nothing for this section.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption className="sr-only">{config.label}, in the order shown on the website</caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Status</th>
                {!config.singleton && <th scope="col">Order</th>}
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => {
                const title = displayTitle(item.data[config.titleField], titleIsImage);
                return (
                  <tr key={item.id}>
                    <td className="admin-row-title">
                      <div className="admin-image">
                        {imageField && item.data[imageField.name] && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.data[imageField.name]} alt="" className="admin-image-thumb" style={{ width: 56, height: 42 }} />
                        )}
                        <Link href={`/admin/content/${type}/${item.id}`}>{title}</Link>
                      </div>
                    </td>
                    <td>
                      <span className={`admin-badge ${item.published ? "admin-badge-live" : "admin-badge-hidden"}`}>
                        {item.published ? "Shown" : "Hidden"}
                      </span>
                    </td>
                    {!config.singleton && (
                      <td>
                        <div className="admin-row-actions" style={{ justifyContent: "flex-start" }}>
                          {(["up", "down"] as const).map((direction) => (
                            <form action={moveItemAction} key={direction}>
                              <input type="hidden" name="id" value={item.id} />
                              <input type="hidden" name="direction" value={direction} />
                              <button
                                type="submit"
                                className="admin-btn admin-btn-secondary admin-btn-small"
                                disabled={direction === "up" ? index === 0 : index === items.length - 1}
                              >
                                Move {direction}
                                <span className="sr-only"> {title}</span>
                              </button>
                            </form>
                          ))}
                        </div>
                      </td>
                    )}
                    <td>
                      <div className="admin-row-actions">
                        <Link href={`/admin/content/${type}/${item.id}`} className="admin-btn admin-btn-secondary admin-btn-small">
                          Edit<span className="sr-only"> {title}</span>
                        </Link>
                        <form action={togglePublishedAction}>
                          <input type="hidden" name="id" value={item.id} />
                          <input type="hidden" name="published" value={String(!item.published)} />
                          <button type="submit" className="admin-btn admin-btn-secondary admin-btn-small">
                            {item.published ? "Hide" : "Show"}
                            <span className="sr-only"> {title}</span>
                          </button>
                        </form>
                        <DeleteButton id={item.id} label={title} action={deleteItemAction} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
