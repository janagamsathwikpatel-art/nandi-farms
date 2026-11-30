"use client";

import styles from "./JourneyMilkBottle.module.css";

/**
 * 5-Layer Photographic Composite:
 * Layer 1: Empty glass bottle with reflections & Nandi Farms label
 * Layer 2: Rising milk liquid filling up inside the bottle
 * Layer 3: Pouring milk stream entering inside the bottle
 * Layer 4: Glass front neck rim (ensures stream passes behind the front glass)
 * Layer 5: Gold crown cap that lifts & tilts while pouring, then lowers to seal
 */
export default function JourneyMilkBottle() {
  return (
    <div
      className={styles.scene}
      role="img"
      aria-label="Fresh milk pouring into Nandi Farms bottle with floating gold cap"
    >
      <div className={styles.stage}>
        {/* Layer 1: Empty glass bottle */}
        <img
          src="/nandi-motion/photos/milk-empty.png"
          alt=""
          className={`${styles.layer} ${styles.bottleEmpty}`}
        />

        {/* Layer 2: Rising milk liquid */}
        <img
          src="/nandi-motion/photos/milk-full.png"
          alt=""
          className={`${styles.layer} ${styles.bottleFill}`}
        />

        {/* Layer 3: Pouring milk stream entering inside */}
        <img
          src="/nandi-motion/photos/milk-stream.png"
          alt=""
          className={`${styles.layer} ${styles.milkStream}`}
        />

        {/* Layer 4: Front glass neck rim (stream passes behind front glass) */}
        <img
          src="/nandi-motion/photos/milk-empty.png"
          alt=""
          className={`${styles.layer} ${styles.frontRim}`}
        />

        {/* Layer 5: Gold fitted crown cap */}
        <div className={styles.capWrapper}>
          <img
            src="/nandi-motion/photos/milk-cap-gold-fitted.png"
            alt=""
            className={styles.capImage}
          />
        </div>
      </div>
    </div>
  );
}
