"use client";

import { useMemo } from "react";

interface Blade {
  d: string;
  fill: string;
  opacity: number;
}

const GREENS = ["#4E7D25", "#60952F", "#72AB3B", "#86BC4E", "#3F691D", "#9AC962"];

function createPrng(initialSeed: number) {
  let seed = initialSeed;
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function cubicY(t: number, p0: number, p1: number, p2: number, p3: number) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

function hillYAtX(x: number) {
  if (x <= 680) {
    return 36 + cubicY(x / 680, 72, 68, 168, 260);
  }
  if (x >= 740) {
    return 36 + cubicY((x - 740) / 700, 260, 208, 62, 56);
  }
  return 296;
}

function buildBladePath(bx: number, by: number, h: number, lean: number, w: number) {
  const tipX = +(bx + lean).toFixed(1);
  const tipY = +(by - h).toFixed(1);
  const cx = +(bx + lean * 0.35).toFixed(1);
  const cy = +(by - h * 0.58).toFixed(1);
  const lx = +(bx - w / 2).toFixed(1);
  const rx = +(bx + w / 2).toFixed(1);
  const c2x = +(cx + w * 0.54).toFixed(1);
  const sy = +by.toFixed(1);
  return `M${lx},${sy} Q${cx},${cy} ${tipX},${tipY} Q${c2x},${cy} ${rx},${sy} Z`;
}

/**
 * Renders the Hero's real-grass meadow curves, standing grass blades,
 * grazing buffalo (left), grazing cow (right), and animated flying butterflies.
 */
export default function HeroMeadowLayer() {
  const { backBlades, frontBlades } = useMemo(() => {
    const rand = createPrng(7319);
    const back: Blade[] = [];
    const front: Blade[] = [];

    for (let x = 0; x <= 1440; x += 2.4) {
      if (x > 668 && x < 752) continue;
      const baseY = hillYAtX(x);
      const isOuter = x < 360 || x > 1080;
      const count = isOuter ? 3 + Math.floor(rand() * 2) : 2;
      for (let b = 0; b < count; b++) {
        const bx = x + (rand() - 0.5) * 7;
        const h = (isOuter ? 44 : 24) + rand() * (isOuter ? 56 : 32);
        const lean = (rand() - 0.5) * 20;
        const w = 2.0 + rand() * 1.9;
        back.push({
          d: buildBladePath(bx, baseY + 14, h, lean, w),
          fill: GREENS[Math.floor(rand() * GREENS.length)],
          opacity: +(0.84 + rand() * 0.16).toFixed(2),
        });
      }
    }

    const rowYs = [138, 164, 190, 216, 244, 272, 298];
    for (const ry of rowYs) {
      for (let x = 0; x <= 1440; x += 4.2) {
        if (x > 668 && x < 752) continue;
        const topY = hillYAtX(x);
        if (ry < topY + 16) continue;
        const count = 2 + Math.floor(rand() * 2);
        for (let b = 0; b < count; b++) {
          const bx = x + (rand() - 0.5) * 7;
          const by = ry + (rand() - 0.5) * 10;
          const h = 28 + rand() * 36;
          const lean = (rand() - 0.5) * 18;
          const w = 1.9 + rand() * 1.8;
          back.push({
            d: buildBladePath(bx, by, h, lean, w),
            fill: GREENS[Math.floor(rand() * GREENS.length)],
            opacity: +(0.78 + rand() * 0.2).toFixed(2),
          });
        }
      }
    }

    const addSideFront = (xStart: number, xEnd: number) => {
      for (let x = xStart; x <= xEnd; x += 3.0) {
        const y = 229 + (rand() - 0.5) * 6;
        const count = 2 + Math.floor(rand() * 3);
        for (let b = 0; b < count; b++) {
          const bx = x + (rand() - 0.5) * 6;
          const edgeBoost = x < 130 || x > 1310 ? 1.35 : 1.0;
          const h = (26 + rand() * 44) * edgeBoost;
          const lean = (rand() - 0.5) * 18;
          front.push({
            d: buildBladePath(bx, y, h, lean, 3.4),
            fill: GREENS[Math.floor(rand() * 5)],
            opacity: 0.93,
          });
        }
      }
    };
    addSideFront(0, 445);
    addSideFront(995, 1440);

    return { backBlades: back, frontBlades: front };
  }, []);

  return (
    <>
      {/* Original Left & Right Hill Curves filled with Real Grass */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[28vh] w-full"
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="nandiLeftHillClip">
            <path d="M0,72 C220,68 410,168 680,260 L0,260 Z" />
          </clipPath>
          <clipPath id="nandiRightHillClip">
            <path d="M740,260 C980,208 1190,62 1440,56 L1440,260 Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#nandiLeftHillClip)">
          <image
            href="/images/hero/real-grass-strip.jpg"
            x="0"
            y="0"
            width="1440"
            height="260"
            preserveAspectRatio="none"
          />
        </g>
        <g clipPath="url(#nandiRightHillClip)">
          <image
            href="/images/hero/real-grass-strip.jpg"
            x="0"
            y="0"
            width="1440"
            height="260"
            preserveAspectRatio="none"
          />
        </g>
      </svg>

      {/* Standing Grass Blades across curves & behind animals */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[22vh] w-full md:h-[32vh]"
        viewBox="0 0 1440 296"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {backBlades.map((b, idx) => (
          <path key={idx} d={b.d} fill={b.fill} opacity={b.opacity} />
        ))}
      </svg>

      {/* Left Grazing Buffalo */}
      <img
        src="/images/hero/buffalo-grazing.png"
        alt="Grazing buffalo on Nandi Farms pasture"
        className="pointer-events-none absolute bottom-[6vh] left-[1%] z-[11] w-[33vw] min-w-[124px] max-w-[325px] select-none drop-shadow-[0_8px_12px_rgba(24,38,12,0.26)] md:bottom-[2vh] md:z-[8] md:w-[23vw] lg:left-[5.5%]"
      />

      {/* Right Grazing Indian White Cow */}
      <img
        src="/images/hero/indian-white-cow-grazing.png"
        alt="White Indian cow grazing on Nandi Farms pasture"
        className="pointer-events-none absolute right-[1%] bottom-[6vh] z-[11] w-[33vw] min-w-[124px] max-w-[330px] select-none drop-shadow-[0_8px_12px_rgba(24,38,12,0.26)] md:bottom-[2vh] md:z-[8] md:w-[23vw] lg:right-[5.5%]"
      />

      {/* Foreground Standing Grass overlapping hooves & noses */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-[11vh] w-full md:z-[9] md:h-[24vh]"
        viewBox="0 0 1440 227"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {frontBlades.map((b, idx) => (
          <path key={idx} d={b.d} fill={b.fill} opacity={b.opacity} />
        ))}
      </svg>

      {/* Real butterflies: one lands on the bottle, three settle in the grass, two keep flying. */}
      <div className="nf-real-butterflies" aria-hidden="true">
        <span className="nf-real-bf nf-real-bf-bottle"><img src="/images/hero/butterflies/common-tiger.png" alt="" /></span>
        <span className="nf-real-bf nf-real-bf-grass-a"><img src="/images/hero/butterflies/grass-yellow.png" alt="" /></span>
        <span className="nf-real-bf nf-real-bf-grass-b"><img src="/images/hero/butterflies/common-tiger.png" alt="" /></span>
        <span className="nf-real-bf nf-real-bf-grass-c"><img src="/images/hero/butterflies/grass-yellow.png" alt="" /></span>
        <span className="nf-real-bf nf-real-bf-fly-a"><img src="/images/hero/butterflies/common-tiger.png" alt="" /></span>
        <span className="nf-real-bf nf-real-bf-fly-b"><img src="/images/hero/butterflies/grass-yellow.png" alt="" /></span>
      </div>
    </>
  );
}
