"use client";

import { useState } from "react";
export default function LogoMarquee({ logos }: { logos: string[] }) {
  const [paused, setPaused] = useState(false);

  if (logos.length === 0) return null;

  return (
    <div className="logo-marquee-wrap">
      <button
        type="button"
        className="media-control marquee-toggle"
        onClick={() => setPaused((value) => !value)}
      >
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
          {paused ? (
            <path d="M8 5v14l11-7z" fill="currentColor" />
          ) : (
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
          )}
        </svg>
        <span>{paused ? "Play logo scroll" : "Pause logo scroll"}</span>
      </button>
      <div
        className={`logo-marquee${paused ? " is-paused" : ""}`}
        role="group"
        aria-label="Trusted by leading organisations"
      >
        <div className="logo-track">
          {[0, 1].map((copy) => (
            <div className="logo-set" key={copy} aria-hidden={copy === 1}>
              {logos.map((src, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={`${copy}-${src}`}
                  src={src}
                  alt={copy === 0 ? `Fingpay client ${index + 1}` : ""}
                  className="logo-item"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
