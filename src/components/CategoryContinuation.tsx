"use client";

import { useState } from "react";
import HarvestCategoryGrid from "@/components/HarvestCategoryGrid";
import ExperienceFarm from "@/components/ExperienceFarm";
import FarmVegetablesShelf from "@/components/FarmVegetablesShelf";
import { ProductModal } from "@/components/ProductModal";
import MilkSubscriptionBanner from "@/components/MilkSubscriptionBanner";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import type { CartItem, Product } from "@/types";

// Reuse the reference site's original sections and their interactive controls.
export default function CategoryContinuation() {
  const [contactOpen, setContactOpen] = useState(false);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const [vegetablesOpen, setVegetablesOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [lovedItems, setLovedItems] = useState<string[]>([]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) => items.flatMap((item) => {
      if (item.product.id !== id) return [item];
      const quantity = item.quantity + delta;
      return quantity > 0 ? [{ ...item, quantity }] : [];
    }));
  };
  const addToCart = (product: Product) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      return existing
        ? items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { product, quantity: 1 }];
    });
  };

  return (
    <div className="bg-[#faf5ea]">
      <HarvestCategoryGrid />
      <ExperienceFarm isVegetablesOpen={vegetablesOpen} onExploreVegetables={() => setVegetablesOpen((open) => !open)} />
      <FarmVegetablesShelf
        isOpen={vegetablesOpen}
        onClose={() => setVegetablesOpen(false)}
        onSelectProduct={setActiveProduct}
        cartItems={cartItems}
        onAddToCart={addToCart}
        onUpdateQuantity={updateQuantity}
      />
      <div className="w-full h-8 sm:h-12 md:h-16 bg-[#faf5ea]" aria-hidden="true" />
      <MilkSubscriptionBanner onOpenModal={() => setSubscriptionOpen(true)} />
      <div className="w-full h-8 sm:h-12 md:h-16 bg-[#faf5ea]" aria-hidden="true" />
      <NandiFarmsFooter onOpenContact={() => setContactOpen(true)} onOpenSubscription={() => setSubscriptionOpen(true)} />
      <ProductModal
        product={activeProduct}
        isOpen={Boolean(activeProduct)}
        onClose={() => setActiveProduct(null)}
        quantity={activeProduct ? cartItems.find((item) => item.product.id === activeProduct.id)?.quantity || 0 : 0}
        onAddToCart={addToCart}
        onUpdateQuantity={updateQuantity}
        isLoved={activeProduct ? lovedItems.includes(activeProduct.id) : false}
        onToggleLoved={(id) => setLovedItems((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])}
      />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <MilkSubscriptionModal isOpen={subscriptionOpen} onClose={() => setSubscriptionOpen(false)} />
    </div>
  );
}
