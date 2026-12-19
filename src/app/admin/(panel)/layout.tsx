import { Suspense } from "react";
import { logoutAction } from "../actions";
import { requireAdmin } from "@/lib/auth/dal";
import { CONTENT_TYPES, CONTENT_KEYS } from "@/lib/content/types";
import AdminNav, { type NavGroup } from "../_components/AdminNav";

async function Shell({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const groups: NavGroup[] = [
    { title: "Overview", items: [{ href: "/admin", label: "Dashboard" }] },
    { title: "Blog", items: [{ href: "/admin/blog", label: "Blog posts" }] },
    {
      title: "Website content",
      items: CONTENT_KEYS.map((key) => ({ href: `/admin/content/${key}`, label: CONTENT_TYPES[key].label })),
    },
    { title: "Settings", items: [{ href: "/admin/admins", label: "Admins" }] },
  ];

  return (
    <div className="admin-shell">
      <a href="#admin-main" className="skip-link">
        Skip to content
      </a>
      <aside className="admin-side">
        <div className="admin-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/wp-content/uploads/2025/11/Group-1000011034.svg" alt="" width={46} height={40} />
          <span>Fingpay admin</span>
        </div>
        <AdminNav groups={groups} />
        <div className="admin-side-foot">
          <p className="admin-signed-in">
            Signed in as
            <br />
            <strong>{admin.email}</strong>
          </p>
          <a href="/" className="admin-link-plain" target="_blank" rel="noopener noreferrer">
            View website
          </a>
          <form action={logoutAction}>
            <button type="submit" className="admin-btn admin-btn-ghost">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <main id="admin-main" className="admin-main" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="admin-loading" role="status">Loading admin…</p>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
