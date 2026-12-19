"use client";

import { useState } from "react";
/** Two-step delete: the first click asks, the second removes. */
type Props = {
  id: string;
  label: string;
  action: (formData: FormData) => Promise<void>;
  /** Button wording, for example "Remove". */
  verb?: string;
  /** Extra sentence shown in the confirmation. */
  note?: string;
};

export default function DeleteButton({ id, label, action, verb = "Delete", note = "This can’t be undone." }: Props) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button type="button" className="admin-btn admin-btn-danger admin-btn-small" onClick={() => setAsking(true)}>
        {verb}<span className="sr-only"> {label}</span>
      </button>
    );
  }
  return (
    <form action={action} className="admin-confirm">
      <input type="hidden" name="id" value={id} />
      <span role="alert">{verb} “{label}”? {note}</span>
      <button type="submit" className="admin-btn admin-btn-danger admin-btn-small" autoFocus>
        Yes, {verb.toLowerCase()}
      </button>
      <button type="button" className="admin-btn admin-btn-secondary admin-btn-small" onClick={() => setAsking(false)}>
        Cancel
      </button>
    </form>
  );
}
