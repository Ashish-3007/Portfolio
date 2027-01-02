"use client";

import { useLayoutEffect, useRef } from "react";
import { TAU, clamp, draw, ease, fit, onScroll, still, thread } from "@/lib/thread";

// What the thread turns into above each project. `u` runs from 0 (left) to 1 (right), `h` is the height.
const shapes = {
  sea: (u: number, h: number) => Math.sin(TAU * 7 * u) * h * 0.13 * Math.sin(Math.PI * u),
  // Five steps. The last two are lower: they can wait.
  steps: (u: number, h: number) => {
    let y = 0;
    for (let i = 0; i < 5; i++) {
      const away = Math.abs(u - (0.18 + i * 0.16));
      y -= ease(clamp((0.052 - away) / 0.014)) * h * (i < 3 ? 0.42 : 0.17);
    }
    return y;
  },
  tick: (u: number, h: number) => {
    if (u < 0.44) return 0;
    if (u < 0.485) return ((u - 0.44) / 0.045) * h * 0.26;
    if (u < 0.57) return h * 0.26 - ((u - 0.485) / 0.085) * h * 0.66;
    return -h * 0.4;
  },
  pleats: (u: number, h: number) =>
    Math.sin(TAU * 26 * (u - 0.3)) * h * 0.3 * ease(clamp((u - 0.3) / 0.06)) * ease(clamp((0.7 - u) / 0.06)),
};

// The thread at the top of a project. It untangles into the shape as it scrolls into view.
export default function Band({ shape, background }: { shape: keyof typeof shapes; background: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(
    () =>
      onScroll(() => {
        const box = canvas.current!.getBoundingClientRect();
        if (box.bottom < -50 || box.top > innerHeight + 50) return;
        const { ctx, w, h } = fit(canvas.current!);
        const points = thread({
          x0: -20,
          x1: w + 20,
          y: () => h * 0.56,
          rx: w * 0.12,
          ry: h * 0.36,
          t: still() ? 1 : clamp((innerHeight * 0.98 - box.top) / (innerHeight * 0.62)),
          shape: (u) => shapes[shape](u, h),
          from: 0.2,
          to: 0.8,
        });
        draw(ctx, points, background);
      }),
    [shape, background],
  );

  return <canvas className="band" ref={canvas} aria-hidden="true" />;
}
