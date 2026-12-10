"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the thick, creamy A2 milk-drip header onto a 60fps canvas with a gentle
 * viscous liquid wave & swell directly below the fixed top bar (zero extra droplets).
 */
export default function MilkDripHeaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = "/images/milk-header-creamy-v4.png";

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
        const extraH = 26;
        if (canvas.width !== w || canvas.height !== h + extraH) {
          canvas.width = w;
          canvas.height = h + extraH;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (prefersReduced) {
          ctx.drawImage(img, 0, 0, w, h);
          return;
        }

        const elapsed = (now - start) / 1000;
        const phase = elapsed * 1.45; // smooth ~4.3s gentle viscous cycle
        const swell = 1 + 0.045 * (0.5 - 0.5 * Math.cos(phase));
        const destH = h * swell;
        const stripW = 2;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        for (let x = 0; x < w; x += stripW) {
          const sw = Math.min(stripW, w - x);
          const dy = Math.max(0, 4.5 * Math.sin(phase - x * 0.011));
          if (dy > 0) {
            ctx.drawImage(img, x, 0, sw, 2, x, 0, sw, dy + 1);
          }
          ctx.drawImage(img, x, 0, sw, h, x, dy, sw, destH);
        }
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
