"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, User, ShoppingBasket, X } from "lucide-react";
import MilkDripHeaderCanvas from "@/components/MilkDripHeaderCanvas";
import ContactModal from "@/components/ContactModal";
import "./NandiHeader.css";

type HeaderProps = { onBasketClick?: () => void; onHomeClick?: () => void; count?: number; story?: boolean };

export default function NandiHeader({ onBasketClick, onHomeClick, count, story = false }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [savedCount, setSavedCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [storyMenuOpen, setStoryMenuOpen] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);
  const storyWrapRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!storyMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (storyWrapRef.current && !storyWrapRef.current.contains(e.target as Node)) {
        setStoryMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStoryMenuOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [storyMenuOpen]);

  const basketLabel = String(count ?? savedCount).padStart(2, "0");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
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
            <Link href="/shop" aria-current={pathname === "/shop" || pathname?.startsWith("/shop/") ? "page" : undefined}>Products <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" /></Link>
            <Link href="/subscriptions" aria-current={pathname === "/subscriptions" ? "page" : undefined}>Subscriptions</Link>

            <div className="nf-story-dropdown-wrap" ref={storyWrapRef}>
              <button
                type="button"
                className="nf-nav-story-btn"
                onClick={() => setStoryMenuOpen((prev) => !prev)}
                aria-expanded={storyMenuOpen}
                aria-haspopup="menu"
                aria-current={pathname === "/about" ? "page" : undefined}
              >
                Story
              </button>
              {storyMenuOpen && (
                <div className="nf-story-menu" role="menu" aria-label="Story and farm visit">
                  <Link href="/about" role="menuitem" onClick={() => setStoryMenuOpen(false)}>
                    Our Story
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setStoryMenuOpen(false);
                      setVisitOpen(true);
                    }}
                  >
                    Visit the Farm
                  </button>
                </div>
              )}
            </div>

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

            <Link href="/profile" className="nf-icon-btn" aria-label="Customer profile">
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

            <button
              type="button"
              className="nf-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="nf-mobile-drawer" role="dialog" aria-label="Mobile navigation">
            <form
              className="nf-mobile-search"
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
            <nav className="nf-mobile-nav" aria-label="Mobile links">
              <Link href="/shop" onClick={() => setMenuOpen(false)}>Products</Link>
              <Link href="/subscriptions" onClick={() => setMenuOpen(false)}>Subscriptions</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)}>Our Story</Link>
              <button
                type="button"
                className="nf-mobile-visit-btn"
                onClick={() => {
                  setMenuOpen(false);
                  setVisitOpen(true);
                }}
              >
                Visit the Farm
              </button>
              <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
            </nav>
          </div>
        )}
      </header>

      <ContactModal isOpen={visitOpen} onClose={() => setVisitOpen(false)} />
    </>
  );
}
