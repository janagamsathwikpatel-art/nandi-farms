"use client";

import { useEffect, useRef } from "react";

interface MilkPourOverBottleCanvasProps {
  className?: string;
  scrollProgress?: number;
  layer?: "back" | "front" | "both";
}

/**
 * Renders a smooth 3D orbital milk fluid ribbon and droplets rotating across
 * the front and back of the central bottle, wrapping seamlessly around its sides.
 */
export default function MilkPourOverBottleCanvas({
  className,
  scrollProgress = 0,
  layer = "both",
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

    const drawRibbonHalf = (
      isFront: boolean,
      phase: number,
      centerY: number,
      rx: number,
      ry: number,
      tiltY: number,
      baseThickness: number,
    ) => {
      const steps = 56;
      const upperPts: { x: number; y: number }[] = [];
      const lowerPts: { x: number; y: number }[] = [];

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const theta = isFront
          ? Math.PI * (0.04 + 0.92 * u)
          : Math.PI * (1.04 + 0.92 * u);

        const x = W / 2 - Math.cos(theta) * rx;
        const arcSin = Math.sin(theta); // positive in front, negative in back
        const absSin = Math.abs(arcSin);

        const wave =
          Math.sin(u * Math.PI * 3.5 - phase * 2.6) * (isFront ? 10 : 7) * absSin +
          Math.cos(u * Math.PI * 2.2 - phase * 1.8) * 5 * absSin;
        const y = centerY + arcSin * ry + Math.cos(theta) * tiltY + wave;

        const taper = Math.pow(absSin, 0.72);
        const ripple = 1 + 0.3 * Math.sin(u * Math.PI * 4 - phase * 3.0);
        const halfThick = baseThickness * taper * ripple * (isFront ? 1 : 0.72);

        upperPts.push({ x, y: y - halfThick });
        lowerPts.push({ x, y: y + halfThick });
      }

      ctx.save();
      ctx.shadowColor = isFront ? "rgba(68, 46, 0, 0.16)" : "rgba(68, 46, 0, 0.08)";
      ctx.shadowBlur = isFront ? 16 : 10;
      ctx.shadowOffsetY = isFront ? 7 : 3;

      const grad = ctx.createLinearGradient(W / 2 - rx, centerY, W / 2 + rx, centerY + (isFront ? ry : -ry));
      if (isFront) {
        grad.addColorStop(0, "rgba(242, 234, 222, 0.9)");
        grad.addColorStop(0.28, "#fffcf6");
        grad.addColorStop(0.5, "#ffffff");
        grad.addColorStop(0.75, "#f7f0e4");
        grad.addColorStop(1, "rgba(242, 234, 222, 0.9)");
      } else {
        grad.addColorStop(0, "rgba(232, 223, 210, 0.75)");
        grad.addColorStop(0.5, "rgba(247, 241, 232, 0.88)");
        grad.addColorStop(1, "rgba(232, 223, 210, 0.75)");
      }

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

      if (isFront) {
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
        ctx.lineWidth = Math.max(2.2, baseThickness * 0.24);
        ctx.lineCap = "round";
        ctx.beginPath();
        for (let i = 4; i < upperPts.length - 4; i++) {
          const hx = upperPts[i].x;
          const hy = upperPts[i].y + (lowerPts[i].y - upperPts[i].y) * 0.26;
          if (i === 4) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawDroplets = (isFront: boolean, phase: number, centerY: number, rx: number, ry: number, tiltY: number) => {
      const count = 10;
      for (let i = 0; i < count; i++) {
        const t = ((phase * 0.22 + i / count) % 1 + 1) % 1;
        const theta = Math.PI * 2 * t;
        const sinT = Math.sin(theta);
        if (isFront && sinT <= 0.08) continue;
        if (!isFront && sinT >= -0.08) continue;

        const absSin = Math.abs(sinT);
        const x = W / 2 - Math.cos(theta) * (rx * (0.98 + (i % 3) * 0.09));
        const yOffset = (i % 2 === 0 ? -1 : 1) * (18 + (i % 4) * 10);
        const y = centerY + sinT * ry + Math.cos(theta) * tiltY + yOffset;
        const r = (3.6 + (i % 3) * 1.8) * Math.pow(absSin, 0.4) * (isFront ? 1 : 0.78);

        ctx.save();
        ctx.globalAlpha = Math.min(1, absSin * 1.35) * (isFront ? 1 : 0.75);
        const dGrad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0.4, x, y, r);
        dGrad.addColorStop(0, "#ffffff");
        dGrad.addColorStop(0.7, "#f6efe2");
        dGrad.addColorStop(1, "#e0d4c2");
        ctx.fillStyle = dGrad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const render = (now: number) => {
      const elapsed = (now - start) / 1000;
      const phase = elapsed + scrollRef.current * 2.4;

      ctx.clearRect(0, 0, W, H);

      if (layer === "back" || layer === "both") {
        drawRibbonHalf(false, phase, 518, 215, 58, -28, 17);
        drawRibbonHalf(false, phase * 1.15 + 1.4, 345, 160, 38, 20, 9);
        drawDroplets(false, phase, 510, 224, 62, -26);
      }

      if (layer === "front" || layer === "both") {
        drawRibbonHalf(true, phase, 518, 215, 58, -28, 17);
        drawRibbonHalf(true, phase * 1.15 + 1.4, 345, 160, 38, 20, 9);
        drawDroplets(true, phase, 510, 224, 62, -26);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [layer]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
