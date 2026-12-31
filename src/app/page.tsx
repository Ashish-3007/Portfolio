import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "@/components/Icon";
import ProjectTrack from "@/components/ProjectTrack";
import Scene from "@/components/Scene";
import Slideshow from "@/components/Slideshow";
import Todo from "@/components/Todo";
import navora from "@/images/navora.webp";
import ashish from "@/images/ashish.webp";
import cat from "@/images/cat.webp";
import arc2 from "@/images/arc2.webp";
import arc5 from "@/images/arc5.webp";
import skipper from "@/images/skipper.webp";
import uunsCheckout from "@/images/uuns_checkout.webp";
import kaveri from "@/images/kaveri.webp";
import { interests } from "@/lib/pictures";
import { pageMetadata, showUnfinished, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Ashish Bhogan, UI/UX designer",
  "Portfolio of Ashish Bhogan, a UI/UX designer in Mumbai who makes digital things feel human. Projects, experience and contact.",
);

const socials: { label: string; icon: IconName; href: string }[] = [
  { label: "Instagram", icon: "instagram", href: site.instagram },
  { label: "X", icon: "x", href: site.x },
  { label: "LinkedIn", icon: "linkedin", href: site.linkedin },
  { label: "GitHub", icon: "github", href: site.github },
  { label: "Résumé", icon: "resume", href: site.resume },
  { label: "Email", icon: "email", href: site.mailto },
];

export default function HomePage() {
  return (
    <>
      <Scene id="top">
        <div className="hero">
          <div className="hero-main">
            <h1 className="name">Ashish Bhogan</h1>
            <div className="tile hero-about">
              <p className="statement">Curious Human</p>
              <p>
                I’m a UI/UX designer in Mumbai. Bring me the tangled part, like a long form, a heavy page or a checkout
                people leave, and I’ll find the calm way through.
              </p>
            </div>
          </div>
          <div className="hero-side">
            <Image className="photo" src={ashish} alt="Ashish Bhogan" preload />
            <div className="hero-buttons">
              <a className="tile press" href={site.resume}>
                Résumé
              </a>
              <a className="tile press" href={site.mailto}>
                Email
              </a>
            </div>
          </div>
        </div>
      </Scene>

      <Scene id="projects">
        <ProjectTrack title="Projects">
          <ul className="page">
            <li>
              <Link className="card" href="/work#navora">
                <div className="shot">
                  <Image src={navora} alt="Navora homepage" />
                </div>
                <div className="caption">
                  <h3>Navora</h3>
                  <p>Recruitment site, 2026</p>
                </div>
              </Link>
            </li>
            <li>
              <Link className="card" href="/work#skipper">
                <div className="shot">
                  <Image src={skipper} alt="Skipper lesson page" />
                </div>
                <div className="caption">
                  <h3>Skipper</h3>
                  <p>Interactive textbook, 2025</p>
                </div>
              </Link>
            </li>
            <li>
              <Link className="card" href="/work#uuns">
                <div className="shot shot-uuns">
                  <Image src={kaveri} alt="Model in a blue silk saree named Kaveri" />
                  <Image src={uunsCheckout} alt="UUNS checkout page" />
                </div>
                <div className="caption">
                  <h3>UUNS</h3>
                  <p>Online shop, 2024</p>
                </div>
              </Link>
            </li>
            <li>
              <Link className="card" href="/arc">
                <div className="shot shot-arc">
                  <Image src={arc2} alt="ARC step 1, create account" />
                  <Image src={arc5} alt="ARC step 4, add a photo or skip" />
                </div>
                <div className="caption">
                  <h3>ARC</h3>
                  <p>Onboarding flow, 2024</p>
                </div>
              </Link>
            </li>
          </ul>
          {showUnfinished && (
            <ul className="page">
              <li>
                <Todo>The Jersey Nest</Todo>
              </li>
              <li>
                <Todo>VelociTunes</Todo>
              </li>
              <li>
                <Todo>Project 7</Todo>
              </li>
              <li>
                <Todo>Project 8</Todo>
              </li>
            </ul>
          )}
        </ProjectTrack>
      </Scene>

      <Scene id="about">
        <h2>About me</h2>
        <div className="about">
          <div className="tile who">
            <h3>Who I am</h3>
            <p className="statement">My teacher needed a website. That’s how I became a designer.</p>
            <p>
              I was studying IT engineering when I took a UI/UX course. My teacher let me design her website, and I felt
              more confident and more satisfied doing that than anything I’d worked on before.
            </p>
          </div>
          <div className="tile philosophy">
            <h3>Design philosophy</h3>
            <ul className="principles">
              <li>Ask one thing at a time.</li>
              <li>Say how much is left.</li>
              <li>Let people skip what can wait.</li>
            </ul>
          </div>
          <div className="tile education">
            <h3>Education</h3>
            <div>
              <p>
                <strong>Thakur College of Engineering</strong>
              </p>
              <p>B.E., Information Technology</p>
              <p className="soft">8.99 CGPA</p>
            </div>
          </div>
          <div className="tile skills">
            <h3>Skills and tools</h3>
            <dl>
              <dt>Design</dt>
              <dd>Figma, UI/UX, landing pages, onboarding</dd>
              <dt>Code</dt>
              <dd>HTML, JavaScript, Python, SQL</dd>
              <dt>Content</dt>
              <dd>Website copy, newsletters, video</dd>
            </dl>
          </div>
          <div className="tile interests">
            <h3>Interests and inspirations</h3>
            <p className="unseen">
              Music and films, like The Neighbourhood, Cigarettes After Sex, Her’s, Daft Punk, Tame Impala, Dune, Star
              Wars, Interstellar, Project Hail Mary and Blade Runner 2049.
            </p>
            <Slideshow pictures={interests} name="the pictures of my interests" />
          </div>
          <div className="tile experience">
            <h3>Professional experience</h3>
            <ul>
              <li>
                <p className="soft">Now</p>
                <p>
                  <strong>Navora</strong>
                </p>
                <p>Growth marketing and AI operations intern</p>
                <p className="soft">
                  The website, daily recruitment posts, video and newsletters for a maritime recruiter.
                </p>
              </li>
              <li>
                <p className="soft">Feb to Aug 2026</p>
                <p>
                  <strong>BOMBAYDC</strong>
                </p>
                <p>Content manager</p>
                <p className="soft">Website content for Godrej, RMZ, Rustomjee, Tata Chemicals and VIP Bags.</p>
              </li>
              <li>
                <p className="soft">Dec 2024 to Mar 2025</p>
                <p>
                  <strong>CortexDynamics</strong>
                </p>
                <p>UI/UX designer</p>
                <p className="soft">Led the design team on MeloDash and Filmshoppee.</p>
              </li>
            </ul>
          </div>
        </div>
      </Scene>

      <Scene id="connect">
        <h2>Connect</h2>
        <div className="connect">
          <div className="tile connect-text">
            <p className="statement">Bring me the problem.</p>
            <div>
              <p>Need a site, an app or a brand? Tell me what’s stuck. A few lines are plenty to start with.</p>
              <p>
                Hiring a designer? I work in Figma, and I know enough HTML, JavaScript, Python and SQL to talk to the
                people who build it.
              </p>
            </div>
          </div>
          <ul className="socials">
            {socials.map(({ label, icon, href }) => (
              <li key={label}>
                <a className="tile press" href={href} aria-label={label} title={label}>
                  <Icon name={icon} />
                </a>
              </li>
            ))}
          </ul>
          <div className="meme">
            <Image src={cat} alt="Black cat standing up and holding out a paw for a handshake" />
          </div>
        </div>
      </Scene>
    </>
  );
}
