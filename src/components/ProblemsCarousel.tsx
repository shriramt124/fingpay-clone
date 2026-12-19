"use client";

import { useEffect, useRef, useState } from "react";
import { problems } from "@/lib/fingpay";
import Icon from "./Icon";
import { onTablistKeyDown } from "@/lib/tabKeys";

type Problem = (typeof problems)[number];

function ProblemCard({ item, hidden = false }: { item: Problem; hidden?: boolean }) {
  return (
    <article className="problem-card" aria-hidden={hidden || undefined}>
      <div className="problem-art">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={hidden ? "" : `${item.title} illustration`} />
      </div>
      <div className="problem-content">
        <h3>{item.title}</h3>
        <div className="problem-row">
          <span className="problem-badge bad" aria-hidden="true">
            <Icon name="x" />
          </span>
          <div>
            <h4 className="bad">The Problem</h4>
            <p>{item.problem}</p>
          </div>
        </div>
        <span className="problem-arrow" aria-hidden="true">
          <Icon name="arrow-down" />
        </span>
        <div className="problem-row">
          <span className="problem-badge good" aria-hidden="true">
            <Icon name="check" />
          </span>
          <div>
            <h4 className="good">Our Solution</h4>
            <p className="problem-solution">{item.solution}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProblemsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(3);

  function centerCard(index: number, behavior: ScrollBehavior = "smooth") {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({ left: Math.max(0, left), behavior });
    setActive(index);
  }

  useEffect(() => {
    const id = window.setTimeout(() => centerCard(3, "auto"), 80);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section className="problems-section" aria-labelledby="problems-title">
      <h2 id="problems-title" className="sr-only">
        Problems we solve
      </h2>
      <div
        className="problems-track"
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Problems Fingpay solves"
      >
        {problems.map((item) => (
          <ProblemCard item={item} key={item.title} />
        ))}
        <ProblemCard item={problems[0]} hidden />
      </div>
      <div className="problem-dots" role="tablist" aria-label="Choose a problem slide" onKeyDown={onTablistKeyDown}>
        {problems.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            aria-label={`Go to slide ${index + 1}: ${item.title}`}
            className={active === index ? "is-active" : ""}
            onClick={() => centerCard(index)}
          />
        ))}
      </div>
    </section>
  );
}
