"use client";

import { useState } from "react";
import "./MilkSubscriptionPlans.css";

interface PlanHotspot {
  id: string;
  label: string;
  price: number;
  left: string;
  width: string;
}

const PLAN_HOTSPOTS: PlanHotspot[] = [
  {
    id: "sub-7-day-trial",
    label: "Select 7-Day Trial Pass (₹630)",
    price: 630,
    left: "16.5%",
    width: "19%",
  },
  {
    id: "sub-15-day-family",
    label: "Select 15-Day Family Pass (₹1,290)",
    price: 1290,
    left: "40.2%",
    width: "19.6%",
  },
  {
    id: "sub-30-day-month",
    label: "Select 30-Day Pure Month Pass (₹2,490)",
    price: 2490,
    left: "64.5%",
    width: "19%",
  },
];

export default function MilkSubscriptionPlans() {
  const [addedLabel, setAddedLabel] = useState<string | null>(null);

  const handleSelectPlan = (plan: PlanHotspot) => {
    try {
      const existing = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
      const items = Array.isArray(existing) ? existing : [];
      const idx = items.findIndex((it: { id?: string }) => it.id === plan.id);
      if (idx >= 0) {
        items[idx].quantity = (Number(items[idx].quantity) || 0) + 1;
      } else {
        items.push({
          id: plan.id,
          name: plan.label.replace(/^Select\s+/, "").replace(/\s+\([^)]+\)$/, ""),
          price: plan.price,
          quantity: 1,
          image: "/images/goldie/nandi-bottle-v2.png",
        });
      }
      localStorage.setItem("nandi_cart_items", JSON.stringify(items));
      window.dispatchEvent(new Event("nandi_cart_updated"));
    } catch {
      // ignore storage errors
    }
    setAddedLabel(`${plan.label.replace(/^Select\s+/, "")} added to basket!`);
    setTimeout(() => setAddedLabel(null), 1800);
  };

  return (
    <section
      id="milk-subscriptions"
      className="nf-sub-section"
      aria-label="Nandi Farms Milk Subscription Plans"
    >
      <div className="nf-sub-banner-wrap">
        <img
          src="/images/milk-subscription-plans-banner.jpg"
          alt="Nandi Farms Milk Subscription Plans — 7-Day Trial Pass, 15-Day Family Pass, 30-Day Pure Month Pass"
          className="nf-sub-banner-img"
        />

        {PLAN_HOTSPOTS.map((plan) => (
          <button
            key={plan.id}
            type="button"
            onClick={() => handleSelectPlan(plan)}
            aria-label={plan.label}
            className="nf-sub-hotspot"
            style={{ left: plan.left, width: plan.width }}
          />
        ))}
      </div>

      {addedLabel && (
        <div className="nf-sub-toast" role="status" aria-live="polite">
          {addedLabel}
        </div>
      )}
    </section>
  );
}
