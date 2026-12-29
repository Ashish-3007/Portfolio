import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div>
        <div>
          <p>Ashish Bhogan, Mumbai</p>
          <p className="soft">Away from work it’s music and films: Dune, Star Wars, Interstellar, Blade Runner 2049.</p>
        </div>
        <div className="links">
          <a className="link" href={site.mailto}>
            {site.email}
          </a>
          <a className="link" href={site.linkedin}>
            LinkedIn
          </a>
          <a className="link" href={site.github}>
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
