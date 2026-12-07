"use client";

import { useEffect, useRef } from "react";

const WAVE_POINTS = 260;

/**
 * Renders an interactive, borderless fresh-milk fluid wave header with
 * 1 left drip, gentle middle waves, 2 long right drips, and teardrop droplets.
 */
export default function MilkDripHeaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const disp = new Float32Array(WAVE_POINTS);
    const vel = new Float32Array(WAVE_POINTS);
    let lastScrollY = window.scrollY;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || 320;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const splashAt = (normX: number, strength: number) => {
      const idx = Math.round(normX * (WAVE_POINTS - 1));
      for (let k = -5; k <= 5; k++) {
        const j = idx + k;
        if (j >= 0 && j < WAVE_POINTS) {
          vel[j] += strength * Math.exp(-(k * k) / 8);
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (reducedMotion || e.clientY > 190) return;
      splashAt(e.clientX / Math.max(1, window.innerWidth), 0.65);
    };

    const onScroll = () => {
      if (reducedMotion) return;
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      const impulse = Math.max(-1.2, Math.min(1.2, dy * 0.02));
      for (let i = 0; i < WAVE_POINTS; i++) {
        vel[i] += impulse * Math.sin((i / WAVE_POINTS) * Math.PI * 8);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const start = performance.now();

    const drawTeardrop = (cx: number, cy: number, rx: number, ry: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowColor = "rgba(42, 30, 14, 0.14)";
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 3;

      ctx.beginPath();
      ctx.moveTo(cx, cy - ry);
      ctx.bezierCurveTo(cx + rx * 0.65, cy - ry * 0.25, cx + rx, cy + ry * 0.2, cx, cy + ry);
      ctx.bezierCurveTo(cx - rx, cy + ry * 0.2, cx - rx * 0.65, cy - ry * 0.25, cx, cy - ry);
      ctx.closePath();

      const dg = ctx.createRadialGradient(cx - rx * 0.2, cy - ry * 0.1, 1, cx, cy, ry);
      dg.addColorStop(0, "#FFFFFF");
      dg.addColorStop(0.7, "#FDFBF7");
      dg.addColorStop(1, "#F7F3EA");
      ctx.fillStyle = dg;
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = (now: number) => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || 320;
      const t = reducedMotion ? 1.5 : (now - start) / 1000;

      if (!reducedMotion) {
        const tension = 0.03;
        const damping = 0.93;
        const spread = 0.14;
        for (let i = 0; i < WAVE_POINTS; i++) {
          const force = -tension * disp[i];
          vel[i] = (vel[i] + force) * damping;
          disp[i] += vel[i];
        }
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 1; i < WAVE_POINTS - 1; i++) {
            const left = spread * (disp[i] - disp[i - 1]);
            const right = spread * (disp[i] - disp[i + 1]);
            vel[i - 1] += left;
            vel[i + 1] += right;
          }
        }
      }

      ctx.clearRect(0, 0, w, h);

      const baseBar = w < 640 ? 64 : 76;
      const entryEase = reducedMotion ? 1 : 1 - Math.pow(1 - Math.min(1, t / 1.1), 3);
      const ptsX: number[] = [];
      const ptsY: number[] = [];

      for (let i = 0; i < WAVE_POINTS; i++) {
        const u = i / (WAVE_POINTS - 1);
        const x = u * w;

        const midWave =
          13 * Math.sin(u * Math.PI * 10 + 0.4) +
          6.5 * Math.cos(u * Math.PI * 6);

        const leftDrip = 58 * Math.exp(-Math.pow((u - 0.115) / 0.028, 2));
        const midSoftDrip1 = 26 * Math.exp(-Math.pow((u - 0.48) / 0.024, 2));
        const midSoftDrip2 = 22 * Math.exp(-Math.pow((u - 0.61) / 0.024, 2));
        const longRightDrip = 148 * Math.exp(-Math.pow((u - 0.835) / 0.017, 2));
        const secondRightDrip = 90 * Math.exp(-Math.pow((u - 0.895) / 0.018, 2));

        const shimmer =
          2.5 * Math.sin(t * 1.3 + u * Math.PI * 3) +
          1.5 * Math.cos(t * 0.9 - u * Math.PI * 5);

        const drips =
          (leftDrip + midSoftDrip1 + midSoftDrip2 + longRightDrip + secondRightDrip) * entryEase;

        const y = baseBar + midWave + drips + shimmer + disp[i];
        ptsX.push(x);
        ptsY.push(y);
      }

      // Seamless, borderless fresh milk liquid body (#FFFFFF -> #FAF7F2)
      ctx.save();
      ctx.shadowColor = "rgba(42, 30, 14, 0.14)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 5;

      const grad = ctx.createLinearGradient(0, 0, 0, baseBar + 160);
      grad.addColorStop(0, "#FFFFFF");
      grad.addColorStop(0.65, "#FDFCFA");
      grad.addColorStop(1, "#FAF7F2");

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w, 0);
      ctx.lineTo(ptsX[WAVE_POINTS - 1], ptsY[WAVE_POINTS - 1]);
      for (let i = WAVE_POINTS - 2; i >= 1; i--) {
        const xc = (ptsX[i] + ptsX[i - 1]) * 0.5;
        const yc = (ptsY[i] + ptsY[i - 1]) * 0.5;
        ctx.quadraticCurveTo(ptsX[i], ptsY[i], xc, yc);
      }
      ctx.lineTo(0, ptsY[0]);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Falling borderless milk droplets
      if (entryEase > 0.6) {
        const dropBobA = reducedMotion ? 0 : Math.sin(t * 1.4) * 5;
        const dropBobB = reducedMotion ? 0 : Math.cos(t * 1.15) * 6;
        drawTeardrop(w * 0.835, baseBar + 178 * entryEase + dropBobA, 5.5, 9.0, entryEase);
        drawTeardrop(w * 0.895, baseBar + 108 * entryEase + dropBobB, 4.4, 7.0, entryEase);
        drawTeardrop(w * 0.895, baseBar + 130 * entryEase + dropBobB * 1.2, 3.1, 5.0, entryEase * 0.9);
        drawTeardrop(w * 0.65, baseBar + 32 * entryEase + dropBobA * 0.5, 4.0, 6.5, entryEase * 0.85);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="pd-milk-drip-canvas" aria-hidden="true" />;
}
