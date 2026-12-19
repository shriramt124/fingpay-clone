"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";

type Errors = { email?: string; mobile?: string; message?: string };

export default function ContactDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const open = () => {
      if (!dialog || dialog.open) return;
      setErrors({});
      setSent(false);
      dialog.showModal();
    };
    window.addEventListener("fp:contact", open);
    return () => window.removeEventListener("fp:contact", open);
  }, []);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  function close() {
    dialogRef.current?.close();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const mobile = String(data.get("mobile") ?? "").replace(/\s/g, "");
    const message = String(data.get("message") ?? "").trim();
    const next: Errors = {};
    if (!email) next.email = "Enter your work email ID.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter an email address like name@example.com.";
    }
    if (!mobile) next.mobile = "Enter your mobile number.";
    else if (!/^(\+91)?[6-9]\d{9}$/.test(mobile)) {
      next.mobile = "Enter a 10-digit Indian mobile number.";
    }
    if (!message) next.message = "Tell us how we can accelerate your journey.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      window.setTimeout(() => summaryRef.current?.focus(), 0);
      return;
    }
    setSent(true);
  }

  const errorEntries = Object.entries(errors);

  return (
    <dialog
      ref={dialogRef}
      className="fp-dialog"
      aria-labelledby="contact-dialog-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="fp-dialog-inner">
        <button type="button" className="fp-dialog-close" onClick={close}>
          <span className="sr-only">Close dialog</span>
          <span aria-hidden="true">×</span>
        </button>
        <h2 id="contact-dialog-title">Get In Touch</h2>
        <p className="fp-dialog-lead">
          Tapits Technologies (Fingpay) is an RBI-authorised Payment Aggregator licensed
          to operate across online and physical digital payment environments. Under the
          Payment Aggregator framework, Fingpay facilitates digital payment acceptance,
          processing, and settlement in compliance with RBI guidelines.
        </p>

        <div role="status" aria-live="polite">
          {sent && (
          <div className="fp-form-success">
            <h3 ref={successRef} tabIndex={-1}>Thank you!</h3>
            <p>Our solutions team will get back to you shortly.</p>
            <button type="button" className="fp-btn fp-btn-red" onClick={close}>
              Close
            </button>
          </div>
          )}
        </div>
        {!sent && (
          <form className="fp-form" onSubmit={submit} noValidate>
            {errorEntries.length > 0 && (
              <div ref={summaryRef} tabIndex={-1} role="alert" className="fp-error-summary">
                <strong>
                  There {errorEntries.length === 1 ? "is 1 problem" : `are ${errorEntries.length} problems`} with your form
                </strong>
                <ul>
                  {errorEntries.map(([key, message]) => (
                    <li key={key}>
                      <a href={`#${uid}-${key}`}>{message}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="fp-field">
              <label htmlFor={`${uid}-email`}>Email *</label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your work email ID"
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${uid}-email-error` : undefined}
              />
              {errors.email && (
                <p id={`${uid}-email-error`} className="fp-field-error">
                  Error: {errors.email}
                </p>
              )}
            </div>
            <div className="fp-field">
              <label htmlFor={`${uid}-mobile`}>Mobile Number *</label>
              <input
                id={`${uid}-mobile`}
                name="mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="Enter your mobile number"
                aria-required="true"
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={errors.mobile ? `${uid}-mobile-error` : undefined}
              />
              {errors.mobile && (
                <p id={`${uid}-mobile-error`} className="fp-field-error">
                  Error: {errors.mobile}
                </p>
              )}
            </div>
            <div className="fp-field">
              <label htmlFor={`${uid}-message`}>How can we accelerate your journey?</label>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={4}
                placeholder="Let us know in a few words"
                aria-required="true"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${uid}-message-error` : undefined}
              />
              {errors.message && (
                <p id={`${uid}-message-error`} className="fp-field-error">
                  Error: {errors.message}
                </p>
              )}
            </div>
            <div>
              <button type="submit" className="fp-btn fp-btn-red">
                Get In Touch
              </button>
            </div>
          </form>
        )}

        <p className="fp-dialog-small">
          RBI-regulated. Audit-ready. Built for scale across online and offline payment
          rails.
        </p>
      </div>
    </dialog>
  );
}
