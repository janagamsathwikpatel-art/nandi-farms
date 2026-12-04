"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, ShoppingBasket } from "lucide-react";
import "./HeroWarmSand.css";

const POUR_SPECS = [
  {
    title: "A2 Gir Cow Milk",
    sub: "100% single-herd indigenous cattle fed organic green fodder.",
  },
  {
    title: "Natural Cream-Top",
    sub: "Rich, untouched dawn butterfat with vital living enzymes.",
  },
  {
    title: "4°C Cold Chain",
    sub: "Flash-chilled within 45 minutes of milking to lock freshness.",
  },
  {
    title: "Zero Preservatives",
    sub: "Bottled in sterilized glass and delivered before 7:00 AM.",
  },
];

/**
 * Dialed-inspired 3-stage hero experience:
 * Stage 1: Light Cream (#F7F1E7) + #CAA789 scalloped header + zoom-out serif headline
 * Stage 2: Warm Sand (#CAA789) + #FCF9F2 scalloped header + docked bottle
 * Stage 3: Deep Warm Espresso (#281913) + tilted bottle pouring into glass tumbler
 */
export default function HeroWarmSand() {
  const router = useRouter();
  const [scrollProgress, setScrollProgress] = useState(0);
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
      const maxScroll = Math.max(1, window.innerHeight * 0.9);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isShowcase = scrollProgress > 0.38;
  const basketLabel = String(basketCount).padStart(2, "0");

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 18, y: ny * 12 });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
      <section className="warm-hero-track" aria-label="Nandi Farms Hero">
        <div
          className={`warm-hero-stage ${isShowcase ? "is-showcase" : ""}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Second Page Curtain Wipe (#CAA789 Warm Sand) */}
          <div
            className="warm-hero-curtain"
            style={{
              transform: `translateY(${(1 - Math.min(1, scrollProgress * 1.45)) * 100}%)`,
            }}
            aria-hidden="true"
          />

          {/* Scalloped Wave Header: #CAA789 on Page 1, #FCF9F2 Ivory on Page 2 */}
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

            {/* Smooth 11-Wave Scalloped SVG Bottom Edge */}
            <svg
              className="warm-scallop-wave"
              viewBox="0 0 1440 36"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0,0 L1440,0 L1440,18 Q1407.27,36 1374.55,18 T1309.09,18 T1243.64,18 T1178.18,18 T1112.73,18 T1047.27,18 T981.82,18 T916.36,18 T850.91,18 T785.45,18 T720,18 T654.55,18 T589.09,18 T523.64,18 T458.18,18 T392.73,18 T327.27,18 T261.82,18 T196.36,18 T130.91,18 T65.45,18 T0,18 Z" />
            </svg>
          </header>

          {/* Background Blurred Depth-of-Field Produce */}
          <div
            className="warm-depth-bg"
            style={{
              transform: `translate3d(${-tilt.x * 0.4}px, ${-tilt.y * 0.4}px, 0)`,
            }}
            aria-hidden="true"
          >
            <img src="/nandi-motion/photos/tomato.png" alt="" className="warm-depth-item warm-blur-1" />
            <img src="/nandi-motion/photos/carrot.png" alt="" className="warm-depth-item warm-blur-2" />
            <img src="/nandi-motion/photos/pepper.png" alt="" className="warm-depth-item warm-blur-3" />
          </div>

          {/* First Page: Light Cream (#F7F1E7) Headline moved slightly upwards, zooms out on scroll */}
          <div
            className="warm-initial-copy"
            style={{
              opacity: Math.max(0, 1 - scrollProgress * 2.1),
              transform: `translateY(${-scrollProgress * 65}px) scale(${Math.max(0.55, 1 - scrollProgress * 0.65)})`,
              pointerEvents: isShowcase ? "none" : "auto",
            }}
          >
            <h1 className="warm-mega-title">
              Pure Dawn.
              <br />
              <em>Farm to Door.</em>
            </h1>
          </div>

          {/* Second Page: Warm Sand (#CAA789) Editorial Showcase */}
          <div
            className={`warm-showcase-copy ${isShowcase ? "is-visible" : ""}`}
            aria-hidden={!isShowcase}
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

          {/* Centerpiece / Docked Bottle */}
          <div
            className={`warm-bottle-stage ${isShowcase ? "is-docked" : ""}`}
            style={{
              transform: isShowcase
                ? `translate3d(${tilt.x * 0.5}px, ${tilt.y * 0.4}px, 0) rotate(-7deg)`
                : `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.35}px, 0) rotate(0deg)`,
            }}
          >
            <img
              src="/images/milk-full-capped.png"
              alt="Nandi Farms chilled glass milk bottle with gold cap"
              className="warm-bottle-img"
            />
          </div>

          {/* Foreground Sharp Floating Produce */}
          <div
            className="warm-depth-fg"
            style={{
              transform: `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.7}px, 0)`,
            }}
            aria-hidden="true"
          >
            <img src="/nandi-motion/photos/tomato.png" alt="" className="warm-depth-item warm-fg-1" />
            <img src="/nandi-motion/photos/carrot.png" alt="" className="warm-depth-item warm-fg-2" />
          </div>
        </div>
      </section>

      {/* Stage 3: Tilted Bottle Pouring Creamy Milk into Glass Tumbler */}
      <section className="warm-pour-section" aria-labelledby="warm-pour-title">
        <div className="warm-pour-grid">
          <div className="warm-pour-visual">
            <h2 id="warm-pour-title" className="warm-pour-heading">
              PURE NUTRITION.
              <br />
              REAL GOODNESS.
            </h2>

            {/* Tilted Bottle at Top */}
            <div className="warm-pour-bottle-wrap">
              <img
                src="/nandi-motion/photos/milk-full.png"
                alt="Nandi Farms milk bottle pouring fresh A2 milk"
                className="warm-pour-bottle-img"
              />
            </div>

            {/* Animated Pouring Milk Stream */}
            <div className="warm-pour-stream" aria-hidden="true">
              <span className="warm-pour-stream-sheen" />
            </div>

            {/* Glass Tumbler at Bottom Filling with Creamy Milk */}
            <div className="warm-pour-glass" aria-hidden="true">
              <div className="warm-glass-milk">
                <div className="warm-glass-foam" />
              </div>
              <div className="warm-glass-rim" />
              <div className="warm-glass-highlight" />
            </div>
          </div>

          <div className="warm-pour-specs">
            {POUR_SPECS.map((item) => (
              <article key={item.title} className="warm-pour-row">
                <h3>{item.title}</h3>
                <p>{item.sub}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
