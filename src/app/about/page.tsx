"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import "./about.css";

const chapters = [
  { id: "intro", number: "01", label: "Intro" },
  { id: "founder", number: "02", label: "Founder" },
  { id: "co-founder", number: "03", label: "Co-founder" },
];

function ChapterNav({ active }: { active: string }) {
  return (
    <div className="about-chapter-bottom">
      <span className="about-chapter-caption">Our story, in three chapters</span>
      <nav aria-label="About Us chapters" className="about-chapter-nav">
        {chapters.map((chapter) => (
          <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === chapter.id ? "location" : undefined}>
            <span>{chapter.number}</span> {chapter.label}
          </a>
        ))}
      </nav>
      <a className="about-scroll-cue" href={active === "intro" ? "#founder" : active === "founder" ? "#co-founder" : "#nandi-footer"}>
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
      <header className="about-header">
        <Link href="/" aria-label="Nandi Farms home" className="about-brand">
          <Image src="/nandi-motion/nandi-logo.png" width={130} height={130} alt="Nandi Farms" priority />
        </Link>
        <nav aria-label="Main navigation" className="about-main-nav">
          <Link href="/categories">Shop</Link>
          <Link href="/categories">Category</Link>
          <Link href="/about" aria-current="page">About Us</Link>
          <button type="button" onClick={() => setIsContactOpen(true)}>Contact Us</button>
          <a href="#nandi-footer">Privacy Policy</a>
        </nav>
        <Link href="/checkout" className="about-basket">Your basket <span>View</span></Link>
      </header>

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

        <section className="about-chapter about-person" id="founder" aria-labelledby="founder-title">
          <div className="about-person-grid">
            <div className="about-portrait-placeholder">Founder photo</div>
            <div className="about-person-copy">
              <p className="about-eyebrow">The founder</p>
              <h2 id="founder-title">Founder Name</h2>
              <p className="about-person-role">Founder</p>
              <p className="about-person-story">Founder’s story goes here.</p>
              <blockquote>A message from the founder.</blockquote>
            </div>
          </div>
          <ChapterNav active="founder" />
        </section>

        <section className="about-chapter about-person" id="co-founder" aria-labelledby="co-founder-title">
          <div className="about-person-grid about-person-grid-reverse">
            <div className="about-person-copy">
              <p className="about-eyebrow">The co-founder</p>
              <h2 id="co-founder-title">Co-founder Name</h2>
              <p className="about-person-role">Co-founder</p>
              <p className="about-person-story">Co-founder’s story goes here.</p>
              <blockquote>A message from the co-founder.</blockquote>
            </div>
            <div className="about-portrait-placeholder">Co-founder photo</div>
          </div>
          <ChapterNav active="co-founder" />
        </section>
      </main>

      <NandiFarmsFooter onOpenContact={() => setIsContactOpen(true)} onOpenSubscription={() => setIsSubModalOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <MilkSubscriptionModal isOpen={isSubModalOpen} onClose={() => setIsSubModalOpen(false)} />
    </div>
  );
}
