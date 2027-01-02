"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import cat from "@/images/cat.webp";
import { site } from "@/lib/site";
import { clamp, draw, ease, fit, onScroll, still, thread } from "@/lib/thread";

// Contact. The cat has the thread, and it tangles again as you scroll.
export default function Ending() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const gap = useRef<HTMLDivElement>(null);

  useLayoutEffect(
    () =>
      onScroll(() => {
        const box = canvas.current!.getBoundingClientRect();
        if (box.top > innerHeight + 50 || box.bottom < 0) return;
        const { ctx, w } = fit(canvas.current!);
        const paw = picture.current!.getBoundingClientRect();
        const space = gap.current!.getBoundingClientRect();
        const middle = space.top - box.top + space.height / 2;
        // On a phone the cat sits above the text, so the thread runs edge to edge instead.
        const beside = paw.right < space.left;
        const startX = beside ? paw.left + paw.width * 0.8 : -20;
        const startY = beside ? paw.top - box.top + paw.height * 0.455 : middle;
        const points = thread({
          x0: startX,
          x1: w + 20,
          y: (u) => startY + (middle - startY) * ease(clamp(u / 0.25)),
          rx: w * 0.1,
          ry: space.height * 0.4,
          t: still() ? 0 : 1 - ease(clamp((innerHeight * 0.8 - box.top) / (innerHeight * 0.6))),
          from: beside ? 0.2 : 0.05,
          to: 0.97,
        });
        draw(ctx, points, "#f5c2d0", beside ? 130 : 0);
      }),
    [],
  );

  return (
    <section className="end" id="connect" data-left="Nothing left. Say hi.">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="bye">
        <Image ref={picture} src={cat} alt="Black cat standing up, holding out a paw" />
        <div>
          <h2>Got another tangle?</h2>
          <div className="gap" ref={gap} />
          <a className="mail" href={site.mailto}>
            {site.email}
          </a>
          <div className="links">
            <a href={site.resume}>Résumé</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
            <a href={site.instagram}>Instagram</a>
            <a href={site.x}>X</a>
          </div>
        </div>
      </div>
    </section>
  );
}
