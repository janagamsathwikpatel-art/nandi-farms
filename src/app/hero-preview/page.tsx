"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NandiHeader from "@/components/NandiHeader";
import "./hero-preview.css";

interface PaletteConfig {
  id: string;
  label: string;
  themeClass: string;
  isDarkText: boolean;
}

const PALETTES: PaletteConfig[] = [
  { id: "forest", label: "01 • Forest & Gold", themeClass: "ch-forest", isDarkText: false },
  { id: "teal", label: "02 • Pastel Teal", themeClass: "ch-teal", isDarkText: true },
  { id: "sage", label: "03 • Sage Pastel", themeClass: "ch-sage", isDarkText: true },
  { id: "cream", label: "04 • Vintage Cream", themeClass: "ch-cream", isDarkText: true },
  { id: "retro", label: "05 • Retro Sage", themeClass: "ch-retro", isDarkText: false },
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
  const activePalette = PALETTES[activeIdx];
  const isLightText = isShowcase && !activePalette.isDarkText;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 18, y: ny * 12 });
  };

  return (
    <div className={`dialed-hero-page ${isShowcase ? activePalette.themeClass : "theme-initial"}`}>
      <div className="dialed-scroll-track">
        <div
          className={`dialed-sticky-stage ${isShowcase ? `is-showcase ${activePalette.themeClass}` : "theme-initial"}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* ColorHunt Curtain Wipe Layer */}
          <div
            className={`dialed-curtain-wipe ${activePalette.themeClass}`}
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

          {/* STATE 1: Initial Massive Headline */}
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

          {/* STATE 2: Clean Scrolled Showcase Copy (no 3-column spec strip) */}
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

          {/* Centerpiece / Docked 3D Bottle */}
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

          {/* Bottom 5 ColorHunt Palette Switcher (always accessible) */}
          <div
            className="dialed-pillar-switcher is-visible"
            role="tablist"
            aria-label="ColorHunt Hero Palettes"
          >
            {PALETTES.map((p, idx) => (
              <button
                key={p.id}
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
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
