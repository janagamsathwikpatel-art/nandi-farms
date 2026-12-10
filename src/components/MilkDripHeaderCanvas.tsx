"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the creamy A2 milk-drip header (/images/milk-header-creamy-v3.png) onto
 * a 60fps canvas with a smooth, natural viscous downward gravity swell (zero VFX wobble).
 */
export default function MilkDripHeaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = "/images/milk-header-creamy-v3.png";

    let rafId = 0;
    let active = true;
    const start = performance.now();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderFrame = (now: number) => {
      if (!active) return;
      if (img.complete && img.naturalWidth > 0) {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const extraH = 18;
        if (canvas.width !== w || canvas.height !== h + extraH) {
          canvas.width = w;
          canvas.height = h + extraH;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        if (prefersReduced) {
          ctx.drawImage(img, 0, 0, w, h);
          return;
        }

        const elapsed = (now - start) / 1000;
        const phase = elapsed * 1.45; // smooth ~4.3s natural viscous cycle
        const swell = 1 + 0.042 * (0.5 - 0.5 * Math.cos(phase));
        ctx.drawImage(img, 0, 0, w, h * swell);
      }
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const onLoad = () => {
      rafId = window.requestAnimationFrame(renderFrame);
    };

    if (img.complete) {
      onLoad();
    } else {
      img.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      img.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute top-0 right-0 left-0 z-[1] select-none"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="block h-[175px] w-full object-fill drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] sm:h-[235px]"
      />
    </div>
  );
}
