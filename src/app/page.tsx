import Image from "next/image";
import Link from "next/link";
import Pair from "@/components/Pair";
import Tile from "@/components/Tile";
import ash from "@/images/ash.webp";
import navora from "@/images/navora.webp";
import navoraM from "@/images/navora_m.webp";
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

const experience = [
  { place: "Navora", role: "Growth marketing and AI operations intern", when: "Now" },
  { place: "BOMBAYDC", role: "Content manager", when: "Feb to Aug 2026" },
  { place: "CortexDynamics", role: "UI/UX designer", when: "Dec 2024 to Mar 2025" },
  { place: "Thakur College of Engineering", role: "B.E., Information Technology", when: "8.99 CGPA" },
];

const films = (
  <>
    <strong>Away from work:</strong> music, Dune, Star Wars, Interstellar, Blade Runner 2049.
  </>
);

export default function HomePage() {
  return (
    <div className="bento">
      <Tile area="intro" className="glass intro">
        <h1>Making digital things feel human.</h1>
        <p className="lead">
          I’m Ashish Bhogan, a UI/UX designer in Mumbai. Bring me the tangled part, like a long form, a heavy page or a
          checkout people leave, and I’ll find the calm way through.
        </p>
        <div className="actions">
          <a className="button" href="#work">
            See my projects
          </a>
          <a className="link" href={site.mailto}>
            Email me
          </a>
        </div>
      </Tile>

      <Tile area="photo" section="about" id="about" className="photo">
        <Image src={ash} alt="Portrait of Ashish Bhogan" priority />
      </Tile>

      {/* No glass here, so the picture behind shows through */}
      <div className="tile window" style={{ gridArea: "window" }}>
        <p className="tile glass caption" data-section="about">
          {films}
        </p>
      </div>

      <Tile area="story" section="about" className="glass story">
        <h2>My teacher needed a website. That’s how I became a designer.</h2>
        <p>
          I was studying IT engineering when I took a UI/UX course. My teacher let me design her website, and I felt more
          confident and more satisfied doing that than anything I’d worked on before.
        </p>
        <p className="films">{films}</p>
      </Tile>

      <Tile area="experience" section="about">
        <h2>Experience</h2>
        <ul className="roles">
          {experience.map(({ place, role, when }) => (
            <li key={place}>
              <h3>{place}</h3>
              <p>{role}</p>
              <p>{when}</p>
            </li>
          ))}
        </ul>
      </Tile>

      <Tile area="navora" section="work" id="work" className="glass card">
        <Pair small="24%">
          <Image src={navora} alt="Navora homepage on desktop" />
          <Image src={navoraM} alt="Navora homepage on a phone" />
        </Pair>
        <h2>Navora</h2>
      </Tile>

      <Tile area="arc" section="work" className="glass card">
        <div className="screens">
          <Image src={arc2} alt="ARC step 1, create account" />
          <Image src={arc4} alt="ARC step 3, a few details" />
          <Image src={arc5} alt="ARC step 4, add a photo or skip" />
        </div>
        <h2>
          <Link href="/arc" aria-label="ARC case study">
            ARC
          </Link>
        </h2>
      </Tile>

      <Tile area="skipper" section="work" className="glass card">
        <Pair small="44%">
          <Image src={skipper} alt="Skipper lesson page on desktop" />
          <Image src={skipperQuiz} alt="Skipper quiz card" />
        </Pair>
        <h2>Skipper</h2>
      </Tile>

      <Tile area="uuns" section="work" className="glass card">
        <Pair small="32%">
          <Image src={uunsCheckout} alt="UUNS checkout page" />
          <Image src={kaveri} alt="Model in a blue silk saree named Kaveri" />
        </Pair>
        <h2>UUNS</h2>
      </Tile>

      <Tile area="connect" section="contact" id="contact" className="glass connect">
        <h2>Bring me the problem.</h2>
        <div className="ways">
          <div>
            <h3>Hiring a designer?</h3>
            <p>I work in Figma, and I know enough HTML, JavaScript, Python and SQL to talk to the people who build it.</p>
            <a className="button" href={site.resume}>
              Open my résumé
            </a>
          </div>
          <div>
            <h3>Need a site, an app or a brand?</h3>
            <p>Tell me what’s stuck. A few lines are plenty to start with.</p>
            <a className="button" href={site.mailto}>
              Email me
            </a>
          </div>
        </div>
      </Tile>

      <Tile area="find" section="contact" className="glass find">
        <h2>Find me</h2>
        <ul>
          <li>
            <a className="link" href={site.linkedin}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link" href={site.github}>
              GitHub
            </a>
          </li>
          <li>
            <a className="link" href={site.mailto}>
              {site.email}
            </a>
          </li>
        </ul>
      </Tile>
    </div>
  );
}
