"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, User, ShoppingBasket } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MorningBottleHero.css";

export default function MorningBottleHero() {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [basketCount, setBasketCount] = useState(0);

  useEffect(() => {
    const update = () => {
      try {
        const items = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
        setBasketCount(Array.isArray(items) ? items.reduce((n, item) => n + (Number(item.quantity) || 0), 0) : 0);
      } catch { setBasketCount(0); }
    };
    update();
    window.addEventListener("storage", update);
    window.addEventListener("nandi_cart_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("nandi_cart_updated", update);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const scene = sceneRef.current;
    const track = trackRef.current;
    if (!scene || !track) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      scene.style.setProperty("--morning-progress", "1");
      return;
    }
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.45,
      onUpdate: ({ progress }) => {
        scene.style.setProperty("--morning-progress", progress.toFixed(4));
        scene.classList.toggle("is-sunrise", progress > 0.72);
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <section className="morning-hero" aria-labelledby="morning-title">
      <div className="morning-track" ref={trackRef}>
        <div className="morning-scene" ref={sceneRef} style={{ "--morning-progress": 0 } as React.CSSProperties}>
          <div className="morning-sunrise" aria-hidden="true" />
          <div className="morning-sun" aria-hidden="true" />
          <svg className="morning-hills" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
            <path className="morning-hill-back" d="M0 190 C230 80 400 190 650 126 S1080 68 1440 183 L1440 320 L0 320Z" />
            <path className="morning-hill-front" d="M0 249 C290 156 420 263 710 191 S1110 183 1440 230 L1440 320 L0 320Z" />
          </svg>

          <header className="morning-header">
            <Link className="morning-brand" href="/" aria-label="Nandi Farms home">
              <Image src="/nandi-motion/nandi-logo.png" alt="Nandi Farms" width={72} height={72} priority />
            </Link>
            <nav className="morning-nav" aria-label="Main navigation">
              <Link href="/shop">Shop</Link><Link href="/categories">Category</Link>
              <Link href="/about">About Us</Link><Link href="/contact">Contact Us</Link>
            </nav>
            <div className="morning-actions">
              <form className="morning-search" role="search" onSubmit={(event) => { event.preventDefault(); router.push(query.trim() ? `/shop?search=${encodeURIComponent(query.trim())}` : "/shop"); }}>
                <Search size={18} aria-hidden="true" />
                <input aria-label="Search farm products" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} />
              </form>
              <Link href="/checkout" aria-label="Account and orders"><User size={21} /></Link>
              <Link className="morning-basket" href="/checkout" aria-label="View basket"><ShoppingBasket size={22} /><span>{String(basketCount).padStart(2, "0")}</span></Link>
            </div>
          </header>

          <div className="morning-copy">
            <p className="morning-eyebrow">A BETTER</p>
            <h1 id="morning-title">MORNING</h1>
          </div>

          <div className="morning-cap-light" aria-hidden="true" />
          <div className="morning-light-beam" aria-hidden="true" />
          <div className="morning-bottle-wrap">
            <img src="/images/nandi-scroll-bottle-capped.png" alt="Nandi Farms fresh milk in a glass bottle" draggable={false} />
          </div>
          <div className="morning-floor" aria-hidden="true" />
          <div className="morning-end-copy">
            <p>GOODNESS, FROM THE GROUND UP.</p>
            <Link href="/shop">Explore our milk <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="morning-scroll-cue">SCROLL TO MORNING <span>↓</span></p>
          <div className="morning-progress" aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  );
}
