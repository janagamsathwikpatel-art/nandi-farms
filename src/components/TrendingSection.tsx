"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";
import { readBasket, writeBasket } from "@/lib/basket";
import "./TrendingSection.css";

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
      // Ignore storage errors
    }
  };

  return (
    <section aria-labelledby="trending-heading" className="trending-gallery">
      <div className="trending-gallery__inner">
        <div className="trending-gallery__header">
          <h2
            id="trending-heading"
            className="trending-gallery__heading"
          >
            <span>TRENDING</span>
            <span aria-hidden="true">🔥🔥🔥</span>
          </h2>
          <Link
            href="/shop"
            className="trending-gallery__view-all"
          >
            View All →
          </Link>
        </div>

        <ul className="trending-gallery__grid">
          {trendingProducts.map((product) => {
            const mrp = Math.round(product.price * 1.25);
            const qty = quantities[product.id] || 0;

            return (
              <li
                key={product.id}
                className="trending-gallery__item"
              >
                <div className="trending-gallery__arch">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="trending-gallery__product-image"
                        loading="lazy"
                      />
                      <img src="/nandi-motion/nandi-logo.png" alt="" aria-hidden="true" className="trending-gallery__brand" loading="lazy" />
                </div>
                <div className="trending-gallery__details">
                    <h3>
                      {product.name}
                    </h3>
                    <p className="trending-gallery__unit">
                      {product.unit || "1 pack"}
                    </p>
                    <div className="trending-gallery__prices">
                      <span>
                        ₹{product.price}
                      </span>
                      <del>
                        ₹{mrp}
                      </del>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleAddToCart(product, e.currentTarget)}
                    >
                      {qty > 0 ? `+ Add (${qty})` : "+ Add"}
                    </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
