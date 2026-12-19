import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: { default: "Admin | Fingpay", template: "%s | Fingpay admin" },
  robots: { index: false, follow: false },
};

// Every admin page depends on the signed-in session, so navigations may block on the server.
export const instant = false;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin">{children}</div>;
}
