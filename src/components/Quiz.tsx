"use client";

import { useState } from "react";

const answers = ["Charles Darwin", "Robert Hooke", "Louis Pasteur", "Gregor Mendel"];
const correct = "Robert Hooke";

// Skipper's quiz. Next stays asleep until the right answer is picked.
export default function Quiz() {
  const [tried, setTried] = useState<string[]>([]);
  const [said, setSaid] = useState("Pick one. Next is asleep until you get it right.");
  const awake = tried.includes(correct);

  function pick(answer: string) {
    if (awake) return;
    setTried([...tried, answer]);
    if (answer !== correct) setSaid(`Not ${answer}. Have another look at the lesson.`);
    else setSaid(tried.length === 0 ? "Right, first try. Next is awake." : "Right. Next is awake.");
  }

  return (
    <fieldset className="quiz">
      <legend>Who discovered cells?</legend>
      {answers.map((answer) => (
        <button
          key={answer}
          type="button"
          className={`pick ${tried.includes(answer) ? (answer === correct ? "right" : "wrong") : ""}`}
          onClick={() => pick(answer)}
        >
          {answer}
        </button>
      ))}
      <button
        type="button"
        className="next"
        aria-disabled={!awake}
        onClick={() =>
          setSaid(
            awake
              ? "And that’s Skipper. You move on once it has clicked, not before."
              : "Still asleep. Pick the right answer first.",
          )
        }
      >
        Next question
      </button>
      <p role="status">{said}</p>
    </fieldset>
  );
}
