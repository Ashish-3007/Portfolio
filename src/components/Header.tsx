"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/about", label: "About", paths: ["/about"] },
  { href: "/work", label: "Work", paths: ["/work", "/arc", "/navora"] },
  { href: "/contact", label: "Contact", paths: ["/contact"] },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="bar">
      <div className="glass">
        <Link className="name" href="/" aria-current={path === "/" ? "page" : undefined}>
          Ashish Bhogan
        </Link>
        <nav aria-label="Main">
          {pages.map(({ href, label, paths }) => (
            <Link key={href} href={href} aria-current={paths.includes(path) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
