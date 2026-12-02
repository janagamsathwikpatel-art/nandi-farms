"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NandiHeader from "@/components/NandiHeader";
import "./hero-preview.css";

interface PillarConfig {
  id: string;
  label: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  themeClass: string;
  specs: { title: string; sub: string }[];
}

const PILLARS: PillarConfig[] = [
  {
    id: "a2-cow",
    label: "01 • A2 Gir Cow Milk",
    titleLine1: "A2 GIR COW",
    titleLine2: "MORNING MILK",
    subtitle: "Single-Farm Untouched Dairy • Emerald Pasture Edition",
    themeClass: "theme-emerald",
    specs: [
      { title: "4:30 AM Milking", sub: "Gentle dawn care in open pastures" },
      { title: "4°C Rapid Chill", sub: "Within 45 mins to lock freshness" },
      { title: "Zero Plastic", sub: "Sterilized 500ml glass bottles" },
    ],
  },
  {
    id: "buffalo",
    label: "02 • Buffalo Milk",
    titleLine1: "CREAMY",
    titleLine2: "BUFFALO MILK",
    subtitle: "Thick Natural Malai • 4°C Cold-Chain Purity",
    themeClass: "theme-cobalt",
    specs: [
      { title: "Rich Cream-Top", sub: "Naturally dense, untouched A2 butterfat" },
      { title: "Zero Mixing", sub: "100% pure single-herd collection" },
      { title: "Before 7 AM", sub: "Delivered fresh to your doorstep" },
    ],
  },
  {
    id: "harvest",
    label: "03 • Today's Harvest",
    titleLine1: "TODAY'S",
    titleLine2: "FARM HARVEST",
    subtitle: "Vine-Ripened Produce • Picked at Dawn",
    themeClass: "theme-terracotta",
    specs: [
      { title: "Zero Chemicals", sub: "Grown naturally in living soil" },
      { title: "Same-Day Pick", sub: "Harvested hours before delivery" },
      { title: "Farm Basket", sub: "Tomatoes, carrots, greens & eggs" },
    ],
  },
];

export default function HeroPreviewPage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, window.innerHeight * 0.9);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isShowcase = scrollProgress > 0.38;
  const activePillar = PILLARS[activePillarIdx];
  const isLightText = isShowcase && activePillar.id !== "harvest";

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 18, y: ny * 12 });
  };

  const jumpToShowcase = () => {
    window.scrollTo({ top: window.innerHeight * 0.85, behavior: "smooth" });
  };

  const jumpToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`dialed-hero-page ${isShowcase ? activePillar.themeClass : "theme-initial"}`}>
      <div className="dialed-scroll-track">
        <div
          className={`dialed-sticky-stage ${isShowcase ? `is-showcase ${activePillar.themeClass}` : "theme-initial"}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Vibrant Curtain Wipe Layer */}
          <div
            className={`dialed-curtain-wipe ${activePillar.themeClass}`}
            style={{
              transform: `translateY(${(1 - Math.min(1, scrollProgress * 1.45)) * 100}%)`,
            }}
            aria-hidden="true"
          />

          {/* Shared Header */}
          <div className={`dialed-header-shell ${isLightText ? "is-light" : ""}`}>
            <NandiHeader />
          </div>

          {/* Background Blurred Depth-of-Field Produce */}
          <div
            className="dialed-depth-bg"
            style={{
              transform: `translate3d(${-tilt.x * 0.4}px, ${-tilt.y * 0.4}px, 0)`,
            }}
            aria-hidden="true"
          >
            <img src="/nandi-motion/photos/tomato.png" alt="" className="depth-item depth-blur-1" />
            <img src="/nandi-motion/photos/carrot.png" alt="" className="depth-item depth-blur-2" />
            <img src="/nandi-motion/photos/pepper.png" alt="" className="depth-item depth-blur-3" />
          </div>

          {/* STATE 1: Initial Massive Headline (fades out on scroll) */}
          <div
            className="dialed-initial-copy"
            style={{
              opacity: Math.max(0, 1 - scrollProgress * 2.2),
              transform: `translateY(${-scrollProgress * 45}px)`,
              pointerEvents: isShowcase ? "none" : "auto",
            }}
          >
            <h1 className="dialed-mega-title">
              PURE DAWN.
              <br />
              FARM TO DOOR.
            </h1>
          </div>

          {/* STATE 2: Scrolled Vibrant Showcase Copy */}
          <div
            className={`dialed-showcase-copy ${isShowcase ? "is-visible" : ""}`}
            aria-hidden={!isShowcase}
          >
            <p className="dialed-showcase-kicker">{activePillar.subtitle}</p>
            <h2 className="dialed-showcase-title">
              {activePillar.titleLine1}
              <br />
              {activePillar.titleLine2}
            </h2>

            <div className="dialed-specs-grid">
              {activePillar.specs.map((spec) => (
                <div key={spec.title} className="dialed-spec-col">
                  <span className="dialed-spec-title">{spec.title}</span>
                  <span className="dialed-spec-sub">{spec.sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Centerpiece / Docked 3D Bottle */}
          <div
            className={`dialed-bottle-stage ${isShowcase ? "is-docked" : ""}`}
            style={{
              transform: isShowcase
                ? `translate3d(${tilt.x * 0.5}px, ${tilt.y * 0.4}px, 0) rotate(-7deg)`
                : `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.35}px, 0) rotate(0deg)`,
            }}
          >
            <div className="dialed-bottle-glow" aria-hidden="true" />
            <img
              src="/nandi-motion/photos/milk-full.png"
              alt="Nandi Farms chilled glass milk bottle"
              className="dialed-bottle-img"
            />
          </div>

          {/* Foreground Sharp Floating Produce */}
          <div
            className="dialed-depth-fg"
            style={{
              transform: `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.7}px, 0)`,
            }}
            aria-hidden="true"
          >
            <img src="/nandi-motion/photos/tomato.png" alt="" className="depth-item depth-fg-1" />
            <img src="/nandi-motion/photos/carrot.png" alt="" className="depth-item depth-fg-2" />
          </div>

          {/* Bottom-Right Floating Trial Card (Initial State) */}
          <div className={`dialed-corner-card ${isShowcase ? "is-hidden" : ""}`}>
            <img
              src="/nandi-motion/photos/milk-full.png"
              alt="500ml A2 Glass Milk Bottle"
              className="dialed-card-thumb"
            />
            <div className="dialed-card-info">
              <span className="dialed-card-title">Morning Milk Trial</span>
              <span className="dialed-card-sub">500ml Glass • A2 Gir Cow</span>
              <div className="dialed-card-actions">
                <Link href="/shop" className="dialed-card-btn">
                  Start Plan →
                </Link>
                <button type="button" className="dialed-scroll-hint" onClick={jumpToShowcase}>
                  Vibrant View ↓
                </button>
              </div>
            </div>
          </div>

          {/* Bottom 3-Pillar Vibrant Palette Switcher (Showcase State) */}
          <div
            className={`dialed-pillar-switcher ${isShowcase ? "is-visible" : ""}`}
            role="tablist"
            aria-label="Nandi Farms Hero Pillars"
          >
            <button
              type="button"
              className="dialed-pillar-pill dialed-top-pill"
              onClick={jumpToTop}
            >
              ↑ Intro
            </button>
            {PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={idx === activePillarIdx}
                className={`dialed-pillar-pill ${idx === activePillarIdx ? "is-active" : ""}`}
                onClick={() => setActivePillarIdx(idx)}
              >
                {pillar.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
