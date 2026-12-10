"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";
import "./MilkSubscriptionPlans.css";

interface SizeOption {
  size: "500 ml" | "1 Litre";
  price: number;
  mrp: number;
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
      "Pure farm-fresh morning milk daily",
      "Delivered chilled in sterilized glass",
      "Fresh 6:30 AM doorstep drop",
      "Pause or reschedule anytime",
    ],
    sizes: [
      { size: "500 ml", price: 364, mrp: 385, tag: "Weekly plan" },
      { size: "1 Litre", price: 770, mrp: 910, tag: "Weekly plan" },
    ],
  },
  "sub-15-day-family": {
    id: "sub-15-day-family",
    badge: "MOST POPULAR",
    title: "15-Day Family Pass",
    durationLabel: "15 Mornings",
    features: [
      "Pure farm-fresh morning milk daily",
      "Priority 6:00 AM glass drop",
      "Zero-plastic returnable bottles",
      "Pause or reschedule anytime",
    ],
    sizes: [
      { size: "500 ml", price: 765, mrp: 825, tag: "Bi-weekly plan" },
      { size: "1 Litre", price: 1620, mrp: 1950, tag: "Bi-weekly plan" },
    ],
  },
  "sub-30-day-month": {
    id: "sub-30-day-month",
    badge: "BEST VALUE",
    title: "30-Day Pure Month Pass",
    durationLabel: "30 Mornings",
    features: [
      "Full month pure morning milk",
      "Priority sunrise doorstep drop",
      "Zero-plastic sterilized glass",
      "Flexible pause & vacation hold",
    ],
    sizes: [
      { size: "500 ml", price: 1500, mrp: 1650, tag: "Monthly plan" },
      { size: "1 Litre", price: 3180, mrp: 3900, tag: "Monthly plan" },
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
  const [selectedSizeIndex, setSelectedSizeIndex] = useState<number>(0);
  const [selectedMilkType, setSelectedMilkType] = useState<"Cow Milk" | "Buffalo Milk">("Buffalo Milk");
  const [selectedDuration, setSelectedDuration] = useState<7 | 15 | 30>(15);
  const [selectedQuantity, setSelectedQuantity] = useState<"500 ml" | "1 L">("500 ml");
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const activePlan = activePlanId ? PLANS_BY_ID[activePlanId] : null;
  const activeSize = activePlan ? activePlan.sizes[selectedSizeIndex] ?? activePlan.sizes[0] : null;

  const openPlanModal = (planId: string, sizeIdx = 0) => {
    setActivePlanId(planId);
    setSelectedSizeIndex(sizeIdx);
  };

  const handleReviewCurrentPlan = (milkOverride?: "Cow Milk" | "Buffalo Milk") => {
    const milk = milkOverride ?? selectedMilkType;
    if (milkOverride) setSelectedMilkType(milkOverride);
    const planId =
      selectedDuration === 7
        ? "sub-7-day-trial"
        : selectedDuration === 30
        ? "sub-30-day-month"
        : "sub-15-day-family";
    const sizeIdx = selectedQuantity === "1 L" ? 1 : 0;
    openPlanModal(planId, sizeIdx);
    void milk;
  };

  const handleAddPlanToBasket = (sourceEl?: HTMLElement | null) => {
    if (!activePlan || !activeSize) return;
    triggerCartFlyAnimation(sourceEl ?? null, "/images/goldie/nandi-bottle-v2.png");
    const milkPrefix = selectedMilkType.toLowerCase().replace(/\s+/g, "-");
    const cartItemId = `${milkPrefix}-${activePlan.id}-${activeSize.size.replace(/\s+/g, "").toLowerCase()}`;
    const itemName = `${selectedMilkType} — ${activePlan.title} (${activeSize.size})`;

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
      <div className="milk-subscriptions">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/milk-subscriptions-background.jpg"
          alt="Nandi Farms milk subscription plans"
          className="subscription-background"
        />

        {/* Main Header */}
        <h1 className="subscription-title">Milk subscriptions</h1>

        <button
          type="button"
          className="manage-subscription"
          onClick={() => handleReviewCurrentPlan()}
        >
          Manage subscription
        </button>

        {/* Cow Milk Card & Interactive Tick */}
        <button
          type="button"
          className={`milk-card-tick cow-card-tick ${selectedMilkType === "Cow Milk" ? "is-selected" : ""}`}
          aria-label="Select Cow Milk"
          aria-pressed={selectedMilkType === "Cow Milk"}
          onClick={() => setSelectedMilkType("Cow Milk")}
        >
          {selectedMilkType === "Cow Milk" ? "✓" : ""}
        </button>
        <h2
          className="cow-title cursor-pointer"
          onClick={() => setSelectedMilkType("Cow Milk")}
        >
          Cow Milk
        </h2>
        <button
          type="button"
          className="cow-plans"
          onClick={() => handleReviewCurrentPlan("Cow Milk")}
        >
          View cow plans
        </button>

        {/* Buffalo Milk Card & Interactive Tick */}
        <button
          type="button"
          className={`milk-card-tick buffalo-card-tick ${selectedMilkType === "Buffalo Milk" ? "is-selected" : ""}`}
          aria-label="Select Buffalo Milk"
          aria-pressed={selectedMilkType === "Buffalo Milk"}
          onClick={() => setSelectedMilkType("Buffalo Milk")}
        >
          {selectedMilkType === "Buffalo Milk" ? "✓" : ""}
        </button>
        <h2
          className="buffalo-title cursor-pointer"
          onClick={() => setSelectedMilkType("Buffalo Milk")}
        >
          Buffalo Milk
        </h2>
        <button
          type="button"
          className="buffalo-plans"
          onClick={() => handleReviewCurrentPlan("Buffalo Milk")}
        >
          View buffalo plans
        </button>

        {/* Cow Bottle Branding */}
        <div className="bottle-brand cow-brand">
          <strong>Nandi</strong>
          <small>– FARMS –</small>
        </div>

        {/* Buffalo Bottle Branding */}
        <div className="bottle-brand buffalo-brand">
          <strong>Nandi</strong>
          <small>– FARMS –</small>
        </div>

        {/* Subscription Configuration */}
        <h2 className="plan-title">{selectedMilkType} plans</h2>

        <span className="example-label">Example configuration</span>

        <span className="plan-summary">
          {selectedMilkType} · {selectedQuantity} · {selectedDuration} days
        </span>

        {/* Duration */}
        <h3 className="duration-label">Duration</h3>

        <button
          type="button"
          className={`duration-seven ${selectedDuration === 7 ? "is-active" : ""}`}
          onClick={() => setSelectedDuration(7)}
        >
          {selectedDuration === 7 && <span className="pill-check" aria-hidden="true">✓</span>}
          <span>7 days</span>
        </button>

        <button
          type="button"
          className={`duration-fifteen ${selectedDuration === 15 ? "is-active" : ""}`}
          onClick={() => setSelectedDuration(15)}
        >
          {selectedDuration === 15 && <span className="pill-check" aria-hidden="true">✓</span>}
          <span>15 days</span>
        </button>

        <button
          type="button"
          className={`duration-thirty ${selectedDuration === 30 ? "is-active" : ""}`}
          onClick={() => setSelectedDuration(30)}
        >
          {selectedDuration === 30 && <span className="pill-check" aria-hidden="true">✓</span>}
          <span>30 days</span>
        </button>

        {/* Quantity */}
        <h3 className="delivery-label">Per delivery</h3>

        <button
          type="button"
          className={`quantity-small ${selectedQuantity === "500 ml" ? "is-active" : ""}`}
          onClick={() => setSelectedQuantity("500 ml")}
        >
          {selectedQuantity === "500 ml" && <span className="pill-check" aria-hidden="true">✓</span>}
          <span>500 ml</span>
        </button>

        <button
          type="button"
          className={`quantity-large ${selectedQuantity === "1 L" ? "is-active" : ""}`}
          onClick={() => setSelectedQuantity("1 L")}
        >
          {selectedQuantity === "1 L" && <span className="pill-check" aria-hidden="true">✓</span>}
          <span>1 L</span>
        </button>

        {/* Review Plan */}
        <button
          type="button"
          className="review-plan"
          onClick={() => handleReviewCurrentPlan()}
        >
          Review plan
        </button>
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
                {selectedMilkType} — {activePlan.title}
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
                onClick={(e) => handleAddPlanToBasket(e.currentTarget)}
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
