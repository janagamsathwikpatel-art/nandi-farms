"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const splitSections = gsap.utils.toArray<HTMLElement>(".about-split-section");
        splitSections.forEach((section) => {
          const arch = section.querySelector<HTMLElement>(".about-split-arch");
          const letter = section.querySelector<HTMLElement>(".about-split-letter");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=850",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });

          if (arch) {
            tl.fromTo(arch, { y: 40 }, { y: -90, ease: "none" }, 0);
          }
          if (letter) {
            tl.fromTo(letter, { y: 70 }, { y: -130, ease: "none" }, 0);
          }
        });
      }, mainRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="about-page">
      <div className="about-header-shell"><NandiHeader /></div>

      <main ref={mainRef}>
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

        <section className="about-split-section" id="founder" aria-labelledby="founder-title">
          {/* Layer 1: Sticky Stationary Split Background */}
          <div className="about-split-sticky-bg" aria-hidden="true">
            <div className="about-split-bg-grid">
              <div className="about-split-green">
                <span className="about-split-badge">Chapter 02 • The Founder</span>
                <span className="about-split-num">02</span>
                <div className="about-split-caption">
                  <p className="about-split-name">IMMANI CHAITANYA</p>
                  <p className="about-split-role">Founder &amp; CEO • Nandi Farms</p>
                </div>
              </div>
              <div className="about-split-cream">
                <div className="about-split-horizon-etch" />
              </div>
            </div>
          </div>

          {/* Layer 2: Scrolling Foreground (Arched Portrait & Letter glide over stationary background) */}
          <div className="about-split-foreground">
            <figure className="about-split-arch">
              <Image
                src="/images/immani-chaitanya-founder.jpeg"
                width={1254}
                height={1254}
                sizes="(max-width: 900px) 78vw, 345px"
                alt="Immani Chaitanya, Founder and CEO of Nandi Farms"
              />
              <figcaption className="about-split-mobile-caption">
                <h2 id="founder-title">IMMANI CHAITANYA</h2>
                <p>Founder &amp; CEO • Nandi Farms</p>
              </figcaption>
            </figure>

            <div className="about-split-letter">
              <span className="about-split-kicker">A Message From The Founder</span>
              <h3>
                It started at home —<br />
                <em>with Laxmi.</em>
              </h3>
              <p>We had a simple thought — if it is for our family, we should know exactly where it comes from.</p>
              <p>
                So we brought home our very first cow — we named her <strong>Laxmi</strong> — along with a buffalo,
                and began our own little farm.
              </p>
              <p>
                Tending to Laxmi every dawn, watching her green fodder, and tasting her pure cream-top milk changed
                how we saw food. Relatives, friends and neighbours soon began asking for that exact same nourishment
                for their families too.
              </p>
              <blockquote>
                If we are doing this for our family with Laxmi, why not share this trust with more families?
              </blockquote>
              <p>
                That quiet conviction became <strong>NANDI FARMS</strong> — a farm built on unconditional family
                trust.
              </p>
            </div>
          </div>
          <ChapterNav active="founder" />
        </section>

        <section className="about-split-section about-split-section--reverse" id="co-founder" aria-labelledby="co-founder-title">
          {/* Layer 1: Sticky Stationary Split Background (Mirrored Right Green Band) */}
          <div className="about-split-sticky-bg" aria-hidden="true">
            <div className="about-split-bg-grid about-split-bg-grid--reverse">
              <div className="about-split-cream">
                <div className="about-split-horizon-etch" />
              </div>
              <div className="about-split-green about-split-green--right">
                <span className="about-split-badge">Chapter 03 • Co-founder</span>
                <span className="about-split-num">03</span>
                <div className="about-split-caption">
                  <p className="about-split-name">IVR CHOWDARY</p>
                  <p className="about-split-role">Co-founder &amp; Managing Director</p>
                </div>
              </div>
            </div>
          </div>

          {/* Layer 2: Scrolling Foreground (Letter & Arched Portrait glide over stationary background) */}
          <div className="about-split-foreground about-split-foreground--reverse">
            <div className="about-split-letter">
              <span className="about-split-kicker">A Message From The Managing Director</span>
              <h3>
                Carrying <em>Laxmi&apos;s</em> promise<br />
                forward every dawn.
              </h3>
              <p>
                When Chaitanya brought <strong>Laxmi</strong> home, it wasn&apos;t a business plan — it was a quiet
                family vow of pure nourishment.
              </p>
              <p>
                As we opened our farm to families across Hyderabad, my responsibility as Managing Director became
                preserving that exact backyard honesty at every step: natural green fodder, gentle cow care, untouched
                milking, 4°C chilling within minutes, and reusable glass bottles delivered before sunrise.
              </p>
              <blockquote>
                If it isn&apos;t pure enough for our own family&apos;s table, it will never leave our farm gates.
              </blockquote>
              <p>
                We don&apos;t measure success by size — we measure it by every family that trusts us with their daily
                health.
              </p>
            </div>

            <figure className="about-split-arch about-split-arch--right">
              <Image
                src="/images/ivr-chowdary-cofounder.jpeg"
                width={1086}
                height={1448}
                sizes="(max-width: 900px) 78vw, 345px"
                alt="IVR Chowdary, Co-founder and Managing Director of Nandi Farms"
              />
              <figcaption className="about-split-mobile-caption">
                <h2 id="co-founder-title">IVR CHOWDARY</h2>
                <p>Co-founder &amp; Managing Director</p>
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
