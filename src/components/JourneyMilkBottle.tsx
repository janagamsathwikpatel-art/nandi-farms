"use client";

import "./JourneyMilkBottle.css";

/**
 * 2-Layer Photographic Depth Composite (Open Bottle, No Cap):
 * Layer 1: Empty glass bottle with reflections & Nandi Farms label
 * Layer 2: Rising creamy milk liquid filling up inside the bottle
 */
export default function JourneyMilkBottle() {
  return (
    <div
      className="journey-milk-scene"
      role="img"
      aria-label="Nandi Farms fresh milk bottle"
    >
      <div className="journey-milk-stage">
        {/* Layer 1: Empty glass bottle */}
        <img
          src="/nandi-motion/photos/milk-empty.png"
          alt=""
          className="journey-milk-layer journey-milk-empty"
        />

        {/* Layer 2: Rising milk liquid */}
        <img
          src="/nandi-motion/photos/milk-full.png"
          alt=""
          className="journey-milk-layer journey-milk-fill"
        />
      </div>
    </div>
  );
}
