"use client";

import { useState } from "react";
import Link from "next/link";
import NandiHeader from "@/components/NandiHeader";
import "./hero-preview.css";

const BACKGROUNDS = [
  { id: "golden", label: "01 • Golden Amber", className: "bg-golden" },
  { id: "mint", label: "02 • Mint Aqua", className: "bg-mint" },
  { id: "coral", label: "03 • Coral Peach", className: "bg-coral" },
  { id: "emerald", label: "04 • Emerald Glow", className: "bg-emerald" },
] as const;

export default function HeroPreviewPage() {
  const [bgIdx, setBgIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const activeBg = BACKGROUNDS[bgIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 12 });
  };

  return (
    <div className={`hero-vibrant-page ${activeBg.className}`}>
      <div className="hero-vibrant-header-shell">
        <NandiHeader />
      </div>

      <main>
        <section
          className={`hero-vibrant-stage ${activeBg.className}`}
          aria-labelledby="vibrant-hero-title"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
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

          {/* Right 3D Animated Stage: Cow Playing + Milk Moving + Floating Fruits */}
          <div
            className="hero-3d-stage"
            style={{
              transform: `perspective(1100px) rotateY(${tilt.x * 0.65}deg) rotateX(${-tilt.y * 0.55}deg)`,
            }}
          >
            {/* Ambient radial glow behind the 3D bottle & calf */}
            <div className="hero-3d-glow" aria-hidden="true" />

            {/* Moving / Falling Creamy Milk Droplets */}
            <div className="hero-3d-droplets" aria-hidden="true">
              <span className="milk-drop drop-1" />
              <span className="milk-drop drop-2" />
              <span className="milk-drop drop-3" />
              <span className="milk-drop drop-4" />
              <span className="milk-drop drop-5" />
              <span className="milk-drop drop-6" />
            </div>

            {/* Playful 3D Cow + Milk Splash + Branded Bottle Cutout */}
            <div className="hero-3d-cutout-wrap">
              <img
                src="/images/hero-3d-cutout.png"
                alt="3D Nandi calf playing beside Nandi Farms milk bottle with creamy milk splash and fresh produce"
                className="hero-3d-cutout-img"
              />
            </div>

            {/* Extra Floating 3D Fruits & Veggies Orbiting */}
            <div className="hero-3d-fruits" aria-hidden="true">
              <img
                src="/nandi-motion/photos/tomato.png"
                alt=""
                className="float-fruit fruit-tomato"
              />
              <img
                src="/nandi-motion/photos/carrot.png"
                alt=""
                className="float-fruit fruit-carrot"
              />
              <img
                src="/nandi-motion/photos/pepper.png"
                alt=""
                className="float-fruit fruit-pepper"
              />
            </div>
          </div>

          {/* Minimalist Vibrant Background Palette Switcher */}
          <div className="hero-scene-switcher" role="tablist" aria-label="Background color palettes">
            {BACKGROUNDS.map((bg, idx) => (
              <button
                key={bg.id}
                type="button"
                role="tab"
                aria-selected={idx === bgIdx}
                className={`hero-scene-pill ${idx === bgIdx ? "is-active" : ""}`}
                onClick={() => setBgIdx(idx)}
              >
                {bg.label}
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
