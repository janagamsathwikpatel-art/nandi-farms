"use client";

import { useState } from "react";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import NandiHeader from "@/components/NandiHeader";
import Image from "next/image";
import Link from "next/link";
import "./about.css";

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);

  return (
    <div className="about-page">
      <div className="about-header-shell"><NandiHeader /></div>

      <main className="about-editorial">
        <div className="farm-story-shell">
          <section className="farm-story" aria-labelledby="about-heading">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/nandi-farms-story.jpg"
              alt="Nandi Farms journey"
              className="story-image"
            />

            <h1 id="about-heading" className="story-title">
              A storybook you<br />
              scroll through
            </h1>

            <p className="story-subtitle">
              How a family habit became Nandi Farms.
            </p>

            <div className="story-labels">
              <h3>It started at home</h3>
              <h3>Neighbours asked</h3>
              <h3>Nandi Farms today</h3>
            </div>
          </section>
        </div>

        <section className="about-editorial-letter" id="founder-letter" aria-labelledby="founder-heading">
          <div className="about-editorial-section-label"><span>01</span><span>From our home</span></div>
          <div className="about-editorial-letter-body">
            <div className="about-editorial-letter-heading"><h2 id="founder-heading">A simple thought<br />became <em>Nandi Farms.</em></h2><div className="about-editorial-story-trail" aria-label="Our journey"><span>At home</span><span>Shared with neighbours</span><span>Nandi Farms</span></div></div>
            <div className="about-editorial-prose">
              <p>It started at home. We wanted to know where the milk we gave our family came from, so we brought home a cow and a buffalo and began our own little farm.</p>
              <p>We cared for them ourselves. We watched what they were fed and how the milk was handled. There was no business plan behind it. It was simply our way of taking care of our own.</p>
              <p>Then relatives, friends and neighbours started asking for the same milk for their families. That question stayed with us: if we do this for our family, why not share it with more families?</p>
              <p>That small thought became Nandi Farms. We have grown, but the reason remains simple: what reaches your family should be something you can trust.</p>
              <p className="about-editorial-letter-signoff">— Immani Chaitanya</p>
            </div>
          </div>
        </section>

        <section className="about-editorial-chapter about-editorial-chowdary" aria-labelledby="chowdary-heading">
          <div className="about-editorial-chapter-copy">
            <div className="about-editorial-section-label"><span>02</span><span>The people behind the promise</span></div>
            <h2 id="chowdary-heading">Growing with<br /><em>the same care.</em></h2>
            <div className="about-editorial-cofounder-story">
              <p>What began as a way to care for one family grew when other families asked for the same milk. IVR Chowdary works alongside Chaitanya to carry that belief forward.</p>
              <p>As co-founder and managing director, Chowdary helps guide Nandi Farms as it grows, keeping the question from those first days close: would we be happy to bring this home to our own family?</p>
              <p>That simple standard shapes the care behind every bottle we share.</p>
            </div>
            <p className="about-editorial-person-name">IVR Chowdary <span>Co-founder &amp; Managing Director</span></p>
          </div>
          <div className="about-editorial-chapter-photo"><Image src="/images/ivr-chowdary-cofounder.jpeg" alt="IVR Chowdary, co-founder of Nandi Farms" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
        </section>

        <section className="about-editorial-close"><p>From our family to yours</p><h2>Goodness grows<br />when it’s shared.</h2><Link href="/shop">Explore our products <span aria-hidden="true">↗</span></Link></section>
      </main>

      <NandiFarmsFooter
        onOpenContact={() => setIsContactOpen(true)}
        onOpenSubscription={() => setIsSubModalOpen(true)}
      />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <MilkSubscriptionModal isOpen={isSubModalOpen} onClose={() => setIsSubModalOpen(false)} />
    </div>
  );
}
