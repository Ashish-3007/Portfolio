"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function Arrow({ d }: { d: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

// Projects in pages of four, with a heading and arrows. On phones each project is its own slide.
export default function ProjectTrack({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const track = ref.current!;
    setAtStart(track.scrollLeft < 4);
    setAtEnd(track.scrollLeft > track.scrollWidth - track.clientWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Moves about one screenful; scroll snapping lines it up with the next page or slide.
  const go = (direction: 1 | -1) => {
    const track = ref.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * track.clientWidth, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="projects-head">
        <h2>{title}</h2>
        {!(atStart && atEnd) && (
          <div className="arrows">
            <button type="button" aria-label="Previous projects" disabled={atStart} onClick={() => go(-1)}>
              <Arrow d="M12 4 L6 10 L12 16" />
            </button>
            <button type="button" aria-label="Next projects" disabled={atEnd} onClick={() => go(1)}>
              <Arrow d="M8 4 L14 10 L8 16" />
            </button>
          </div>
        )}
      </div>
      <div className="track" ref={ref} onScroll={update} tabIndex={0} role="region" aria-label="Projects, scroll sideways">
        {children}
      </div>
    </>
  );
}
