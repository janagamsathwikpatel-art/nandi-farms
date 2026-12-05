"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, User, ShoppingBasket } from "lucide-react";
import MilkSplashRingCanvas from "@/components/MilkSplashRingCanvas";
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
  const bottleStageRef = useRef<HTMLDivElement>(null);
  const spriteImgRef = useRef<HTMLImageElement>(null);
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
    gsap.registerPlugin(ScrollTrigger);
    const track = trackRef.current;
    const bottleStage = bottleStageRef.current;
    const spriteImg = spriteImgRef.current;
    if (!track || !bottleStage || !spriteImg) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.55,
          onUpdate: (self) => {
            // Scrub 360° sprite sheet across the 11 bottle frames during Pages 1 & 2
            const spinProgress = Math.min(1, Math.max(0, self.progress / 0.52));
            const frameIdx = Math.min(10, Math.round(spinProgress * 10));
            gsap.set(spriteImg, { xPercent: -frameIdx * (100 / 11) });
          },
        },
      });

      tl.to(bottleStage, { x: "22vw", y: -22, rotation: -6, duration: 0.44, ease: "power2.out" }, 0)
        .to(bottleStage, { opacity: 0, y: -48, duration: 0.14, ease: "power1.in" }, 0.46);
    }, trackRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const track = trackRef.current;
        if (!track) return;
        const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
        setScrollProgress(Math.min(1, Math.max(0, -track.getBoundingClientRect().top / maxScroll)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const stage2Progress = Math.min(1, Math.max(0, scrollProgress / 0.42));
  const page2ExitProgress = Math.min(1, Math.max(0, (scrollProgress - 0.48) / 0.10));
  const pourProgress = Math.min(1, Math.max(0, (scrollProgress - 0.58) / 0.28));
  const isShowcase = scrollProgress > 0.16 && scrollProgress < 0.58;
  const isPourStage = scrollProgress >= 0.58;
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
                d="M0,0 L1440,0 L1440,14 C1395,28 1395,28 1350,14 C1305,0 1305,0 1260,14 C1215,28 1215,28 1170,14 C1125,0 1125,0 1080,14 C1035,28 1035,28 990,14 C945,0 945,0 900,14 C855,28 855,28 810,14 C765,0 765,0 720,14 C675,28 675,28 630,14 C585,0 585,0 540,14 C495,28 495,28 450,14 C405,0 405,0 360,14 C315,28 315,28 270,14 C225,0 225,0 180,14 C135,28 135,28 90,14 C45,0 45,0 0,14 Z"
                fill="currentColor"
              />
            </svg>
          </header>

          {/* First Page (Studio Video Backdrop): Headline */}
          <div
            className="pure-dawn-initial-copy"
            style={{
              opacity: Math.max(0, 1 - stage2Progress * 2.4),
              transform: `translateY(${-stage2Progress * 45}px)`,
              pointerEvents: isSandCurtainUp ? "none" : "auto",
            }}
          >
            <h1 id="pure-dawn-title" className="pure-dawn-mega-title">
              GOOD
              <br />
              MORNINGS.
              <br />
              BEGIN WITH
              <br />
              CARE.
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

          {/* Centerpiece: GSAP ScrollTrigger 360° Rotating Bottle inside Relative Parent + Higher Z-Index Fluid Layer */}
          <div
            ref={bottleStageRef}
            className="pure-dawn-bottle-stage"
          >
            <div className="pd-bottle-relative-box">
              <div className="pd-bottle-sprite-viewport">
                <img
                  ref={spriteImgRef}
                  src="/images/hero-bottle-360-sprites.png"
                  alt="Nandi Farms chilled glass milk bottle rotating 360 degrees"
                  className="pd-bottle-sprite-sheet"
                />
              </div>
              <div
                className="pd-splash-ring-wrap"
                style={{
                  transform: `translate(-50%, -50%) translate3d(0, ${-stage2Progress * 26}px, 0) rotate(${stage2Progress * 54}deg) scale(${1 + stage2Progress * 0.22})`,
                }}
              >
                <MilkSplashRingCanvas />
              </div>
            </div>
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
