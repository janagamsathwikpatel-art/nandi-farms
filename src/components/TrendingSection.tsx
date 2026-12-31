"use client";

import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { PRODUCTS } from "@/data/products";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";
import "./TrendingMobileCompact.css";

interface StoredCartItem {
  product: Product;
  quantity: number;
}

type TrendingCardItem = Product & {
  displayName?: string;
  nicheImage?: string;
};

const NICHE_IMAGE_BY_ID: Record<string, string> = {
  "prod-4": "/images/trending/niche-1-milk.jpg",
  "prod-dairy-2": "/images/trending/niche-2-ghee.jpg",
  "prod-dairy-3": "/images/trending/niche-3-paneer.jpg",
  "prod-pickles-1": "/images/trending/niche-4-pickle.jpg",
  "prod-23": "/images/trending/niche-5-podi.jpg",
  "prod-dairy-4": "/images/trending/niche-6-curd.jpg",
  "prod-honey-1": "/images/trending/niche-7-honey.jpg",
  "prod-21": "/images/trending/niche-8-sweets.jpg",
};

const DEFAULT_TRENDING_IDS = [
  "prod-4",
  "prod-dairy-2",
  "prod-dairy-3",
  "prod-pickles-1",
  "prod-23",
  "prod-dairy-4",
  "prod-honey-1",
  "prod-21",
];

const DEFAULT_GALLERY_PRODUCTS: TrendingCardItem[] = DEFAULT_TRENDING_IDS
  .map((id) => PRODUCTS.find((p) => p.id === id))
  .filter((p): p is Product => Boolean(p))
  .map((p) => ({
    ...p,
    displayName: p.name,
    nicheImage: NICHE_IMAGE_BY_ID[p.id],
  }));

export default function TrendingSection() {
  const [items, setItems] = useState<TrendingCardItem[]>(DEFAULT_GALLERY_PRODUCTS);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    const syncTrendingItems = () => {
      try {
        const raw = localStorage.getItem("nandi_trending_products");
        if (!raw) {
          setItems(DEFAULT_GALLERY_PRODUCTS);
          return;
        }
        const parsed: TrendingCardItem[] = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(
            parsed.map((p) => ({
              ...p,
              displayName: p.displayName || p.name,
              nicheImage: p.nicheImage || NICHE_IMAGE_BY_ID[p.id],
            })),
          );
        }
      } catch {
        setItems(DEFAULT_GALLERY_PRODUCTS);
      }
    };
    syncTrendingItems();
    window.addEventListener("storage", syncTrendingItems);
    window.addEventListener("nandi_trending_updated", syncTrendingItems);
    return () => {
      window.removeEventListener("storage", syncTrendingItems);
      window.removeEventListener("nandi_trending_updated", syncTrendingItems);
    };
  }, []);

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const saved: StoredCartItem[] = JSON.parse(
          localStorage.getItem("nandi_cart_items") || "[]",
        );
        if (!Array.isArray(saved)) return;
        const map: Record<string, number> = {};
        for (const entry of saved) {
          if (entry?.product?.id) {
            map[entry.product.id] = Number(entry.quantity) || 0;
          }
        }
        setQuantities(map);
      } catch {
        setQuantities({});
      }
    };
    syncFromStorage();
    window.addEventListener("storage", syncFromStorage);
    window.addEventListener("nandi_cart_updated", syncFromStorage);
    return () => {
      window.removeEventListener("storage", syncFromStorage);
      window.removeEventListener("nandi_cart_updated", syncFromStorage);
    };
  }, []);

  const handleAddToCart = (product: Product, sourceEl: HTMLElement | null) => {
    triggerCartFlyAnimation(sourceEl, product.image);
    try {
      const saved: StoredCartItem[] = JSON.parse(
        localStorage.getItem("nandi_cart_items") || "[]",
      );
      const list = Array.isArray(saved) ? [...saved] : [];
      const idx = list.findIndex((item) => item?.product?.id === product.id);
      if (idx >= 0) {
        list[idx] = { ...list[idx], quantity: (list[idx].quantity || 0) + 1 };
      } else {
        list.push({ product, quantity: 1 });
      }
      localStorage.setItem("nandi_cart_items", JSON.stringify(list));
      window.dispatchEvent(new Event("nandi_cart_updated"));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      aria-label="Trending products"
      className="w-full bg-transparent py-5 sm:py-7"
    >
      <div className="mx-auto w-full max-w-[1720px] px-3 sm:px-5 lg:px-6">
        {/* Redesigned Royal Heritage TRENDING Emblem Header */}
        <div className="relative mb-5 flex flex-col items-center justify-center text-center sm:mb-6">
          {/* Soft golden sunburst halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-24 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,185,84,0.28)_0%,rgba(232,185,84,0.06)_55%,transparent_75%)] sm:w-96"
          />

          {/* Micro-eyebrow badge */}
          <span className="relative mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#D4A43A]/45 bg-[#FFF9EB]/90 px-3 py-0.5 text-[10px] font-bold tracking-[0.22em] text-[#8A560B] uppercase shadow-[0_1px_4px_rgba(168,111,18,0.12)] sm:text-[11px]">
            <span className="text-[#C89328]" aria-hidden="true">✦</span>
            <span>Farmer&apos;s Choice · Fresh Daily</span>
            <span className="text-[#C89328]" aria-hidden="true">✦</span>
          </span>

          {/* Ornate crest + TRENDING title */}
          <div className="relative flex items-center justify-center gap-2.5 sm:gap-5">
            {/* Left golden scroll & botanical crest */}
            <svg width="64" height="28" viewBox="0 0 64 28" fill="none" aria-hidden="true" className="h-5 w-11 text-[#B88322] sm:h-7 sm:w-16">
              <path d="M60 14H22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M22 14C17 14 14 9 9 9C5 9 3 12 4 15C5 18 9 19 12 17C14 15.5 13.5 12.5 11 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M36 14C32 9 27 7 23 8C25 12 30 14 36 14Z" fill="#2E5D2B" opacity="0.88" />
              <path d="M48 14C44 19 39 21 35 20C37 16 42 14 48 14Z" fill="#2E5D2B" opacity="0.88" />
              <circle cx="59" cy="14" r="2.2" fill="#D4A028" />
            </svg>

            <h2 className="font-serif text-[clamp(30px,4.2vw,54px)] font-extrabold leading-none tracking-[0.09em] text-[#681b18] drop-shadow-[0_2px_0_rgba(255,248,230,0.9)]">
              TRENDING
            </h2>

            {/* Right golden scroll & botanical crest (mirrored) */}
            <svg width="64" height="28" viewBox="0 0 64 28" fill="none" aria-hidden="true" className="h-5 w-11 -scale-x-100 text-[#B88322] sm:h-7 sm:w-16">
              <path d="M60 14H22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M22 14C17 14 14 9 9 9C5 9 3 12 4 15C5 18 9 19 12 17C14 15.5 13.5 12.5 11 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M36 14C32 9 27 7 23 8C25 12 30 14 36 14Z" fill="#2E5D2B" opacity="0.88" />
              <path d="M48 14C44 19 39 21 35 20C37 16 42 14 48 14Z" fill="#2E5D2B" opacity="0.88" />
              <circle cx="59" cy="14" r="2.2" fill="#D4A028" />
            </svg>
          </div>

          {/* Sculpted lotus & diamond filigree divider */}
          <div className="mt-1.5 flex items-center justify-center gap-2.5 text-[#C89B42]">
            <span className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-[#C89B42] sm:w-32" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C89B42]" aria-hidden="true" />
            <svg width="28" height="18" viewBox="0 0 26 18" fill="none" aria-hidden="true">
              <path d="M13 2C11 6 11 11 13 15C15 11 15 6 13 2Z" stroke="currentColor" strokeWidth="1.3" fill="#FFF7E2" />
              <path d="M13 15C9 13 7 9 8 5C10 7 12 11 13 15Z" stroke="currentColor" strokeWidth="1.3" fill="#FFF7E2" />
              <path d="M13 15C17 13 19 9 18 5C16 7 14 11 13 15Z" stroke="currentColor" strokeWidth="1.3" fill="#FFF7E2" />
              <path d="M13 15C7 15 4 12 3 9C7 9 10 12 13 15Z" stroke="currentColor" strokeWidth="1.3" fill="#FFF7E2" />
              <path d="M13 15C19 15 22 12 23 9C19 9 16 12 13 15Z" stroke="currentColor" strokeWidth="1.3" fill="#FFF7E2" />
            </svg>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C89B42]" aria-hidden="true" />
            <span className="h-[1.5px] w-16 bg-gradient-to-l from-transparent to-[#C89B42] sm:w-32" />
          </div>
        </div>

        {/* Uniform 8 arched window cards: 2x4 on mobile, 4x2 on tablet, 8x1 full-width on desktop */}
        <ul
          aria-label="Trending products"
          className="trending-mobile-compact-grid grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-8 lg:gap-x-2.5 lg:gap-y-4"
        >
          {items.map((product) => {
            const qty = quantities[product.id] || 0;
            const hasFullNicheImage = Boolean(product.nicheImage);
            return (
              <li
                key={product.id}
                className="trending-mobile-compact-item group flex min-w-0 flex-col items-center text-center"
              >
                {/* Carved Golden Arch Window */}
                <div className="relative w-full aspect-[3/4.35] rounded-t-full rounded-b-[12px] bg-gradient-to-b from-[#F4E1B8] via-[#E3C17D] to-[#CFA355] p-[4px] shadow-[0_8px_20px_rgba(68,42,16,0.12)] transition-transform duration-300 group-hover:-translate-y-1 sm:p-[5px]">
                  <div className="h-full w-full rounded-t-full rounded-b-[9px] bg-gradient-to-b from-[#FFE6A3] via-[#C6963B] to-[#DEB86B] p-[2px]">
                    <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-[7px] bg-gradient-to-b from-[#DFCAA7] via-[#EFE0C5] to-[#E5CFA9] shadow-[inset_0_10px_20px_rgba(88,52,16,0.22)]">
                      {hasFullNicheImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={product.nicheImage}
                          alt={product.name}
                          className="absolute inset-0 block h-full w-full object-cover object-bottom transition-transform duration-500 select-none group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      ) : (
                        /* Auto-pedestal frame for any Super Admin / dynamically added product image */
                        <>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-2 bottom-2 h-[22%] rounded-[50%] border-t border-[#FFF8E8]/80 bg-gradient-to-b from-[#EFE3CC] via-[#DECAA6] to-[#C8B28B] shadow-[0_6px_12px_rgba(68,42,16,0.22)]"
                          />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={product.name}
                            className="relative z-10 mx-auto mt-[16%] h-[72%] w-[82%] object-contain object-bottom drop-shadow-[0_10px_12px_rgba(68,42,16,0.26)] transition-transform duration-500 select-none group-hover:scale-[1.04]"
                            loading="lazy"
                          />
                        </>
                      )}
                      {/* Top spotlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[radial-gradient(ellipse_at_top,rgba(255,244,195,0.88)_0%,rgba(255,224,140,0.28)_50%,transparent_80%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-t-full rounded-b-[7px] ring-1 ring-inset ring-[#8C5E22]/15"
                      />
                    </div>
                  </div>
                </div>

                <h3 className="mt-2 flex min-h-[2.5em] items-center justify-center px-1 font-serif text-[clamp(14px,1.15vw,18px)] font-bold leading-[1.18] text-[#681b18]">
                  {product.displayName}
                </h3>
                <p className="mt-0.5 font-serif text-[clamp(18px,1.55vw,25px)] font-bold leading-tight text-[#681b18]">
                  ₹{product.price}
                </p>
                <button
                  aria-label={`Add ${product.name} to cart`}
                  type="button"
                  onClick={(e) => handleAddToCart(product, e.currentTarget)}
                  className="mt-1.5 inline-flex w-[88%] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1f4e29] px-2.5 py-2 text-[clamp(12px,1vw,15px)] font-bold text-white shadow-sm transition hover:bg-[#163a1e] active:scale-95"
                >
                  <ShoppingCart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{qty > 0 ? `Add (${qty})` : "+ Add"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
