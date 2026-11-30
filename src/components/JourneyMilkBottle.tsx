"use client";

import "./JourneyMilkBottle.css";

/**
 * 4-Layer Photographic Depth Composite (Open Bottle, No Cap):
 * Layer 1: Empty glass bottle with reflections & Nandi Farms label
 * Layer 2: Rising creamy milk liquid filling up inside the bottle
 * Layer 3: Smooth creamy milk stream pouring from above directly inside
 * Layer 4: Front glass screw threads, rim & condensation droplets overlay (ensures stream is visibly INSIDE glass)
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

        {/* Layer 3: Smooth creamy pouring milk stream entering inside */}
        <img
          src="/nandi-motion/photos/milk-stream.png?v=cream5"
          alt=""
          className="journey-milk-layer journey-milk-stream"
        />

        {/* Layer 4: Front glass screw threads, lip & condensation droplets ON TOP of stream */}
        <img
          src="/nandi-motion/photos/milk-front-glass.png?v=cream5"
          alt=""
          className="journey-milk-layer journey-milk-front-glass"
        />
      </div>
    </div>
  );
}
