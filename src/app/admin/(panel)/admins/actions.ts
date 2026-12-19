"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { countAdmins, createAdmin, deleteAdmin, getPasswordHash, setPasswordHash } from "@/lib/auth/admins";
import { requireAdmin } from "@/lib/auth/dal";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { checkNewPassword } from "@/lib/auth/policy";

export type AdminFormState = {
  ok?: boolean;
  message?: string;
  errors?: Record<string, string>;
  /** Non-secret values to put back in the form after an error (never passwords). */
  values?: Record<string, string>;
};

const emailSchema = z.string().trim().toLowerCase().email().max(254);

export async function createAdminAction(_previous: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const rawEmail = String(formData.get("email") ?? "");
  const email = emailSchema.safeParse(rawEmail);
  const password = String(formData.get("password") ?? "");
  const errors: Record<string, string> = {};
  if (!email.success) errors.email = "Enter a valid email address.";
  const problem = checkNewPassword(password, { email: email.success ? email.data : undefined });
  if (problem) errors.password = problem;
  if (Object.keys(errors).length > 0 || !email.success) {
    return { message: "Some fields need attention.", errors, values: { email: rawEmail } };
  }

  const created = await createAdmin(email.data, await hashPassword(password));
  if (!created) return {
      message: "Some fields need attention.",
      errors: { email: "An admin with that email already exists." },
      values: { email: rawEmail },
    };

  revalidatePath("/admin/admins");
  return { ok: true, message: `Added ${email.data}. Share the temporary password with them privately and ask them to change it.` };
}

export async function removeAdminAction(formData: FormData): Promise<void> {
  const me = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id || id === me.id) return; // you can't remove yourself
  if ((await countAdmins()) <= 1) return; // never remove the last admin
  await deleteAdmin(id);
  revalidatePath("/admin/admins");
}

export async function changePasswordAction(_previous: AdminFormState, formData: FormData): Promise<AdminFormState> {
  const me = await requireAdmin();
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const errors: Record<string, string> = {};

  const stored = await getPasswordHash(me.id);
  if (!stored || !(await verifyPassword(current, stored))) errors.current = "That isn’t your current password.";
  const problem = checkNewPassword(next, { current, email: me.email });
  if (problem) errors.next = problem;
  if (!errors.next && next !== confirm) errors.confirm = "The two new passwords don’t match.";
  if (Object.keys(errors).length > 0) return { message: "Some fields need attention.", errors };

  await setPasswordHash(me.id, await hashPassword(next));
  return { ok: true, message: "Your password was changed." };
}
