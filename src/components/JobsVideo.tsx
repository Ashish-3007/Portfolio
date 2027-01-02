"use client";

import { useRef, useState, type ReactNode } from "react";
import styles from "@/app/navora/navora.module.css";

// The jobs section of the Navora design. The button sits below the video, so nothing covers the cards.
// `children` is the picture of the filters above them.
export default function JobsVideo({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const [label, setLabel] = useState("Play");

  function press() {
    const player = video.current!;
    if (player.paused) player.play().catch(() => setLabel("Try again"));
    else player.pause();
  }

  return (
    <figure>
      <div className={styles.screen}>
        {children}
        <video
          ref={video}
          src="/navora-jobs.mp4"
          poster="/navora-jobs-poster.webp"
          width={1300}
          height={606}
          muted
          playsInline
          preload="none"
          aria-label="Six job cards appearing one after another"
          onPlay={() => setLabel("Pause")}
          onPause={(event) => setLabel(event.currentTarget.ended ? "Play again" : "Play")}
          onEnded={() => setLabel("Play again")}
        />
      </div>
      <div className={styles.player}>
        <figcaption>The new jobs section. Press play to see the cards arrive.</figcaption>
        <button className="read" type="button" onClick={press}>
          {label}
        </button>
      </div>
    </figure>
  );
}
