"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

const seconds = 2;

function shuffle(list: number[]) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// Square pictures that dissolve into each other in a random order. Clicking pauses it.
export default function Slideshow({ pictures, name }: { pictures: StaticImageData[]; name: string }) {
  const [{ now, last }, setShown] = useState({ now: 0, last: -1 });
  const [playing, setPlaying] = useState(true);
  const current = useRef(0);
  const queue = useRef<number[]>([]);

  // People who turn off motion start on a still picture and can press play.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      // Every other picture gets a turn before any comes back.
      if (queue.current.length === 0) {
        queue.current = shuffle([...pictures.keys()].filter((i) => i !== current.current));
      }
      const next = queue.current.pop()!;
      setShown({ now: next, last: current.current });
      current.current = next;
    }, seconds * 1000);
    return () => clearInterval(timer);
  }, [playing, pictures]);

  return (
    <button
      type="button"
      className="slideshow"
      aria-label={`${playing ? "Pause" : "Play"} ${name}`}
      onClick={() => setPlaying(!playing)}
    >
      {pictures.map((picture, i) => (
        <Image key={picture.src} src={picture} alt="" className={i === now ? "now" : i === last ? "last" : undefined} />
      ))}
    </button>
  );
}
