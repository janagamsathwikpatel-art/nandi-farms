"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  farmAssets,
  harvestCategories,
  type HarvestCategory,
} from "@/data/nandi-shop";
import catalog from "@/data/nandi-shop-catalog.json";
import { readBasket, writeBasket } from "@/lib/basket";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";

type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice: number | null;
  category?: string;
};

function getProductUnit(name: string, category?: string): string {
  const match = name.match(/(\d+(?:\.\d+)?\s*(?:kg|g|gm|gms|ml|l|ltr|litre|pieces|pcs|pack|bunch))\b/i);
  if (match) {
    return match[1].replace(/(\d+)\s*([a-zA-Z]+)/, "$1 $2");
  }
  if (category === "milk") return "1 L";
  if (category === "vegetables" || category === "root-vegetables" || category === "fruits") return "500 g";
  if (category === "eggs") return "6 pcs";
  if (category === "leafy-greens") return "1 bunch";
  return "1 unit";
}

function formatInr(val: number): string {
  return `₹${val}`;
}

const fallbackImage = `${farmAssets}/nandi-farms-logo.png`;

const CATEGORY_BANNERS: Record<string, { src: string; alt: string }> = {
  fruits: {
    src: "/images/banners/shop/fruits-sleek-harvest-banner.jpg",
    alt: "Fresh Orchard Fruits - Nandi Farms",
  },
};

export default function ShopCatalog({
  products,
  category,
}: {
  products: Product[];
  category?: HarvestCategory;
}) {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<{ [id: number]: number }>({});
  const query = search.trim().toLowerCase();
  const matches = products.filter((product) =>
    product.name.toLowerCase().includes(query),
  );

  useEffect(() => {
    const syncCart = () => {
      const map: Record<number, number> = {};
      for (const item of readBasket()) {
        const id = Number(item.product.id);
        if (Number.isFinite(id)) map[id] = item.quantity;
      }
      setCart(map);
    };
    const timer = window.setTimeout(syncCart, 0);
    window.addEventListener("nandi_cart_updated", syncCart);
    window.addEventListener("storage", syncCart);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("nandi_cart_updated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const updateQty = (productId: number, delta: number) => {
    setCart((prev) => {
      const current = prev[productId] || 0;
      const updated = current + delta;
      if (updated <= 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: updated };
    });

    const targetProd = products.find((p) => p.id === productId);
    if (targetProd) {
      try {
        const existing = readBasket();
        const idx = existing.findIndex((item) => String(item.product.id) === String(productId));
        const currentQty = idx >= 0 ? existing[idx].quantity : 0;
        const newQty = currentQty + delta;
        if (newQty <= 0) {
          if (idx >= 0) existing.splice(idx, 1);
        } else if (idx >= 0) {
          existing[idx].quantity = newQty;
        } else {
          existing.push({
            product: {
              id: String(targetProd.id),
              name: targetProd.name,
              category: category?.label || "Farm Produce",
              farmer: "Nandi Organic Farms",
              price: targetProd.price,
              unit: getProductUnit(targetProd.name, targetProd.category),
              image: targetProd.image,
            },
            quantity: newQty,
          });
        }
        writeBasket(existing);
      } catch {}
    }
  };
  const currentBanner = (category ? CATEGORY_BANNERS[category.key] : null) ?? {
    src: "/images/banners/shop/fruits-sleek-harvest-banner.jpg",
    alt: `${category?.label ?? "All products"} - Nandi Farms Harvest`,
  };

  return (
    <section className="shop-inventory" aria-labelledby="inventory-heading">
      {Object.values(cart).some((quantity) => quantity > 0) && (
        <Link href="/checkout" className="shop-checkout-link">
          View basket · {Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)} items →
        </Link>
      )}
      <div className="shop-layout">
        {/* ========================================================= */}
        {/* LEFT SIDEBAR FILTER (Search & Category Filters)           */}
        {/* ========================================================= */}
        <aside className="shop-sidebar" aria-label="Product filters">
          {/* Search Box */}
          <div className="shop-sidebar-search">
            <div className="shop-search">
              <label htmlFor="shop-search" className="sr-only">
                Search products
              </label>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="5.5" />
                <path d="m15 15 4 4" />
              </svg>
              <input
                type="search"
                id="shop-search"
                placeholder="Search products"
                autoComplete="off"
                value={search}
                disabled={products.length === 0}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          {/* Categories Navigation Filter */}
          <div className="shop-sidebar-section">
            <h3 className="shop-sidebar-heading">Categories</h3>
            <nav className="shop-sidebar-nav" aria-label="Shop categories">
              <Link
                href="/shop"
                className="shop-sidebar-link"
                aria-current={category ? undefined : "page"}
              >
                <span className="shop-sidebar-link-text">All products</span>
                <span className="shop-sidebar-link-count">{catalog.length}</span>
              </Link>
              {harvestCategories.map(({ key, label }) => {
                const count = catalog.filter((p) => p.category === key).length;
                return (
                  <Link
                    href={`/shop/${key}`}
                    key={key}
                    className="shop-sidebar-link"
                    aria-current={category?.key === key ? "page" : undefined}
                  >
                    <span className="shop-sidebar-link-text">{label}</span>
                    <span className="shop-sidebar-link-count">{count}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* ========================================================= */}
        {/* RIGHT MAIN PRODUCTS AREA                                  */}
        {/* ========================================================= */}
        <div className="shop-main-content">
          {/* Universal Sleek Harvest Banner (All products & every Category) */}
          <div className="shop-category-banner">
            <Image
              src={currentBanner.src}
              alt={currentBanner.alt}
              width={1024}
              height={163}
              priority
              className="shop-category-banner-image"
            />
          </div>

          <div className="shop-results-heading">
            <h2 id="inventory-heading">{category?.label ?? "All products"}</h2>
            <p role="status">
              {matches.length} {matches.length === 1 ? "product" : "products"}
            </p>
          </div>

          {matches.length === 0 ? (
            <div className="shop-empty">
              <h3>
                {query ? "No matching products" : "Nothing listed here right now"}
              </h3>
              <p>
                {query
                  ? "Try a different search term."
                  : "Browse the full shop to see what’s available."}
              </p>
              {category && <Link href="/shop">Browse all products</Link>}
            </div>
          ) : (
            <>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {matches.map((product) => {
                  const mrp =
                    product.originalPrice && product.originalPrice > product.price
                      ? product.originalPrice
                      : Math.round(product.price * 1.25);
                  const discount = Math.max(
                    1,
                    Math.round(((mrp - product.price) / mrp) * 100),
                  );
                  const unit = getProductUnit(product.name, product.category || category?.key);
                  const qty = cart[product.id] || 0;

                  return (
                    <li
                      key={product.id}
                      className="group min-w-0 rounded-[16px] sm:rounded-[22px] p-[1.5px] bg-gradient-to-br from-[#2D6A4F]/35 via-[#D9A441]/30 to-[#52B788]/25 transition-all duration-300 hover:-translate-y-1.5 hover:from-[#40916C] hover:via-[#F4A261] hover:to-[#52B788] hover:shadow-[0_18px_34px_rgba(45,106,79,0.16),0_0_20px_rgba(82,183,136,0.22)]"
                    >
                      <div className="flex h-full flex-col justify-between rounded-[14.5px] sm:rounded-[20.5px] bg-white/92 backdrop-blur-md p-2 sm:p-3">
                        <div>
                          <div className="mb-1 flex items-center justify-end gap-1 sm:mb-1.5">
                            <span className="rounded-full bg-[#FEF3C7] px-1.5 py-0.5 text-[8px] font-extrabold text-[#B45309] sm:px-2 sm:text-[9.5px]">
                              {discount}% OFF
                            </span>
                          </div>

                          <div className="relative mb-1.5 flex h-[100px] w-full items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_62%,rgba(183,228,199,0.45),transparent_72%)] sm:mb-2 sm:h-[132px]">
                            <Image
                              src={product.image}
                              width={240}
                              height={180}
                              alt={product.name}
                              className="h-full w-auto max-w-full object-contain drop-shadow-[0_6px_12px_rgba(27,67,50,0.12)] transition-transform duration-300 group-hover:scale-105"
                              onError={(event) => {
                                if (
                                  event.currentTarget.getAttribute("src") !==
                                  fallbackImage
                                ) {
                                  event.currentTarget.src = fallbackImage;
                                }
                              }}
                            />
                          </div>

                          <h3 className="line-clamp-2 min-h-[1.85rem] text-[11px] font-bold leading-snug tracking-[-0.015em] text-[#111812] sm:min-h-[2.3rem] sm:text-[13.5px]">
                            {product.name}
                          </h3>

                          <p className="mt-0.5 truncate text-[9.5px] text-[#6B726C] sm:text-[11.5px]">
                            {unit}
                          </p>
                        </div>

                        <div className="mt-1.5 flex flex-col items-stretch gap-2 sm:mt-2.5">
                          <div className="flex items-baseline gap-1 leading-tight sm:gap-1.5">
                            <span className="text-[12px] font-extrabold tracking-[-0.02em] text-[#111812] sm:text-[15px]">
                              {formatInr(product.price)}
                            </span>
                            <span className="text-[9px] text-[#9CA3AF] line-through sm:text-[11px]">
                              {formatInr(mrp)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-1">
                            <div className="inline-flex items-center rounded-full border border-[#c9a75f] text-[#173a24]">
                              <button
                                type="button"
                                aria-label={`Decrease ${product.name} quantity`}
                                onClick={() => updateQty(product.id, -1)}
                                className="cursor-pointer px-2 py-0.5 font-bold"
                              >
                                −
                              </button>
                              <span className="min-w-5 text-center text-[10px] font-bold">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase ${product.name} quantity`}
                                onClick={(e) => {
                                  triggerCartFlyAnimation(e.currentTarget, product.image);
                                  updateQty(product.id, 1);
                                }}
                                className="cursor-pointer px-2 py-0.5 font-bold"
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                triggerCartFlyAnimation(e.currentTarget, product.image);
                                updateQty(product.id, 1);
                              }}
                              className="cursor-pointer rounded-full bg-[#122116] px-2.5 py-1 text-[9.5px] font-bold text-white transition hover:bg-[#1B4332] active:scale-95 sm:text-[11.5px]"
                            >
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="shop-catalog-note">
                Freshly harvested and sourced directly from Nandi Farms.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
