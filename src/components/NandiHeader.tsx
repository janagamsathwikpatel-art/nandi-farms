"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Search, User, ShoppingBasket } from "lucide-react";
import "./NandiHeader.css";

type HeaderProps = { onBasketClick?: () => void; onHomeClick?: () => void; count?: number; story?: boolean };

export default function NandiHeader({ onBasketClick, onHomeClick, count, story = false }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [savedCount, setSavedCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const refresh = () => {
      try {
        const items = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
        setSavedCount(Array.isArray(items) ? items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0) : 0);
      } catch { setSavedCount(0); }
    };
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("nandi_cart_updated", refresh);
    return () => { window.removeEventListener("storage", refresh); window.removeEventListener("nandi_cart_updated", refresh); };
  }, []);

  const basketLabel = String(count ?? savedCount).padStart(2, "0");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className={`nf-header${story ? " site-header" : ""}`}>
      <div className="nf-wavy-bar">
        {onHomeClick ? (
          <button className="nf-brand" onClick={onHomeClick} aria-label="Nandi Farms home" type="button">
            <Image src="/nandi-motion/nandi-logo.png" alt="Nandi Farms" width={110} height={110} priority />
          </button>
        ) : (
          <Link className="nf-brand" href="/" aria-label="Nandi Farms home">
            <Image src="/nandi-motion/nandi-logo.png" alt="Nandi Farms" width={110} height={110} priority />
          </Link>
        )}

        <nav className="nf-nav" aria-label="Main navigation">
          <Link href="/shop" aria-current={pathname === "/shop" || pathname?.startsWith("/shop/") ? "page" : undefined}>Shop</Link>
          <Link href="/categories" aria-current={pathname === "/categories" ? "page" : undefined}>Category</Link>
          <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>About Us</Link>
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>Contact Us</Link>
        </nav>

        <div className="nf-actions">
          <form className="nf-search-box" onSubmit={handleSearchSubmit} role="search">
            <Search size={14} strokeWidth={1.8} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search farm products"
            />
          </form>

          <Link href="/checkout" className="nf-icon-btn" aria-label="Account and orders">
            <User size={17} strokeWidth={1.7} />
          </Link>
          <span className="nf-divider" aria-hidden="true" />

          {onBasketClick ? (
            <button className="nf-basket" type="button" onClick={onBasketClick} aria-label="Open basket">
              <ShoppingBasket className="nf-basket-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
              <span>{basketLabel}</span>
            </button>
          ) : (
            <Link className="nf-basket" href="/checkout" aria-label="View basket">
              <ShoppingBasket className="nf-basket-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
              <span>{basketLabel}</span>
            </Link>
          )}
        </div>
      </div>

      <svg className="nf-wave-svg" viewBox="0 0 1440 32" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,0 L1440,0 L1440,14 C1395,28 1350,28 1305,14 C1260,0 1215,0 1170,14 C1125,28 1080,28 1035,14 C990,0 945,0 900,14 C855,28 810,28 765,14 C720,0 675,0 630,14 C585,28 540,28 495,14 C450,0 405,0 360,14 C315,28 270,28 225,14 C180,0 135,0 90,14 C45,28 15,24 0,14 Z"
          fill="currentColor"
        />
      </svg>
    </header>
  );
}
