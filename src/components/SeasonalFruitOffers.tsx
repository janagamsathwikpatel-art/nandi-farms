"use client";

import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import type { Product } from "@/types";
import { readBasket, writeBasket } from "@/lib/basket";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";

export default function SeasonalFruitOffers() {
  const fruits = PRODUCTS.filter((product) => product.category === "Fruits").slice(0, 4);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    const sync = () => {
      const map: Record<string, number> = {};
      for (const item of readBasket()) map[item.product.id] = item.quantity;
      setQuantities(map);
    };
    sync();
    window.addEventListener("nandi_cart_updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("nandi_cart_updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const changeQty = (product: Product, quantity: number) => {
    const basket = readBasket();
    const index = basket.findIndex((item) => item.product.id === product.id);
    if (quantity <= 0) {
      if (index >= 0) basket.splice(index, 1);
    } else if (index >= 0) basket[index] = { ...basket[index], quantity };
    else basket.push({ product, quantity });
    writeBasket(basket);
  };

  return (
    <section aria-labelledby="seasonal-fruit-heading" className="w-full bg-[#faf5ea] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <header className="mb-6 text-center">
          <h2 id="seasonal-fruit-heading" className="font-serif text-[clamp(27px,3.5vw,44px)] font-bold text-[#681b18]">Special Fruits Offer</h2>
          <div aria-hidden="true" className="mt-2 flex items-center justify-center gap-3 text-[#2e5d2b]"><span>❧</span><i className="h-px w-16 bg-[#c89b42]"/><span className="text-[#c89b42]">♧</span><i className="h-px w-16 bg-[#c89b42]"/><span>❧</span></div>
        </header>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {fruits.map((product) => {
            const qty = quantities[product.id] || 0;
            return <li key={product.id} className="flex min-w-0 flex-col rounded-2xl border border-[#d8c18c] bg-white/70 p-2.5 sm:p-4">
              <div className="flex h-28 items-center justify-center sm:h-40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
              </div>
              <h3 className="mt-2 min-h-10 text-sm font-bold text-[#203a27] sm:text-base">{product.name}</h3>
              <p className="mt-1 font-bold text-[#173a24]">₹{product.price} <span className="text-xs font-normal text-[#667267]">{product.unit}</span></p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="inline-flex items-center rounded-full border border-[#c9a75f] text-[#173a24]">
                  <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => changeQty(product, qty - 1)} className="px-2 py-1 font-bold">−</button>
                  <span className="min-w-6 text-center text-sm font-bold">{qty}</span>
                  <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => changeQty(product, qty + 1)} className="px-2 py-1 font-bold">+</button>
                </div>
                <button type="button" onClick={(event) => { triggerCartFlyAnimation(event.currentTarget, product.image); changeQty(product, qty + 1); }} className="inline-flex items-center gap-1 rounded-full bg-[#173a24] px-2.5 py-2 text-xs font-bold text-white hover:bg-[#245b38] sm:px-3">
                  <ShoppingCart className="h-3.5 w-3.5"/><span>{qty ? `Add (${qty})` : "Add to Cart"}</span>
                </button>
              </div>
            </li>;
          })}
        </ul>
      </div>
    </section>
  );
}
