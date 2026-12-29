import Scene from "@/components/Scene";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact Ashish Bhogan",
  "Contact UI/UX designer Ashish Bhogan by email, LinkedIn or GitHub.",
);

export default function ContactPage() {
  return (
    <>
      <Scene id="contact">
        <div className="glass">
          <h1>Bring me the problem.</h1>
          <p className="lead" style={{ marginTop: 18 }}>
            Tell me what’s stuck. A few lines are plenty to start with.
          </p>
          <div className="halves">
            <div className="stack">
              <h2>Hiring a designer?</h2>
              <p>
                I work in Figma, and I know enough HTML, JavaScript, Python and SQL to talk to the people who build it.
              </p>
              <a className="button" href={site.resume}>
                Open my résumé
              </a>
            </div>
            <div className="stack">
              <h2>Need a site, an app or a brand?</h2>
              <p>Say what it is, who it’s for and when you need it.</p>
              <a className="button" href={site.mailto}>
                Email me
              </a>
            </div>
          </div>
        </div>
      </Scene>

      <Scene id="links">
        <div className="glass">
          <h2>Find me</h2>
          <ul className="rows">
            <li>
              <a className="row" href={site.mailto}>
                <span>Email</span>
                <span>{site.email}</span>
              </a>
            </li>
            <li>
              <a className="row" href={site.linkedin}>
                <span>LinkedIn</span>
                <span>ashish-bhogan</span>
              </a>
            </li>
            <li>
              <a className="row" href={site.github}>
                <span>GitHub</span>
                <span>Ashish-3007</span>
              </a>
            </li>
          </ul>
        </div>
      </Scene>
    </>
  );
}
