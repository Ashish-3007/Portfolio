import Image from "next/image";
import Link from "next/link";
import Pair from "@/components/Pair";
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
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Work by Ashish Bhogan",
  "Projects and case studies by UI/UX designer Ashish Bhogan: Navora, ARC, Skipper and UUNS.",
);

export default function WorkPage() {
  return (
    <>
      <Scene id="title">
        <div className="glass half stack">
          <h1>Work</h1>
          <p className="lead">Four projects in depth.</p>
        </div>
      </Scene>

      <Scene id="navora">
        <article className="glass split study">
          <Pair small="44%">
            <Image src={navora} alt="Navora homepage design" />
            <Image src={navoraCard} alt="Navora job card for a Marine Superintendent, tagged LPG" />
          </Pair>
          <div className="stack">
            <h2>Navora</h2>
            <p className="soft">Homepage redesign, office work, 2026</p>
            <p className="lead">Same job title. Three different jobs.</p>
            <Link className="link" href="/navora">
              Read the Navora case study
            </Link>
          </div>
        </article>
      </Scene>

      <Scene id="arc">
        <article className="glass split study">
          <div className="screens">
            <Image src={arc2} alt="ARC step 1, create account" />
            <Image src={arc4} alt="ARC step 3, a few details" />
            <Image src={arc5} alt="ARC step 4, add a photo or skip" />
          </div>
          <div className="stack">
            <h2>ARC</h2>
            <p className="soft">Onboarding flow, personal project, 2024</p>
            <p className="lead">Sign-up in five steps, and two of them can wait.</p>
            <Link className="link" href="/arc">
              Read the ARC case study
            </Link>
          </div>
        </article>
      </Scene>

      <Scene id="skipper">
        <article className="glass split study">
          <Pair small="44%">
            <Image src={skipper} alt="Skipper lesson page on desktop" />
            <Image src={skipperQuiz} alt="Skipper quiz card" />
          </Pair>
          <div className="stack">
            <h2>Skipper</h2>
            <p className="soft">Interactive textbook, personal project, 2025</p>
            <p className="lead">The Next button wakes up when you get the quiz right.</p>
            <p className="todo pill">Case study link, page comes later</p>
          </div>
        </article>
      </Scene>

      <Scene id="uuns">
        <article className="glass split study">
          <Pair small="30%">
            <Image src={uunsCheckout} alt="UUNS checkout page" />
            <Image src={kaveri} alt="Model in a blue silk saree named Kaveri" />
          </Pair>
          <div className="stack">
            <h2>UUNS</h2>
            <p className="soft">Online shop, for my teacher, 2024</p>
            <p className="lead">The first site someone trusted me with.</p>
            <p className="todo pill">Case study link, page comes later</p>
          </div>
        </article>
      </Scene>

      <Scene id="more" unfinished>
        <div className="glass">
          <h2>More projects</h2>
          <div className="columns twos">
            <div>
              <p className="todo square">Brand work, if you want it here</p>
              <h3>The Jersey Nest</h3>
            </div>
            <div>
              <p className="todo square">Music app, if you want it here</p>
              <h3>VelociTunes</h3>
            </div>
            <div>
              <p className="todo square">Space for a new project</p>
              <h3>Your next one</h3>
            </div>
          </div>
        </div>
      </Scene>
    </>
  );
}
