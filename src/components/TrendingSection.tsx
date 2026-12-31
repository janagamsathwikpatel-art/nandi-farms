"use client";

import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { PRODUCTS } from "@/data/products";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";
import SectionEmblemHeader from "@/components/SectionEmblemHeader";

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
        <SectionEmblemHeader
          title="TRENDING"
          eyebrow="Farmer's Choice · Fresh Daily"
          uppercase
          className="mb-4 sm:mb-8"
        />

        {/* Uniform 8 arched window cards: 2x4 compact on mobile, 4x2 on tablet, 8x1 full-width on desktop */}
        <ul
          aria-label="Trending products"
          className="mx-auto grid max-w-[290px] grid-cols-2 gap-x-3 gap-y-3 sm:max-w-none sm:grid-cols-4 sm:gap-x-3 sm:gap-y-5 lg:grid-cols-8 lg:gap-x-2.5 lg:gap-y-4"
        >
          {items.map((product) => {
            const qty = quantities[product.id] || 0;
            const hasFullNicheImage = Boolean(product.nicheImage);
            return (
              <li
                key={product.id}
                className="group flex min-w-0 flex-col items-center text-center"
              >
                {/* Carved Golden Arch Window */}
                <div className="relative mx-auto w-full max-w-[118px] aspect-[3/3.65] sm:max-w-none sm:aspect-[3/4.35] rounded-t-full rounded-b-[10px] sm:rounded-b-[12px] bg-gradient-to-b from-[#F4E1B8] via-[#E3C17D] to-[#CFA355] p-[3px] shadow-[0_6px_16px_rgba(68,42,16,0.12)] transition-transform duration-300 group-hover:-translate-y-1 sm:p-[5px]">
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

                <h3 className="mt-1 sm:mt-2 flex min-h-[2.3em] sm:min-h-[2.5em] items-center justify-center px-0.5 sm:px-1 font-serif text-[11px] sm:text-[clamp(14px,1.15vw,18px)] font-bold leading-[1.15] text-[#681b18]">
                  {product.displayName}
                </h3>
                <p className="mt-0.5 font-serif text-[14px] sm:text-[clamp(18px,1.55vw,25px)] font-bold leading-tight text-[#681b18]">
                  ₹{product.price}
                </p>
                <button
                  aria-label={`Add ${product.name} to cart`}
                  type="button"
                  onClick={(e) => handleAddToCart(product, e.currentTarget)}
                  className="mt-1 sm:mt-1.5 inline-flex w-[88%] cursor-pointer items-center justify-center gap-1 sm:gap-1.5 rounded-full bg-[#1f4e29] px-2 py-1 sm:px-2.5 sm:py-2 text-[10.5px] sm:text-[clamp(12px,1vw,15px)] font-bold text-white shadow-sm transition hover:bg-[#163a1e] active:scale-95"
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
