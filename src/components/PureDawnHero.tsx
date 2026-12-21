"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Menu, Minus, Plus, Search, ShoppingBag, ShoppingBasket, User, X } from "lucide-react";
import MilkDripHeaderCanvas from "@/components/MilkDripHeaderCanvas";
import HeroMeadowLayer from "@/components/HeroMeadowLayer";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";
import { readBasket, writeBasket } from "@/lib/basket";
import "./PureDawnHero.css";

interface MilkVariant {
  id: "a2-cow-500ml" | "a2-cow-1l";
  sizeLabel: string;
  name: string;
  line1: string;
  line2: string;
  price: number;
  bgGradient: string;
  image: string;
}

const MILK_VARIANTS: MilkVariant[] = [
  {
    id: "a2-cow-500ml",
    sizeLabel: "500ml",
    name: "Nandi Farms 500ml",
    line1: "NANDI",
    line2: "FARMS",
    price: 45,
    bgGradient: "radial-gradient(circle at 50% 44%, #FFFFFF 0%, #FFF9F0 52%, #FFF0DF 100%)",
    image: "/images/goldie/nandi-bottle-v2.png",
  },
  {
    id: "a2-cow-1l",
    sizeLabel: "1 Litre",
    name: "Nandi Farms 1 Litre",
    line1: "NANDI",
    line2: "FARMS",
    price: 85,
    bgGradient: "radial-gradient(circle at 50% 44%, #FFFFFF 0%, #FFF6EC 52%, #FFE8D4 100%)",
    image: "/images/goldie/nandi-bottle-v2.png",
  },
];

gsap.registerPlugin(ScrollTrigger);

export default function PureDawnHero() {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);
  const bottleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [basketCount, setBasketCount] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const activeProduct = MILK_VARIANTS[activeIndex];
  const basketLabel = String(basketCount).padStart(2, "0");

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

  // Prevent macOS/trackpad rubber-band dragging past top (hero) or bottom (footer)
  useEffect(() => {
    const preventBoundaryBounce = (e: WheelEvent) => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      if (window.scrollY <= 0 && e.deltaY < 0) {
        e.preventDefault();
      } else if (window.scrollY >= maxScroll - 1 && e.deltaY > 0) {
        e.preventDefault();
      }
    };
    window.addEventListener("wheel", preventBoundaryBounce, { passive: false });
    return () => window.removeEventListener("wheel", preventBoundaryBounce);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.set(bottleRefs.current[0], {
        yPercent: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
      });
      gsap.set(textRefs.current[0], {
        yPercent: 0,
        opacity: 1,
      });
      gsap.set(bottleRefs.current[1], {
        yPercent: -50,
        scale: 0.9,
        rotation: 6,
        opacity: 0,
      });
      gsap.set(textRefs.current[1], {
        yPercent: 30,
        opacity: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
          onUpdate: (self) => {
            setActiveIndex(self.progress < 0.23 ? 0 : 1);
            setScrollProgress(self.progress);
          },
        },
      });

      tl.to(
        bottleRefs.current[0],
        {
          yPercent: -12,
          scale: 0.94,
          rotation: -3,
          opacity: 0,
          duration: 0.17,
          ease: "power2.in",
        },
        0.05,
      )
        .to(
          textRefs.current[0],
          {
            yPercent: -16,
            opacity: 0,
            duration: 0.17,
            ease: "power2.in",
          },
          0.05,
        )
        .to(
          bottleRefs.current[1],
          {
            yPercent: 0,
            scale: 1.03,
            rotation: 0,
            opacity: 1,
            duration: 0.2,
            ease: "power3.out",
          },
          0.24,
        )
        .to(
          textRefs.current[1],
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.2,
            ease: "power3.out",
          },
          0.24,
        );
    }, scrollContainerRef);

    return () => ctx.revert();
  }, []);

  const handleAddToOrder = (sourceEl?: HTMLElement | null) => {
    triggerCartFlyAnimation(sourceEl ?? null, activeProduct.image);
    try {
      const items = readBasket();
      const foundIdx = items.findIndex((it) => it.product.id === activeProduct.id);
      if (foundIdx >= 0) {
        items[foundIdx].quantity += quantity;
      } else {
        items.push({
          product: {
            id: activeProduct.id,
            name: activeProduct.name,
            category: "Milk & Dairy",
            farmer: "Nandi Farms",
            price: activeProduct.price,
            unit: activeProduct.sizeLabel,
            image: activeProduct.image,
          },
          quantity,
        });
      }
      writeBasket(items);
    } catch {
      // ignore storage errors in restricted browsing modes
    }
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <section className="relative w-full" aria-label="Nandi Farms fresh milk showcase">
      {/* Borderless Fresh-Milk Drip Header */}
      <header className="pd-wavy-header is-cream fixed top-0 right-0 left-0 z-50">
        <MilkDripHeaderCanvas />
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
            <Link href="/shop">Shop <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" /></Link>
            <Link href="/categories">Category</Link>
            <Link href="/subscriptions">Subscriptions</Link>
            <Link href="/about">Story</Link>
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

            <Link href="/profile" className="pd-icon-btn" aria-label="Customer profile">
              <User size={17} strokeWidth={1.7} />
            </Link>
            <span className="pd-divider" aria-hidden="true" />
            <Link href="/checkout" className="pd-basket-btn" aria-label="View basket">
              <ShoppingBasket size={17} strokeWidth={1.7} aria-hidden="true" />
              <span>{basketLabel}</span>
            </Link>
            <button
              type="button"
              className="pd-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="pd-mobile-drawer" role="dialog" aria-label="Mobile navigation">
            <form
              className="pd-mobile-search"
              onSubmit={(e) => {
                setMenuOpen(false);
                handleSearchSubmit(e);
              }}
              role="search"
            >
              <Search size={14} strokeWidth={1.8} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search farm products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search farm products"
              />
            </form>
            <nav className="pd-mobile-nav" aria-label="Mobile links">
              <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
              <Link href="/categories" onClick={() => setMenuOpen(false)}>Category</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)}>Story</Link>
              <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Scroll-Driven Warm Peach-Cream GoldieShowcase Hero */}
      <div ref={scrollContainerRef} className="relative h-[150vh] w-full">
        <div
          className="sticky top-0 flex h-screen w-full flex-col items-center justify-end overflow-hidden pt-16 pb-6 transition-all duration-700 sm:pb-8 md:pt-0"
          style={{ background: activeProduct.bgGradient }}
        >
          {/* Real Grass Curves, Standing Grass, Grazing Buffalo & Cow, and Flying Butterflies */}
          <HeroMeadowLayer />

          {/* Left & Right Editorial Side Copy */}
          <div className="pointer-events-none absolute top-[36%] left-[6%] z-20 hidden md:block lg:left-[8%]">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#2A2622] uppercase sm:text-xs">
              PURE A2 COW MILK
            </p>
            <span className="mt-4 block h-[1.5px] w-9 bg-[#EE8254]" />
          </div>

          <div className="pointer-events-none absolute top-[44%] right-[6%] z-20 hidden text-left md:block lg:right-[8%]">
            <p className="font-serif text-3xl leading-[1.15] italic text-[#24211E] lg:text-4xl">
              Goodness
              <br />
              from
              <br />
              <span className="text-[#EE8254]">Our Farm.</span>
            </p>
            <span className="mt-4 block h-[1.5px] w-9 bg-[#EE8254]" />
          </div>

          {/* Center Stage: Stacked NANDI FARMS + Milk Splash + Bottle */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
              {MILK_VARIANTS.map((product, idx) => (
                <div
                  key={product.id}
                  ref={(el) => {
                    textRefs.current[idx] = el;
                  }}
                  className="font-serif absolute inset-0 flex flex-col items-center justify-center text-center select-none"
                >
                  <div className="flex w-full scale-x-105 flex-col items-center justify-center gap-2 text-[22vw] leading-[0.88] font-bold tracking-[0.06em] text-[#8EA86A]/90 sm:text-[17vw] lg:text-[16vw]">
                    <span>{product.line1}</span>
                    <span>{product.line2}</span>
                  </div>
                </div>
              ))}
            </div>

            <div
              ref={splashRef}
              className="pointer-events-none absolute top-[57%] left-1/2 z-10 h-[48vh] w-[min(86vw,490px)]"
              style={{
                transform: `translate(-50%, -50%) scale(${1 + scrollProgress * 0.14})`,
              }}
            >
              {/* Back arc of photorealistic 3D milk swirl wrapping behind the bottle */}
              <div className="nf-swirl-orbit pointer-events-none absolute top-1/2 left-1/2 h-full w-full">
                <Image
                  src="/images/goldie/milk-swirl-back.png"
                  alt=""
                  fill
                  priority
                  className="object-contain drop-shadow-[0_14px_24px_rgba(68,46,0,0.12)]"
                />
              </div>
            </div>

            <div className="nf-bottle-levitate relative z-20 mb-[4vh] flex h-[60vh] w-[min(65vw,310px)] items-center justify-center sm:h-[64vh] sm:w-[330px]">
              {MILK_VARIANTS.map((product, idx) => (
                <div
                  key={product.id}
                  ref={(el) => {
                    bottleRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 z-20 flex items-center justify-center"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    className="object-contain drop-shadow-[0_28px_40px_rgba(68,46,0,0.22)]"
                  />
                </div>
              ))}
            </div>

            {/* Front arc of photorealistic 3D milk swirl wrapping across the lower bottle */}
            <div
              className="pointer-events-none absolute top-[57%] left-1/2 z-[25] h-[48vh] w-[min(86vw,490px)]"
              style={{
                transform: `translate(-50%, -50%) scale(${1 + scrollProgress * 0.14})`,
              }}
            >
              <div className="nf-swirl-orbit pointer-events-none absolute top-1/2 left-1/2 h-full w-full">
                <Image
                  src="/images/goldie/milk-swirl-front.png"
                  alt="Swirling fresh milk ribbon around Nandi Farms bottle"
                  fill
                  priority
                  className="object-contain drop-shadow-[0_18px_28px_rgba(68,46,0,0.16)]"
                />
              </div>
            </div>
          </div>

          {/* Centered Floating Purchase Pill Directly Below Milk Bottle */}
          <div className="relative z-30 flex items-center gap-3 rounded-full bg-white/85 p-1.5 shadow-md backdrop-blur-xs">
            <div className="flex items-center rounded-full bg-white px-1.5 py-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="rounded-full p-1 text-[#1A1814] transition hover:bg-black/5"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center text-xs font-bold text-[#1A1814]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="rounded-full p-1 text-[#1A1814] transition hover:bg-black/5"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => handleAddToOrder(e.currentTarget)}
              className="rounded-full bg-[#314228] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#24321d] active:scale-95 sm:px-5 sm:text-sm"
            >
              {addedFeedback ? "Added!" : "Add to cart"}
            </button>

            <Link
              href="/checkout"
              aria-label="Open cart"
              className="flex items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#1A1814] shadow-2xs transition hover:bg-black/5"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{basketCount}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
