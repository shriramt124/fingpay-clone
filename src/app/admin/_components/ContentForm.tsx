"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { saveItemAction, type SaveState } from "../(panel)/content/actions";
import { CONTENT_TYPES, type ContentKey, type Field } from "@/lib/content/types";
import ImageField from "./ImageField";
import TestimonialPreview from "./TestimonialPreview";

type Props = { type: ContentKey; id?: string; initial?: Record<string, string> };

export default function ContentForm({ type, id, initial }: Props) {
  const config = CONTENT_TYPES[type];
  const fields = config.fields as readonly Field[];
  const [state, action, pending] = useActionState<SaveState, FormData>(saveItemAction, {});
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((field) => [field.name, initial?.[field.name] ?? ""])),
  );
  const summaryRef = useRef<HTMLDivElement>(null);
  const errors = state.errors ?? {};
  const errorList = Object.entries(errors);

  useEffect(() => {
    if (state.message) summaryRef.current?.focus();
  }, [state]);

  const set = (name: string) => (value: string) => setValues((current) => ({ ...current, [name]: value }));

  return (
    <div className={type === "testimonials" ? "admin-edit-grid" : undefined}>
      <form action={action} className="admin-card" noValidate>
        <input type="hidden" name="type" value={type} />
        {id && <input type="hidden" name="id" value={id} />}

        {state.message && (
          <div ref={summaryRef} tabIndex={-1} role="alert" className="admin-alert admin-alert-error">
            <strong>{state.message}</strong>
            {errorList.length > 0 && (
              <ul>
                {errorList.map(([field, message]) => (
                  <li key={field}>
                    <a href={`#field-${field}`}>{message}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {fields.map((field) => {
          const error = errors[field.name];
          if (field.kind === "image") {
            return (
              <ImageField
                key={field.name}
                name={field.name}
                label={field.label}
                value={values[field.name]}
                onChange={set(field.name)}
                required={field.required}
                help={field.help}
                error={error}
              />
            );
          }
          const inputId = `field-${field.name}`;
          const describedBy = [field.help ? `${inputId}-help` : "", error ? `${inputId}-error` : ""].filter(Boolean).join(" ") || undefined;
          const common = {
            id: inputId,
            name: field.name,
            value: values[field.name],
            "aria-required": field.required || undefined,
            "aria-invalid": Boolean(error),
            "aria-describedby": describedBy,
          };
          return (
            <div className="admin-field" key={field.name}>
              <label htmlFor={inputId}>
                {field.label}
                {field.required && <span className="admin-required" aria-hidden="true"> *</span>}
                {field.required && <span className="sr-only"> (required)</span>}
              </label>
              {field.help && <p className="admin-help" id={`${inputId}-help`}>{field.help}</p>}
              {field.kind === "textarea" ? (
                <textarea {...common} onChange={(event) => set(field.name)(event.target.value)} />
              ) : field.kind === "select" ? (
                <select {...common} onChange={(event) => set(field.name)(event.target.value)}>
                  <option value="">Choose…</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  {...common}
                  type={field.kind === "url" ? "url" : "text"}
                  onChange={(event) => set(field.name)(event.target.value)}
                />
              )}
              {error && <p className="admin-field-error" id={`${inputId}-error`}>{error}</p>}
            </div>
          );
        })}

        <div className="admin-form-actions">
          <button type="submit" className="admin-btn admin-btn-primary" disabled={pending}>
            {pending ? "Saving…" : id ? "Save changes" : `Add ${config.singular}`}
          </button>
          <Link href={`/admin/content/${type}`} className="admin-btn admin-btn-secondary">
            Cancel
          </Link>
        </div>
      </form>

      {type === "testimonials" && (
        <aside className="admin-preview" aria-label="Live preview">
          <p className="admin-preview-title">Live preview</p>
          <TestimonialPreview values={values} />
        </aside>
      )}
    </div>
  );
}
