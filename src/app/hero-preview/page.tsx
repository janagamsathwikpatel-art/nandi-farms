"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NandiHeader from "@/components/NandiHeader";
import "./hero-preview.css";

interface ColorTemplate {
  id: string;
  label: string;
  themeClass: string;
}

const TEMPLATES: ColorTemplate[] = [
  { id: "plum", label: "01 • Porcelain → Velvet Plum", themeClass: "tpl-plum" },
  { id: "indigo", label: "02 • Butter → Midnight Indigo", themeClass: "tpl-indigo" },
  { id: "burgundy", label: "03 • Rosewater → Burgundy", themeClass: "tpl-burgundy" },
  { id: "ocean", label: "04 • Ice Mint → Ocean Teal", themeClass: "tpl-ocean" },
  { id: "terracotta", label: "05 • Alabaster → Burnt Terracotta", themeClass: "tpl-terracotta" },
];

export default function HeroPreviewPage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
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
  const activeTemplate = TEMPLATES[activeIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 18, y: ny * 12 });
  };

  return (
    <div className={`dialed-hero-page ${activeTemplate.themeClass}`}>
      <div className="dialed-scroll-track">
        <div
          className={`dialed-sticky-stage ${activeTemplate.themeClass} ${isShowcase ? "is-showcase" : ""}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Second Page: Full Thick Color Curtain Wipe */}
          <div
            className={`dialed-curtain-wipe ${activeTemplate.themeClass}`}
            style={{
              transform: `translateY(${(1 - Math.min(1, scrollProgress * 1.45)) * 100}%)`,
            }}
            aria-hidden="true"
          />

          {/* Shared Header */}
          <div className={`dialed-header-shell ${isShowcase ? "is-light" : ""}`}>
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

          {/* FIRST PAGE (Light Color): Initial Massive Headline */}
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

          {/* SECOND PAGE (Thick Color): Clean Scrolled Showcase Copy */}
          <div
            className={`dialed-showcase-copy ${isShowcase ? "is-visible" : ""}`}
            aria-hidden={!isShowcase}
          >
            <h2 className="dialed-showcase-title">
              PURE DAWN.
              <br />
              FARM TO DOOR.
            </h2>
            <p className="dialed-showcase-sub">
              Morning milk. A colourful harvest.
              <br />
              Little things that make every day better.
            </p>
            <Link href="/shop" className="dialed-showcase-cta">
              Follow our story →
            </Link>
          </div>

          {/* Centerpiece / Docked Bottle */}
          <div
            className={`dialed-bottle-stage ${isShowcase ? "is-docked" : ""}`}
            style={{
              transform: isShowcase
                ? `translate3d(${tilt.x * 0.5}px, ${tilt.y * 0.4}px, 0) rotate(-7deg)`
                : `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.35}px, 0) rotate(0deg)`,
            }}
          >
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

          {/* Bottom 5 Unique Color Template Switcher */}
          <div
            className="dialed-pillar-switcher is-visible"
            role="tablist"
            aria-label="Unique Light to Thick Color Templates"
          >
            {TEMPLATES.map((tpl, idx) => (
              <button
                key={tpl.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`dialed-pillar-pill ${idx === activeIdx ? "is-active" : ""}`}
                onClick={() => {
                  setActiveIdx(idx);
                  if (!isShowcase) {
                    window.scrollTo({ top: window.innerHeight * 0.85, behavior: "smooth" });
                  }
                }}
              >
                {tpl.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
