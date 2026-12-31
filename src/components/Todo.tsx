import type { ReactNode } from "react";
import { showUnfinished } from "@/lib/site";

// A tile still waiting for a picture. At launch it stays as a plain grey tile so the layout holds.
export default function Todo({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`todo ${className}`}>{showUnfinished && children}</div>;
}
