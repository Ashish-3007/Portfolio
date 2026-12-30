"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { watchSections } from "@/lib/sections";

const sections = [
  { name: "about", label: "About" },
  { name: "work", label: "Work" },
  { name: "contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  useEffect(() => watchSections(), [path]);

  return (
    <header className="bar">
      <div className="glass">
        <Link className="name" href="/" data-home>
          Ashish Bhogan
        </Link>
        <nav aria-label="Main">
          {sections.map(({ name, label }) =>
            path === "/" ? (
              <a key={name} href={`#${name}`} data-nav={name}>
                {label}
              </a>
            ) : (
              <Link key={name} href={`/#${name}`} data-nav={name}>
                {label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
