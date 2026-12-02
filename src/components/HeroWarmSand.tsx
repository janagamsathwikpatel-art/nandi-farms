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
    desc: "100% grass-fed indigenous cattle, free from synthetic hormones.",
  },
  {
    title: "4:30 AM Dawn Milking",
    desc: "Gently collected before sunrise in open, stress-free pastures.",
  },
  {
    title: "4°C Rapid Chill",
    desc: "Flash-chilled within 45 minutes to lock living enzymes.",
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Dialed-inspired 3-stage scroll hero:
 * Stage 1 (p 0..0.38): Light Cream (#F7F1E7) + scalloped #CAA789 header + zoom-out title
 * Stage 2 (p 0.38..0.58): Smooth 360° 3D Y-axis bottle rotation while moving down/right on #CAA789
 * Stage 3 (p 0.58..1.0): All text on left, bottle tilts to pour real milk into larger glass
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

  const t12 = clamp01(p / 0.42); // Stage 1 -> Stage 2
  const t23 = clamp01((p - 0.54) / 0.34); // Stage 2 -> Stage 3

  const isShowcase = p > 0.22;
  const isPourStage = p > 0.56;
  const pourActive = clamp01((p - 0.78) / 0.16);
  const basketLabel = String(basketCount).padStart(2, "0");

  // Smooth 360° 3D vertical-axis rotation while moving slightly down/right (like Dialed Coffee can)
  const bottleLeft = t23 > 0 ? lerp(73, 66, t23) : lerp(50, 73, t12);
  const bottleTop = t23 > 0 ? lerp(30, -2, t23) : lerp(36, 30, t12);
  const bottleSpinY = lerp(0, 360, t12); // Full smooth 360° Y-axis turntable rotation
  const bottleTiltZ = t23 > 0 ? lerp(-6, -108, t23) : lerp(0, -6, t12);
  const bottleScale = t23 > 0 ? lerp(0.95, 0.88, t23) : lerp(1, 0.95, t12);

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

        {/* Background Blurred Dairy & Pasture Depth Elements (Replacing Fruits) */}
        <div
          className="warm-depth-bg"
          style={{
            opacity: 1 - t23,
            transform: `translate3d(${-tilt.x * 0.4}px, ${-tilt.y * 0.4}px, 0)`,
          }}
          aria-hidden="true"
        >
          <svg className="warm-depth-item warm-blur-1" viewBox="0 0 100 100">
            <path d="M16,84 C20,38 52,14 86,14 C82,50 56,80 16,84 Z" fill="#4f7c49" />
            <path d="M18,82 L82,18" stroke="#99c684" strokeWidth="2.5" fill="none" />
          </svg>
          <span className="warm-depth-item warm-drop-blur warm-blur-2" />
          <svg className="warm-depth-item warm-blur-3" viewBox="0 0 100 100">
            <path d="M16,84 C20,38 52,14 86,14 C82,50 56,80 16,84 Z" fill="#5e8c56" />
          </svg>
        </div>

        {/* STAGE 1: Light Cream (#F7F1E7) Headline (zooms out on scroll) */}
        <div
          className="warm-initial-copy"
          style={{
            opacity: Math.max(0, 1 - t12 * 1.8),
            transform: `translateY(${-t12 * 60}px) scale(${Math.max(0.55, 1 - t12 * 0.48)})`,
            pointerEvents: isShowcase ? "none" : "auto",
          }}
        >
          <h1 className="warm-mega-title">
            Rooted in Care.
            <br />
            <em>Delivered at Dawn.</em>
          </h1>
        </div>

        {/* STAGE 2: Warm Sand (#CAA789) Editorial Showcase (Left Side) */}
        <div
          className={`warm-showcase-copy ${isShowcase && !isPourStage ? "is-visible" : ""}`}
          style={{
            opacity: isShowcase ? Math.max(0, 1 - t23 * 2.2) : 0,
            transform: `translateY(${t23 * -30}px)`,
          }}
          aria-hidden={!isShowcase || isPourStage}
        >
          <h2 className="warm-showcase-title">
            MORNING MILK.
            <br />
            UNTOUCHED &amp; PURE.
          </h2>
          <p className="warm-showcase-sub">
            Collected at 4:30 AM from free-grazing Gir cows
            <br />
            and delivered cold in glass before sunrise.
          </p>
          <Link href="/shop" className="warm-showcase-cta">
            Follow our story →
          </Link>
        </div>

        {/* STAGE 3: All Text Cleanly on Left Side (Headline + Proof Points) */}
        <div
          className={`warm-pour-left-col ${isPourStage ? "is-visible" : ""}`}
          style={{ opacity: clamp01((p - 0.62) / 0.18) }}
          aria-hidden={!isPourStage}
        >
          <h2 className="warm-pour-heading">
            FRESH A2 DAIRY.
            <br />
            GLASS-BOTTLED.
            <br />
            BEFORE SUNRISE.
          </h2>

          <div className="warm-pour-specs-left">
            {PROOF_POINTS.map((item) => (
              <div key={item.title} className="warm-pour-spec-item">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* STAGE 3: Larger Photorealistic Glass + Curved Falling Milk Stream */}
        <div
          className="warm-glass-pour-stage"
          style={{
            opacity: pourActive,
            transform: `translateY(${(1 - pourActive) * 40}px)`,
          }}
          aria-hidden={!isPourStage}
        >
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
            <path
              className="warm-stream-body"
              d="M 164,0 Q 144,155 148,342 L 128,342 Q 124,155 148,0 Z"
              fill="url(#milkStreamGrad)"
            />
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

          <img
            src="/images/real-milk-glass.png"
            alt="Real glass of fresh Nandi Farms A2 milk"
            className="warm-real-glass-img"
          />
        </div>

        {/* Continuous 360° 3D Y-Axis Rotating & Larger Bottle */}
        <div
          className="warm-bottle-stage"
          style={{
            left: `${bottleLeft}%`,
            top: `${bottleTop}%`,
            transform: `translate(-50%, 0) perspective(1200px) translate3d(${tilt.x * 0.4}px, ${tilt.y * 0.3}px, 0) rotateY(${bottleSpinY}deg) rotateZ(${bottleTiltZ}deg) scale(${bottleScale})`,
          }}
        >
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

        {/* Foreground Crisp Pasture Leaves & Milk Droplets */}
        <div
          className="warm-depth-fg"
          style={{
            opacity: 1 - t23,
            transform: `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.7}px, 0)`,
          }}
          aria-hidden="true"
        >
          <svg className="warm-depth-item warm-fg-1" viewBox="0 0 100 100">
            <path d="M16,84 C20,38 52,14 86,14 C82,50 56,80 16,84 Z" fill="#467341" />
            <path d="M18,82 L82,18" stroke="#9ac986" strokeWidth="2.5" fill="none" />
          </svg>
          <span className="warm-depth-item warm-drop-fg warm-fg-2" />
        </div>
      </div>
    </section>
  );
}
