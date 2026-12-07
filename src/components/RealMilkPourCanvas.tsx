"use client";

import { useEffect, useRef, useState } from "react";

interface RealMilkPourCanvasProps {
  active: boolean;
  className?: string;
}

const IMG_W = 565;
const IMG_H = 820;
const TOP_PAD = 52;

/**
 * Renders the photorealistic Nandi Farms pouring bottle + clear glass on a <canvas>
 * and applies real-time downward fluid-wave displacement to the milk stream and
 * surface ripples so milk continuously falls into the glass like a looping video texture.
 */
export default function RealMilkPourCanvas({ active, className = "" }: RealMilkPourCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const srcImageRef = useRef<Uint8ClampedArray | null>(null);
  const baseImageDataRef = useRef<ImageData | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = "/images/hero-pour-real-clean-v2.png";
    img.onload = () => {
      if (cancelled) return;
      const offscreen = document.createElement("canvas");
      offscreen.width = IMG_W;
      offscreen.height = IMG_H;
      const octx = offscreen.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, IMG_W, IMG_H);
      const imgData = octx.getImageData(0, 0, IMG_W, IMG_H);
      srcImageRef.current = new Uint8ClampedArray(imgData.data);
      baseImageDataRef.current = octx.createImageData(IMG_W, IMG_H);
      baseImageDataRef.current.data.set(imgData.data);

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx) {
        ctx.putImageData(imgData, 0, 0);
      }
      setReady(true);
    };
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const src = srcImageRef.current;
    const dstImg = baseImageDataRef.current;
    if (!canvas || !ctx || !src || !dstImg) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const phase = (elapsed * 1.15) % 1; // ~0.87s per cycle
      const twoPi = Math.PI * 2;
      const dst = dstImg.data;

      // Reset only the stream + ripple bounding box (x: 125..300, y: 235+TOP_PAD..528+TOP_PAD)
      for (let y = 235 + TOP_PAD; y < 528 + TOP_PAD; y++) {
        const rowStart = (y * IMG_W + 125) * 4;
        const rowEnd = (y * IMG_W + 300) * 4;
        dst.set(src.subarray(rowStart, rowEnd), rowStart);
      }

      // 1. Displace falling milk stream (y: 235+TOP_PAD..502+TOP_PAD)
      for (let y = 235 + TOP_PAD; y < 502 + TOP_PAD; y++) {
        const t = (y - (235 + TOP_PAD)) / 267;
        const cx = 265 - 65 * t;
        const halfW = 24 - 8 * t;
        const wave =
          Math.sin(y * 0.14 - phase * twoPi) * 2.3 +
          Math.sin(y * 0.27 - phase * 2 * twoPi) * 1.15;
        const bright = 1 + 0.085 * Math.sin(y * 0.11 - phase * twoPi);

        const xStart = Math.max(125, Math.floor(cx - halfW - 4));
        const xEnd = Math.min(299, Math.ceil(cx + halfW + 4));

        for (let x = xStart; x <= xEnd; x++) {
          const dist = Math.abs(x - cx) / Math.max(1, halfW);
          if (dist >= 1) continue;
          const falloff = 1 - dist * dist;
          const sx = Math.max(0, Math.min(IMG_W - 1, Math.round(x - wave * falloff)));
          const sIdx = (y * IMG_W + sx) * 4;
          const r = src[sIdx];
          const g = src[sIdx + 1];
          const b = src[sIdx + 2];
          if (r > 195 && g > 185 && b > 165) {
            const dIdx = (y * IMG_W + x) * 4;
            const mod = 1 + (bright - 1) * falloff;
            dst[dIdx] = Math.min(255, r * mod);
            dst[dIdx + 1] = Math.min(255, g * mod);
            dst[dIdx + 2] = Math.min(255, b * mod);
            dst[dIdx + 3] = src[sIdx + 3];
          }
        }
      }

      // 2. Modulate milk surface ripples inside the glass (y: 478+TOP_PAD..526+TOP_PAD)
      for (let y = 478 + TOP_PAD; y < 526 + TOP_PAD; y++) {
        const dy = (y - (498 + TOP_PAD)) / 22;
        for (let x = 130; x < 275; x++) {
          const dx = (x - 200) / 68;
          const rad = Math.sqrt(dx * dx + dy * dy);
          if (rad > 0.12 && rad < 1) {
            const rip = Math.sin(rad * 18 - phase * twoPi) * (1 - rad);
            const idx = (y * IMG_W + x) * 4;
            const r = src[idx];
            const g = src[idx + 1];
            const b = src[idx + 2];
            if (r > 180 && g > 170 && b > 150) {
              const delta = rip * 10;
              dst[idx] = Math.max(0, Math.min(255, r + delta));
              dst[idx + 1] = Math.max(0, Math.min(255, g + delta));
              dst[idx + 2] = Math.max(0, Math.min(255, b + delta));
            }
          }
        }
      }

      ctx.putImageData(dstImg, 0, 0);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [ready, active]);

  return (
    <div className={`pd-pour-canvas-shell ${className}`}>
      {!ready && (
        <img
          src="/images/hero-pour-real-clean-v2.png"
          alt="Nandi Farms glass bottle pouring fresh A2 milk into a clear drinking glass"
          className="pd-pour-visual-img"
        />
      )}
      <canvas
        ref={canvasRef}
        width={IMG_W}
        height={IMG_H}
        aria-label="Nandi Farms glass bottle pouring fresh A2 milk into a clear drinking glass"
        className={`pd-pour-visual-img ${ready ? "is-ready" : "is-hidden"}`}
      />
    </div>
  );
}
