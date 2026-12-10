"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const minDuration = 950;

    const tick = (now: number) => {
      const elapsed = now - start;
      const target = Math.min(100, (elapsed / minDuration) * 100);
      setProgress(target);

      if (elapsed < minDuration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setTimeout(() => setReady(true), 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      aria-hidden={ready}
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        background: "#f4eddf",
        zIndex: 9999,
        opacity: ready ? 0 : 1,
        visibility: ready ? "hidden" : "visible",
        pointerEvents: ready ? "none" : "auto",
        transition: "opacity 0.9s ease, visibility 0.9s ease",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/nandi-motion/nandi-logo.png"
        alt="Nandi Farms"
        style={{
          width: 145,
          height: 145,
          objectFit: "contain",
          marginBottom: 30,
        }}
      />
      <p
        style={{
          fontFamily: "var(--font-serif), Georgia, serif",
          fontSize: 22,
          color: "#293a25",
          margin: 0,
        }}
      >
        Good things take a little care.
      </p>
      <div
        style={{
          width: 160,
          background: "rgba(41, 58, 37, 0.11)",
          height: 2,
          marginTop: 22,
          overflow: "hidden",
        }}
      >
        <i
          style={{
            display: "block",
            background: "#566b38",
            width: "100%",
            height: "100%",
            transformOrigin: "left",
            transform: `scaleX(${progress / 100})`,
            transition: "transform 0.15s linear",
          }}
        />
      </div>
      <span
        style={{
          fontSize: 9,
          letterSpacing: "0.15em",
          marginTop: 13,
          color: "#293a25",
        }}
      >
        {Math.round(progress)}%
      </span>
    </div>
  );
}
