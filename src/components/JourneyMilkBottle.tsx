"use client";

import "./JourneyMilkBottle.css";

/**
 * 4-Layer Photographic Depth Composite (Open Bottle, No Cap):
 * Layer 1: Empty glass bottle with reflections & Nandi Farms label
 * Layer 2: Rising milk liquid filling up inside the bottle
 * Layer 3: Pouring milk stream entering inside the bottle
 * Layer 4: Glass front neck rim (ensures stream passes behind the front glass and straight inside)
 */
export default function JourneyMilkBottle() {
  return (
    <div
      className="journey-milk-scene"
      role="img"
      aria-label="Fresh milk pouring inside Nandi Farms bottle"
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

        {/* Layer 3: Pouring milk stream entering inside */}
        <img
          src="/nandi-motion/photos/milk-stream.png"
          alt=""
          className="journey-milk-layer journey-milk-stream"
        />

        {/* Layer 4: Front glass neck rim (stream passes behind front glass rim and inside) */}
        <img
          src="/nandi-motion/photos/milk-empty.png"
          alt=""
          className="journey-milk-layer journey-milk-front-rim"
        />
      </div>
    </div>
  );
}
