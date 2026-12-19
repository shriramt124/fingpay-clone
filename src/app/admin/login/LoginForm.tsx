"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});

  return (
    <form action={action} className="admin-card admin-login-card" noValidate>
      <h1>Admin sign in</h1>
      <p className="admin-muted">Sign in to manage the Fingpay website.</p>

      {state.message && (
        <div className="admin-alert admin-alert-error" role="alert">
          {state.message}
        </div>
      )}

      <div className="admin-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          defaultValue={state.email ?? ""}
          required
          aria-invalid={Boolean(state.message)}
        />
      </div>
      <div className="admin-field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(state.message)}
        />
      </div>
      <button type="submit" className="admin-btn admin-btn-primary admin-btn-block" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
