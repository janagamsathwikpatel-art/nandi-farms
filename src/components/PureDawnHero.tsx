"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, User, ShoppingBasket } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  const curtainRef = useRef<HTMLDivElement>(null);
  const initialCopyRef = useRef<HTMLDivElement>(null);
  const showcaseCopyRef = useRef<HTMLDivElement>(null);
  const bottleStageRef = useRef<HTMLDivElement>(null);
  const bottle3dRef = useRef<HTMLDivElement>(null);
  const bottleFaceARef = useRef<HTMLDivElement>(null);
  const bottleFaceBRef = useRef<HTMLDivElement>(null);
  const pourStageRef = useRef<HTMLDivElement>(null);
  const pourWrapRef = useRef<HTMLDivElement>(null);

  const [isSandCurtainUp, setIsSandCurtainUp] = useState(false);
  const [isPourStage, setIsPourStage] = useState(false);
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

  // Silky-smooth 60fps GSAP ScrollTrigger scrub (zero React re-render lag during scroll)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!trackRef.current) return;

      gsap.set(curtainRef.current, { yPercent: 100 });
      gsap.set(showcaseCopyRef.current, { opacity: 0, y: 28 });
      gsap.set(pourStageRef.current, { opacity: 0 });
      gsap.set(pourWrapRef.current, { y: -18, rotation: 6 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.0,
          onUpdate: (self) => {
            const p = self.progress;
            const nextCurtain = p > 0.16;
            const nextPour = p >= 0.58;
            setIsSandCurtainUp((prev) => (prev !== nextCurtain ? nextCurtain : prev));
            setIsPourStage((prev) => (prev !== nextPour ? nextPour : prev));
          },
        },
      });

      // Phase 1 (0 -> 0.48): Curtain wipes up, initial copy fades, real bottle glides smoothly & spins 360° sideways (Y-axis only)
      const spinProxy = { angle: 0 };
      const applySideways360 = () => {
        const deg = spinProxy.angle;
        const rad = (deg * Math.PI) / 180;
        const cosA = Math.abs(Math.cos(rad));
        const sinA = Math.abs(Math.sin(rad));

        if (bottleFaceARef.current) {
          bottleFaceARef.current.style.transform = `rotateY(${deg}deg)`;
          bottleFaceARef.current.style.opacity = String(Math.pow(cosA, 0.72));
        }
        if (bottleFaceBRef.current) {
          bottleFaceBRef.current.style.transform = `rotateY(${deg + 90}deg)`;
          bottleFaceBRef.current.style.opacity = String(Math.pow(sinA, 0.72));
        }
      };
      applySideways360();

      tl.to(curtainRef.current, { yPercent: 0, ease: "power2.inOut", duration: 0.35 }, 0)
        .to(initialCopyRef.current, { opacity: 0, y: -45, ease: "power1.out", duration: 0.25 }, 0)
        .to(
          bottleStageRef.current,
          { x: "22vw", y: "-14vh", scale: 0.88, ease: "power2.inOut", duration: 0.48 },
          0,
        )
        .to(
          spinProxy,
          {
            angle: 360,
            ease: "none",
            duration: 0.5,
            onUpdate: applySideways360,
          },
          0,
        )
        .to(showcaseCopyRef.current, { opacity: 1, y: 0, ease: "power2.out", duration: 0.24 }, 0.2);

      // Phase 2 (0.52 -> 0.85): Showcase & docked bottle fade out smoothly as Real Milk Pour enters
      tl.to(showcaseCopyRef.current, { opacity: 0, y: -24, ease: "power1.in", duration: 0.2 }, 0.52)
        .to(bottleStageRef.current, { opacity: 0, y: -30, ease: "power1.in", duration: 0.22 }, 0.52)
        .to(pourStageRef.current, { opacity: 1, ease: "power2.out", duration: 0.26 }, 0.56)
        .to(pourWrapRef.current, { y: 0, rotation: 0, ease: "power2.out", duration: 0.3 }, 0.56)
        .to({}, { duration: 0.15 });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const basketLabel = String(basketCount).padStart(2, "0");

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 10 });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <section className="pure-dawn-hero" aria-labelledby="pure-dawn-title">
      <div ref={trackRef} className="pure-dawn-track">
        <div
          className={`pure-dawn-stage ${isSandCurtainUp ? "is-showcase" : ""}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Second & Third Page: Seamless Warm Sand (#CAA789) Curtain */}
          <div ref={curtainRef} className="pure-dawn-curtain" aria-hidden="true" />

          {/* Wavy Scalloped Header */}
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

          {/* Background Blurred Depth-of-Field Produce */}
          <div
            className="pure-dawn-depth-bg"
            style={{
              transform: `translate3d(${-tilt.x * 0.4}px, ${-tilt.y * 0.4}px, 0)`,
            }}
            aria-hidden="true"
          >
            <img src="/nandi-motion/photos/tomato.png" alt="" className="pd-depth-item pd-blur-1" />
            <img src="/nandi-motion/photos/carrot.png" alt="" className="pd-depth-item pd-blur-2" />
            <img src="/nandi-motion/photos/pepper.png" alt="" className="pd-depth-item pd-blur-3" />
          </div>

          {/* First Page (Light Cream #F7F1E7): Massive Headline */}
          <div ref={initialCopyRef} className="pure-dawn-initial-copy">
            <h1 id="pure-dawn-title" className="pure-dawn-mega-title">
              PURE DAWN.
              <br />
              FARM TO DOOR.
            </h1>
          </div>

          {/* Second Page (Warm Sand #CAA789): Editorial Showcase Copy */}
          <div
            ref={showcaseCopyRef}
            className="pure-dawn-showcase-copy"
            style={{ pointerEvents: isSandCurtainUp && !isPourStage ? "auto" : "none" }}
            aria-hidden={!isSandCurtainUp || isPourStage}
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

          {/* Centerpiece / Docked 100% Real Gold-Capped Milk Bottle (GSAP GPU Scrubbed) */}
          <div ref={bottleStageRef} className="pure-dawn-bottle-stage">
            <div
              className="pure-dawn-bottle-tilt"
              style={{
                transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.35}px, 0)`,
              }}
            >
              <div ref={bottle3dRef} className="pure-dawn-bottle-3d">
                <div ref={bottleFaceARef} className="pure-dawn-bottle-face">
                  <img
                    src="/images/milk-full-capped.png"
                    alt="Nandi Farms chilled gold-capped glass milk bottle"
                    className="pure-dawn-bottle-img"
                  />
                </div>
                <div
                  ref={bottleFaceBRef}
                  className="pure-dawn-bottle-face pure-dawn-bottle-face--side"
                  aria-hidden="true"
                >
                  <img
                    src="/images/milk-full-capped.png"
                    alt=""
                    className="pure-dawn-bottle-img"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Third Page (Warm Sand #CAA789 Continuation): Real Milk Pouring Into Real Glass */}
          <div
            ref={pourStageRef}
            className={`pure-dawn-pour-stage ${isPourStage ? "is-visible" : ""}`}
            style={{ pointerEvents: isPourStage ? "auto" : "none" }}
            aria-hidden={!isPourStage}
          >
            <div className="pd-pour-headline">
              <h2>
                PURE A2 DAIRY.
                <br />
                NATURAL CARE.
                <br />
                REAL NOURISHMENT.
              </h2>
            </div>

            <div
              ref={pourWrapRef}
              className="pd-pour-visual-wrap"
              style={{
                transform: `translate3d(${tilt.x * 0.25}px, ${tilt.y * 0.2}px, 0)`,
              }}
            >
              <div className={`pd-pour-scene-box ${isPourStage ? "is-pouring" : ""}`}>
                <RealMilkPourCanvas active={isPourStage} />
              </div>
            </div>

            <div className="pd-pour-proof-list">
              {PROOF_POINTS.map((item) => (
                <div key={item.title} className="pd-proof-item">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Foreground Sharp Floating Produce */}
          <div
            className="pure-dawn-depth-fg"
            style={{
              transform: `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.7}px, 0)`,
            }}
            aria-hidden="true"
          >
            <img src="/nandi-motion/photos/tomato.png" alt="" className="pd-depth-item pd-fg-1" />
            <img src="/nandi-motion/photos/carrot.png" alt="" className="pd-depth-item pd-fg-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
