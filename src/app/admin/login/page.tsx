import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth/dal";
import LoginForm from "./LoginForm";

export const metadata = { title: "Sign in" };

async function LoginGate() {
  if (await getCurrentAdmin()) redirect("/admin");
  return <LoginForm />;
}

// Depends on the signed-in session, so navigation may block on the server.
export const instant = false;

export default function LoginPage() {
  return (
    <main className="admin-login">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/wp-content/uploads/2025/11/Group-1000011034.svg" alt="Fingpay" width={93} height={80} />
      <Suspense fallback={<p className="admin-muted">Loading…</p>}>
        <LoginGate />
      </Suspense>
    </main>
  );
}
