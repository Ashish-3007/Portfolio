import Image from "next/image";
import Link from "next/link";
import ArcWalk from "@/components/ArcWalk";
import Band from "@/components/Band";
import Counter from "@/components/Counter";
import Ending from "@/components/Ending";
import Opening from "@/components/Opening";
import Quiz from "@/components/Quiz";
import ashish from "@/images/ashish.webp";
import kaveri from "@/images/kaveri.webp";
import navora from "@/images/navora_home.webp";
import navoraCard from "@/images/navora_lpg.webp";
import skipper from "@/images/skipper.webp";
import uunsCheckout from "@/images/uuns_checkout.webp";
import cry from "@/images/interests/cry.webp";
import currents from "@/images/interests/currents.webp";
import dune from "@/images/interests/dune.webp";
import interstellar from "@/images/interests/interstellar.webp";
import invitationToHers from "@/images/interests/invitation-to-hers.webp";
import projectHailMary from "@/images/interests/project-hail-mary.webp";
import randomAccessMemories from "@/images/interests/random-access-memories.webp";
import wipedOut from "@/images/interests/wiped-out.webp";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Ashish Bhogan, UI/UX designer",
  "Portfolio of Ashish Bhogan, a UI/UX designer in Mumbai. Bring me the tangled part.",
  "/",
);

// Hung on the thread left to right. The line only fits eight.
const covers = [
  { picture: wipedOut, alt: "Wiped Out! by The Neighbourhood", tilt: -4 },
  { picture: interstellar, alt: "Interstellar", tilt: 3 },
  { picture: currents, alt: "Currents by Tame Impala", tilt: -2 },
  { picture: invitationToHers, alt: "Invitation to Her’s", tilt: 5 },
  { picture: dune, alt: "Dune: Part Three", tilt: -3 },
  { picture: cry, alt: "Cry by Cigarettes After Sex", tilt: 2 },
  { picture: projectHailMary, alt: "Project Hail Mary", tilt: -5 },
  { picture: randomAccessMemories, alt: "Random Access Memories by Daft Punk", tilt: 4 },
];

// Where a cover hangs, following the curve of the thread.
function hang(i: number, tilt: number) {
  const left = 3.2 + i * 11.95;
  const u = (left + 5.2) / 100;
  return { left: `${left.toFixed(2)}%`, top: `${(6 + 76 * u * (1 - u)).toFixed(2)}%`, "--r": `${tilt}deg` };
}

export default function HomePage() {
  return (
    <>
      <a className="jump" href="#navora">
        Skip to the projects
      </a>
      <Counter />
      <main>
        <Opening />

        <section className="job navora" id="navora" data-left="Navora, then 3 more">
          <Band shape="sea" background="#bfe3f0" />
          <div className="top">
            <h2>
              Same job title.
              <br />
              Three different jobs.
            </h2>
            <div>
              <p>
                Navora finds people for work at sea. One Marine Superintendent works with LPG, another with bulk
                carriers, so each card says which before it says the title.
              </p>
              <p className="meta">
                <b>Navora</b>, homepage design, 2026. Made at work.
              </p>
              <Link className="read" href="/navora">
                Read the case study
              </Link>
            </div>
          </div>
          <div className="shots">
            <Image
              src={navora}
              alt="My Navora homepage design: “Shape the Future of Global Maritime” over a container ship seen from above"
            />
            <Image src={navoraCard} alt="A job card tagged LPG, for a Marine Superintendent in Kochi, India" />
          </div>
        </section>

        <section className="job arc" id="arc" data-left="ARC, then 2 more">
          <Band shape="steps" background="#2a2b3d" />
          <ArcWalk>
            <h2>Sign-up in five steps, and two of them can wait.</h2>
            <p className="meta">
              <b>ARC</b>, an app for pop culture fans, 2024. Personal project. Walk through it:
            </p>
          </ArcWalk>
        </section>

        <section className="job skipper" id="skipper" data-left="Skipper, then 1 more">
          <Band shape="tick" background="#dfe56e" />
          <h2>The Next button wakes up when you get it right.</h2>
          <p className="meta">
            <b>Skipper</b>, an interactive textbook, 2025. Personal project. Go on, take the quiz.
          </p>
          <div className="try">
            <figure>
              <Image
                src={skipper}
                alt="Skipper lesson. What is a cell? A cell is the basic structural and functional unit of all living organisms. Discovered by Robert Hooke in 1665."
              />
              <figcaption>The lesson. The answer is in the first paragraph.</figcaption>
            </figure>
            <Quiz />
          </div>
        </section>

        <section className="job uuns" id="uuns" data-left="Last project">
          <Band shape="pleats" background="#f2c583" />
          <div className="cloth">
            <Image src={kaveri} alt="Model in a blue silk saree, with the name Kaveri lettered across the picture" />
            <div>
              <h2>The first site someone trusted me with.</h2>
              <p className="meta">
                <b>UUNS</b>, an online shop, 2024. My teacher needed a website and let me design it.
              </p>
              <Image src={uunsCheckout} alt="UUNS checkout, with address on the left and payment on the right" />
            </div>
          </div>
        </section>

        <section className="me" id="about" data-left="Just me left">
          <div className="wrap">
            <div className="who">
              <div>
                <h2>That website is how I became a designer.</h2>
                <p>
                  I was studying IT engineering when I took a UI/UX course. Then my teacher let me design her site, and I
                  felt more confident and more satisfied doing that than anything I’d worked on before.
                </p>
              </div>
              <Image src={ashish} alt="Ashish Bhogan" />
            </div>

            <ul className="rules" aria-label="My three rules">
              <li>
                <strong>Ask one thing at a time.</strong>
                <span>It’s why each project here gets the whole page.</span>
              </li>
              <li>
                <strong>Say how much is left.</strong>
                <span>It’s what the counter at the top is for.</span>
              </li>
              <li>
                <strong>Let people skip what can wait.</strong>
                <span>It’s the button across from the counter.</span>
              </li>
            </ul>

            <div className="facts">
              <div className="past">
                <h2>Where I’ve worked</h2>
                <ul>
                  <li>
                    <span>Now</span>
                    <div>
                      <h3>Navora</h3>
                      <p>
                        Growth marketing and AI operations intern. The website, daily recruitment posts, video and
                        newsletters.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span>Feb to Aug 2026</span>
                    <div>
                      <h3>BOMBAYDC</h3>
                      <p>Content manager. Website content for Godrej, RMZ, Rustomjee, Tata Chemicals and VIP Bags.</p>
                    </div>
                  </li>
                  <li>
                    <span>Dec 2024 to Mar 2025</span>
                    <div>
                      <h3>CortexDynamics</h3>
                      <p>UI/UX designer. Led the design team on MeloDash and Filmshoppee.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="also">
                <h2>What I bring</h2>
                <ul>
                  <li>
                    <h3>Design</h3>Figma, landing pages, onboarding
                  </li>
                  <li>
                    <h3>Code</h3>HTML, JavaScript, Python, SQL. Enough to talk to the people who build it.
                  </li>
                  <li>
                    <h3>Content</h3>Website copy, newsletters, video
                  </li>
                  <li>
                    <h3>Degree</h3>B.E. in Information Technology, Thakur College of Engineering, 8.99 CGPA
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="line" tabIndex={0} role="group" aria-label="Music and films I love. Scrolls sideways.">
            <div className="hang">
              <svg aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">
                <path
                  d="M-5 6 Q500 44 1005 6"
                  fill="none"
                  stroke="#e3241b"
                  strokeWidth="9"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              {covers.map(({ picture, alt, tilt }, i) => (
                <Image key={alt} src={picture} alt={alt} style={hang(i, tilt)} />
              ))}
            </div>
          </div>
          <p className="wrap">Music and films I love, hung out to dry.</p>
        </section>

        <Ending />
      </main>
    </>
  );
}
