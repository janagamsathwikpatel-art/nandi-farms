"use client";

import { useState } from "react";
import Link from "next/link";
import NandiHeader from "@/components/NandiHeader";
import "./hero-preview.css";

const SCENES = [
  {
    id: "studio",
    label: "01 • Studio Minimalist",
    src: "/images/hero-luxury-studio.jpg",
    alt: "Chilled Nandi Farms glass milk bottle on linen with fresh vine tomatoes and carrots",
  },
  {
    id: "heritage",
    label: "02 • Vibrant Farm Morning",
    src: "/images/hero-luxury-heritage.jpg",
    alt: "Nandi Farms glass milk bottle with brass vessel, harvest basket, and grazing Gir cow at sunrise",
  },
  {
    id: "dawn",
    label: "03 • Golden Dawn Pasture",
    src: "/images/hero-luxury-dawn.jpg",
    alt: "Nandi Farms glass milk bottle on weathered oak table overlooking misty sunrise pasture",
  },
] as const;

export default function HeroPreviewPage() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const activeScene = SCENES[sceneIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 14, y: ny * 8 });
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
          {/* Real Luxury Photography Backdrop with subtle parallax & breathing zoom */}
          <div
            className="hero-vibrant-backdrop"
            style={{
              transform: `translate3d(${-tilt.x}px, ${-tilt.y}px, 0) scale(1.04)`,
            }}
          >
            <img
              key={activeScene.id}
              src={activeScene.src}
              alt={activeScene.alt}
              className="hero-vibrant-img"
            />
          </div>

          {/* Subtle golden morning sunbeam & readable warm-cream left scrim */}
          <div className="hero-vibrant-sunbeams" aria-hidden="true" />
          <div className="hero-vibrant-scrim" aria-hidden="true" />

          {/* Floating morning light motes */}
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

          {/* Minimalist scene switcher to compare the 3 real-photography options live */}
          <div className="hero-scene-switcher" role="tablist" aria-label="Hero photography styles">
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === sceneIdx}
                className={`hero-scene-pill ${idx === sceneIdx ? "is-active" : ""}`}
                onClick={() => setSceneIdx(idx)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
