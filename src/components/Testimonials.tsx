"use client";

import { useState } from "react";
import { featuredTestimonial, testimonials } from "@/lib/fingpay";

export default function Testimonials() {
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <section className="partners-section" id="partners" aria-labelledby="partners-title">
      <div className="container">
        <h2 id="partners-title" className="section-title">
          What our Partners say
        </h2>

        <div className="partners-video">
          <iframe
            src={`https://www.youtube.com/embed/${featuredTestimonial.videoId}?controls=1&rel=0&playsinline=0`}
            title="SATIN CREDITCARE NETWORK LTD | Video Testimonial By Gaurav Gupta, Head Operational Excellence"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <figure className="featured-quote">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featuredTestimonial.photo}
            alt={`${featuredTestimonial.name}, ${featuredTestimonial.role}, ${featuredTestimonial.org}`}
            className="featured-photo"
          />
          <figcaption className="featured-body">
            <blockquote>
              <p>{featuredTestimonial.quote}</p>
            </blockquote>
            <p className="featured-name">{featuredTestimonial.name}</p>
            <p className="featured-role">{featuredTestimonial.role}</p>
            <p className="featured-org">{featuredTestimonial.org}</p>
          </figcaption>
        </figure>

        <div
          className="testimonial-track"
          role="region"
          aria-roledescription="carousel"
          aria-label="Partner testimonials"
          tabIndex={0}
        >
          {testimonials.map((item, index) => {
            const isOpen = expanded.has(index);
            const initials = item.name
              .split(" ")
              .slice(0, 2)
              .map((word) => word[0])
              .join("");
            return (
              <article
                key={item.name}
                className={`testimonial-card ${isOpen ? "is-expanded" : ""}`}
              >
                <header className="testimonial-head">
                  {item.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.avatar} alt="" className="testimonial-avatar" />
                  ) : (
                    <span className="testimonial-avatar fallback" aria-hidden="true">
                      {initials}
                    </span>
                  )}
                  <div>
                    <h3 className="testimonial-name">{item.name}</h3>
                    <p className="testimonial-role">{item.role}</p>
                  </div>
                </header>
                <p className="testimonial-stars" aria-label="Rated 5 out of 5">
                  <span aria-hidden="true">★★★★★</span>
                </p>
                <p className="testimonial-quote">{item.quote}</p>
                <button
                  type="button"
                  className="testimonial-more"
                  aria-expanded={isOpen}
                  onClick={() => toggle(index)}
                >
                  {isOpen ? "Read less" : "Read more"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
