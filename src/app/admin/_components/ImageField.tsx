"use client";

import { useId, useRef, useState } from "react";
import { uploadImageAction } from "../(panel)/content/actions";

type Props = {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  help?: string;
  error?: string;
};

/** Uploads straight to storage and keeps the resulting address in a hidden field. */
export default function ImageField({ name, label, value, onChange, required, help, error }: Props) {
  const uid = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ kind: "busy" | "ok" | "error"; text: string } | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setStatus({ kind: "busy", text: "Uploading…" });
    const body = new FormData();
    body.set("file", file);
    const result = await uploadImageAction(body);
    if (result.url) {
      onChange(result.url);
      setStatus({ kind: "ok", text: "Image uploaded." });
    } else {
      setStatus({ kind: "error", text: result.error ?? "The upload failed." });
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  const describedBy = [help ? `${uid}-help` : "", error ? `${uid}-error` : "", `${uid}-status`].filter(Boolean).join(" ");

  return (
    <div className="admin-field">
      <span className="admin-label" id={`${uid}-label`}>
        {label}
        {required && <span className="admin-required" aria-hidden="true"> *</span>}
        {required && <span className="sr-only"> (required)</span>}
      </span>
      {help && <p className="admin-help" id={`${uid}-help`}>{help}</p>}
      <div className="admin-image">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="admin-image-thumb" />
        ) : (
          <div className="admin-image-thumb" aria-hidden="true" />
        )}
        <div className="admin-image-actions">
          <input
            ref={fileRef}
            id={`${uid}-file`}
            className="admin-file"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            aria-labelledby={`${uid}-label`}
            aria-describedby={describedBy}
            aria-invalid={Boolean(error)}
            onChange={(event) => handleFile(event.target.files?.[0])}
          />
          {value && !required && (
            <button type="button" className="admin-btn admin-btn-secondary admin-btn-small" onClick={() => onChange("")}>
              Remove image
            </button>
          )}
        </div>
      </div>
      <input type="hidden" name={name} value={value} />
      <p className="admin-help" id={`${uid}-status`} role="status">
        {status?.text ?? (value ? "Current image shown. Choose a file to replace it." : "No image chosen. PNG, JPEG, WebP or GIF, up to 4 MB.")}
      </p>
      {status?.kind === "error" && <p className="admin-field-error">{status.text}</p>}
      {error && <p className="admin-field-error" id={`${uid}-error`}>{error}</p>}
    </div>
  );
}
