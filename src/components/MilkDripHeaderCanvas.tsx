"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the looping animated milk-drip header video onto a transparent canvas,
 * keying out the solid peach-cream backdrop so only the glossy white milk drips
 * flow seamlessly from y = 0 across the hero and all subpages.
 */
export default function MilkDripHeaderCanvas() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let rafId = 0;
    let active = true;

    const processFrame = () => {
      if (!active) return;
      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = frame.data;
        const sampleIdx = ((canvas.height - 10) * canvas.width + 10) * 4;
        const bgR = d[sampleIdx];
        const bgG = d[sampleIdx + 1];
        const bgB = d[sampleIdx + 2];

        for (let i = 0; i < d.length; i += 4) {
          const dr = d[i] - bgR;
          const dg = d[i + 1] - bgG;
          const db = d[i + 2] - bgB;
          const distSq = dr * dr + dg * dg + db * db;
          if (distSq < 196) {
            d[i + 3] = 0;
          } else if (distSq < 1024) {
            const dist = Math.sqrt(distSq);
            d[i + 3] = Math.round((255 * (dist - 14)) / 18);
          }
        }
        ctx.putImageData(frame, 0, 0);
      }
      rafId = window.requestAnimationFrame(processFrame);
    };

    const startPlay = () => {
      video.play().catch(() => {});
      rafId = window.requestAnimationFrame(processFrame);
    };

    if (video.readyState >= 2) {
      startPlay();
    } else {
      video.addEventListener("loadeddata", startPlay, { once: true });
    }

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      video.removeEventListener("loadeddata", startPlay);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute top-0 right-0 left-0 z-[1] select-none"
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        src="/videos/nandi-milk-header.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="hidden"
      />
      <canvas
        ref={canvasRef}
        className="block h-auto w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)]"
      />
    </div>
  );
}
