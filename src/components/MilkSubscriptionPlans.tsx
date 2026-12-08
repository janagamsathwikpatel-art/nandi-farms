"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import "./MilkSubscriptionPlans.css";

interface SizeOption {
  size: "250 ml" | "500 ml" | "1 Litre";
  price: number;
  tag: string;
}

interface SubscriptionPlan {
  id: string;
  badge: string;
  title: string;
  durationLabel: string;
  features: string[];
  sizes: SizeOption[];
}

interface PlanHotspot {
  planId: string;
  label: string;
  left: string;
  width: string;
}

const PLANS_BY_ID: Record<string, SubscriptionPlan> = {
  "sub-7-day-trial": {
    id: "sub-7-day-trial",
    badge: "7-DAY PASS",
    title: "7-Day Trial Pass",
    durationLabel: "7 Mornings",
    features: [
      "Pure A2 Desi Cow Milk daily",
      "Delivered chilled in sterilized glass",
      "Fresh 6:30 AM doorstep drop",
      "Pause or reschedule anytime",
    ],
    sizes: [
      { size: "250 ml", price: 350, tag: "Solo" },
      { size: "500 ml", price: 630, tag: "Standard" },
      { size: "1 Litre", price: 1190, tag: "Family" },
    ],
  },
  "sub-15-day-family": {
    id: "sub-15-day-family",
    badge: "MOST POPULAR",
    title: "15-Day Family Pass",
    durationLabel: "15 Mornings",
    features: [
      "Pure A2 Desi Cow Milk daily",
      "Priority 6:00 AM glass drop",
      "Zero-plastic returnable bottles",
      "Pause or reschedule anytime",
    ],
    sizes: [
      { size: "250 ml", price: 720, tag: "Solo" },
      { size: "500 ml", price: 1290, tag: "Standard" },
      { size: "1 Litre", price: 2450, tag: "Family" },
    ],
  },
  "sub-30-day-month": {
    id: "sub-30-day-month",
    badge: "BEST VALUE",
    title: "30-Day Pure Month Pass",
    durationLabel: "30 Mornings",
    features: [
      "Full month pure A2 morning milk",
      "Priority sunrise doorstep drop",
      "Zero-plastic sterilized glass",
      "Flexible pause & vacation hold",
    ],
    sizes: [
      { size: "250 ml", price: 1390, tag: "Solo" },
      { size: "500 ml", price: 2490, tag: "Standard" },
      { size: "1 Litre", price: 4750, tag: "Family" },
    ],
  },
};

const PLAN_HOTSPOTS: PlanHotspot[] = [
  {
    planId: "sub-7-day-trial",
    label: "View 7-Day Trial Pass details",
    left: "16.5%",
    width: "19%",
  },
  {
    planId: "sub-15-day-family",
    label: "View 15-Day Family Pass details",
    left: "40.2%",
    width: "19.6%",
  },
  {
    planId: "sub-30-day-month",
    label: "View 30-Day Pure Month Pass details",
    left: "64.5%",
    width: "19%",
  },
];

export default function MilkSubscriptionPlans() {
  const [activePlanId, setActivePlanId] = useState<string | null>(null);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState<number>(1);
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const activePlan = activePlanId ? PLANS_BY_ID[activePlanId] : null;
  const activeSize = activePlan ? activePlan.sizes[selectedSizeIndex] ?? activePlan.sizes[1] : null;

  const openPlanModal = (planId: string) => {
    setActivePlanId(planId);
    setSelectedSizeIndex(1); // default 500 ml
  };

  const handleAddPlanToBasket = () => {
    if (!activePlan || !activeSize) return;
    const cartItemId = `${activePlan.id}-${activeSize.size.replace(/\s+/g, "").toLowerCase()}`;
    const itemName = `${activePlan.title} (${activeSize.size})`;

    try {
      const existing = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
      const items = Array.isArray(existing) ? existing : [];
      const idx = items.findIndex((it: { id?: string }) => it.id === cartItemId);
      if (idx >= 0) {
        items[idx].quantity = (Number(items[idx].quantity) || 0) + 1;
      } else {
        items.push({
          id: cartItemId,
          name: itemName,
          price: activeSize.price,
          quantity: 1,
          image: "/images/goldie/nandi-bottle-v2.png",
        });
      }
      localStorage.setItem("nandi_cart_items", JSON.stringify(items));
      window.dispatchEvent(new Event("nandi_cart_updated"));
    } catch {
      // ignore storage errors
    }

    setActivePlanId(null);
    setAddedToast(`${itemName} added to basket!`);
    setTimeout(() => setAddedToast(null), 2000);
  };

  return (
    <section
      id="milk-subscriptions"
      className="nf-sub-section"
      aria-label="Nandi Farms Milk Subscription Plans"
    >
      <div className="subscription-heading">
        <h1>Nandi Farms Milk Subscription Plans</h1>
        <p>Pure A2 Desi Cow Milk • Delivered Chilled in Glass</p>
      </div>

      <div className="nf-sub-banner-wrap">
        <img
          src="/images/milk-subscription-plans-banner.jpg"
          alt="Nandi Farms Milk Subscription Plans — 7-Day Trial Pass, 15-Day Family Pass, 30-Day Pure Month Pass"
          className="nf-sub-banner-img"
        />

        {PLAN_HOTSPOTS.map((spot) => (
          <button
            key={spot.planId}
            type="button"
            onClick={() => openPlanModal(spot.planId)}
            aria-label={spot.label}
            className="nf-sub-hotspot"
            style={{ left: spot.left, width: spot.width }}
          />
        ))}
      </div>

      {/* Subscription Plan Detail Modal with 250 ml / 500 ml / 1 Litre Box Options */}
      {activePlan && activeSize && (
        <div
          className="nf-sub-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nf-sub-modal-title"
          onClick={() => setActivePlanId(null)}
        >
          <div className="nf-sub-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="nf-sub-modal-close"
              onClick={() => setActivePlanId(null)}
              aria-label="Close plan details"
            >
              <X size={18} />
            </button>

            <div className="nf-sub-modal-bottle-col">
              <Image
                src="/images/goldie/nandi-bottle-v2.png"
                alt="Nandi Farms Pure A2 Milk Bottle"
                width={170}
                height={300}
                className="nf-sub-modal-bottle"
              />
            </div>

            <div className="nf-sub-modal-info-col">
              <span className="nf-sub-modal-badge">{activePlan.badge}</span>
              <h3 id="nf-sub-modal-title" className="nf-sub-modal-title">
                {activePlan.title}
              </h3>
              <p className="nf-sub-modal-price">
                ₹{activeSize.price.toLocaleString("en-IN")}{" "}
                <span className="nf-sub-modal-duration">({activePlan.durationLabel})</span>
              </p>

              {/* 250 ml / 500 ml / 1 Litre Box Selector */}
              <div className="nf-sub-size-boxes" role="radiogroup" aria-label="Select milk quantity">
                {activePlan.sizes.map((opt, idx) => {
                  const selected = idx === selectedSizeIndex;
                  return (
                    <button
                      key={opt.size}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={`nf-sub-size-box ${selected ? "is-selected" : ""}`}
                    >
                      <span className="nf-sub-size-vol">{opt.size}</span>
                      <span className="nf-sub-size-price">
                        ₹{opt.price.toLocaleString("en-IN")}
                      </span>
                      <span className="nf-sub-size-tag">{opt.tag}</span>
                    </button>
                  );
                })}
              </div>

              <ul className="nf-sub-modal-bullets">
                {activePlan.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <button
                type="button"
                onClick={handleAddPlanToBasket}
                className="nf-sub-modal-cta"
              >
                Add {activeSize.size} Plan to Basket — ₹{activeSize.price.toLocaleString("en-IN")}
              </button>
            </div>
          </div>
        </div>
      )}

      {addedToast && (
        <div className="nf-sub-toast" role="status" aria-live="polite">
          {addedToast}
        </div>
      )}
    </section>
  );
}
