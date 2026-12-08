"use client";

import { useState } from "react";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import NandiHeader from "@/components/NandiHeader";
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

        <section className="founders-section" aria-label="Two paths, one farm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/founders-promise-tree.jpg"
            className="founders-background"
            alt="Nandi Farms founders journey"
          />

          <h1 className="main-heading">
            Two paths, one farm
          </h1>

          {/* Left Founder */}
          <div className="founder-info founder-left">
            <h2>IMMANI CHAITANYA</h2>
            <p>CEO</p>
          </div>

          {/* Right Founder */}
          <div className="founder-info founder-right">
            <h2>IVR CHOWDARY</h2>
            <p>Managing Director</p>
          </div>

          {/* Left Timeline */}
          <div className="timeline timeline-left">
            <div className="milestone">
              <h3>Before Nandi Farms</h3>
              <p>Experience before the farm</p>
            </div>

            <div className="milestone">
              <h3>Starting the farm</h3>
              <p>Their part in starting the business</p>
            </div>

            <div className="milestone">
              <h3>Today</h3>
              <p>What they lead today</p>
            </div>
          </div>

          {/* Right Timeline */}
          <div className="timeline timeline-right">
            <div className="milestone">
              <h3>Before Nandi Farms</h3>
              <p>Experience before the farm</p>
            </div>

            <div className="milestone">
              <h3>Starting the farm</h3>
              <p>Their part in starting the farm</p>
            </div>

            <div className="milestone">
              <h3>Today</h3>
              <p>What they lead today</p>
            </div>
          </div>

          <h2 className="farm-name">Nandi Farms</h2>
        </section>

        <section className="then-now-section" aria-labelledby="then-now-heading">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/then-now-background.jpg"
            alt="Nandi Farms then and now"
            className="then-now-background"
          />

          <div className="then-now-heading">
            <h2 id="then-now-heading">Then and now</h2>
            <p>From a family habit to Nandi Farms.</p>
          </div>

          <div className="early-days">
            <h3>The early days</h3>
            <p>Milk for our own household.</p>
          </div>

          <div className="farm-today">
            <h3>Nandi Farms today</h3>
            <p>A family habit shared with our neighbours.</p>
          </div>
        </section>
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
