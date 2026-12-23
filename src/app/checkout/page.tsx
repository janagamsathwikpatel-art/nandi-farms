"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronDown, Clock3, Minus, Plus, UserRound } from "lucide-react";
import NandiHeader from "@/components/NandiHeader";
import { nandiFarmFonts } from "@/components/nandiFarmFonts";
import { readBasket, writeBasket } from "@/lib/basket";
import { emptyProfile, hasDeliveryDetails, readCustomerProfile, type CustomerProfile } from "@/lib/customerProfile";
import type { CartItem } from "@/types";
import MilkSubscriptionTerms from "@/components/MilkSubscriptionTerms";
import "./checkout.css";

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [profile, setProfile] = useState<CustomerProfile>(emptyProfile);
  const [dates, setDates] = useState<{ value: string; label: string }[]>([]);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("7:00 AM – 10:00 AM");
  const [notice, setNotice] = useState("");
  const [bellRinging, setBellRinging] = useState(false);

  useEffect(() => {
    const sync = () => { setItems(readBasket()); setProfile(readCustomerProfile()); };
    const timer = window.setTimeout(() => {
      sync();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const available = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(tomorrow);
        date.setDate(tomorrow.getDate() + index);
        return {
          value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`,
          label: `${index === 0 ? "Tomorrow, " : ""}${date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`,
        };
      });
      setDates(available);
      setDeliveryDate(available[0].value);
    }, 0);
    window.addEventListener("storage", sync);
    window.addEventListener("nandi_cart_updated", sync);
    window.addEventListener("nandi_profile_updated", sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", sync);
      window.removeEventListener("nandi_cart_updated", sync);
      window.removeEventListener("nandi_profile_updated", sync);
    };
  }, []);

  const updateQuantity = (id: string, delta: number) => {
    const next = items.map((item) => item.product.id === id
      ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0);
    setItems(next);
    writeBasket(next);
    setNotice("");
  };
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const hasMilkSubscription = items.some((item) => item.product.category === "Milk subscriptions");

  const playBrassBellChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [528, 1056, 1584].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.14 / (i + 1), now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.45);
      });
    } catch {
      // ignore audio errors
    }
  };

  const handlePlaceOrder = (event: React.FormEvent) => {
    event.preventDefault();
    if (!items.length) return;
    playBrassBellChime();
    setBellRinging(true);
    window.setTimeout(() => setBellRinging(false), 1500);
    if (!hasDeliveryDetails(profile)) {
      setNotice("Add your name, mobile number, and delivery address in your profile first.");
      return;
    }
    if (!deliveryDate) { setNotice("Choose a delivery date first."); return; }
    setNotice("Your basket and delivery details are ready. Online order submission is not connected yet, so no order has been placed.");
  };

  return <main className={`checkout-page ${nandiFarmFonts}`}>
    <NandiHeader count={count} />
    <div className="checkout-heading"><span>YOUR FARM BASKET</span><h1>Fresh picks for your home.</h1></div>
    <form className="checkout-content" onSubmit={handlePlaceOrder}>
      <section className="checkout-summary" id="your-items" aria-labelledby="items-heading">
        <h2 id="items-heading">Your items <small>{count ? `(${count})` : ""}</small></h2>
        <p className="checkout-intro">Everything you added, all in one basket.</p>
        {items.length ? <>
          <ul className="checkout-items">{items.map(({ product, quantity }) => <li key={product.id}>
            <div className="checkout-item-image"><img src={product.image} alt="" /></div>
            <div className="checkout-item-copy"><h3>{product.name}</h3><p>{product.unit}</p><div className="checkout-quantity" aria-label={`${product.name} quantity`}>
              <button type="button" onClick={() => updateQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}><Minus size={15} /></button>
              <span>{quantity}</span>
              <button type="button" onClick={() => updateQuantity(product.id, 1)} aria-label={`Add one ${product.name}`}><Plus size={15} /></button>
            </div></div>
            <span className="checkout-price">₹{(product.price * quantity).toLocaleString("en-IN")}</span>
          </li>)}</ul>
          <div className="checkout-total"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div>
        </> : <div className="checkout-empty"><p>Your basket is empty.</p><Link href="/shop">Explore the farm shop <ArrowRight size={18} /></Link></div>}
      </section>
      <aside className="checkout-details" aria-labelledby="delivery-heading">
        <div className="checkout-customer-heading"><UserRound size={24} /><h2 id="delivery-heading">Customer details</h2></div>
        {hasDeliveryDetails(profile) ? <div className="checkout-customer-card">
          <strong>{profile.name}</strong><span>{profile.phone}</span>{profile.email && <span>{profile.email}</span>}<p>{profile.address}</p>
          <Link href="/profile?returnTo=checkout">Edit details <ArrowRight size={16} /></Link>
        </div> : <div className="checkout-customer-card"><p>Add your delivery details before placing an order.</p><Link href="/profile?returnTo=checkout">Add customer details <ArrowRight size={16} /></Link></div>}
        {items.length > 0 && <div className="checkout-slots">
          <h2>Delivery slot</h2><p className="checkout-intro">Choose a convenient time for your order.</p>
          <div className="checkout-slot-fields">
            <label>Delivery date<span className="checkout-select"><CalendarDays aria-hidden="true" /><select name="date" required value={deliveryDate} onChange={(event) => setDeliveryDate(event.target.value)}><option value="" disabled>Select a delivery date</option>{dates.map((date) => <option key={date.value} value={date.value}>{date.label}</option>)}</select><ChevronDown aria-hidden="true" /></span></label>
            <label>Delivery time<span className="checkout-select"><Clock3 aria-hidden="true" /><select name="time" value={deliveryTime} onChange={(event) => setDeliveryTime(event.target.value)}><option>7:00 AM – 10:00 AM</option><option>10:00 AM – 1:00 PM</option><option>4:00 PM – 7:00 PM</option></select><ChevronDown aria-hidden="true" /></span></label>
          </div>
          {hasMilkSubscription && <div className="checkout-subscription-terms">
            <MilkSubscriptionTerms />
            <label><input type="checkbox" required /> I have read the milk subscription terms and conditions.</label>
          </div>}
          <button className="checkout-submit" type="submit">Place order <ArrowRight aria-hidden="true" /></button>
          {notice && <p className="checkout-notice" role="status">{notice}</p>}
        </div>}
      </aside>
    </form>
    <div className="checkout-decoration" aria-hidden="true"><img src="/images/footer/nandi-farms-footer-etching-clean.webp" alt="" /></div>
    {bellRinging && (
      <div className="checkout-bell-overlay" aria-hidden="true">
        <img
          src="/images/checkout/real-brass-bell.png"
          alt=""
          className="checkout-bell-img"
        />
      </div>
    )}
  </main>;
}
