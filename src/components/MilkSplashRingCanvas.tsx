"use client";

import { useEffect, useRef } from "react";

interface MilkSplashRingCanvasProps {
  className?: string;
}

const LOOP_START_SEC = 1.0;

/**
 * Renders the greenscreen swirling milk splash video onto a transparent canvas
 * with real-time chroma-keying and green-spill suppression.
 */
export default function MilkSplashRingCanvas({ className }: MilkSplashRingCanvasProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const width = 960;
    const height = 540;
    canvas.width = width;
    canvas.height = height;

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    // Precompute seamless composite alpha mask (inner cutout feather + outer frame feather)
    const alphaMask = new Float32Array(width * height);
    for (let y = 0; y < height; y++) {
      const ny = y / height;
      const edgeY = smoothstep(0.0, 0.06, ny) * smoothstep(1.0, 0.92, ny);
      const dy = (y - height * 0.56) / (height * 0.42);
      for (let x = 0; x < width; x++) {
        const nx = x / width;
        const edgeX = smoothstep(0.0, 0.04, nx) * smoothstep(1.0, 0.96, nx);
        const dx = (x - width * 0.493) / (width * 0.145);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const innerFade = smoothstep(0.88, 1.24, dist);
        alphaMask[y * width + x] = innerFade * edgeX * edgeY;
      }
    }

    let rafId = 0;
    let active = true;

    const processFrame = () => {
      if (!active) return;

      if (video.readyState >= 2) {
        if (video.duration && video.currentTime >= video.duration - 0.08) {
          video.currentTime = LOOP_START_SEC;
        }

        ctx.drawImage(video, 0, 0, width, height);
        const frame = ctx.getImageData(0, 0, width, height);
        const data = frame.data;

        for (let i = 0, p = 0; i < data.length; i += 4, p++) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxRB = r > b ? r : b;
          const greenExcess = g - maxRB;

          let alpha = 1;
          if (greenExcess > 12) {
            alpha = 1 - Math.min(1, (greenExcess - 12) / 52);
            data[i + 1] = Math.min(g, maxRB + 3);
          }

          alpha *= alphaMask[p];
          data[i + 3] = Math.round(alpha * 255);
        }

        ctx.putImageData(frame, 0, 0);
      }

      rafId = requestAnimationFrame(processFrame);
    };

    const handleLoaded = () => {
      if (video.currentTime < LOOP_START_SEC) {
        video.currentTime = LOOP_START_SEC;
      }
      video.play().catch(() => {});
    };

    video.addEventListener("loadedmetadata", handleLoaded);
    if (video.readyState >= 1) {
      handleLoaded();
    }
    rafId = requestAnimationFrame(processFrame);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", handleLoaded);
    };
  }, []);

  return (
    <div className={className} aria-hidden="true">
      <video
        ref={videoRef}
        src="/videos/milk-splash-ring.mp4"
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
        style={{ display: "none" }}
      />
      <canvas ref={canvasRef} className="pd-splash-ring-canvas" />
    </div>
  );
}
