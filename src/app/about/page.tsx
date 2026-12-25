"use client";

import { useState } from "react";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import NandiHeader from "@/components/NandiHeader";
import "./about.css";

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);

  return (
    <div className="about-page">
      <div className="about-header-shell"><NandiHeader /></div>

      <main className="about-editorial">
        <div className="storybook-shell">
          {/* Heritage Blossoming Tree Branch & Bird Etching (Top-Right) */}
          <div className="storybook-branch-stage" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about/blossom-branch-etching.png"
              alt=""
              className="storybook-branch-img"
            />
          </div>

          {/* Matching Sepia Bird & Leaf Branch Etching (Bottom-Left) */}
          <div className="storybook-bird-branch-stage" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about/bird-branch-sepia.png"
              alt=""
              className="storybook-bird-branch-img"
            />
          </div>

          <section className="nandi-storybook nandi-storybook-left" aria-label="IVR Chowdary — Where the farm began">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/storybook-book-2.png"
              alt="IVR Chowdary — Where the farm began"
              className="storybook-background"
            />

            <div className="farm-origin">
              <h2>Where the farm began</h2>
              <p>
                One cow and one buffalo supplied milk for the household. The family paid attention to what
                the animals ate and how the milk was handled.
              </p>
            </div>

            <div className="director-name">IVR Chowdary</div>
            <div className="director-role">Managing Director</div>
          </section>

          <section className="nandi-storybook nandi-storybook-right" aria-label="Immani Chaitanya — When neighbours began asking">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/storybook-book-1.png"
              alt="Immani Chaitanya — When neighbours began asking"
              className="storybook-background"
            />

            <div className="ceo-name">Immani Chaitanya</div>
            <div className="ceo-role">CEO</div>

            <div className="neighbours-story">
              <h2>When neighbours began asking</h2>
              <p>
                The milk the family produced at home became something neighbours wanted to share. That
                family routine was the beginning of Nandi Farms.
              </p>
            </div>
          </section>
        </div>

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

        <div className="nandi-process-shell">
          <section className="nandi-process nandi-process-editorial nandi-daily-process" aria-labelledby="daily-process-heading">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-daily-process-clean.png"
              alt="A cow being cared for, followed by feeding, milk collection, bottling, chilled delivery, and a doorstep handoff"
              className="process-background"
              width={1672}
              height={941}
            />
            <div className="process-header">
              <span className="eyebrow">NANDI FARMS — DAILY PROCESS</span>
              <h1 id="daily-process-heading">Every morning has a story</h1>
              <p>A daily journey of care, purity and trust — from our happy cows to your home.</p>
            </div>

            <div className="daily-step step-01">
              <span className="step-number">01</span>
              <div className="step-content">
                <h2>Care &amp; Grooming at Dawn</h2>
                <p>Our day begins early with gentle care, grooming and a health check for every cow.</p>
              </div>
            </div>
            <div className="daily-step step-02">
              <span className="step-number">02</span>
              <h2>Wholesome<br /> Nutrition</h2>
              <p>A balanced, natural diet of fresh green fodder keeps our cows healthy and content.</p>
            </div>
            <div className="daily-step step-03">
              <span className="step-number">03</span>
              <h2>Hygienic<br /> Milk Collection</h2>
              <p>Fresh milk is collected every morning using clean, food-grade equipment for utmost purity.</p>
            </div>
            <div className="daily-step step-04">
              <span className="step-number">04</span>
              <h2>Bottled<br /> with Care</h2>
              <p>Pure, fresh milk is gently packed in clean, sealed bottles to lock in its natural goodness.</p>
            </div>
            <div className="daily-step step-05">
              <span className="step-number">05</span>
              <h2>Chilled &amp;<br /> On the Move</h2>
              <p>Our refrigerated delivery fleet keeps the milk fresh, safe and at the right temperature, all the way to you.</p>
            </div>
            <div className="daily-step step-06">
              <span className="step-number">06</span>
              <h2>Fresh to<br /> Your Home</h2>
              <p>Delivered with care, so you can enjoy farm-fresh purity and goodness every morning.</p>
            </div>

            <div className="daily-process-brand bottle-brand" aria-label="Nandi Farms"><strong>Nandi</strong><small>— FARMS —</small></div>
            <div className="daily-process-brand truck-brand" aria-label="Nandi Farms"><strong>Nandi</strong><small>— FARMS —</small></div>
            <div className="daily-process-brand shirt-brand" aria-label="Nandi Farms"><strong>Nandi</strong><small>— FARMS —</small></div>
            <div className="daily-process-brand customer-brand" aria-label="Nandi Farms"><strong>Nandi</strong><small>FARMS</small></div>
          </section>
        </div>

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
