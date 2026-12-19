"use client";

import type { ReactNode } from "react";

export default function ActionButton({
  action,
  children,
  className = "",
  ariaLabel,
}: {
  action: "contact" | "paths";
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent(action === "contact" ? "fp:contact" : "fp:paths"),
        )
      }
    >
      {children}
    </button>
  );
}
