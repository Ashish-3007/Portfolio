"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { clamp, draw, fit, onScroll, thread } from "@/lib/thread";

const stops = [
  { href: "#navora", name: "Navora", kind: "Recruitment site", x: 0.045, phoneX: 0.05 },
  { href: "#arc", name: "ARC", kind: "Onboarding flow", x: 0.25, phoneX: 0.27 },
  { href: "#skipper", name: "Skipper", kind: "Interactive textbook", x: 0.45, phoneX: 0.44 },
  { href: "#uuns", name: "UUNS", kind: "Online shop", x: 0.67, phoneX: 0.64 },
];

// The knot. Scrolling, dragging the red button and pressing it all pull the same thread.
export default function Opening() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const knob = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLElement>(null);
  const pulled = useRef(0);
  const grab = useRef<{ x: number; t: number } | null>(null);
  const dragged = useRef(false);
  const [straight, setStraight] = useState(false);

  // How far to scroll before the thread is straight.
  const distance = () => (section.current!.offsetHeight - pin.current!.offsetHeight) * 0.75;

  useLayoutEffect(
    () =>
      onScroll(() => {
        if (scrollY > section.current!.offsetHeight) return;
        const room = distance();
        const t = room < 10 ? 1 : clamp(scrollY / room);
        pulled.current = t;
        const { ctx, w, h } = fit(canvas.current!);
        const phone = w <= 760;
        const line = h * (phone ? 0.76 : 0.74);
        const end = w * (phone ? 0.8 : 0.86) + t * w * 0.06;
        const points = thread({
          x0: -30,
          x1: end,
          y: () => line,
          rx: w * (phone ? 0.3 : 0.25),
          ry: h * (phone ? 0.13 : 0.21),
          // On a wide screen the headline reaches down here, so keep the loops to its right.
          lean: phone ? 0 : w * 0.075,
          t,
        });
        draw(ctx, points, "#f5c2d0");
        knob.current!.style.transform = `translate(${end}px, ${line}px)`;
        list.current!.style.top = `${line}px`;
        setStraight(t > 0.93);
      }),
    [],
  );

  function move(event: PointerEvent) {
    if (!grab.current) return;
    const moved = event.clientX - grab.current.x;
    if (Math.abs(moved) > 6) dragged.current = true;
    if (!dragged.current) return;
    const t = clamp(grab.current.t + moved / Math.min(110, innerWidth * 0.16));
    scrollTo({ top: t * distance(), behavior: "instant" });
  }

  function release() {
    grab.current = null;
    // The click that ends a drag comes right after this, and should do nothing.
    setTimeout(() => (dragged.current = false), 50);
  }

  function press() {
    if (dragged.current) return;
    if (pulled.current > 0.93) document.getElementById("navora")!.scrollIntoView();
    else scrollTo({ top: distance() + 2 });
  }

  return (
    <section className="open" id="top" ref={section}>
      <div className="pin" ref={pin}>
        <div className="say">
          <h1>
            Bring me
            <br />
            the tangled
            <br />
            part.
          </h1>
          <p>
            I’m Ashish Bhogan, a UI/UX designer in Mumbai. A long form, a heavy page, a checkout people leave: I’ll find
            the calm way through.
          </p>
        </div>
        <canvas ref={canvas} aria-hidden="true" />
        <nav className={straight ? "stops on" : "stops"} ref={list} aria-label="Projects">
          {stops.map(({ href, name, kind, x, phoneX }) => (
            <a key={href} href={href} style={{ "--x": `${x * 100}%`, "--phone-x": `${phoneX * 100}%` }}>
              {name}
              <span>{kind}</span>
            </a>
          ))}
        </nav>
        <button
          className="knob"
          type="button"
          ref={knob}
          aria-label={straight ? "Go to the first project" : "Pull the thread straight"}
          onPointerDown={(event) => {
            grab.current = { x: event.clientX, t: pulled.current };
            dragged.current = false;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={move}
          onPointerUp={release}
          onPointerCancel={release}
          onClick={press}
        >
          {straight ? "Go" : "Pull"}
        </button>
      </div>
    </section>
  );
}
