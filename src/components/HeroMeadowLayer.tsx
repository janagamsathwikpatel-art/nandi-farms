"use client";

import { useMemo } from "react";

interface Blade {
  d: string;
  fill: string;
  opacity: number;
}

interface FlowerDot {
  cx: number;
  cy: number;
  r: number;
  fill: string;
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
  const { backBlades, flowers, frontBlades } = useMemo(() => {
    const rand = createPrng(7319);
    const back: Blade[] = [];
    const flw: FlowerDot[] = [];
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
      if (rand() > 0.88) {
        flw.push({
          cx: +(x + (rand() - 0.5) * 6).toFixed(1),
          cy: +(baseY - (isOuter ? 22 : 10) - rand() * 22).toFixed(1),
          r: +(2.2 + rand() * 1.3).toFixed(1),
          fill: rand() > 0.45 ? "#FFFDF5" : "#FCD34D",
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

    return { backBlades: back, flowers: flw, frontBlades: front };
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
        {flowers.map((f, idx) => (
          <circle key={`fl-${idx}`} cx={f.cx} cy={f.cy} r={f.r} fill={f.fill} opacity={0.92} />
        ))}
      </svg>

      {/* Left Grazing Buffalo */}
      <img
        src="/images/hero/buffalo-grazing.png"
        alt="Grazing buffalo on Nandi Farms pasture"
        className="pointer-events-none absolute bottom-[6vh] left-[1%] z-[11] w-[33vw] min-w-[124px] max-w-[325px] select-none drop-shadow-[0_8px_12px_rgba(24,38,12,0.26)] md:bottom-[2vh] md:z-[8] md:w-[23vw] lg:left-[5.5%]"
      />

      {/* Right Grazing Cow */}
      <img
        src="/images/hero/cow-grazing.png"
        alt="Grazing cow on Nandi Farms pasture"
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

      {/* Animated Flying Butterflies */}
      <Butterfly className="nf-butterfly nf-bf-a left-[10%] bottom-[28vh] w-8 sm:w-9" topColor="#F97316" sideColor="#FB923C" lowerColor="#FDBA74" stroke="#7C2D12" />
      <Butterfly className="nf-butterfly nf-bf-c left-[3.5%] bottom-[22vh] w-6 sm:w-7" topColor="#F59E0B" sideColor="#FBBF24" lowerColor="#FDE68A" stroke="#78350F" />
      <Butterfly className="nf-butterfly nf-bf-b right-[11%] bottom-[29vh] w-8 sm:w-9" topColor="#EA580C" sideColor="#F97316" lowerColor="#FED7AA" stroke="#7C2D12" />
      <Butterfly className="nf-butterfly nf-bf-d right-[4%] bottom-[23vh] w-6 sm:w-7" topColor="#F59E0B" sideColor="#FBBF24" lowerColor="#FDE68A" stroke="#78350F" />
      <Butterfly className="nf-butterfly nf-bf-c left-[24%] top-[18%] hidden w-8 md:block" topColor="#F59E0B" sideColor="#FBBF24" lowerColor="#FDE68A" stroke="#78350F" />
      <Butterfly className="nf-butterfly nf-bf-d right-[22%] top-[21%] hidden w-9 md:block" topColor="#EA580C" sideColor="#FB923C" lowerColor="#FDBA74" stroke="#7C2D12" />
    </>
  );
}

function Butterfly({
  className,
  topColor,
  sideColor,
  lowerColor,
  stroke,
}: {
  className: string;
  topColor: string;
  sideColor: string;
  lowerColor: string;
  stroke: string;
}) {
  return (
    <svg className={className} viewBox="0 0 64 56" aria-hidden="true">
      <g className="nf-wing-l">
        <path d="M32,28 C20,8 4,10 6,24 C8,34 22,34 32,28 Z" fill={topColor} stroke={stroke} strokeWidth="1.6" />
        <path d="M32,29 C22,33 14,46 22,48 C28,49 31,38 32,29 Z" fill={lowerColor} stroke={stroke} strokeWidth="1.4" />
      </g>
      <g className="nf-wing-r">
        <path d="M32,28 C44,8 60,10 58,24 C56,34 42,34 32,28 Z" fill={sideColor} stroke={stroke} strokeWidth="1.6" />
        <path d="M32,29 C42,33 50,46 42,48 C36,49 33,38 32,29 Z" fill={lowerColor} stroke={stroke} strokeWidth="1.4" />
      </g>
      <ellipse cx="32" cy="30" rx="2.3" ry="10" fill="#291A12" />
    </svg>
  );
}
