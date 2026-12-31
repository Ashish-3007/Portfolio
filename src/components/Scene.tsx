"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// A section that fades in the first time it scrolls into view, then stays.
export default function Scene({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setShown(true);
        watcher.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    watcher.observe(ref.current!);
    return () => watcher.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={shown ? "scene in" : "scene"}>
      {children}
    </section>
  );
}
