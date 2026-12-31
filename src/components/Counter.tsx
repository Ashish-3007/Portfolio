"use client";

import { useLayoutEffect, useState } from "react";
import { onScroll } from "@/lib/thread";

const start = "4 projects, then me";

// Says how much is left, and lets people skip. Each section's text is in its data-left attribute.
export default function Counter() {
  const [left, setLeft] = useState(start);
  const [atEnd, setAtEnd] = useState(false);

  useLayoutEffect(
    () =>
      onScroll(() => {
        const current = [...document.querySelectorAll<HTMLElement>("[data-left]")]
          .filter((section) => section.getBoundingClientRect().top < innerHeight / 2)
          .at(-1);
        setLeft(current?.dataset.left ?? start);
        setAtEnd(current?.id === "connect");
      }),
    [],
  );

  return (
    <div className="bar">
      <span className="left">{left}</span>
      <a className="skip" href="#connect" hidden={atEnd}>
        Skip to contact
      </a>
    </div>
  );
}
