"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types";

interface SectionDef {
  id: string;
  title: string;
  categories: string[];
  href: string;
  bgClass: string;
}

const STOREFRONT_SECTIONS: SectionDef[] = [
  {
    id: "dairy-products",
    title: "Dairy Products",
    categories: ["Dairy"],
    href: "/dairy",
    bgClass: "bg-white",
  },
  {
    id: "fresh-fruits",
    title: "Fresh Fruits",
    categories: ["Fruits"],
    href: "/fruits",
    bgClass: "bg-[#faf5ea]",
  },
  {
    id: "farm-vegetables",
    title: "Farm Vegetables",
    categories: ["Fresh Vegetables", "Roots Vegetables", "Leafy Greens"],
    href: "/vegetables",
    bgClass: "bg-white",
  },
  {
    id: "eggs-meat-fish",
    title: "Eggs, Meat & Fish",
    categories: ["Eggs", "Meat & Fish"],
    href: "/meat-fish",
    bgClass: "bg-[#faf5ea]",
  },
  {
    id: "sweets-snacks",
    title: "Sweets & Snacks",
    categories: ["Sweets"],
    href: "/sweets",
    bgClass: "bg-white",
  },
  {
    id: "homemade-pickles",
    title: "Homemade Pickles",
    categories: ["Pickles"],
    href: "/pickles",
    bgClass: "bg-[#faf5ea]",
  },
  {
    id: "karam-podulu",
    title: "Karam Podulu",
    categories: ["Karam Podulu"],
    href: "/karam-podulu",
    bgClass: "bg-white",
  },
  {
    id: "rice-ravva-millets",
    title: "Rice, Ravva & Millets",
    categories: ["Rice", "Ravva"],
    href: "/rice",
    bgClass: "bg-[#faf5ea]",
  },
  {
    id: "oils-tea-coffee",
    title: "Oils, Tea & Coffee",
    categories: ["Oils", "Tea & Coffee Powder"],
    href: "/tea-coffee",
    bgClass: "bg-white",
  },
  {
    id: "pooja-personal-care",
    title: "Pooja & Personal Care",
    categories: ["Pooja Needs", "Personal Care"],
    href: "/pooja-needs",
    bgClass: "bg-[#faf5ea]",
  },
];

interface StoredCartItem {
  product: Product;
  quantity: number;
}

export default function HomeStorefrontSections() {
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

  const handleAddToCart = (product: Product) => {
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
      // ignore storage errors
    }
  };

  return (
    <div id="storefront-sections" className="w-full">
      {STOREFRONT_SECTIONS.map((section) => {
        const items = PRODUCTS.filter((p) =>
          section.categories.includes(p.category),
        ).slice(0, 5);

        if (items.length === 0) return null;

        const containerWidth =
          items.length === 2
            ? "max-w-[500px]"
            : items.length === 3
              ? "max-w-[740px]"
              : items.length === 4
                ? "max-w-[980px]"
                : "max-w-[1220px]";

        const gridCols =
          items.length === 2
            ? "grid-cols-2"
            : items.length === 3
              ? "grid-cols-2 sm:grid-cols-3"
              : items.length === 4
                ? "grid-cols-2 sm:grid-cols-4"
                : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";

        return (
          <section
            key={section.id}
            id={section.id}
            className={`w-full py-8 sm:py-10 px-4 sm:px-8 ${section.bgClass}`}
          >
            <div className={`${containerWidth} mx-auto`}>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#231f20] text-center mb-5 sm:mb-7 tracking-tight">
                {section.title}
              </h2>

              <ul className={`grid gap-3 ${gridCols}`}>
                {items.map((product) => {
                  const mrp = Math.round(product.price * 1.25);
                  const qty = quantities[product.id] || 0;

                  return (
                    <li
                      key={product.id}
                      className="group bg-white border border-[#e7dfd3] rounded-xl p-2 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div>
                        <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#faf7f2] mb-2">
                          <span className="absolute top-1.5 left-1.5 z-10 bg-[#7c5836] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                            20% off
                          </span>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>

                        <h3 className="text-[12px] font-semibold text-[#231f20] text-center leading-snug line-clamp-2 min-h-[2rem]">
                          {product.name}
                        </h3>

                        <div className="mt-1 flex items-center justify-center gap-1.5 text-[11px]">
                          <span className="font-bold text-[#7c5836]">
                            ₹{product.price}
                          </span>
                          <span className="text-[#9e9488] line-through">
                            ₹{mrp}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="mt-2 w-full py-1 px-2.5 rounded-full border border-[#cfc3b4] text-[#4b3826] text-[11px] font-semibold hover:bg-[#233928] hover:text-white hover:border-[#233928] transition-colors cursor-pointer"
                      >
                        {qty > 0 ? `Added (${qty})` : "Add to cart"}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex justify-center">
                <Link
                  href={section.href}
                  className="inline-flex items-center gap-1 px-5 py-1.5 rounded-full border border-[#cbbba7] bg-white text-[#4b3826] text-[11px] font-semibold hover:bg-[#233928] hover:text-white hover:border-[#233928] transition-colors"
                >
                  View all products <span aria-hidden="true">›</span>
                </Link>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
