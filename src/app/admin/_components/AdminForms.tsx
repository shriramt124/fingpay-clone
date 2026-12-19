"use client";

import { useActionState } from "react";
import {
  changePasswordAction,
  createAdminAction,
  type AdminFormState,
} from "../(panel)/admins/actions";

function Field({
  id,
  label,
  type = "text",
  error,
  help,
  autoComplete,
  defaultValue,
}: {
  id: string;
  label: string;
  type?: string;
  error?: string;
  help?: string;
  autoComplete?: string;
  defaultValue?: string;
}) {
  const describedBy = [help ? `${id}-help` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      {help && <p className="admin-help" id={`${id}-help`}>{help}</p>}
      <input
        id={id}
        name={id.replace(/^[a-z]+-/, "")}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-required="true"
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
      />
      {error && <p className="admin-field-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

function Status({ state }: { state: AdminFormState }) {
  return (
    <div role="status">
      {state.ok && state.message && <div className="admin-alert admin-alert-ok">{state.message}</div>}
      {!state.ok && state.message && <div className="admin-alert admin-alert-error" role="alert">{state.message}</div>}
    </div>
  );
}

export function AddAdminForm() {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(createAdminAction, {});
  const errors = state.errors ?? {};
  return (
    <form action={action} className="admin-card" noValidate key={state.ok ? "done" : "form"}>
      <h2>Add an admin</h2>
      <p className="admin-muted">They can sign in with this email and the temporary password, then change it.</p>
      <Status state={state} />
      <Field id="add-email" label="Email" type="email" error={errors.email} autoComplete="off" defaultValue={state.values?.email} />
      <Field id="add-password" label="Temporary password" type="password" error={errors.password} help="At least 12 characters." autoComplete="new-password" />
      <button type="submit" className="admin-btn admin-btn-primary" disabled={pending}>
        {pending ? "Adding…" : "Add admin"}
      </button>
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(changePasswordAction, {});
  const errors = state.errors ?? {};
  return (
    <form action={action} className="admin-card" noValidate key={state.ok ? "done" : "form"}>
      <h2>Change your password</h2>
      <Status state={state} />
      <Field id="pw-current" label="Current password" type="password" error={errors.current} autoComplete="current-password" />
      <Field id="pw-next" label="New password" type="password" error={errors.next} help="At least 12 characters." autoComplete="new-password" />
      <Field id="pw-confirm" label="Repeat new password" type="password" error={errors.confirm} autoComplete="new-password" />
      <button type="submit" className="admin-btn admin-btn-primary" disabled={pending}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
