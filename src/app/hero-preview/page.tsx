"use client";

import { useState } from "react";
import Link from "next/link";
import NandiHeader from "@/components/NandiHeader";
import "./hero-preview.css";

export default function HeroPreviewPage() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 10 });
  };

  return (
    <div className="hero-vibrant-page">
      <div className="hero-vibrant-header-shell">
        <NandiHeader />
      </div>

      <main>
        <section
          className="hero-vibrant-stage"
          aria-labelledby="vibrant-hero-title"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Animated vibrant background artwork with gentle parallax & breathing */}
          <div
            className="hero-vibrant-backdrop"
            style={{
              transform: `translate3d(${-tilt.x}px, ${-tilt.y}px, 0) scale(1.05)`,
            }}
          >
            <img
              src="/images/hero-vibrant-mascot.jpg"
              alt="Nandi Farms fresh A2 milk bottle with Nandi calf mascot and harvest"
              className="hero-vibrant-img"
            />
          </div>

          {/* Animated golden sunbeams & emerald shimmer */}
          <div className="hero-vibrant-sunbeams" aria-hidden="true" />
          <div className="hero-vibrant-scrim" aria-hidden="true" />

          {/* Floating morning light motes & droplets */}
          <div className="hero-vibrant-particles" aria-hidden="true">
            <span className="mote mote-1" />
            <span className="mote mote-2" />
            <span className="mote mote-3" />
            <span className="mote mote-4" />
            <span className="mote mote-5" />
            <span className="mote mote-6" />
          </div>

          {/* Left Editorial Copy */}
          <div className="hero-vibrant-content">
            <p className="hero-vibrant-eyebrow">
              GROWN WITH CARE. ROOTED IN NATURE.
            </p>
            <h1 id="vibrant-hero-title" className="hero-vibrant-title">
              Goodness,
              <br />
              <em>from the ground up.</em>
            </h1>
            <p className="hero-vibrant-desc">
              Morning milk. A colourful harvest.
              <br />
              Little things that make every day better.
            </p>
            <div className="hero-vibrant-actions">
              <Link href="/shop" className="hero-vibrant-cta">
                <span>Follow our story</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/categories" className="hero-vibrant-secondary">
                Explore milk journey
              </Link>
            </div>
            <p className="hero-vibrant-foot">A little closer to your food.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
