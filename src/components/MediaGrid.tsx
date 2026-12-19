"use client";

import { useState } from "react";

export default function MediaGrid({ posts: mediaPosts }: { posts: { title: string; image: string }[] }) {
  const [flipped, setFlipped] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  if (mediaPosts.length === 0) return null;

  return (
    <section className="media-section" id="media" aria-labelledby="media-title">
      <div className="container">
        <h2 id="media-title" className="section-title">
          Media Insights
        </h2>
        <p className="media-sub">Recognized by leading media outlets in India</p>

        <div className="media-grid">
          {mediaPosts.map((post, index) => (
            <div
              key={post.title}
              className={`flip-card ${flipped === index ? "is-flipped" : ""}`}
              tabIndex={0}
              role="button"
              aria-pressed={flipped === index}
              aria-label={`Flip card for ${post.title}`}
              onClick={() => setFlipped(flipped === index ? null : index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setFlipped(flipped === index ? null : index);
                }
              }}
            >
              <div className="flip-inner">
                <div className="flip-face flip-front">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.image} alt="" />
                </div>
                <div className="flip-face flip-back">
                  <h3>{post.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="media-more">
          <button
            type="button"
            className="fp-btn fp-btn-red"
            onClick={() => setMessage("All media insights are shown.")}
          >
            See More
          </button>
        </div>
        <p className="media-status" role="status">
          {message}
        </p>
      </div>
    </section>
  );
}
