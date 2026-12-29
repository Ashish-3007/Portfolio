import type { CSSProperties, ReactNode } from "react";

// A big screen with a small one over its corner. `small` is the width of the small one.
export default function Pair({ small, children }: { small: string; children: ReactNode }) {
  return (
    <div className="pair" style={{ "--small": small } as CSSProperties}>
      {children}
    </div>
  );
}
