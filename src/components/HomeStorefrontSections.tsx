"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";

interface SectionDef {
  id: string;
  title: string;
  categories: string[];
  href: string;
}

const STOREFRONT_SECTIONS: SectionDef[] = [
  {
    id: "dairy-products",
    title: "Dairy Products",
    categories: ["Dairy", "Milk"],
    href: "/dairy",
  },
  {
    id: "fresh-fruits",
    title: "Fresh Fruits",
    categories: ["Fruits"],
    href: "/fruits",
  },
  {
    id: "farm-vegetables",
    title: "Farm Vegetables",
    categories: ["Fresh Vegetables", "Roots Vegetables", "Leafy Greens"],
    href: "/vegetables",
  },
  {
    id: "eggs-meat-fish",
    title: "Eggs, Meat & Fish",
    categories: ["Eggs", "Meat & Fish"],
    href: "/meat-fish",
  },
  {
    id: "sweets-snacks",
    title: "Sweets & Snacks",
    categories: ["Sweets"],
    href: "/sweets",
  },
  {
    id: "homemade-pickles",
    title: "Homemade Pickles",
    categories: ["Pickles"],
    href: "/pickles",
  },
  {
    id: "karam-podulu",
    title: "Karam Podulu",
    categories: ["Karam Podulu"],
    href: "/karam-podulu",
  },
  {
    id: "rice-ravva-millets",
    title: "Rice, Ravva & Millets",
    categories: ["Rice", "Ravva"],
    href: "/rice",
  },
  {
    id: "oils-tea-coffee",
    title: "Oils, Tea & Coffee",
    categories: ["Oils", "Tea & Coffee Powder"],
    href: "/tea-coffee",
  },
  {
    id: "pooja-personal-care",
    title: "Pooja & Personal Care",
    categories: ["Pooja Needs", "Personal Care"],
    href: "/pooja-needs",
  },
];

interface StoredCartItem {
  product: Product;
  quantity: number;
}

export default function HomeStorefrontSections() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const rowRefs = useRef<Record<string, HTMLUListElement | null>>({});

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
      // ignore storage errors
    }
  };

  const scrollRowRight = (sectionId: string) => {
    const el = rowRefs.current[sectionId];
    if (!el) return;
    el.scrollBy({ left: 380, behavior: "smooth" });
  };

  return (
    <div id="storefront-sections" className="w-full bg-white py-4">
      {STOREFRONT_SECTIONS.map((section) => {
        const items = PRODUCTS.filter((p) =>
          section.categories.includes(p.category),
        ).slice(0, 10);

        if (items.length === 0) return null;

        return (
          <section
            key={section.id}
            id={section.id}
            className="w-full py-3.5 px-4 sm:px-6 lg:px-10 bg-white"
          >
            <div className="max-w-[1280px] mx-auto relative">
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="text-[19px] sm:text-[22px] font-bold text-[#1c1c1c] tracking-tight">
                  {section.title}
                </h2>
                <Link
                  href={section.href}
                  className="text-[14px] font-semibold text-[#1b7a3d] hover:underline"
                >
                  see all
                </Link>
              </div>

              <div className="relative">
                <ul
                  ref={(el) => {
                    rowRefs.current[section.id] = el;
                  }}
                  className="flex gap-3 overflow-x-auto scroll-smooth pb-1 no-scrollbar"
                >
                  {items.map((product) => {
                    const mrp = Math.round(product.price * 1.25);
                    const qty = quantities[product.id] || 0;

                    return (
                      <li
                        key={product.id}
                        className="w-[206px] shrink-0 bg-white border border-[#e8e8e8] rounded-xl p-3 flex flex-col justify-between shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow"
                      >
                        <div>
                          <div className="relative h-[132px] w-full rounded-lg overflow-hidden bg-[#faf7f2] mb-2.5">
                            <span className="absolute top-1.5 left-1.5 z-10 bg-[#256fef] text-white text-[9.5px] font-bold px-1.5 py-0.5 rounded">
                              20% OFF
                            </span>
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-contain p-1"
                              loading="lazy"
                            />
                          </div>

                          <div className="inline-flex items-center gap-1 bg-[#f5f5f5] text-[#4a4a4a] text-[9.5px] font-bold px-1.5 py-0.5 rounded mb-1">
                            <span>⏱ DAWN DROP</span>
                          </div>

                          <h3 className="text-[13.5px] font-semibold text-[#1f1f1f] leading-snug line-clamp-2 min-h-[2.3rem]">
                            {product.name}
                          </h3>

                          <p className="text-[11.5px] text-[#757575] mt-0.5 truncate">
                            {product.unit || "1 pack"}
                          </p>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="flex flex-col leading-tight">
                            <span className="text-[13.5px] font-bold text-[#1c1c1c]">
                              ₹{product.price}
                            </span>
                            <span className="text-[11px] text-[#9a9a9a] line-through">
                              ₹{mrp}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => handleAddToCart(product, e.currentTarget)}
                            className="px-4 py-1.5 rounded-md border border-[#1b7a3d] bg-[#f6fbf7] text-[#1b7a3d] text-[12px] font-bold hover:bg-[#1b7a3d] hover:text-white transition-colors cursor-pointer"
                          >
                            {qty > 0 ? `ADD (${qty})` : "ADD"}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {items.length > 5 && (
                  <button
                    type="button"
                    onClick={() => scrollRowRight(section.id)}
                    aria-label={`Scroll ${section.title} right`}
                    className="hidden md:flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-[#e0e0e0] shadow-md text-[#1c1c1c] hover:bg-[#f5f5f5] z-20 cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
