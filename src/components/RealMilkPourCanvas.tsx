"use client";

import { useEffect, useRef, useState } from "react";

interface RealMilkPourCanvasProps {
  active: boolean;
  className?: string;
}

const IMG_W = 565;
const IMG_H = 768;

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
    img.src = "/images/hero-pour-real.png";
    img.onload = () => {
      if (cancelled) return;
      const offscreen = document.createElement("canvas");
      offscreen.width = IMG_W;
      offscreen.height = IMG_H;
      const octx = offscreen.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, IMG_W, IMG_H);
      const imgData = octx.getImageData(0, 0, IMG_W, IMG_H);
      const px = imgData.data;

      // Edge flood-fill to cleanly remove the baked Warm Sand (#CAA789) backdrop
      // without touching any interior bottle, milk, or Nandi label pixels.
      const visited = new Uint8Array(IMG_W * IMG_H);
      const stack: number[] = [];
      const bgR = 201;
      const bgG = 163;
      const bgB = 130;
      const isSand = (idx: number) => {
        const a = px[idx + 3];
        if (a < 20) return true;
        const dr = px[idx] - bgR;
        const dg = px[idx + 1] - bgG;
        const db = px[idx + 2] - bgB;
        return dr * dr + dg * dg + db * db < 780;
      };

      for (let x = 0; x < IMG_W; x++) {
        stack.push(x, (IMG_H - 1) * IMG_W + x);
      }
      for (let y = 1; y < IMG_H - 1; y++) {
        stack.push(y * IMG_W, y * IMG_W + (IMG_W - 1));
      }

      while (stack.length > 0) {
        const p = stack.pop()!;
        if (visited[p]) continue;
        visited[p] = 1;
        const idx = p * 4;
        if (!isSand(idx)) {
          // Soft 1px feather on silhouette edge
          const dr = px[idx] - bgR;
          const dg = px[idx + 1] - bgG;
          const db = px[idx + 2] - bgB;
          const dist = Math.sqrt(dr * dr + dg * dg + db * db);
          if (dist < 42) {
            px[idx + 3] = Math.round(px[idx + 3] * Math.max(0, (dist - 27) / 15));
          }
          continue;
        }
        px[idx + 3] = 0;
        const x = p % IMG_W;
        const y = (p - x) / IMG_W;
        if (x > 0 && !visited[p - 1]) stack.push(p - 1);
        if (x < IMG_W - 1 && !visited[p + 1]) stack.push(p + 1);
        if (y > 0 && !visited[p - IMG_W]) stack.push(p - IMG_W);
        if (y < IMG_H - 1 && !visited[p + IMG_W]) stack.push(p + IMG_W);
      }

      srcImageRef.current = new Uint8ClampedArray(px);
      baseImageDataRef.current = octx.createImageData(IMG_W, IMG_H);
      baseImageDataRef.current.data.set(px);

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

      // Reset only the stream + ripple bounding box (x: 125..300, y: 235..528)
      for (let y = 235; y < 528; y++) {
        const rowStart = (y * IMG_W + 125) * 4;
        const rowEnd = (y * IMG_W + 300) * 4;
        dst.set(src.subarray(rowStart, rowEnd), rowStart);
      }

      // 1. Displace falling milk stream (y: 235..502)
      for (let y = 235; y < 502; y++) {
        const t = (y - 235) / 267;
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

      // 2. Modulate milk surface ripples inside the glass (y: 478..526)
      for (let y = 478; y < 526; y++) {
        const dy = (y - 498) / 22;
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
          src="/images/hero-pour-real.png"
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
