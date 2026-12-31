"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import account from "@/images/arc2.webp";
import name from "@/images/arc3.webp";
import details from "@/images/arc4.webp";
import photo from "@/images/arc5.webp";
import done from "@/images/arc7.webp";

const steps = [
  {
    screen: account,
    title: "Step 1 of 5: account",
    note: "Google sits above the form, so most of the typing is optional.",
    button: "Continue",
  },
  {
    screen: name,
    title: "Step 2 of 5: name",
    note: "“What’s your made up name?” sounds like the app, not a database.",
    button: "Continue",
  },
  {
    screen: details,
    title: "Step 3 of 5: details",
    note: "Bio, birthday, location and website, kept together. After this, the rest is optional.",
    button: "Continue",
  },
  {
    screen: photo,
    title: "Step 4 of 5: photo",
    note: "This one can wait, so Skip is right under the button.",
    button: "Skip",
  },
  {
    screen: done,
    title: "You’re all set",
    note: "Step 5 asks what you’re into, and you can skip that too. Either way, you land here.",
    button: "Start again",
  },
];

// The ARC sign-up, one screen at a time. `children` is the heading above the notes.
export default function ArcWalk({ children }: { children: ReactNode }) {
  const [now, setNow] = useState(0);
  const step = steps[now];

  return (
    <div className="walk">
      <div>
        {children}
        <div className="note" aria-live="polite">
          <h3>{step.title}</h3>
          <p>{step.note}</p>
        </div>
        <div className="go">
          <button className="btn" type="button" onClick={() => setNow((now + 1) % steps.length)}>
            {step.button}
          </button>
          <button className="btn plain" type="button" hidden={now === 0} onClick={() => setNow(now - 1)}>
            Back
          </button>
        </div>
      </div>
      <div className="phone">
        {steps.map(({ screen, title }, i) => (
          <Image key={title} src={screen} alt={`ARC screen. ${title}`} className={i === now ? "now" : undefined} />
        ))}
      </div>
    </div>
  );
}
