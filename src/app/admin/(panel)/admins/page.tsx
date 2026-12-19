import { requireAdmin } from "@/lib/auth/dal";
import { listAdmins } from "@/lib/auth/admins";
import { AddAdminForm, ChangePasswordForm } from "../../_components/AdminForms";
import DeleteButton from "../../_components/DeleteButton";
import { removeAdminAction } from "./actions";

export const metadata = { title: "Admins" };

// Depends on the signed-in session, so navigation may block on the server.
export const instant = false;

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export default async function AdminsPage() {
  const me = await requireAdmin();
  const admins = await listAdmins();

  return (
    <>
      <header className="admin-page-head">
        <div>
          <h1>Admins</h1>
          <p className="admin-muted">Everyone listed here can sign in and change the website.</p>
        </div>
      </header>

      <div className="admin-table-wrap" style={{ marginBottom: 24 }}>
        <table className="admin-table">
          <caption className="sr-only">Admins</caption>
          <thead>
            <tr>
              <th scope="col">Email</th>
              <th scope="col">Added</th>
              <th scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.id}>
                <td>
                  {admin.email} {admin.id === me.id && <span className="admin-badge admin-badge-hidden">You</span>}
                </td>
                <td>{dateFormat.format(new Date(admin.createdAt))}</td>
                <td>
                  <div className="admin-row-actions">
                    {admin.id !== me.id && admins.length > 1 && (
                      <DeleteButton
                        id={admin.id}
                        label={admin.email}
                        action={removeAdminAction}
                        verb="Remove"
                        note="They will be signed out and lose access."
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-tiles" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
        <AddAdminForm />
        <ChangePasswordForm />
      </div>
    </>
  );
}
