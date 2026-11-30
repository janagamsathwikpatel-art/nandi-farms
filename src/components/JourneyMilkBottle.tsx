"use client";

import "./JourneyMilkBottle.css";

/**
 * 5-Layer Photographic Depth Composite (Open Bottle, No Cap):
 * Layer 1: Empty glass bottle with reflections & Nandi Farms label
 * Layer 2: Rising creamy milk liquid filling up inside the bottle
 * Layer 3: Smooth continuous creamy milk stream pouring all the way down inside
 * Layer 4: Front glass screw threads, rim & condensation droplets overlay
 * Layer 5: Front opaque Nandi Farms label mask (ensures stream passes behind label into the base)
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

        {/* Layer 3: Smooth creamy pouring milk stream falling all the way inside */}
        <div className="journey-milk-stream-track">
          <img
            src="/nandi-motion/photos/milk-stream.png?v=cream6"
            alt=""
            className="journey-milk-layer journey-milk-stream"
          />
          <div className="journey-milk-stream-flow" />
        </div>

        {/* Layer 4: Front glass screw threads, lip & condensation droplets ON TOP of stream */}
        <img
          src="/nandi-motion/photos/milk-front-glass.png?v=cream6"
          alt=""
          className="journey-milk-layer journey-milk-front-glass"
        />

        {/* Layer 5: Opaque paper label sits in front of stream so stream pours behind label */}
        <img
          src="/nandi-motion/photos/milk-empty.png"
          alt=""
          className="journey-milk-layer journey-milk-label-mask"
        />
      </div>
    </div>
  );
}
