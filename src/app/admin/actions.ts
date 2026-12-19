"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { authenticate } from "@/lib/auth/authenticate";
import { createSession, destroySession } from "@/lib/auth/session";
import { sqlAdminStore } from "@/lib/auth/store";

export type LoginState = { message?: string; email?: string };

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(200),
});

export async function loginAction(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const parsed = loginSchema.safeParse({ email, password: formData.get("password") });
  if (!parsed.success) return { message: "Enter your email address and password.", email };

  const result = await authenticate(sqlAdminStore, parsed.data.email, parsed.data.password);
  if (!result.ok) return { message: result.message, email };

  await createSession(result.adminId);
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}
