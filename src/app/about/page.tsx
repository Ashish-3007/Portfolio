import Scene from "@/components/Scene";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "About Ashish Bhogan",
  "How Ashish Bhogan became a UI/UX designer, with work and study so far.",
);

export default function AboutPage() {
  return (
    <>
      <Scene id="story">
        <div className="glass split">
          <div className="stack intro">
            <h1>My teacher needed a website. That’s how I became a designer.</h1>
            <p className="lead">
              I was studying IT engineering when I took a UI/UX course. My teacher let me design her website, and I felt
              more confident and more satisfied doing that than anything I’d worked on before.
            </p>
          </div>
          <p className="todo photo">Your photo</p>
        </div>
      </Scene>

      <Scene id="think" unfinished>
        <div className="glass">
          <h2>How I think</h2>
          <div className="columns">
            <div>
              <h3>Where I start</h3>
              <p className="todo text">What you really do in the first hour of a new problem.</p>
            </div>
            <div>
              <h3>How I decide</h3>
              <p className="todo text">How you choose between two ideas you like.</p>
            </div>
            <div>
              <h3>When I’m stuck</h3>
              <p className="todo text">What gets you moving again.</p>
            </div>
          </div>
        </div>
      </Scene>

      <Scene id="films" unfinished>
        <div className="glass">
          <h2>What I keep going back to</h2>
          <div className="columns twos">
            <div>
              <p className="todo square">A scene or colour that stays with you</p>
              <h3>Dune</h3>
            </div>
            <div>
              <p className="todo square">A scene or colour that stays with you</p>
              <h3>Interstellar</h3>
            </div>
            <div>
              <p className="todo square">A scene or colour that stays with you</p>
              <h3>Blade Runner 2049</h3>
            </div>
            <div>
              <p className="todo square">The one you play while you design</p>
              <h3>A song</h3>
            </div>
          </div>
        </div>
      </Scene>

      <Scene id="experience">
        <div className="glass">
          <h2>Work and study</h2>
          <ul className="rows">
            <li className="row">
              <div>
                <h3>Navora</h3>
                <p>Growth marketing and AI operations intern</p>
              </div>
              <p>Now</p>
              <p>The website, daily recruitment posts, video and newsletters for a maritime recruiter.</p>
            </li>
            <li className="row">
              <div>
                <h3>BOMBAYDC</h3>
                <p>Content manager</p>
              </div>
              <p>Feb to Aug 2026</p>
              <p>Website content for Godrej, RMZ, Rustomjee, Tata Chemicals and VIP Bags.</p>
            </li>
            <li className="row">
              <div>
                <h3>CortexDynamics</h3>
                <p>UI/UX designer</p>
              </div>
              <p>Dec 2024 to Mar 2025</p>
              <p>Led the design team on MeloDash and Filmshoppee.</p>
            </li>
            <li className="row">
              <div>
                <h3>Thakur College of Engineering</h3>
                <p>B.E., Information Technology</p>
              </div>
              <p>8.99 CGPA</p>
              <p>Mumbai</p>
            </li>
          </ul>
          <a className="button" href={site.resume}>
            Open my résumé
          </a>
        </div>
      </Scene>
    </>
  );
}
