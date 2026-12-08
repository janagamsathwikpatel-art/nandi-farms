"use client";

import { useState } from "react";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import NandiHeader from "@/components/NandiHeader";
import Image from "next/image";
import Link from "next/link";
import "./about.css";

const JOURNEY_STORIES = [
  "It started at home, with a simple love for fresh milk.",
  "Then our neighbours started asking for the same milk.",
  "A small family habit grew into Nandi Farms.",
];

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(1);
  const [storyAnimKey, setStoryAnimKey] = useState(0);

  const showStory = (index: number) => {
    setActiveStoryIndex(index);
    setStoryAnimKey((k) => k + 1);
  };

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

        <section className="farm-journey" id="founder-letter" aria-labelledby="journey-heading">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/farm-journey.jpg"
            alt="Nandi Farms journey"
            className="journey-image"
          />

          <div className="journey-heading">
            <h2 id="journey-heading">From one doorstep to the next</h2>
            <p>Follow the story of how Nandi Farms began.</p>
          </div>

          <button
            type="button"
            className="farm-marker home"
            onClick={() => showStory(0)}
          >
            Our home
          </button>

          <button
            type="button"
            className="farm-marker neighbours"
            onClick={() => showStory(1)}
          >
            Our neighbours
          </button>

          <button
            type="button"
            className="farm-marker farm"
            onClick={() => showStory(2)}
          >
            Nandi Farms
          </button>

          <div
            key={storyAnimKey}
            className={`story-popup ${storyAnimKey > 0 ? "animate" : ""}`}
            id="storyPopup"
          >
            {JOURNEY_STORIES[activeStoryIndex]}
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
