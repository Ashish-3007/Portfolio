import Image from "next/image";
import Link from "next/link";
import Pair from "@/components/Pair";
import ProjectTrack from "@/components/ProjectTrack";
import Scene from "@/components/Scene";
import navora from "@/images/navora_home.webp";
import navoraCard from "@/images/navora_lpg.webp";
import arc2 from "@/images/arc2.webp";
import arc4 from "@/images/arc4.webp";
import arc5 from "@/images/arc5.webp";
import skipper from "@/images/skipper.webp";
import skipperQuiz from "@/images/skipper_quiz.webp";
import uunsCheckout from "@/images/uuns_checkout.webp";
import kaveri from "@/images/kaveri.webp";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Ashish Bhogan, UI/UX designer",
  "Portfolio of Ashish Bhogan, a UI/UX designer in Mumbai who makes digital things feel human. Projects, experience and contact.",
);

export default function HomePage() {
  return (
    <>
      <Scene id="intro">
        <div className="glass half stack intro">
          <p className="todo face">Your photo</p>
          <h1>Making digital things feel human.</h1>
          <p className="lead">
            I’m Ashish Bhogan, a UI/UX designer in Mumbai. Bring me the tangled part, like a long form, a heavy page or
            a checkout people leave, and I’ll find the calm way through.
          </p>
          <p className="todo text" style={{ margin: 0 }}>
            A personal line in your own words.
          </p>
          <div className="actions">
            <a className="button" href="#projects">
              See my projects
            </a>
            <a className="link" href={site.mailto}>
              Email me
            </a>
          </div>
        </div>
      </Scene>

      <Scene id="experience">
        <div className="glass">
          <h2>Experience</h2>
          <ul className="columns roles">
            <li>
              <h3>Navora</h3>
              <p>Growth marketing and AI operations intern</p>
              <p className="soft">Now</p>
            </li>
            <li>
              <h3>BOMBAYDC</h3>
              <p>Content manager</p>
              <p className="soft">Feb to Aug 2026</p>
            </li>
            <li>
              <h3>CortexDynamics</h3>
              <p>UI/UX designer</p>
              <p className="soft">Dec 2024 to Mar 2025</p>
            </li>
            <li>
              <h3>Thakur College of Engineering</h3>
              <p>B.E., Information Technology</p>
              <p className="soft">8.99 CGPA</p>
            </li>
          </ul>
        </div>
      </Scene>

      <Scene id="projects">
        <div className="glass">
          <ProjectTrack title="Four projects">
            <li>
              <Link className="card" href="/navora">
                <div>
                  <Pair small="44%">
                    <Image src={navora} alt="Navora homepage design" />
                    <Image src={navoraCard} alt="Navora job card for a Marine Superintendent, tagged LPG" />
                  </Pair>
                </div>
                <h3>Navora</h3>
              </Link>
            </li>
            <li>
              <Link className="card" href="/arc">
                <div>
                  <div className="screens">
                    <Image src={arc2} alt="ARC step 1, create account" />
                    <Image src={arc4} alt="ARC step 3, a few details" />
                    <Image src={arc5} alt="ARC step 4, add a photo or skip" />
                  </div>
                </div>
                <h3>ARC</h3>
              </Link>
            </li>
            <li>
              <Link className="card" href="/work#skipper">
                <div>
                  <Pair small="44%">
                    <Image src={skipper} alt="Skipper lesson page on desktop" />
                    <Image src={skipperQuiz} alt="Skipper quiz card" />
                  </Pair>
                </div>
                <h3>Skipper</h3>
              </Link>
            </li>
            <li>
              <Link className="card" href="/work#uuns">
                <div>
                  <Pair small="30%">
                    <Image src={uunsCheckout} alt="UUNS checkout page" />
                    <Image src={kaveri} alt="Model in a blue silk saree named Kaveri" />
                  </Pair>
                </div>
                <h3>UUNS</h3>
              </Link>
            </li>
          </ProjectTrack>
        </div>
      </Scene>

      <Scene id="connect">
        <div className="glass">
          <h2>Bring me the problem.</h2>
          <div className="halves">
            <div className="stack">
              <h3>Hiring a designer?</h3>
              <p>
                I work in Figma, and I know enough HTML, JavaScript, Python and SQL to talk to the people who build it.
              </p>
              <a className="button" href={site.resume}>
                Open my résumé
              </a>
            </div>
            <div className="stack">
              <h3>Need a site, an app or a brand?</h3>
              <p>Tell me what’s stuck. A few lines are plenty to start with.</p>
              <a className="button" href={site.mailto}>
                Email me
              </a>
            </div>
          </div>
        </div>
      </Scene>
    </>
  );
}
