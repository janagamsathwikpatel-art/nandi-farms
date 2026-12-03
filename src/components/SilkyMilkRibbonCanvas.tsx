"use client";

import { useEffect, useRef } from "react";

interface SilkyMilkRibbonCanvasProps {
  active?: boolean;
}

/**
 * Renders seamless, uncut, continuously flowing silky cream/milk ribbons
 * across the entire hero width behind the opening headline.
 */
export default function SilkyMilkRibbonCanvas({ active = true }: SilkyMilkRibbonCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas) return;
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let lastTime = 0;
    let phase = 0;

    const drawRibbon = (
      baseY: number,
      amp1: number,
      amp2: number,
      freq1: number,
      freq2: number,
      speedMult: number,
      baseThickness: number,
      thicknessAmp: number,
      alpha: number
    ) => {
      const step = 12;
      const startX = -140;
      const endX = width + 140;
      const topPts: { x: number; y: number }[] = [];
      const botPts: { x: number; y: number }[] = [];

      const localPhase = phase * speedMult;

      for (let x = startX; x <= endX; x += step) {
        // Positive localPhase added to spatial coordinate makes wave travel smoothly to the LEFT.
        const nx = x / Math.max(800, width);
        const wave =
          Math.sin(nx * freq1 + localPhase) * amp1 +
          Math.sin(nx * freq2 + localPhase * 1.45 + 1.1) * amp2;
        const centerY = baseY + wave;

        // Organic swell and taper so the ribbon feels like a flowing 3D liquid fold.
        const halfThick =
          baseThickness +
          Math.sin(nx * 5.2 + localPhase * 0.85 + 0.6) * thicknessAmp +
          Math.cos(nx * 9.4 + localPhase * 1.3) * (thicknessAmp * 0.35);

        const safeHalf = Math.max(10, halfThick);
        topPts.push({ x, y: centerY - safeHalf * 0.52 });
        botPts.push({ x, y: centerY + safeHalf * 0.58 });
      }

      if (topPts.length < 2) return;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Build smooth closed ribbon path
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length - 1; i++) {
        const xc = (topPts[i].x + topPts[i + 1].x) * 0.5;
        const yc = (topPts[i].y + topPts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(topPts[i].x, topPts[i].y, xc, yc);
      }
      const lastTop = topPts[topPts.length - 1];
      ctx.lineTo(lastTop.x, lastTop.y);

      const lastBot = botPts[botPts.length - 1];
      ctx.lineTo(lastBot.x, lastBot.y);
      for (let i = botPts.length - 2; i >= 1; i--) {
        const xc = (botPts[i].x + botPts[i - 1].x) * 0.5;
        const yc = (botPts[i].y + botPts[i - 1].y) * 0.5;
        ctx.quadraticCurveTo(botPts[i].x, botPts[i].y, xc, yc);
      }
      ctx.lineTo(botPts[0].x, botPts[0].y);
      ctx.closePath();

      // Soft warm shadow beneath the silky milk fold
      ctx.shadowColor = "rgba(116, 84, 52, 0.16)";
      ctx.shadowBlur = 26;
      ctx.shadowOffsetY = 14;

      const grad = ctx.createLinearGradient(0, baseY - amp1 - baseThickness, 0, baseY + amp1 + baseThickness);
      grad.addColorStop(0.0, "rgba(255, 253, 248, 0.96)");
      grad.addColorStop(0.28, "rgba(246, 236, 219, 0.94)");
      grad.addColorStop(0.68, "rgba(227, 207, 179, 0.90)");
      grad.addColorStop(1.0, "rgba(205, 178, 144, 0.85)");

      ctx.fillStyle = grad;
      ctx.fill();

      // Glossy specular ridge along the upper curve
      ctx.shadowColor = "transparent";
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y + 5);
      for (let i = 1; i < topPts.length - 1; i++) {
        const xc = (topPts[i].x + topPts[i + 1].x) * 0.5;
        const yc = (topPts[i].y + topPts[i + 1].y) * 0.5 + 5;
        ctx.quadraticCurveTo(topPts[i].x, topPts[i].y + 5, xc, yc);
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.stroke();

      // Subtle inner cream shadow fold near bottom edge
      ctx.beginPath();
      ctx.moveTo(botPts[0].x, botPts[0].y - 6);
      for (let i = 1; i < botPts.length - 1; i++) {
        const xc = (botPts[i].x + botPts[i + 1].x) * 0.5;
        const yc = (botPts[i].y + botPts[i + 1].y) * 0.5 - 6;
        ctx.quadraticCurveTo(botPts[i].x, botPts[i].y - 6, xc, yc);
      }
      ctx.strokeStyle = "rgba(182, 148, 110, 0.24)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.restore();
    };

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000 || 1 / 60, 0.05);
      lastTime = time;

      if (active && !reducedMotion.matches) {
        // Slow, continuous leftward propagation
        phase += dt * 0.42;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Secondary delicate ribbon weaving slightly higher behind the main fold
      drawRibbon(
        height * 0.54,
        height * 0.065,
        height * 0.032,
        4.6,
        8.2,
        0.78,
        24,
        13,
        0.72
      );

      // Primary lush silky milk ribbon flowing continuously across the middle
      drawRibbon(
        height * 0.62,
        height * 0.085,
        height * 0.04,
        3.8,
        7.1,
        1.0,
        40,
        24,
        0.95
      );

      if (active && !reducedMotion.matches) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="pd-silky-ribbon-canvas"
      aria-hidden="true"
    />
  );
}
