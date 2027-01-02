// The red thread. Every canvas on the page draws the same line with these functions.
export type Point = [number, number];

export const TAU = Math.PI * 2;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (v: number) => v * v * (3 - 2 * v);

// True when someone has asked for less motion. The thread then keeps one shape instead of moving with the scroll.
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sizes the canvas to its box and clears it.
export function fit(canvas: HTMLCanvasElement) {
  const d = Math.min(devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
  }
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

// Short pieces, each with a gap in the background colour, so the thread passes over itself.
// The first `bare` points get no gap, for where the thread crosses a picture.
export function draw(ctx: CanvasRenderingContext2D, points: Point[], background: string, bare = 0) {
  const width = clamp(innerWidth * 0.009, 7, 15);
  const piece = 5;
  const stroke = (from: number, to: number) => {
    ctx.beginPath();
    ctx.moveTo(...points[from]);
    for (let i = from + 1; i <= to; i++) ctx.lineTo(...points[i]);
    ctx.stroke();
  };
  ctx.lineJoin = "round";
  for (let i = 0; i < points.length - 1; i += piece) {
    const end = Math.min(i + piece, points.length - 1);
    if (i >= bare) {
      ctx.lineCap = "butt";
      ctx.strokeStyle = background;
      ctx.lineWidth = width * 1.9;
      stroke(i, end);
    }
    ctx.lineCap = "round";
    ctx.strokeStyle = "#e3241b";
    ctx.lineWidth = width;
    stroke(Math.max(0, i - piece), end);
  }
}

type Thread = {
  x0: number;
  x1: number;
  y: (u: number) => number;
  /** How far the knot spreads sideways and up and down. */
  rx: number;
  ry: number;
  /** Moves the knot sideways without moving the ends. */
  lean?: number;
  /** 0 is a knot, 1 is straight. The right end comes loose first. */
  t: number;
  shape?: (u: number) => number;
  /** Where along the line the knot starts and stops, from 0 to 1. */
  from?: number;
  to?: number;
};

export function thread({ x0, x1, y, rx, ry, lean = 0, t, shape = () => 0, from = 0.12, to = 0.95 }: Thread) {
  const points: Point[] = [];
  const count = 640;
  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const k = clamp((u - from) / (to - from));
    const knot = ease(clamp((1 - t) * 1.6 - 0.6 * u)) * Math.pow(Math.max(0, Math.sin(Math.PI * k)), 0.8);
    const dx = Math.sin(TAU * 3 * u + 0.7) * 0.62 + Math.sin(TAU * 8 * u + 1.1) * 0.38;
    const dy = Math.sin(TAU * 5 * u + 0.4) * 0.6 + Math.cos(TAU * 11 * u + 2) * 0.4;
    points.push([
      x0 + (x1 - x0) * u + (dx * rx + lean) * knot,
      y(u) + dy * ry * knot + shape(u) * ease(clamp(t * 1.4 - 0.4 * (1 - u))),
    ]);
  }
  return points;
}

// Runs `update` now and again whenever the page scrolls, changes size or loses a drawing, at most once a frame.
// Call it from useLayoutEffect, so it stops before the page it draws on is taken away.
export function onScroll(update: () => void) {
  let frame = 0;
  const ask = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  update();
  addEventListener("scroll", ask, { passive: true });
  const size = new ResizeObserver(ask);
  size.observe(document.body);
  addEventListener("resize", ask);
  // Browsers can drop a canvas and hand it back empty, mostly on phones. Draw it again when they do.
  addEventListener("contextrestored", ask, true);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("scroll", ask);
    removeEventListener("resize", ask);
    removeEventListener("contextrestored", ask, true);
    size.disconnect();
  };
}
