"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronDown, Clock3, ShoppingBag } from "lucide-react";
import { nandiFarmFonts } from "@/components/nandiFarmFonts";
import type { CartItem } from "@/types";
import "./checkout.css";

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [dates, setDates] = useState<{ value: string; label: string }[]>([]);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
        if (Array.isArray(saved)) setItems(saved.filter((item) => item?.product && item.quantity > 0));
      } catch {
        setItems([]);
      }
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const availableDates = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(tomorrow);
        date.setDate(tomorrow.getDate() + index);
        const formatted = date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
        return { value: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`, label: `${index === 0 ? "Tomorrow, " : ""}${formatted}` };
      });
      setDates(availableDates);
      setDeliveryDate(availableDates[0].value);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className={`checkout-page ${nandiFarmFonts}`}>
      <section className="checkout-hero">
        <header className="checkout-header">
          <Link href="/" className="checkout-logo" aria-label="Nandi Farms home"><img src="/nandi-farm/nandi-farms-logo.png" alt="Nandi Farms" /></Link>
          <nav aria-label="Main navigation"><Link href="/shop">Shop</Link><Link href="/classic-home#milk-plans">Milk plans</Link><Link href="/classic-home#explore-harvest">Our farm</Link></nav>
          <div className="checkout-header-actions"><a className="checkout-cart-link" href="#your-items"><ShoppingBag size={19} /> Cart{count > 0 && <span> ({count})</span>}</a><Link href="/shop">Shop online</Link></div>
        </header>
        <h1>Your basket, freshly gathered.</h1>
      </section>

      <form className="checkout-content" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <section className="checkout-details" aria-labelledby="delivery-heading">
          <h2 id="delivery-heading">Delivery details</h2>
          <p className="checkout-intro">Tell us where to send your farm-fresh essentials.</p>
          <div className="checkout-fields">
            <label className="checkout-name">Full name<input name="name" placeholder="e.g. Ananya Rao" autoComplete="name" required /></label>
            <label>Mobile number<input name="phone" type="tel" placeholder="e.g. 98765 43210" autoComplete="tel" required /></label>
            <label>Delivery address<textarea name="address" placeholder="House / Flat No., Street, Area, City – Pincode" autoComplete="street-address" required /></label>
          </div>
          <div className="checkout-slots">
            <h2>Choose a delivery slot</h2>
            <p className="checkout-intro">We deliver fresh, every day.</p>
            <div className="checkout-slot-fields">
              <label>Delivery date<span className="checkout-select"><CalendarDays aria-hidden="true" /><select name="date" required value={deliveryDate} onChange={(event) => setDeliveryDate(event.target.value)}><option value="" disabled>Select a delivery date</option>{dates.map((date) => <option key={date.value} value={date.value}>{date.label}</option>)}</select><ChevronDown aria-hidden="true" /></span></label>
              <label>Delivery time<span className="checkout-select"><Clock3 aria-hidden="true" /><select name="time" defaultValue="7:00 AM – 10:00 AM"><option>7:00 AM – 10:00 AM</option><option>10:00 AM – 1:00 PM</option><option>4:00 PM – 7:00 PM</option></select><ChevronDown aria-hidden="true" /></span></label>
            </div>
          </div>
        </section>

        <aside className="checkout-summary" id="your-items" aria-labelledby="items-heading">
          <h2 id="items-heading">Your items</h2>
          <p className="checkout-intro">Farm-fresh picks from Nandi Farms.</p>
          {items.length ? <>
            <ul className="checkout-items">{items.map(({ product, quantity }) => <li key={product.id}>
              <div className="checkout-item-image"><img src={product.image} alt="" /></div>
              <div className="checkout-item-copy"><h3>{product.name}</h3><p>{product.unit}{quantity > 1 ? ` · Qty ${quantity}` : ""}</p></div>
              <span className="checkout-price">₹{(product.price * quantity).toLocaleString("en-IN")}</span>
            </li>)}</ul>
            <div className="checkout-total"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div>
            <button className="checkout-submit" type="submit">Place order <ArrowRight aria-hidden="true" /></button>
            {submitted && <p className="checkout-notice" role="status">Your details are ready. Online ordering is not connected yet, so no order has been placed.</p>}
          </> : <div className="checkout-empty"><p>Your basket is empty.</p><Link href="/shop">Explore the farm shop <ArrowRight size={18} /></Link></div>}
        </aside>
      </form>
      <div className="checkout-decoration" aria-hidden="true"><img src="/images/footer/nandi-farms-footer-etching-clean.webp" alt="" /></div>
    </main>
  );
}
