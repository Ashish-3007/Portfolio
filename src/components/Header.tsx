import Link from "next/link";

export default function Header() {
  return (
    <header className="bar">
      <div>
        <Link href="/#top" aria-label="Me, back to the start">
          ME
        </Link>
        <nav aria-label="Main">
          <Link href="/#projects">Projects</Link>
          <Link href="/#about">About</Link>
          <Link href="/#connect">Connect</Link>
        </nav>
      </div>
    </header>
  );
}
