"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";

interface StoredCartItem {
  product: Product;
  quantity: number;
}

const TRENDING_NAMES = [
  "Authentic Andhra Avakaya Mango Pickle",
  "Fresh Whole Milk",
  "Farm Fresh Malai Paneer",
  "Authentic Nalla Karam Podi Pouch",
  "Pure Desi Cow Ghee (Bilona)",
];

/**
 * Renders the centered TRENDING section directly above Shop by Category,
 * reusing the Model A card layout and syncing with localStorage cart state.
 */
export default function TrendingSection() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const trendingProducts = useMemo(() => {
    const picked: Product[] = [];
    for (const name of TRENDING_NAMES) {
      const match = PRODUCTS.find((p) => p.name === name);
      if (match) picked.push(match);
    }
    if (picked.length < 5) {
      for (const p of PRODUCTS) {
        if (!picked.some((item) => item.id === p.id)) {
          picked.push(p);
          if (picked.length === 5) break;
        }
      }
    }
    return picked;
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
      aria-labelledby="trending-heading"
      className="w-full bg-[#faf5ea] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-7">
        <div className="relative mb-6 flex items-center justify-center">
          <h2
            id="trending-heading"
            className="flex items-center gap-2 text-center text-[28px] font-extrabold tracking-[0.01em] text-[#161B26] sm:text-[42px]"
          >
            <span>TRENDING</span>
            <span aria-hidden="true">🔥🔥🔥</span>
          </h2>
          <Link
            href="/shop"
            className="absolute right-0 hidden items-center gap-1 text-sm font-semibold text-[#1F4E29] transition hover:underline sm:inline-flex"
          >
            View All →
          </Link>
        </div>

        <ul className="mx-auto grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-[18px]">
          {trendingProducts.map((product) => {
            const mrp = Math.round(product.price * 1.25);
            const qty = quantities[product.id] || 0;

            return (
              <li
                key={product.id}
                className="group rounded-[16px] sm:rounded-[22px] bg-gradient-to-br from-[#2D6A4F]/35 via-[#D9A441]/30 to-[#52B788]/25 p-[1.5px] transition-all duration-300 hover:-translate-y-1.5 hover:from-[#40916C] hover:via-[#F4A261] hover:to-[#52B788] hover:shadow-[0_18px_34px_rgba(45,106,79,0.16),0_0_20px_rgba(82,183,136,0.22)]"
              >
                <div className="flex h-full flex-col justify-between rounded-[14.5px] sm:rounded-[20.5px] bg-white/95 p-2 sm:p-3 backdrop-blur-md">
                  <div>
                    <div className="mb-1.5 sm:mb-2 flex items-center justify-between gap-1">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F5EE] px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9.5px] font-bold text-[#1B4332]">
                        <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-[#2D6A4F]" />
                        DAWN
                      </span>
                      <span className="rounded-full bg-[#FEF3C7] px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9.5px] font-extrabold text-[#B45309]">
                        20% OFF
                      </span>
                    </div>

                    <div className="relative mb-1.5 sm:mb-2.5 flex h-[86px] w-full items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_62%,rgba(183,228,199,0.45),transparent_72%)] sm:h-[148px]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain p-0.5 sm:p-1 drop-shadow-[0_10px_14px_rgba(18,33,22,0.14)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="min-h-[1.95rem] sm:min-h-[2.3rem] line-clamp-2 text-[11.5px] font-bold leading-snug tracking-[-0.015em] text-[#111812] sm:text-[14.5px]">
                      {product.name}
                    </h3>

                    <p className="mt-0.5 truncate text-[10px] sm:text-[11.5px] text-[#6B726C]">
                      {product.unit || "1 pack"}
                    </p>
                  </div>

                  <div className="mt-2 sm:mt-3 flex items-center justify-between gap-1 sm:gap-2">
                    <div className="flex items-baseline gap-1 sm:gap-1.5 leading-tight">
                      <span className="text-[13px] font-extrabold tracking-[-0.02em] text-[#111812] sm:text-[17px]">
                        ₹{product.price}
                      </span>
                      <span className="text-[9.5px] sm:text-[11px] text-[#9CA3AF] line-through">
                        ₹{mrp}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleAddToCart(product, e.currentTarget)}
                      className="cursor-pointer rounded-full bg-[#122116] px-2.5 py-1 text-[10px] font-bold whitespace-nowrap text-white transition-all duration-200 hover:bg-[#1B4332] active:scale-95 sm:px-4 sm:py-1.5 sm:text-[12px]"
                    >
                      {qty > 0 ? `+ Add (${qty})` : "+ Add"}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
