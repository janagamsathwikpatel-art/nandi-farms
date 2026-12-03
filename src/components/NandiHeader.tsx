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
          d="M0,0 L1440,0 L1440,14 C1418,28 1417,28 1395,14 C1373,0 1372,0 1350,14 C1328,28 1327,28 1305,14 C1283,0 1282,0 1260,14 C1238,28 1237,28 1215,14 C1193,0 1192,0 1170,14 C1148,28 1147,28 1125,14 C1103,0 1102,0 1080,14 C1058,28 1057,28 1035,14 C1013,0 1012,0 990,14 C968,28 967,28 945,14 C923,0 922,0 900,14 C878,28 877,28 855,14 C833,0 832,0 810,14 C788,28 787,28 765,14 C743,0 742,0 720,14 C698,28 697,28 675,14 C653,0 652,0 630,14 C608,28 607,28 585,14 C563,0 562,0 540,14 C518,28 517,28 495,14 C473,0 472,0 450,14 C428,28 427,28 405,14 C383,0 382,0 360,14 C338,28 337,28 315,14 C293,0 292,0 270,14 C248,28 247,28 225,14 C203,0 202,0 180,14 C158,28 157,28 135,14 C113,0 112,0 90,14 C68,28 67,28 45,14 C23,0 22,0 0,14 Z"
          fill="currentColor"
        />
      </svg>
    </header>
  );
}
