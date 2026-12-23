import type { CartItem, Product } from "@/types";

const STORAGE_KEY = "nandi_cart_items";

export function readBasket(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    const merged = new Map<string, CartItem>();
    for (const entry of raw) {
      if (!entry || typeof entry !== "object") continue;
      const item = entry as Record<string, unknown>;
      const source = item.product && typeof item.product === "object"
        ? item.product as Record<string, unknown>
        : item;
      const id = String(source.id ?? "");
      const quantity = Math.max(0, Math.floor(Number(item.quantity) || 0));
      const price = Number(source.price);
      if (!id || !quantity || !Number.isFinite(price) || price < 0) continue;
      const product: Product = {
        id,
        name: String(source.name || "Farm product"),
        category: String(source.category || "Farm shop"),
        farmer: String(source.farmer || "Nandi Farms"),
        price,
        unit: String(source.unit || "each"),
        image: String(source.image || "/nandi-motion/nandi-logo.png"),
      };
      const previous = merged.get(id);
      merged.set(id, { product, quantity: quantity + (previous?.quantity || 0) });
    }
    return [...merged.values()];
  } catch {
    return [];
  }
}

export function writeBasket(items: CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items.filter((item) => item.quantity > 0)));
  window.dispatchEvent(new Event("nandi_cart_updated"));
}
