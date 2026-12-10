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
        <div className="nandi-process-shell">
          <section className="nandi-process" aria-label="Nandi Farms milk production process">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-farm-process.jpg"
              alt="Nandi Farms milk production process"
              className="process-background"
            />

            {/* Nandi Farms Branding */}
            <div className="nandi-brand">
              <h1>Nandi</h1>
              <span className="brand-farms">— FARMS —</span>
            </div>

            <span className="trademark">TM</span>

            {/* Tagline */}
            <p className="nandi-tagline">
              Started for our family, grown for every family.
            </p>

            {/* Process Step 1 */}
            <div className="process-step" style={{ "--x": "8.7%" } as React.CSSProperties}>
              <span className="step-number">1</span>
              <div className="step-text">
                Clean &amp; Hygienic<br />
                Sheds
              </div>
            </div>

            {/* Process Step 2 */}
            <div className="process-step" style={{ "--x": "25.2%" } as React.CSSProperties}>
              <span className="step-number">2</span>
              <div className="step-text">
                Nutritious Green<br />
                Fodder Feeding
              </div>
            </div>

            {/* Process Step 3 */}
            <div className="process-step" style={{ "--x": "41.8%" } as React.CSSProperties}>
              <span className="step-number">3</span>
              <div className="step-text">
                Fresh Milk<br />
                Collection
              </div>
            </div>

            {/* Process Step 4 */}
            <div className="process-step" style={{ "--x": "58.4%" } as React.CSSProperties}>
              <span className="step-number">4</span>
              <div className="step-text">
                Pure &amp; Hygienic<br />
                Milk Packaging
              </div>
            </div>

            {/* Process Step 5 */}
            <div className="process-step" style={{ "--x": "75.3%" } as React.CSSProperties}>
              <span className="step-number">5</span>
              <div className="step-text delivery-text">
                Temperature-Controlled<br />
                Cold Delivery to our store
              </div>
            </div>

            {/* Process Step 6 */}
            <div className="process-step" style={{ "--x": "91.9%" } as React.CSSProperties}>
              <span className="step-number">6</span>
              <div className="step-text">
                Fresh Milk Delivered<br />
                to Your Home
              </div>
            </div>

            {/* Milk Packet Branding */}
            <div className="mini-brand packet-brand">
              <strong>Nandi</strong>
              <small>FARMS</small>
            </div>

            {/* Delivery Truck Branding */}
            <div className="mini-brand truck-brand">
              <strong>Nandi</strong>
              <small>FARMS</small>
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

        <div className="storybook-shell">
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
