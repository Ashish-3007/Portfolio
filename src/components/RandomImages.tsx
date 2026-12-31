"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import orangutan from "@/images/random/orangutan.webp";
import smirk from "@/images/random/smirk.webp";
import pizza from "@/images/random/pizza.webp";
import wave from "@/images/random/wave.webp";
import boat from "@/images/random/boat.webp";
import kitten from "@/images/random/kitten.webp";
import pup from "@/images/random/pup.webp";

const pictures = [orangutan, smirk, pizza, wave, boat, kitten, pup];
const seconds = 2;

// Dissolves from one picture to the next. Clicking pauses it.
export default function RandomImages() {
  const [count, setCount] = useState(0);
  const [playing, setPlaying] = useState(true);

  // People who turn off motion start on a still picture and can press play.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setCount((n) => n + 1), seconds * 1000);
    return () => clearInterval(timer);
  }, [playing]);

  const now = count % pictures.length;
  const last = count === 0 ? -1 : (count - 1) % pictures.length;

  return (
    <button
      type="button"
      className="random"
      aria-label={playing ? "Pause the random pictures" : "Play the random pictures"}
      onClick={() => setPlaying(!playing)}
    >
      {pictures.map((picture, i) => (
        <Image key={picture.src} src={picture} alt="" className={i === now ? "now" : i === last ? "last" : undefined} />
      ))}
    </button>
  );
}
