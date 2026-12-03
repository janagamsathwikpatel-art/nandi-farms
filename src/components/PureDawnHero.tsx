"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, User, ShoppingBasket } from "lucide-react";
import Bottle3DCanvas from "@/components/Bottle3DCanvas";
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

  const stage2Progress = Math.min(1, Math.max(0, scrollProgress / 0.36));
  const capOpenProgress = Math.min(1, Math.max(0, (scrollProgress - 0.36) / 0.20));
  const firstSectionDropsOpacity = Math.max(0, 1 - scrollProgress / 0.16);
  const page2ExitProgress = Math.min(1, Math.max(0, (scrollProgress - 0.52) / 0.12));
  const pourProgress = Math.min(1, Math.max(0, (scrollProgress - 0.64) / 0.24));
  const isShowcase = scrollProgress > 0.16 && scrollProgress < 0.64;
  const isPourStage = scrollProgress >= 0.64;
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
                d="M0,0 L1440,0 L1440,14 C1395,28 1350,28 1305,14 C1260,0 1215,0 1170,14 C1125,28 1080,28 1035,14 C990,0 945,0 900,14 C855,28 810,28 765,14 C720,0 675,0 630,14 C585,28 540,28 495,14 C450,0 405,0 360,14 C315,28 270,28 225,14 C180,0 135,0 90,14 C45,28 15,24 0,14 Z"
                fill="currentColor"
              />
            </svg>
          </header>

          {/* Silky Cream Ribbon Behind Headline (Page 1) */}
          {!isSandCurtainUp && (
            <div
              className="pure-dawn-ribbon-bg"
              aria-hidden="true"
              style={{
                opacity: Math.max(0, 1 - scrollProgress / 0.16),
                transform: `translate3d(${tilt.x * 0.4}px, ${tilt.y * 0.3}px, 0)`,
              }}
            >
              <svg
                className="pd-silky-ribbon-svg"
                viewBox="0 0 1600 420"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="pdMilkRibbonMain" x1="0" y1="0" x2="1600" y2="360" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E6CFB0" stopOpacity="0.15" />
                    <stop offset="18%" stopColor="#F5E8D3" stopOpacity="0.92" />
                    <stop offset="48%" stopColor="#FFFDF8" stopOpacity="0.96" />
                    <stop offset="78%" stopColor="#EBD6B8" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#DEC39E" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="pdMilkRibbonGloss" x1="120" y1="60" x2="1480" y2="320" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.85" />
                    <stop offset="70%" stopColor="#FFF9EF" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                  <filter id="pdRibbonSoftShadow" x="-10%" y="-20%" width="120%" height="150%">
                    <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#6E4E2E" floodOpacity="0.14" />
                  </filter>
                </defs>
                <path
                  d="M-80,145 C140,340 420,375 680,220 C880,100 1070,85 1290,235 C1420,320 1560,295 1700,175 C1570,230 1445,230 1315,150 C1085,10 855,45 645,175 C405,320 175,270 -80,85 Z"
                  fill="url(#pdMilkRibbonMain)"
                  filter="url(#pdRibbonSoftShadow)"
                />
                <path
                  d="M-60,122 C155,298 415,340 665,195 C870,76 1075,65 1300,206 C1430,285 1565,260 1685,160 C1565,205 1440,202 1310,132 C1085,12 855,42 645,160 C410,292 175,245 -60,102 Z"
                  fill="url(#pdMilkRibbonGloss)"
                />
              </svg>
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
            <h2 className="pure-dawn-showcase-title">
              PURE DAWN.
              <br />
              FARM TO DOOR.
            </h2>
            <p className="pure-dawn-showcase-sub">
              Morning milk. A colourful harvest.
              <br />
              Little things that make every day better.
            </p>
            <Link href="/shop" className="pure-dawn-showcase-cta">
              Follow our story →
            </Link>
          </div>

          {/* Centerpiece / Docked True 3D Rotating Milk Bottle (Pages 1 & 2) */}
          <div
            className={`pure-dawn-bottle-stage ${isSandCurtainUp ? "is-docked" : ""}`}
            style={{
              opacity: Math.max(0, 1 - page2ExitProgress),
              left: `calc(50% + var(--pd-dock-distance, 22%) * ${stage2Progress})`,
              bottom: `${-4 + 12 * stage2Progress}%`,
            }}
          >
            <Bottle3DCanvas
              scrollProgress={stage2Progress}
              capOpenProgress={capOpenProgress}
              tilt={tilt}
            />
          </div>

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
              <h2>
                {["PURE A2 DAIRY.", "NATURAL CARE.", "REAL NOURISHMENT."].map((line, index) => (
                  <span key={line} className="pd-mask-line">
                    <span
                      className="pd-mask-inner"
                      style={{ transitionDelay: `${index * 110}ms` }}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h2>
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
