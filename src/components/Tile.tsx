import type { ReactNode } from "react";

type Props = {
  /** Where it sits in the grid. The layouts are at the top of the bento part of globals.css. */
  area: string;
  /** Which nav button lights it up. */
  section?: "about" | "work" | "contact";
  /** Set on the first tile of a section, so the nav button can scroll to it. */
  id?: string;
  className?: string;
  children?: ReactNode;
};

export default function Tile({ area, section, id, className = "glass", children }: Props) {
  return (
    <section id={id} className={`tile ${className}`} style={{ gridArea: area }} data-section={section ?? "home"}>
      {children}
    </section>
  );
}
