import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Scene from "@/components/Scene";
import arc2 from "@/images/arc2.webp";
import arc5 from "@/images/arc5.webp";
import arc7 from "@/images/arc7.webp";
import arc3 from "@/images/arc3.webp";
import arc4 from "@/images/arc4.webp";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "ARC case study by Ashish Bhogan",
  "Case study: ARC, an onboarding flow that asks one thing at a time.",
);

export default function ArcPage() {
  return (
    <div data-parent="work">
      <Scene id="title">
        <div className="glass half stack intro">
          <h1>Sign-up in five steps, and two of them can wait.</h1>
          <p className="soft">ARC. Onboarding flow, personal project, February 2024</p>
          <p className="lead">
            ARC is an app for pop culture fans. I designed everything between opening it for the first time and landing
            on the home feed.
          </p>
        </div>
      </Scene>

      <Scene id="problem">
        <div className="glass split">
          <div className="stack intro">
            <h2>One long form, cut into small questions.</h2>
            <p>
              The app needs a lot from a new member: an account, a username, a birthday, a photo, a list of things they
              love. On one screen that is a wall of fields.
            </p>
            <p>
              So each screen asks about one thing. A counter at the top says how many are left, and Back is always in
              the same corner.
            </p>
          </div>
          <div className="screens">
            <Image src={arc2} alt="ARC step 1, create account" />
            <Image src={arc5} alt="ARC step 4, add a photo" />
            <Image src={arc7} alt="ARC, you are all set" />
          </div>
        </div>
      </Scene>

      <Scene id="steps">
        <div className="glass">
          <h2>The first three are needed. The last two have a Skip.</h2>
          <div className="steps">
            <figure>
              <Image src={arc2} alt="Create account screen" />
              <figcaption>
                <h3>1. Account</h3>
                <p>Google sits above the form, so most of the typing is optional.</p>
              </figcaption>
            </figure>
            <figure>
              <Image src={arc3} alt="Username and password screen" />
              <figcaption>
                <h3>2. Name</h3>
                <p>“What’s your made up name?” sounds like the app, not a database.</p>
              </figcaption>
            </figure>
            <figure>
              <Image src={arc4} alt="Bio, date of birth, location and website screen" />
              <figcaption>
                <h3>3. Details</h3>
                <p>Bio, birthday, location and website, kept together.</p>
              </figcaption>
            </figure>
            <figure>
              <Image src={arc5} alt="Add a photo screen" />
              <figcaption>
                <h3>4. Photo</h3>
                <p>Shown as it will look on the profile. Skip is under the button.</p>
              </figcaption>
            </figure>
          </div>
          <p>
            Step five asks what you’re into. Tap a few, or skip it and choose later. Either way the next screen says
            you’re all set.
          </p>
          <Link className="link" href="/#work">
            Back to all work
          </Link>
        </div>
      </Scene>

      <Footer />
    </div>
  );
}
