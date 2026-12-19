"use client";

import { useEffect, useRef } from "react";
import Icon from "./Icon";

export default function PathsDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const open = () => {
      if (dialog && !dialog.open) dialog.showModal();
    };
    window.addEventListener("fp:paths", open);
    return () => window.removeEventListener("fp:paths", open);
  }, []);

  function close() {
    dialogRef.current?.close();
  }

  function goContact() {
    dialogRef.current?.close();
    window.setTimeout(
      () => window.dispatchEvent(new CustomEvent("fp:contact")),
      30,
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="fp-dialog fp-dialog-wide"
      aria-labelledby="paths-dialog-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="fp-dialog-inner">
        <button type="button" className="fp-dialog-close" onClick={close}>
          <span className="sr-only">Close dialog</span>
          <span aria-hidden="true">×</span>
        </button>
        <h2 id="paths-dialog-title" className="sr-only">
          Developer sections
        </h2>

        <div className="path-grid">
          <section className="path-card">
            <span className="path-icon" aria-hidden="true">
              <Icon name="phone" />
            </span>
            <h3>No-Code Path</h3>
            <p className="path-sub">White-Label Apps &amp; Web Portals</p>
            <ul>
              <li>
                <strong>Go Live in Minutes:</strong> Launch a fully branded payment app
                for your employees &amp; customers instantly.
              </li>
              <li>
                <strong>Verification Web Portal:</strong> Access powerful Verification
                APIs directly through a secure dashboard—no coding needed.
              </li>
              <li>
                <strong>Plug-and-Play Gateway:</strong> Drop a ready-made Payment
                Gateway page directly into your app or website.
              </li>
              <li>
                <strong>Zero Infrastructure:</strong> We handle the hosting, security,
                and compliance.
              </li>
            </ul>
            <button type="button" className="fp-btn fp-btn-red" onClick={goContact}>
              Start Now
            </button>
          </section>

          <section className="path-card">
            <span className="path-icon" aria-hidden="true">
              <Icon name="layers" />
            </span>
            <h3>Pro-Code Path</h3>
            <p className="path-sub">Developer SDKs &amp; APIs</p>
            <ul>
              <li>
                <strong>Seamless Embedded Finance:</strong> Native banking &amp; payment
                features inside your app.
              </li>
              <li>
                <strong>Deep Integration:</strong> Unified APIs with direct integration
                to your ERP provider.
              </li>
              <li>
                <strong>Developer-First:</strong> APIs, Android / iOS SDKs for total
                control.
              </li>
            </ul>
            <button type="button" className="fp-btn fp-btn-red" onClick={goContact}>
              Request Access
            </button>
          </section>
        </div>
      </div>
    </dialog>
  );
}
