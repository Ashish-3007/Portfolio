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

// The sideways row of projects, with its heading and arrows.
export default function ProjectTrack({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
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

  const go = (direction: "previous" | "next") => {
    const track = ref.current!;
    const stops = Array.from(track.children, (card) => (card as HTMLElement).offsetLeft);
    const left =
      direction === "next"
        ? stops.find((x) => x > track.scrollLeft + 4)
        : stops.filter((x) => x < track.scrollLeft - 4).pop();
    if (left === undefined) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="projects-head">
        <h2>{title}</h2>
        <div className="arrows">
          <button type="button" aria-label="Previous project" disabled={atStart} onClick={() => go("previous")}>
            <Arrow d="M12 4 L6 10 L12 16" />
          </button>
          <button type="button" aria-label="Next project" disabled={atEnd} onClick={() => go("next")}>
            <Arrow d="M8 4 L14 10 L8 16" />
          </button>
        </div>
      </div>
      <ul className="track" ref={ref} onScroll={update} tabIndex={0} aria-label="Projects, scroll sideways">
        {children}
      </ul>
    </>
  );
}
