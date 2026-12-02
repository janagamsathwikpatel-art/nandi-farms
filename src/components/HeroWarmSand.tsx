"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, ShoppingBasket } from "lucide-react";
import "./HeroWarmSand.css";

/**
 * Dialed-inspired 2-stage scroll hero in Nandi Farms' Light Cream (#F7F1E7)
 * to Warm Sand (#CAA789) palette with a scalloped wave header,
 * scroll zoom-out typography, and depth-of-field floating produce.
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

          {/* Seamless Scalloped Wave SVG Bottom Edge */}
          <svg
            className="warm-scallop-wave"
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,0 L1440,0 L1440,12 C1395,36 1350,36 1305,12 C1260,-8 1215,-8 1170,12 C1125,36 1080,36 1035,12 C990,-8 945,-8 900,12 C855,36 810,36 765,12 C720,-8 675,-8 630,12 C585,36 540,36 495,12 C450,-8 405,-8 360,12 C315,36 270,36 225,12 C180,-8 135,-8 90,12 C45,36 18,36 0,12 Z" />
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
            PURE DAWN.
            <br />
            FARM TO DOOR.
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
            src="/nandi-motion/photos/milk-full.png"
            alt="Nandi Farms chilled glass milk bottle"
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
  );
}
