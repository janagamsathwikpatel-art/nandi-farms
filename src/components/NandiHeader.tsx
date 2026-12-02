"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBasket } from "lucide-react";
import "./NandiHeader.css";

type HeaderProps = { onBasketClick?: () => void; onHomeClick?: () => void; count?: number; story?: boolean };

export default function NandiHeader({ onBasketClick, onHomeClick, count, story = false }: HeaderProps) {
  const pathname = usePathname();
  const [savedCount, setSavedCount] = useState(0);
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
  return (
    <header className={`nf-header${story ? " site-header" : ""}`}>
      {onHomeClick ? (
        <button className="nf-brand" onClick={onHomeClick} aria-label="Nandi Farms home" type="button"><Image src="/nandi-motion/nandi-logo.png" alt="Nandi Farms" width={110} height={110} priority /></button>
      ) : (
        <Link className="nf-brand" href="/" aria-label="Nandi Farms home"><Image src="/nandi-motion/nandi-logo.png" alt="Nandi Farms" width={110} height={110} priority /></Link>
      )}
      <nav className="nf-nav" aria-label="Main navigation">
        <Link href="/shop" aria-current={pathname === "/shop" || pathname?.startsWith("/shop/") ? "page" : undefined}>Shop</Link>
        <Link href="/categories" aria-current={pathname === "/categories" ? "page" : undefined}>Category</Link>
        <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>About Us</Link>
        <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>Contact Us</Link>
      </nav>
      {onBasketClick ? (
        <button className="nf-basket" type="button" onClick={onBasketClick}>
          <ShoppingBasket className="nf-basket-icon" size={16} strokeWidth={1.7} aria-hidden="true" />
          Basket <span>{basketLabel}</span>
        </button>
      ) : (
        <Link className="nf-basket" href="/checkout">
          <ShoppingBasket className="nf-basket-icon" size={16} strokeWidth={1.7} aria-hidden="true" />
          Basket <span>{basketLabel}</span>
        </Link>
      )}
    </header>
  );
}
