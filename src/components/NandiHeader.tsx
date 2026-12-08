"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Search, User, ShoppingCart } from "lucide-react";
import MilkDripHeaderCanvas from "@/components/MilkDripHeaderCanvas";
import "./NandiHeader.css";

type HeaderProps = { onBasketClick?: () => void; onHomeClick?: () => void; count?: number; story?: boolean };

export default function NandiHeader({ onBasketClick, onHomeClick, count, story = false }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [savedCount, setSavedCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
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

  const displayCount = count ?? savedCount;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className={`nf-header${story ? " site-header" : ""}`}>
      <MilkDripHeaderCanvas />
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
          <Link href="/" className={pathname === "/" ? "is-active" : undefined}>Home</Link>
          <Link href="/about" className={pathname === "/about" ? "is-active" : undefined} aria-current={pathname === "/about" ? "page" : undefined}>Our Story</Link>
          <Link href="/#milk-subscriptions">Milk Plans</Link>
          <Link href="/shop" className={pathname === "/shop" || pathname?.startsWith("/shop/") ? "is-active" : undefined} aria-current={pathname === "/shop" || pathname?.startsWith("/shop/") ? "page" : undefined}>Products</Link>
          <Link href="/contact" className={pathname === "/contact" ? "is-active" : undefined} aria-current={pathname === "/contact" ? "page" : undefined}>Contact</Link>
        </nav>

        <div className="nf-actions">
          {searchOpen && (
            <form className="nf-search-popover" onSubmit={handleSearchSubmit} role="search">
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search farm products"
                autoFocus
              />
            </form>
          )}

          <button
            type="button"
            className="nf-circle-btn"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search farm products"
            aria-expanded={searchOpen}
          >
            <Search size={17} strokeWidth={1.9} />
          </button>

          <Link href="/checkout" className="nf-circle-btn" aria-label="Account and orders">
            <User size={17} strokeWidth={1.9} />
          </Link>

          {onBasketClick ? (
            <button className="nf-cart-circle-btn" type="button" onClick={onBasketClick} aria-label="Open basket">
              <ShoppingCart size={18} strokeWidth={2} aria-hidden="true" />
              <span className="nf-cart-badge">{displayCount}</span>
            </button>
          ) : (
            <Link className="nf-cart-circle-btn" href="/checkout" aria-label="View basket">
              <ShoppingCart size={18} strokeWidth={2} aria-hidden="true" />
              <span className="nf-cart-badge">{displayCount}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
