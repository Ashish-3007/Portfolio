import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import Band from "@/components/Band";
import home from "@/images/navora_home.webp";
import filters from "@/images/navora_filters.webp";
import oldJobs from "@/images/navora_old_jobs.webp";
import bulk from "@/images/navora_bulk.webp";
import oil from "@/images/navora_oil.webp";
import lpg from "@/images/navora_lpg.webp";
import { pageMetadata } from "@/lib/site";
import styles from "./navora.module.css";

export const viewport: Viewport = { themeColor: "#bfe3f0" };

export const metadata = pageMetadata(
  "Navora case study by Ashish Bhogan",
  "Case study: a homepage redesign that makes maritime jobs easier to tell apart and easier to find.",
);

export default function NavoraPage() {
  return (
    <main className={styles.page}>
      <div className="bar">
        <span className="left">Navora case study</span>
        <Link className="skip" href="/#navora">
          Back to portfolio
        </Link>
      </div>

      <header className={styles.opening}>
        <h1>
          <span>Same job title.</span> <span>Three different jobs.</span>
        </h1>
        <p className={styles.lead}>
          Navora recruits for maritime roles. I redesigned its homepage to make jobs easier to find and give the
          developers a starting point.
        </p>
      </header>

      <Band shape="sea" background="#bfe3f0" />

      <figure className={styles.cards}>
        <div>
          <Image src={bulk} alt="Marine Superintendent job card, tagged Bulk, in Shanghai" loading="eager" />
          <Image src={oil} alt="Marine Superintendent job card, tagged Oil and Chemical, in Chennai" loading="eager" />
          <Image src={lpg} alt="Marine Superintendent job card, tagged LPG, in Kochi" loading="eager" />
        </div>
        <figcaption>Three cards from my design. The title matches; the tag tells them apart.</figcaption>
      </figure>

      <dl className={styles.facts}>
        <div>
          <dt>My role</dt>
          <dd>Designer and project manager on this project</dd>
        </div>
        <div>
          <dt>What I made</dt>
          <dd>The homepage design, in Figma</dd>
        </div>
        <div>
          <dt>When</dt>
          <dd>2026</dd>
        </div>
      </dl>

      <section className={styles.split}>
        <div>
          <h2>Eight jobs and no way to search them</h2>
          <p>
            The old homepage listed every job in one section, with no search and no filters. The type of ship matters to
            a candidate, but it sat in brackets under each title.
          </p>
          <p>The top of the page sent people to LinkedIn for the latest vacancies.</p>
        </div>
        <figure>
          <Image src={oldJobs} alt="The old Navora jobs section: eight similar cards in a grid" />
          <figcaption>The old jobs section. Contact details are blurred.</figcaption>
        </figure>
      </section>

      <section className={styles.decision}>
        <div className={styles.heading}>
          <h2>I moved the difference above the title</h2>
          <div>
            <p>
              Three listings can all say Marine Superintendent and mean bulk carriers, LPG, or oil and chemical tankers.
              I turned that detail into a coloured tag at the top of the card, so candidates see it first.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.decision}>
        <div className={styles.heading}>
          <h2>I showed six jobs, not all of them</h2>
          <div>
            <p>
              One homepage section had no room for every job and every type. So it shows six, with search, filters and a
              button to view all openings.
            </p>
            <p>
              The full list would get its own page, which I planned but didn’t design. The cost is one extra click.
            </p>
          </div>
        </div>
        <figure>
          <div className={styles.screen}>
            <Image src={filters} alt="Jobs heading with department, location and job type filters, search, and View All Openings" />
            <video
              src="/navora-jobs.mp4"
              poster="/navora-jobs-poster.webp"
              width={1300}
              height={606}
              controls
              muted
              playsInline
              preload="none"
              aria-label="Six job cards appearing one after another"
            />
          </div>
          <figcaption>The new jobs section. Press play to see the cards arrive.</figcaption>
        </figure>
      </section>

      <section className={styles.decision}>
        <div className={styles.heading}>
          <h2>Then the scope changed</h2>
          <div>
            <p>
              My homepage was the developers’ starting point. After that the scope changed several times, and the live
              site looks different from this design.
            </p>
          </div>
        </div>
        <figure>
          <Image src={home} alt="Top of my Navora homepage, with a container ship seen from above" />
          <figcaption>The top of the homepage I handed over.</figcaption>
        </figure>
      </section>

      <section className={styles.back}>
        <h2>What I’d do next</h2>
        <div>
          <p>
            I’d add a filter for the type of ship. The tags show the difference, but candidates still can’t filter by it.
          </p>
          <p>I’d also design the full jobs page, because that’s where most of the searching would happen.</p>
        </div>
      </section>

      <nav className={styles.next} aria-label="More work">
        <Link href="/#arc">
          <span>Next project</span>
          <strong>ARC</strong>
        </Link>
        <Link href="/">
          <span>Back to</span>
          <strong>Portfolio</strong>
        </Link>
      </nav>
    </main>
  );
}
