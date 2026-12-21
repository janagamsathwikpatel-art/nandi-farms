"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";

interface StoredCartItem {
  product: Product;
  quantity: number;
}

const GALLERY_PRODUCTS: Product[] = [
  {
    id: "gallery-whole-milk",
    name: "Whole Milk",
    category: "Milk",
    price: 82,
    unit: "1 L",
    image: "/images/trending/arch-1-milk-only.jpg",
    farmer: "Nandi Farms",
  },
  {
    id: "gallery-cow-ghee",
    name: "Cow Ghee",
    category: "Dairy",
    price: 649,
    unit: "500 g",
    image: "/images/trending/arch-2-ghee-only.jpg",
    farmer: "Nandi Farms",
  },
  {
    id: "gallery-paneer",
    name: "Paneer",
    category: "Dairy",
    price: 199,
    unit: "200 g",
    image: "/images/trending/arch-3-paneer-only.jpg",
    farmer: "Nandi Farms",
  },
  {
    id: "gallery-mango-pickle",
    name: "Andhra Mango Pickle",
    category: "Pickles",
    price: 299,
    unit: "250 g",
    image: "/images/trending/arch-4-pickle-only.jpg",
    farmer: "Nandi Farms",
  },
  {
    id: "gallery-podi",
    name: "Podi",
    category: "Karam Podulu",
    price: 149,
    unit: "250 g",
    image: "/images/trending/arch-5-podi-only.jpg",
    farmer: "Nandi Farms",
  },
];

/**
 * Renders the TRENDING section directly above Shop by Category using the
 * 5 arched pedestal photos with real code-rendered titles, prices, units,
 * and interactive Add to cart buttons across desktop and mobile.
 */
export default function TrendingSection() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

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
      className="w-full bg-[#faf5ea] py-6 sm:py-9"
    >
      <div className="mx-auto max-w-[1280px] px-3 sm:px-7">
        <div className="relative mb-5 flex items-center justify-center sm:mb-6">
          <h2
            id="trending-heading"
            className="flex items-center gap-2 text-center text-[24px] font-extrabold tracking-[0.01em] text-[#161B26] sm:text-[42px]"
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

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5 lg:gap-4">
          {GALLERY_PRODUCTS.map((product, idx) => {
            const qty = quantities[product.id] || 0;
            const isLastCentered = idx === GALLERY_PRODUCTS.length - 1;
            return (
              <li
                key={product.id}
                className={`group flex flex-col items-center rounded-2xl bg-[#FCF6EC] px-2 pt-2 pb-4 text-center shadow-[0_6px_18px_rgba(42,30,14,0.05)] transition-transform duration-200 hover:-translate-y-1 ${
                  isLastCentered ? "col-span-2 mx-auto w-[54%] lg:col-span-1 lg:w-full" : ""
                }`}
              >
                <div className="w-full overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="block h-auto w-full object-cover select-none transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                <h3 className="mt-2.5 font-serif text-[15px] font-bold leading-snug text-[#461D13] sm:text-[18px]">
                  {product.name}
                </h3>

                <p className="mt-0.5 text-[13px] font-bold text-[#2B1810] sm:text-[15px]">
                  ₹{product.price}.00{" "}
                  <span className="text-[11px] font-medium text-[#5A4A40] sm:text-[12.5px]">
                    ({product.unit})
                  </span>
                </p>

                <button
                  type="button"
                  onClick={(e) => handleAddToCart(product, e.currentTarget)}
                  className="mt-2.5 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1F4E29] px-4 py-1.5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#163A1E] active:scale-95 sm:px-5 sm:py-2 sm:text-[13px]"
                >
                  <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{qty > 0 ? `Add to cart (${qty})` : "Add to cart"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
