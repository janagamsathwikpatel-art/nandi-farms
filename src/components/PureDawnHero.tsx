"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, User, ShoppingBasket } from "lucide-react";
import MilkOrbit3DCanvas from "@/components/MilkOrbit3DCanvas";
import LivingDawnHorizonBackground from "@/components/LivingDawnHorizonBackground";
import RealMilkPourCanvas from "@/components/RealMilkPourCanvas";
import "./PureDawnHero.css";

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

export default function PureDawnHero() {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [searchQuery, setSearchQuery] = useState("");
  const [basketCount, setBasketCount] = useState(0);

  useEffect(() => {
    const refreshBasket = () => {
      try {
        const items = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
        setBasketCount(
          Array.isArray(items)
            ? items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
            : 0,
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
    let frame = 0;
    let current = 0;
    let target = 0;
    let lastTime = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animate = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000 || 1 / 60, .05);
      lastTime = time;
      current += (target - current) * (reduced.matches ? 1 : 1 - Math.exp(-12 * dt));
      if (Math.abs(target - current) < .0001) current = target;
      setScrollProgress(current);
      frame = current === target ? 0 : requestAnimationFrame(animate);
    };
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      target = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / maxScroll));
      if (!frame) { lastTime = 0; frame = requestAnimationFrame(animate); }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const riseProgress = Math.min(1, Math.max(0, scrollProgress / 0.20));
  const orbitIn = Math.min(1, Math.max(0, (scrollProgress - 0.14) / 0.20));
  const orbitOut = Math.min(1, Math.max(0, (scrollProgress - 0.58) / 0.14));
  const orbitScale = Math.max(0, orbitIn * (1 - orbitOut));
  const fallProgress = Math.min(1, Math.max(0, (scrollProgress - 0.56) / 0.24));
  const splashImpactProgress = Math.min(1, Math.max(0, (scrollProgress - 0.78) / 0.22));
  const stage2Progress = Math.min(1, Math.max(0, scrollProgress / 0.36));
  const capOpenProgress = Math.min(1, Math.max(0, (scrollProgress - 0.36) / 0.20));
  const firstSectionDropsOpacity = Math.max(0, 1 - scrollProgress / 0.16);
  const page2ExitProgress = Math.min(1, Math.max(0, (scrollProgress - 0.52) / 0.14));
  const pourProgress = 0;
  const isShowcase = scrollProgress > 0.16 && scrollProgress < 0.58;
  const isPourStage = false;
  const isSandCurtainUp = scrollProgress > 0.16;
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
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <section className="pure-dawn-hero" aria-labelledby="pure-dawn-title">
      <div className="pure-dawn-track" ref={trackRef}>
        <div
          className={`pure-dawn-stage ${isSandCurtainUp ? "is-showcase" : ""}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Second & Third Page: Seamless Warm Sand (#CAA789) Curtain */}
          <div
            className="pure-dawn-curtain"
            style={{
              transform: `translateY(${(1 - Math.min(1, scrollProgress * 2.9)) * 100}%)`,
            }}
            aria-hidden="true"
          />

          {/* Stage 2 & Stage 3 Living Dawn Horizon Background */}
          <LivingDawnHorizonBackground
            opacity={isSandCurtainUp ? 1 : 0}
            tilt={tilt}
            sunLeft={`${72 - 22 * pourProgress}%`}
          />

          {/* Stage 2 Milk Wave (Bottle Descends -> Wave Unfolds -> Bottle Settles + 3D Flow) */}
          {(() => {
            const waveUnfold = Math.max(0, Math.min(1, (stage2Progress - 0.12) / 0.88));
            const waveOpacity = isShowcase ? Math.max(0, (1 - page2ExitProgress) * waveUnfold) : 0;
            return (
              <div
                className={`pd-stage2-wave-wrap ${isShowcase ? "is-flowing" : ""}`}
                style={{
                  opacity: waveOpacity,
                  transform: `translate3d(${(1 - waveUnfold) * 32 + tilt.x * 0.04}%, ${(1 - waveUnfold) * 8 + tilt.y * 0.03}%, 0)`,
                }}
                aria-hidden="true"
              >
                <img
                  src="/images/milk-wave-stage2.png"
                  alt=""
                  className="pd-stage2-wave-img"
                />
                <img
                  src="/images/milk-wave-stage2.png"
                  alt=""
                  className="pd-stage2-wave-sheen"
                />
              </div>
            );
          })()}

          {/* Wavy Scalloped Header (Option A: #CAA789 on Page 1 -> #FDF9F0 Cream on Page 2 & 3) */}
          <header className={`pd-wavy-header ${isSandCurtainUp ? "is-cream" : "is-sand"}`}>
            <div className="pd-wavy-bar">
              <Link href="/" className="pd-brand" aria-label="Nandi Farms home">
                <Image
                  src="/nandi-motion/nandi-logo.png"
                  alt="Nandi Farms"
                  width={68}
                  height={68}
                  priority
                />
              </Link>

              <nav className="pd-nav" aria-label="Main navigation">
                <Link href="/shop">Shop</Link>
                <Link href="/categories">Category</Link>
                <Link href="/about">About Us</Link>
                <Link href="/contact">Contact Us</Link>
              </nav>

              <div className="pd-actions">
                <form className="pd-search-box" onSubmit={handleSearchSubmit} role="search">
                  <Search size={14} strokeWidth={1.8} aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search farm products"
                  />
                </form>

                <Link href="/checkout" className="pd-icon-btn" aria-label="Account and orders">
                  <User size={17} strokeWidth={1.7} />
                </Link>
                <span className="pd-divider" aria-hidden="true" />
                <Link href="/checkout" className="pd-basket-btn" aria-label="View basket">
                  <ShoppingBasket size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>{basketLabel}</span>
                </Link>
              </div>
            </div>

            {/* Smooth Scalloped Wavy Bottom Edge */}
            <svg
              className="pd-wave-svg"
              viewBox="0 0 1440 32"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0,0 L1440,0 L1440,14 C1395,28 1395,28 1350,14 C1305,0 1305,0 1260,14 C1215,28 1215,28 1170,14 C1125,0 1125,0 1080,14 C1035,28 1035,28 990,14 C945,0 945,0 900,14 C855,28 855,28 810,14 C765,0 765,0 720,14 C675,28 675,28 630,14 C585,0 585,0 540,14 C495,28 495,28 450,14 C405,0 405,0 360,14 C315,28 315,28 270,14 C225,0 225,0 180,14 C135,28 135,28 90,14 C45,0 45,0 0,14 Z"
                fill="currentColor"
              />
            </svg>
          </header>

          {/* Left & Right Milk Ribbons Behind Headline (Hero Page 1 Only) */}
          {!isSandCurtainUp && (
            <div
              className="pure-dawn-ribbon-bg"
              aria-hidden="true"
              style={{
                opacity: Math.max(0, 1 - scrollProgress / 0.16),
                transform: `translate3d(${tilt.x * 0.4}px, ${tilt.y * 0.3}px, 0)`,
              }}
            >
              <img
                src="/images/drops/hero-ribbon-left.png"
                alt=""
                className="pd-ribbon-piece pd-ribbon-piece--left"
              />
              <img
                src="/images/drops/hero-ribbon-piece-1.png"
                alt=""
                className="pd-ribbon-piece pd-ribbon-piece--center"
              />
              <img
                src="/images/drops/hero-ribbon-piece-2.png"
                alt=""
                className="pd-ribbon-piece pd-ribbon-piece--right"
              />
            </div>
          )}

          {/* First Page (Light Cream #F7F1E7): Massive Headline */}
          <div
            className="pure-dawn-initial-copy"
            style={{
              opacity: Math.max(0, 1 - stage2Progress * 2.4),
              transform: `translateY(${-stage2Progress * 45}px)`,
              pointerEvents: isSandCurtainUp ? "none" : "auto",
            }}
          >
            <h1 id="pure-dawn-title" className="pure-dawn-mega-title">
              GOOD MORNINGS.
              <br />
              BEGIN WITH CARE.
            </h1>
          </div>

          {/* Second Page (Warm Sand #CAA789): Editorial Showcase Copy */}
          <div
            className={`pure-dawn-showcase-copy ${isShowcase ? "is-visible" : ""}`}
            style={{
              opacity: isShowcase ? Math.max(0, 1 - page2ExitProgress) : 0,
              transform: `translateY(${page2ExitProgress * -24}px)`,
            }}
            aria-hidden={!isShowcase}
          >
            <div className="pd-showcase-eyebrow">
              <span className="pd-showcase-dot" aria-hidden="true" />
              FROM EARTH &nbsp;•&nbsp; TO MORNING GLASS
            </div>
            <h2 className="pure-dawn-showcase-title">
              HONEST <span className="pd-showcase-gold">MILK.</span>
              <br />
              <span className="pd-showcase-italic">Honest Mornings.</span>
            </h2>
            <div className="pd-showcase-rule" aria-hidden="true" />
            <p className="pure-dawn-showcase-sub">
              Grass-fed, hormone-free, and brimming with care.
              <br />
              Little rituals that make every day better.
            </p>
            <Link href="/shop" className="pure-dawn-showcase-cta">
              Follow our story <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Exact Milk Splash Crown Behind Landed Bottle (Scroll 80–100%) */}
          {splashImpactProgress > 0.01 && (
            <img
              src="/images/hero-splash-back.png"
              alt=""
              aria-hidden="true"
              className="pd-hero-splash-layer pd-hero-splash-back"
              style={{
                opacity: splashImpactProgress,
                transform: `translateX(-50%) scale(${0.82 + 0.18 * splashImpactProgress})`,
              }}
            />
          )}

          {/* Centerpiece / Taller Exact Milk Bottle + Opposite 3D Orbital Milk Swirl */}
          <div
            className={`pure-dawn-bottle-stage ${isSandCurtainUp ? "is-docked" : ""}`}
            style={{
              left: `calc(50% + var(--pd-dock-distance, 20%) * ${stage2Progress * (1 - fallProgress)})`,
              bottom: `${-22 + 28 * riseProgress - 10 * fallProgress + 8 * splashImpactProgress}%`,
              transform: `translate3d(${tilt.x * 0.4}px, ${tilt.y * 0.3}px, 0) perspective(1200px) rotateY(${-10 * stage2Progress * (1 - fallProgress)}deg) rotateZ(${isSandCurtainUp ? -5 * (1 - fallProgress) : 0}deg) scale(${1 - 0.12 * splashImpactProgress})`,
            }}
          >
            <img
              src="/images/hero-exact-milk-bottle.png"
              alt="Nandi Farms chilled glass milk bottle"
              className="pd-exact-bottle-img"
            />
            {orbitScale > 0.01 && (
              <MilkOrbit3DCanvas tilt={tilt} orbitScale={orbitScale} />
            )}
          </div>

          {/* Exact Milk Splash Crown In Front of Lower Landed Bottle (Scroll 80–100%) */}
          {splashImpactProgress > 0.01 && (
            <img
              src="/images/hero-splash-front.png"
              alt=""
              aria-hidden="true"
              className="pd-hero-splash-layer pd-hero-splash-front"
              style={{
                opacity: splashImpactProgress,
                transform: `translateX(-50%) scale(${0.82 + 0.18 * splashImpactProgress})`,
              }}
            />
          )}

          {/* Third Page (Warm Sand #CAA789 Continuation): Real Milk Pouring Into Real Glass */}
          <div
            className={`pure-dawn-pour-stage ${isPourStage ? "is-visible" : ""}`}
            style={{
              opacity: pourProgress,
              pointerEvents: isPourStage ? "auto" : "none",
            }}
            aria-hidden={!isPourStage}
          >
            <div className="pd-pour-headline">
              <div className="pd-showcase-eyebrow">
                <span className="pd-showcase-dot" aria-hidden="true" />
                PURE A2 STANDARD &nbsp;•&nbsp; FARM FRESH
              </div>
              <h2>
                {["PURE A2 DAIRY.", "NATURAL CARE.", "REAL NOURISHMENT."].map((line, index) => (
                  <span key={line} className="pd-mask-line">
                    <span
                      className={`pd-mask-inner ${index === 1 ? "pd-pour-gold-line" : ""}`}
                      style={{ transitionDelay: `${index * 110}ms` }}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h2>
              <div className="pd-showcase-rule pd-pour-rule" aria-hidden="true" />
            </div>

            <div
              className="pd-pour-visual-wrap"
              style={{
                transform: `translate3d(${tilt.x * 0.25}px, ${(1 - pourProgress) * -18 + tilt.y * 0.2}px, 0) rotate(${(1 - pourProgress) * 6}deg)`,
              }}
            >
              <div className={`pd-pour-scene-box ${isPourStage ? "is-pouring" : ""}`}>
                <RealMilkPourCanvas active={isPourStage} />
              </div>
            </div>

            <ul className="pd-pour-specs" aria-label="Nandi Farms milk standards">
              {PROOF_POINTS.map((item) => (
                <li key={item.title} className="pd-pour-spec-item">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
