"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NandiHeader from "@/components/NandiHeader";
import "./HeroWarmSand.css";

/**
 * Dialed-inspired 2-stage scroll hero in Nandi Farms' Light Cream (#F7F1E7)
 * to Warm Sand (#CAA789) palette with depth-of-field floating produce.
 */
export default function HeroWarmSand() {
  const [scrollProgress, setScrollProgress] = useState(0);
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

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 18, y: ny * 12 });
  };

  return (
    <section className="warm-hero-track" aria-label="Nandi Farms Hero">
      <div
        className={`warm-hero-stage ${isShowcase ? "is-showcase" : ""}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        {/* Second Page Curtain Wipe (#CAA789 Warm Sand) */}
        <div
          className="warm-hero-curtain"
          style={{
            transform: `translateY(${(1 - Math.min(1, scrollProgress * 1.45)) * 100}%)`,
          }}
          aria-hidden="true"
        />

        {/* Shared Header */}
        <div className="warm-hero-header">
          <NandiHeader />
        </div>

        {/* Background Blurred Depth-of-Field Produce */}
        <div
          className="warm-depth-bg"
          style={{
            transform: `translate3d(${-tilt.x * 0.4}px, ${-tilt.y * 0.4}px, 0)`,
          }}
          aria-hidden="true"
        >
          <img src="/nandi-motion/photos/tomato.png" alt="" className="warm-depth-item warm-blur-1" />
          <img src="/nandi-motion/photos/carrot.png" alt="" className="warm-depth-item warm-blur-2" />
          <img src="/nandi-motion/photos/pepper.png" alt="" className="warm-depth-item warm-blur-3" />
        </div>

        {/* First Page: Light Cream (#F7F1E7) Massive Headline */}
        <div
          className="warm-initial-copy"
          style={{
            opacity: Math.max(0, 1 - scrollProgress * 2.2),
            transform: `translateY(${-scrollProgress * 45}px)`,
            pointerEvents: isShowcase ? "none" : "auto",
          }}
        >
          <h1 className="warm-mega-title">
            PURE DAWN.
            <br />
            FARM TO DOOR.
          </h1>
        </div>

        {/* Second Page: Warm Sand (#CAA789) Editorial Showcase */}
        <div
          className={`warm-showcase-copy ${isShowcase ? "is-visible" : ""}`}
          aria-hidden={!isShowcase}
        >
          <h2 className="warm-showcase-title">
            PURE DAWN.
            <br />
            FARM TO DOOR.
          </h2>
          <p className="warm-showcase-sub">
            Morning milk. A colourful harvest.
            <br />
            Little things that make every day better.
          </p>
          <Link href="/shop" className="warm-showcase-cta">
            Follow our story →
          </Link>
        </div>

        {/* Centerpiece / Docked Bottle */}
        <div
          className={`warm-bottle-stage ${isShowcase ? "is-docked" : ""}`}
          style={{
            transform: isShowcase
              ? `translate3d(${tilt.x * 0.5}px, ${tilt.y * 0.4}px, 0) rotate(-7deg)`
              : `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.35}px, 0) rotate(0deg)`,
          }}
        >
          <img
            src="/nandi-motion/photos/milk-full.png"
            alt="Nandi Farms chilled glass milk bottle"
            className="warm-bottle-img"
          />
        </div>

        {/* Foreground Sharp Floating Produce */}
        <div
          className="warm-depth-fg"
          style={{
            transform: `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.7}px, 0)`,
          }}
          aria-hidden="true"
        >
          <img src="/nandi-motion/photos/tomato.png" alt="" className="warm-depth-item warm-fg-1" />
          <img src="/nandi-motion/photos/carrot.png" alt="" className="warm-depth-item warm-fg-2" />
        </div>
      </div>
    </section>
  );
}
