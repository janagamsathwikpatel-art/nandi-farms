"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";
import { readBasket, writeBasket } from "@/lib/basket";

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

export default function HomeStorefrontSections() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const rowRefs = useRef<Record<string, HTMLUListElement | null>>({});

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const saved = readBasket();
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
      const list = readBasket();
      const idx = list.findIndex((item) => item?.product?.id === product.id);
      if (idx >= 0) {
        list[idx] = { ...list[idx], quantity: (list[idx].quantity || 0) + 1 };
      } else {
        list.push({ product, quantity: 1 });
      }
      writeBasket(list);
    } catch {
      // ignore storage errors
    }
  };

  const setProductQuantity = (product: Product, nextQuantity: number) => {
    try {
      const list = readBasket();
      const index = list.findIndex((item) => item.product.id === product.id);
      if (nextQuantity <= 0) {
        if (index >= 0) list.splice(index, 1);
      } else if (index >= 0) {
        list[index] = { ...list[index], quantity: nextQuantity };
      } else {
        list.push({ product, quantity: nextQuantity });
      }
      writeBasket(list);
    } catch { /* ignore storage errors */ }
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
              <div className="relative mb-3 flex flex-col items-center justify-center text-center">
                <h2 className="font-serif text-[clamp(25px,3.4vw,42px)] font-bold tracking-tight text-[#681b18]">
                  {section.title}
                </h2>
                <div aria-hidden="true" className="mt-1 flex items-center gap-3 text-[#c89b42]"><span className="h-px w-10 bg-[#c89b42] sm:w-20"/><span className="text-sm text-[#2e5d2b]">❧</span><span className="h-px w-10 bg-[#c89b42] sm:w-20"/></div>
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
                  className="grid grid-cols-2 gap-3 pb-1 sm:grid-cols-3 lg:grid-cols-5"
                >
                  {items.map((product) => {
                    const mrp = Math.round(product.price * 1.25);
                    const qty = quantities[product.id] || 0;

                    return (
                    <li
                        key={product.id}
                        className="group min-w-0 rounded-[16px] sm:rounded-[22px] p-[1.5px] bg-gradient-to-br from-[#2D6A4F]/35 via-[#D9A441]/30 to-[#52B788]/25 transition-all duration-300 hover:-translate-y-1.5 hover:from-[#40916C] hover:via-[#F4A261] hover:to-[#52B788] hover:shadow-[0_18px_34px_rgba(45,106,79,0.16),0_0_20px_rgba(82,183,136,0.22)]"
                      >
                        <div className="h-full rounded-[14.5px] sm:rounded-[20.5px] bg-white/92 backdrop-blur-md p-1.5 sm:p-3 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-end gap-1 mb-0.5 sm:mb-1.5">
                              <span className="rounded-full bg-[#FEF3C7] text-[#B45309] text-[7.5px] sm:text-[9.5px] font-extrabold px-1.5 sm:px-2 py-0.5">
                                20% OFF
                              </span>
                            </div>

                            <div className="relative h-[84px] sm:h-[128px] w-full rounded-xl flex items-center justify-center bg-[radial-gradient(circle_at_50%_62%,rgba(183,228,199,0.45),transparent_72%)] mb-0.5 sm:mb-2 overflow-visible">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-contain p-0.5 sm:p-1 drop-shadow-[0_10px_14px_rgba(18,33,22,0.14)] transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1"
                              />
                            </div>

                            <h3 className="text-[11px] sm:text-[13.5px] font-bold tracking-[-0.015em] text-[#111812] leading-snug line-clamp-2 min-h-[1.7rem] sm:min-h-[2.3rem]">
                              {product.name}
                            </h3>

                            <p className="text-[9.5px] sm:text-[11.5px] text-[#6B726C] mt-0.5 truncate">
                              {product.unit || "1 pack"}
                            </p>
                          </div>

                          <div className="mt-1 sm:mt-2.5 flex flex-col items-stretch gap-1.5 sm:gap-2">
                            <div className="flex items-baseline gap-1 sm:gap-1.5 leading-tight">
                              <span className="text-[12px] sm:text-[15px] font-extrabold tracking-[-0.02em] text-[#111812]">
                                ₹{product.price}
                              </span>
                              <span className="text-[9px] sm:text-[11px] text-[#9CA3AF] line-through">
                                ₹{mrp}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-1">
                              <div className="inline-flex items-center rounded-full border border-[#c9a75f] text-[#173a24]">
                                <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => setProductQuantity(product, qty - 1)} className="px-2 py-0.5 font-bold">−</button>
                                <span className="min-w-5 text-center text-[10px] font-bold">{qty}</span>
                                <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={(e) => { setProductQuantity(product, qty + 1); triggerCartFlyAnimation(e.currentTarget, product.image); }} className="px-2 py-0.5 font-bold">+</button>
                              </div>
                              <button type="button" onClick={(e) => handleAddToCart(product, e.currentTarget)} className="px-2 py-1 rounded-full bg-[#122116] text-white text-[9.5px] sm:text-[11.5px] font-bold hover:bg-[#1B4332] active:scale-95 cursor-pointer">Add to Cart</button>
                            </div>
                          </div>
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
