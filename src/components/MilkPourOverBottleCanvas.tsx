"use client";

import { useEffect, useRef } from "react";

interface MilkPourOverBottleCanvasProps {
  className?: string;
  scrollProgress?: number;
}

/**
 * Renders a smooth 3D orbital milk fluid ribbon and droplets rotating across
 * the front of the central bottle, wrapping seamlessly behind its sides.
 */
export default function MilkPourOverBottleCanvas({
  className,
  scrollProgress = 0,
}: MilkPourOverBottleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 620;
    const H = 780;
    canvas.width = W;
    canvas.height = H;

    let rafId = 0;
    const start = performance.now();

    const drawFrontSwirl = (
      phase: number,
      centerY: number,
      rx: number,
      ry: number,
      tiltY: number,
      baseThickness: number,
    ) => {
      const steps = 48;
      // Draw front-facing arc: angle from 0.04*PI (right) to 0.96*PI (left)
      // plus animated wave thickness that travels along the ribbon
      const upperPts: { x: number; y: number }[] = [];
      const lowerPts: { x: number; y: number }[] = [];

      for (let i = 0; i <= steps; i++) {
        const u = i / steps; // 0..1 across front from left to right
        const theta = Math.PI * (0.06 + 0.88 * u); // 0..PI is front half
        const x = W / 2 - Math.cos(theta) * rx;
        const arcSin = Math.sin(theta);

        // Tilted orbital Y + traveling fluid wave
        const wave =
          Math.sin(u * Math.PI * 3.5 - phase * 2.8) * 9 * arcSin +
          Math.cos(u * Math.PI * 2 - phase * 1.9) * 5 * arcSin;
        const y = centerY + arcSin * ry + Math.cos(theta) * tiltY + wave;

        // Taper smoothly to 0 at left/right wrap edges
        const taper = Math.pow(arcSin, 0.75);
        const ripple = 1 + 0.28 * Math.sin(u * Math.PI * 4 - phase * 3.2);
        const halfThick = baseThickness * taper * ripple;

        upperPts.push({ x, y: y - halfThick });
        lowerPts.push({ x, y: y + halfThick });
      }

      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 6;

      const grad = ctx.createLinearGradient(W / 2 - rx, centerY, W / 2 + rx, centerY + ry);
      grad.addColorStop(0, "rgba(232, 224, 212, 0.85)");
      grad.addColorStop(0.28, "#f8f4ec");
      grad.addColorStop(0.5, "#ffffff");
      grad.addColorStop(0.72, "#f5efe5");
      grad.addColorStop(1, "rgba(232, 224, 212, 0.85)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(upperPts[0].x, upperPts[0].y);
      for (let i = 1; i < upperPts.length; i++) {
        ctx.lineTo(upperPts[i].x, upperPts[i].y);
      }
      for (let i = lowerPts.length - 1; i >= 0; i--) {
        ctx.lineTo(lowerPts[i].x, lowerPts[i].y);
      }
      ctx.closePath();
      ctx.fill();

      // Glossy studio highlight along the crest of the front milk swirl
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.lineWidth = Math.max(2, baseThickness * 0.24);
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let i = 4; i < upperPts.length - 4; i++) {
        const hx = upperPts[i].x;
        const hy = upperPts[i].y + (lowerPts[i].y - upperPts[i].y) * 0.28;
        if (i === 4) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.stroke();
      ctx.restore();
    };

    const drawFrontDroplets = (phase: number, centerY: number, rx: number, ry: number, tiltY: number) => {
      const count = 9;
      for (let i = 0; i < count; i++) {
        // Each droplet orbits continuously from left -> front -> right
        const t = ((phase * 0.22 + i / count) % 1 + 1) % 1;
        const theta = Math.PI * t;
        const sinT = Math.sin(theta);
        if (sinT < 0.08) continue;

        const x = W / 2 - Math.cos(theta) * (rx * (0.96 + (i % 3) * 0.08));
        const yOffset = ((i % 2 === 0 ? -1 : 1) * (18 + (i % 4) * 9));
        const y = centerY + sinT * ry + Math.cos(theta) * tiltY + yOffset;
        const r = (3.2 + (i % 3) * 1.6) * Math.pow(sinT, 0.4);

        ctx.save();
        ctx.globalAlpha = Math.min(1, sinT * 1.4);
        const dGrad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0.4, x, y, r);
        dGrad.addColorStop(0, "#ffffff");
        dGrad.addColorStop(0.7, "#f4ede2");
        dGrad.addColorStop(1, "#ddd2c0");
        ctx.fillStyle = dGrad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const render = (now: number) => {
      const elapsed = (now - start) / 1000;
      const phase = elapsed + scrollRef.current * 2.2;

      ctx.clearRect(0, 0, W, H);

      // Primary glossy milk ribbon rotating across the lower-front of the bottle (below logo)
      drawFrontSwirl(phase, 525, 198, 52, -26, 15);
      // Secondary thinner upper-shoulder front swirl
      drawFrontSwirl(phase * 1.15 + 1.4, 340, 148, 34, 18, 8);
      // Orbiting front milk droplets
      drawFrontDroplets(phase, 515, 206, 56, -24);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
