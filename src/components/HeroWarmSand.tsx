"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, ShoppingBasket } from "lucide-react";
import "./HeroWarmSand.css";

const PROOF_POINTS = [
  {
    title: "A2 Gir Cow Milk",
    desc: "100% indigenous grass-fed cattle, free from synthetic hormones.",
  },
  {
    title: "4:30 AM Dawn Milking",
    desc: "Gently collected before sunrise in open, stress-free pastures.",
  },
  {
    title: "4°C Rapid Chill",
    desc: "Flash-chilled within 45 minutes to preserve vital living enzymes.",
  },
  {
    title: "Zero-Plastic Glass",
    desc: "Delivered fresh before 7 AM in sterilized 500ml glass bottles.",
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Dialed-inspired 3-stage scroll hero:
 * Stage 1 (p 0..0.35): Light Cream (#F7F1E7) + scalloped #CAA789 header + zoom-out title
 * Stage 2 (p 0.35..0.55): Warm Sand (#CAA789) showcase + #FCF9F2 scalloped header
 * Stage 3 (p 0.55..1.0): Bottle rolls to top-center & pours real creamy milk into glass on #CAA789
 */
export default function HeroWarmSand() {
  const router = useRouter();
  const [p, setP] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [basketCount, setBasketCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const refreshBasket = () => {
      try {
        const items = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
        setBasketCount(
          Array.isArray(items)
            ? items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
            : 0
        );
      } catch {
        setBasketCount(0);
      }
    };
    refreshBasket();
    window.addEventListener("storage", refreshBasket);
    window.addEventListener("nandi_cart_updated", refreshBasket);
    return () => {
      window.removeEventListener("storage", refreshBasket);
      window.removeEventListener("nandi_cart_updated", refreshBasket);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, window.innerHeight * 2.2);
      setP(clamp01(window.scrollY / maxScroll));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Phase curves
  const t12 = clamp01(p / 0.36); // Stage 1 -> Stage 2
  const t23 = clamp01((p - 0.5) / 0.35); // Stage 2 -> Stage 3

  const isShowcase = p > 0.22;
  const isPourStage = p > 0.52;
  const pourActive = clamp01((p - 0.76) / 0.16);
  const basketLabel = String(basketCount).padStart(2, "0");

  // Continuous bottle transform across all 3 stages:
  // Stage 1: center-bottom (left 50%, top 36%, rot 0)
  // Stage 2: right-docked (left 72%, top 25%, rot -7deg)
  // Stage 3: rolled to top-center pouring (left 54%, top -10%, rot -108deg)
  const bottleLeft =
    t23 > 0 ? lerp(72, 54, t23) : lerp(50, 72, t12);
  const bottleTop =
    t23 > 0 ? lerp(25, -10, t23) : lerp(36, 25, t12);
  const bottleRot =
    t23 > 0 ? lerp(-7, -108, t23) : lerp(0, -7, t12);
  const bottleScale =
    t23 > 0 ? lerp(0.92, 0.86, t23) : lerp(1, 0.92, t12);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 10 });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <section className="warm-hero-track" aria-label="Nandi Farms Hero">
      <div
        className={`warm-hero-stage ${isShowcase ? "is-showcase" : ""}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        {/* Second & Third Page Curtain Wipe (#CAA789 Warm Sand) */}
        <div
          className="warm-hero-curtain"
          style={{
            transform: `translateY(${(1 - clamp01(p / 0.34)) * 100}%)`,
          }}
          aria-hidden="true"
        />

        {/* Scalloped Wave Header: #CAA789 on Page 1, #FCF9F2 Ivory on Page 2 & 3 */}
        <header className={`warm-scallop-header ${isShowcase ? "is-ivory" : "is-sand"}`}>
          <div className="warm-scallop-inner">
            <Link className="warm-scallop-brand" href="/" aria-label="Nandi Farms home">
              <Image
                src="/nandi-motion/nandi-logo.png"
                alt="Nandi Farms"
                width={76}
                height={76}
                priority
              />
            </Link>

            <nav className="warm-scallop-nav" aria-label="Main navigation">
              <Link href="/shop">Shop</Link>
              <Link href="/categories">Category</Link>
              <Link href="/about">About Us</Link>
              <Link href="/contact">Contact Us</Link>
            </nav>

            <div className="warm-scallop-actions">
              <form className="warm-scallop-search" onSubmit={handleSearchSubmit} role="search">
                <Search size={14} strokeWidth={1.8} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search farm products"
                />
              </form>
              <Link className="warm-scallop-basket" href="/checkout">
                <ShoppingBasket size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Basket</span>
                <span className="warm-basket-count">{basketLabel}</span>
              </Link>
            </div>
          </div>

          <svg
            className="warm-scallop-wave"
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,0 L1440,0 L1440,18 Q1407.27,36 1374.55,18 T1309.09,18 T1243.64,18 T1178.18,18 T1112.73,18 T1047.27,18 T981.82,18 T916.36,18 T850.91,18 T785.45,18 T720,18 T654.55,18 T589.09,18 T523.64,18 T458.18,18 T392.73,18 T327.27,18 T261.82,18 T196.36,18 T130.91,18 T65.45,18 T0,18 Z" />
          </svg>
        </header>

        {/* Depth-of-Field Floating Produce (fades out cleanly before pour stage) */}
        <div
          className="warm-depth-bg"
          style={{
            opacity: 1 - t23,
            transform: `translate3d(${-tilt.x * 0.4}px, ${-tilt.y * 0.4}px, 0)`,
          }}
          aria-hidden="true"
        >
          <img src="/nandi-motion/photos/tomato.png" alt="" className="warm-depth-item warm-blur-1" />
          <img src="/nandi-motion/photos/carrot.png" alt="" className="warm-depth-item warm-blur-2" />
          <img src="/nandi-motion/photos/pepper.png" alt="" className="warm-depth-item warm-blur-3" />
        </div>

        {/* STAGE 1: Light Cream (#F7F1E7) Neat Editorial Serif Headline (zooms out on scroll) */}
        <div
          className="warm-initial-copy"
          style={{
            opacity: Math.max(0, 1 - t12 * 1.8),
            transform: `translateY(${-t12 * 60}px) scale(${Math.max(0.55, 1 - t12 * 0.48)})`,
            pointerEvents: isShowcase ? "none" : "auto",
          }}
        >
          <h1 className="warm-mega-title">
            Pure Dawn.
            <br />
            <em>Farm to Door.</em>
          </h1>
        </div>

        {/* STAGE 2: Warm Sand (#CAA789) Editorial Showcase (fades out as bottle rolls to Stage 3) */}
        <div
          className={`warm-showcase-copy ${isShowcase && !isPourStage ? "is-visible" : ""}`}
          style={{
            opacity: isShowcase ? Math.max(0, 1 - t23 * 2.2) : 0,
            transform: `translateY(${t23 * -30}px)`,
          }}
          aria-hidden={!isShowcase || isPourStage}
        >
          <h2 className="warm-showcase-title">
            PURE DAWN.
            <br />
            FARM TO DOOR.
          </h2>
          <p className="warm-showcase-sub">
            Morning milk. A colourful harvest.
            <br />
            Little things that make every day better.
          </p>
          <Link href="/shop" className="warm-showcase-cta">
            Follow our story →
          </Link>
        </div>

        {/* STAGE 3: Pouring Section Copy + Right Proof Points */}
        <div
          className={`warm-pour-headline ${isPourStage ? "is-visible" : ""}`}
          style={{ opacity: clamp01((p - 0.62) / 0.18) }}
          aria-hidden={!isPourStage}
        >
          <h2>
            PURE A2 DAIRY.
            <br />
            NATURAL CARE.
            <br />
            REAL NOURISHMENT.
          </h2>
        </div>

        <div
          className={`warm-pour-specs ${isPourStage ? "is-visible" : ""}`}
          style={{ opacity: clamp01((p - 0.66) / 0.18) }}
          aria-hidden={!isPourStage}
        >
          {PROOF_POINTS.map((item) => (
            <div key={item.title} className="warm-pour-spec-item">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* STAGE 3: Realistic Glass Tumbler + Real Falling Milk Stream */}
        <div
          className="warm-glass-pour-stage"
          style={{
            opacity: pourActive,
            transform: `translateY(${(1 - pourActive) * 40}px)`,
          }}
          aria-hidden={!isPourStage}
        >
          {/* Curved Realistic Falling Milk Stream from Bottle Mouth into Glass */}
          <svg
            className="warm-milk-stream-svg"
            viewBox="0 0 300 420"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="milkStreamGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#efe6d2" />
                <stop offset="40%" stopColor="#fffdf7" />
                <stop offset="75%" stopColor="#f7f0df" />
                <stop offset="100%" stopColor="#e5d9bf" />
              </linearGradient>
              <linearGradient id="milkSheen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.85)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>
            {/* Main curved pour body aligned directly from bottle mouth into glass center */}
            <path
              className="warm-stream-body"
              d="M 164,0 Q 144,155 148,342 L 128,342 Q 124,155 148,0 Z"
              fill="url(#milkStreamGrad)"
            />
            {/* Animated downward highlight ribbon */}
            <path
              className="warm-stream-ripple"
              d="M 156,0 Q 134,155 138,342"
              fill="none"
              stroke="url(#milkSheen)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="36 44"
            />
          </svg>

          {/* Realistic Crystal Glass Tumbler Catching the Milk */}
          <svg className="warm-real-glass-svg" viewBox="0 0 280 340">
            <defs>
              <linearGradient id="glassBodyGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0.42)" />
                <stop offset="15%" stopColor="rgba(255,255,255,0.10)" />
                <stop offset="82%" stopColor="rgba(255,255,255,0.08)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.38)" />
              </linearGradient>
              <linearGradient id="glassMilkGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ebe1cb" />
                <stop offset="30%" stopColor="#fbf8ef" />
                <stop offset="75%" stopColor="#f5eedc" />
                <stop offset="100%" stopColor="#dfd2b8" />
              </linearGradient>
              <clipPath id="glassInteriorClip">
                <polygon points="28,36 252,36 224,334 56,334" />
              </clipPath>
            </defs>

            {/* Back glass rim */}
            <ellipse
              cx="140"
              cy="36"
              rx="112"
              ry="20"
              fill="rgba(255,255,255,0.08)"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="2.5"
            />

            {/* Rising Creamy Milk Inside Glass */}
            <g clipPath="url(#glassInteriorClip)">
              <rect
                x="20"
                y="118"
                width="240"
                height="224"
                fill="url(#glassMilkGrad)"
                className="warm-glass-milk-fill"
              />
              {/* Creamy Foam Surface & Splash Ring */}
              <ellipse
                cx="140"
                cy="118"
                rx="102"
                ry="16"
                fill="#fffdf7"
                stroke="#e5dac2"
                strokeWidth="1.5"
              />
              <ellipse
                cx="132"
                cy="118"
                rx="28"
                ry="6"
                fill="none"
                stroke="rgba(220,206,178,0.85)"
                strokeWidth="2"
                className="warm-glass-splash-ring"
              />
            </g>

            {/* Outer Glass Wall Reflections & Thick Base */}
            <polygon
              points="28,36 252,36 224,334 56,334"
              fill="url(#glassBodyGrad)"
              stroke="rgba(255,255,255,0.58)"
              strokeWidth="2.5"
            />
            {/* Crisp left glass specular highlight */}
            <polygon
              points="44,54 58,54 78,322 66,322"
              fill="rgba(255,255,255,0.34)"
            />
            {/* Crisp right glass specular highlight */}
            <polygon
              points="228,54 236,54 214,322 207,322"
              fill="rgba(255,255,255,0.22)"
            />
            {/* Front top glass rim */}
            <path
              d="M 28,36 A 112,20 0 0,0 252,36"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="3"
            />
          </svg>
        </div>

        {/* Continuous Rolling Bottle across Stage 1 -> Stage 2 -> Stage 3 */}
        <div
          className="warm-bottle-stage"
          style={{
            left: `${bottleLeft}%`,
            top: `${bottleTop}%`,
            transform: `translate(-50%, 0) translate3d(${tilt.x * 0.4}px, ${tilt.y * 0.3}px, 0) rotate(${bottleRot}deg) scale(${bottleScale})`,
          }}
        >
          {/* Capped bottle for Stage 1 & 2, Open bottle for Stage 3 pouring */}
          <img
            src="/images/milk-full-capped.png"
            alt="Nandi Farms chilled glass milk bottle with gold cap"
            className="warm-bottle-img"
            style={{ opacity: isPourStage ? 0 : 1 }}
          />
          <img
            src="/nandi-motion/photos/milk-full.png"
            alt="Nandi Farms milk bottle pouring"
            className="warm-bottle-img warm-bottle-open"
            style={{ opacity: isPourStage ? 1 : 0 }}
          />
        </div>

        {/* Foreground Sharp Floating Produce */}
        <div
          className="warm-depth-fg"
          style={{
            opacity: 1 - t23,
            transform: `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.7}px, 0)`,
          }}
          aria-hidden="true"
        >
          <img src="/nandi-motion/photos/tomato.png" alt="" className="warm-depth-item warm-fg-1" />
          <img src="/nandi-motion/photos/carrot.png" alt="" className="warm-depth-item warm-fg-2" />
        </div>
      </div>
    </section>
  );
}
