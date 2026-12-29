"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = { id: string; unfinished?: boolean; children: ReactNode };

// A section that appears when it reaches the middle of the screen and fades when it leaves.
export default function Scene({ id, unfinished, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"" | "in" | "past">("");

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, boundingClientRect } = entries[entries.length - 1];
        setState(isIntersecting ? "in" : boundingClientRect.top < 0 ? "past" : "");
      },
      { rootMargin: "-30% 0px -30% 0px" },
    );
    watcher.observe(ref.current!);
    return () => watcher.disconnect();
  }, []);

  const className = ["scene", unfinished && "unfinished", state].filter(Boolean).join(" ");
  return (
    <section id={id} ref={ref} className={className}>
      {children}
    </section>
  );
}
