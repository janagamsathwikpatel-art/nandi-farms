"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import "./about.css";
import NandiHeader from "@/components/NandiHeader";

const chapters = [
  { id: "intro", number: "01", label: "Intro" },
  { id: "founder", number: "02", label: "Founder" },
  { id: "co-founder", number: "03", label: "Co-founder" },
  { id: "laxmi", number: "04", label: "Laxmi" },
];

function ChapterNav({ active }: { active: string }) {
  const nextHref =
    active === "intro"
      ? "#founder"
      : active === "founder"
        ? "#co-founder"
        : active === "co-founder"
          ? "#laxmi"
          : "#nandi-footer";

  return (
    <div className="about-chapter-bottom">
      <span className="about-chapter-caption">Our story, in four chapters</span>
      <nav aria-label="About Us chapters" className="about-chapter-nav">
        {chapters.map((chapter) => (
          <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === chapter.id ? "location" : undefined}>
            <span>{chapter.number}</span> {chapter.label}
          </a>
        ))}
      </nav>
      <a className="about-scroll-cue" href={nextHref}>
        Scroll to discover <ArrowDown size={21} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);

  return (
    <div className="about-page">
      <div className="about-header-shell"><NandiHeader /></div>

      <main>
        <section className="about-chapter about-intro" id="intro" aria-labelledby="about-title">
          <div className="about-intro-copy">
            <p className="about-eyebrow">Grown with care. Rooted in nature.</p>
            <h1 id="about-title">The people<br /><em>behind the farm.</em></h1>
            <p className="about-intro-description">A story of care, family and everyday goodness.</p>
            <a className="about-button" href="#founder">Meet the founders <ArrowUpRight size={20} aria-hidden="true" /></a>
          </div>
          <div className="about-intro-art" aria-hidden="true">
            <span>OUR<br />STORY</span>
            <Image src="/images/about-story-still-life.png" width={1536} height={1024} alt="" priority />
          </div>
          <ChapterNav active="intro" />
        </section>

        <section className="about-chapter about-person about-chapter-leadership" id="founder" aria-labelledby="founder-title">
          <div className="about-classic-card">
            <figure className="about-classic-portrait-frame">
              <Image
                src="/images/immani-chaitanya-founder.jpeg"
                width={1254}
                height={1254}
                sizes="(max-width: 800px) 84vw, 340px"
                alt="Immani Chaitanya, Founder and CEO of Nandi Farms"
              />
              <figcaption>
                <h2 id="founder-title">IMMANI CHAITANYA</h2>
                <p className="about-person-role">Founder &amp; CEO</p>
              </figcaption>
            </figure>
            <div className="about-founder-letter about-classic-letter">
              <span className="about-classic-chapter-tag">02 • The Founder</span>
              <h3>A message from the founder.</h3>
              <p className="about-founder-opening">It started at home — with Laxmi.</p>
              <p>We had a simple thought — if it is for our family, we should know where it comes from.</p>
              <p>
                So we brought home our very first cow — we named her <strong>Laxmi</strong> — along with a buffalo,
                and started our own little farm.
              </p>
              <p>
                We took care of Laxmi ourselves every dawn, watched what she was fed, how the milk was handled, and
                most importantly, we knew exactly what was going into our family&apos;s home.
              </p>
              <p>
                There was no business behind it. It was simply <strong>our way of taking care of our own.</strong>
              </p>
              <p>
                Slowly, relatives, friends and neighbours noticed and started asking if they could get the same milk
                for their families too.
              </p>
              <blockquote>If we are doing this for our family with Laxmi, why not share it with more families?</blockquote>
              <p>
                That small thought became <strong>NANDI FARMS</strong> — built on the timeless belief that what
                reaches your family should always be something you can trust.
              </p>
            </div>
          </div>
          <ChapterNav active="founder" />
        </section>

        <section className="about-chapter about-person about-chapter-leadership" id="co-founder" aria-labelledby="co-founder-title">
          <div className="about-classic-card about-classic-card-reverse">
            <div className="about-founder-letter about-classic-letter">
              <span className="about-classic-chapter-tag">03 • The Co-founder</span>
              <h3>A message from the Managing Director.</h3>
              <p className="about-founder-opening">Carrying Laxmi&apos;s promise forward.</p>
              <p>
                When Chaitanya brought <strong>Laxmi</strong> home, there was no business behind it — only a deep
                commitment to keep our own family healthy and nourished.
              </p>
              <p>
                As we opened our farm to families across Hyderabad, my responsibility as Managing Director became
                protecting that exact same backyard honesty at every step: natural green fodder, ethical cattle care,
                untouched milking, 4°C chilling within minutes, and fresh glass bottles delivered before sunrise.
              </p>
              <blockquote>If it isn&apos;t pure enough for our own family&apos;s table, it will never leave our farm gates.</blockquote>
              <p>
                We are growing, yet every morning bottle still carries the same care we began with Laxmi at home.
              </p>
            </div>
            <figure className="about-classic-portrait-frame">
              <Image
                src="/images/ivr-chowdary-cofounder.jpeg"
                width={1086}
                height={1448}
                sizes="(max-width: 800px) 84vw, 340px"
                alt="IVR Chowdary, Co-founder and Managing Director of Nandi Farms"
              />
              <figcaption>
                <h2 id="co-founder-title">IVR CHOWDARY</h2>
                <p className="about-person-role">Co-founder &amp; Managing Director</p>
              </figcaption>
            </figure>
          </div>
          <ChapterNav active="co-founder" />
        </section>

        <section className="about-chapter about-person about-laxmi" id="laxmi" aria-labelledby="laxmi-title">
          <div className="about-person-grid about-laxmi-grid">
            <div className="about-laxmi-portrait">
              <Image
                src="/images/laxmi-first-cow.jpg"
                width={1200}
                height={896}
                sizes="(max-width: 800px) 90vw, 45vw"
                alt="Laxmi — The first indigenous cow that inspired Nandi Farms"
              />
            </div>
            <div className="about-laxmi-copy">
              <p className="about-eyebrow">Our First Cow</p>
              <h2 id="laxmi-title">
                Meet <em>Laxmi</em>,<br />where it all began.
              </h2>
              <p className="about-person-story">
                Before there were stainless steel chillers or sunrise routes across Hyderabad, there was{" "}
                <strong>Laxmi</strong> — the very first indigenous cow our family brought home.
              </p>
              <p className="about-laxmi-body">
                She was never treated like livestock; she was family. Fed natural green grass, sheltered in peace, and
                tended by hand every dawn, Laxmi showed us what pure, untouched A2 milk truly tastes and feels like.
              </p>
              <p className="about-laxmi-body">
                Every promise our Founders share today traces directly back to her. As our herd has grown across open
                pastures, Laxmi&apos;s gentle care remains our golden standard for every cow at Nandi Farms.
              </p>
              <div className="about-laxmi-pillars" aria-label="Laxmi heritage values">
                <span>The First Gir Cow</span>
                <span>Ethical Family Care</span>
                <span>Zero Hormones</span>
              </div>
              <blockquote>One gentle cow at home became the heartbeat of a thousand family mornings.</blockquote>
            </div>
          </div>
          <ChapterNav active="laxmi" />
        </section>
      </main>

      <NandiFarmsFooter onOpenContact={() => setIsContactOpen(true)} onOpenSubscription={() => setIsSubModalOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <MilkSubscriptionModal isOpen={isSubModalOpen} onClose={() => setIsSubModalOpen(false)} />
    </div>
  );
}
