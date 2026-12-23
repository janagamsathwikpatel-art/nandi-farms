"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { X } from "lucide-react";
import { triggerCartFlyAnimation } from "@/lib/cartFlyAnimation";
import { readBasket, writeBasket } from "@/lib/basket";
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
  const router = useRouter();
  const [activePlanId, setActivePlanId] = useState<string | null>(null);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState<number>(0);
  const [selectedMilkType, setSelectedMilkType] = useState<"Cow Milk" | "Buffalo Milk">("Buffalo Milk");
  const [selectedDuration, setSelectedDuration] = useState<7 | 15 | 30>(15);
  const [selectedQuantity, setSelectedQuantity] = useState<"500 ml" | "1 L" | "Custom amount">("Custom amount");
  const [customLiters, setCustomLiters] = useState<number>(1.5);
  const [addedToast, setAddedToast] = useState<string | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);

  const activePlan = activePlanId ? PLANS_BY_ID[activePlanId] : null;
  const activeSize = activePlan ? activePlan.sizes[selectedSizeIndex] ?? activePlan.sizes[0] : null;

  const getPriceFor = (days: 7 | 15 | 30) => {
    const planId =
      days === 7 ? "sub-7-day-trial" : days === 30 ? "sub-30-day-month" : "sub-15-day-family";
    const plan = PLANS_BY_ID[planId];
    if (selectedQuantity === "500 ml") {
      const total = plan.sizes[0].price;
      return { total, daily: Math.round((total / days) * 100) / 100 };
    }
    const base1L = plan.sizes[1].price;
    const multiplier = selectedQuantity === "Custom amount" ? customLiters : 1;
    const total = Math.round(base1L * multiplier);
    return { total, daily: Math.round((total / days) * 100) / 100 };
  };

  const selectedLabel =
    selectedQuantity === "Custom amount" ? `${customLiters} L` : selectedQuantity;
  const currentPrices = getPriceFor(selectedDuration);

  const openPlanModal = (planId: string, sizeIdx = 0) => {
    setActivePlanId(planId);
    setSelectedSizeIndex(sizeIdx);
  };

  const handleReviewCurrentPlan = (milkOverride?: "Cow Milk" | "Buffalo Milk") => {
    if (milkOverride) setSelectedMilkType(milkOverride);
    setReviewOpen(true);
    window.setTimeout(() => document.getElementById("milk-plan-review")?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 0);
  };

  const handleStartConfiguredPlan = (sourceEl?: HTMLElement | null) => {
    triggerCartFlyAnimation(sourceEl ?? null, "/images/goldie/nandi-bottle-v2.png");
    const planId =
      selectedDuration === 7
        ? "sub-7-day-trial"
        : selectedDuration === 30
        ? "sub-30-day-month"
        : "sub-15-day-family";
    const plan = PLANS_BY_ID[planId];
    const milkPrefix = selectedMilkType.toLowerCase().replace(/\s+/g, "-");
    const sizeSlug = selectedLabel.replace(/\s+/g, "").toLowerCase();
    const cartItemId = `${milkPrefix}-${plan.id}-${sizeSlug}`;
    const itemName = `${selectedMilkType} — ${plan.title} (${selectedLabel})`;

    try {
      const items = readBasket();
      const idx = items.findIndex((it) => it.product.id === cartItemId);
      if (idx >= 0) {
        items[idx].quantity += 1;
      } else {
        items.push({
          product: {
            id: cartItemId,
            name: itemName,
            category: "Milk subscriptions",
            farmer: "Nandi Farms",
            price: currentPrices.total,
            unit: selectedLabel,
            image: "/images/goldie/nandi-bottle-v2.png",
          },
          quantity: 1,
        });
      }
      writeBasket(items);
    } catch {
      // ignore storage errors
    }

    setAddedToast(`${itemName} added to basket!`);
    setTimeout(() => setAddedToast(null), 2200);
    router.push("/checkout");
  };

  const handleAddPlanToBasket = (sourceEl?: HTMLElement | null) => {
    if (!activePlan || !activeSize) return;
    triggerCartFlyAnimation(sourceEl ?? null, "/images/goldie/nandi-bottle-v2.png");
    const milkPrefix = selectedMilkType.toLowerCase().replace(/\s+/g, "-");
    const cartItemId = `${milkPrefix}-${activePlan.id}-${activeSize.size.replace(/\s+/g, "").toLowerCase()}`;
    const itemName = `${selectedMilkType} — ${activePlan.title} (${activeSize.size})`;

    try {
      const items = readBasket();
      const idx = items.findIndex((it) => it.product.id === cartItemId);
      if (idx >= 0) {
        items[idx].quantity += 1;
      } else {
        items.push({
          product: {
            id: cartItemId,
            name: itemName,
            category: "Milk subscriptions",
            farmer: "Nandi Farms",
            price: activeSize.price,
            unit: activeSize.size,
            image: "/images/goldie/nandi-bottle-v2.png",
          },
          quantity: 1,
        });
      }
      writeBasket(items);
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
          src="/images/milk-subscriptions-background.jpg?v=2"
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

        {/* Full-card clickable overlays so clicking anywhere on Cow or Buffalo card moves the tick & updates plans */}
        <button
          type="button"
          className="milk-card-hitbox cow-card-hitbox"
          aria-label="Select Cow Milk"
          onClick={() => setSelectedMilkType("Cow Milk")}
        />
        <button
          type="button"
          className="milk-card-hitbox buffalo-card-hitbox"
          aria-label="Select Buffalo Milk"
          onClick={() => setSelectedMilkType("Buffalo Milk")}
        />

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
      </div>

      <div className="nf-plan-configurator" aria-label="Milk Subscription Plan">
        <div className="nf-plan-configurator__head">
          <div>
            <span className="nf-plan-eyebrow">{selectedMilkType.toUpperCase()} · DAILY PLAN</span>
            <h2>{selectedMilkType} plans</h2>
            <p>Pure farm-fresh morning delivery in sterilized glass.</p>
          </div>
          <div className="nf-plan-configurator__summary" aria-live="polite">
            <strong>{selectedMilkType} · {selectedLabel} · {selectedDuration} days</strong>
            <span>₹{currentPrices.total.toLocaleString("en-IN")} total · ₹{currentPrices.daily.toLocaleString("en-IN", { maximumFractionDigits: 2 })}/day</span>
          </div>
        </div>

        <div className="nf-plan-configurator__controls">
          <fieldset className="nf-plan-duration-tabs">
            <legend>Duration</legend>
            <div className="nf-plan-pill-row">
              {([7, 15, 30] as const).map((days) => <button key={days} type="button" aria-pressed={selectedDuration === days} className={`nf-plan-pill ${selectedDuration === days ? "is-active" : ""}`} onClick={() => setSelectedDuration(days)}>{selectedDuration === days && <span aria-hidden="true" className="nf-plan-check">✓</span>}{days} days</button>)}
            </div>
          </fieldset>
          <fieldset className="nf-plan-delivery-tabs">
            <legend>Per delivery</legend>
            <div className="nf-plan-pill-row">
              {(["500 ml", "1 L", "Custom amount"] as const).map((opt) => <button key={opt} type="button" aria-pressed={selectedQuantity === opt} className={`nf-plan-pill ${selectedQuantity === opt ? "is-active" : ""}`} onClick={() => setSelectedQuantity(opt)}>{selectedQuantity === opt && <span aria-hidden="true" className="nf-plan-check">✓</span>}{opt}</button>)}
            </div>
          </fieldset>
          {selectedQuantity === "Custom amount" && <div className="nf-plan-custom-row"><span>Choose the amount you need</span><div className="nf-plan-custom-stepper"><button type="button" aria-label="Decrease custom milk litres" disabled={customLiters <= 1.5} onClick={() => setCustomLiters((v) => Math.max(1.5, v - 0.5))}>−</button><strong aria-live="polite">{customLiters} L</strong><button type="button" aria-label="Increase custom milk litres" disabled={customLiters >= 10} onClick={() => setCustomLiters((v) => Math.min(10, v + 0.5))}>+</button></div></div>}
        </div>

        <div className="nf-plan-configurator__bottom">
          <div className="nf-plan-prices"><h3>Choose your plan</h3><div className="nf-plan-duration-grid">{([7, 15, 30] as const).map((days) => { const price = getPriceFor(days); return <button key={days} type="button" aria-pressed={selectedDuration === days} className={selectedDuration === days ? "is-selected" : ""} onClick={() => setSelectedDuration(days)}><strong>{days} DAYS</strong><b>₹{price.total.toLocaleString("en-IN")}</b><small>₹{price.daily.toLocaleString("en-IN", { maximumFractionDigits: 2 })}/day</small></button>; })}</div>{selectedQuantity === "Custom amount" && <p className="nf-plan-scale-note">Prices for {customLiters} L, scaled from the current 1 L plans.</p>}</div>
          <div className="nf-plan-actions"><button type="button" className="nf-plan-review-btn" onClick={() => handleReviewCurrentPlan()}>Review plan</button><button type="button" className="nf-plan-checkout-btn" onClick={(e) => handleStartConfiguredPlan(e.currentTarget)}>Checkout <span aria-hidden="true">→</span></button></div>
        </div>
        {reviewOpen && <div id="milk-plan-review" className="nf-plan-review" role="status"><div><span>YOUR SELECTED PLAN</span><strong>{selectedMilkType} · {selectedLabel} · {selectedDuration} days</strong><p>₹{currentPrices.total.toLocaleString("en-IN")} total · ₹{currentPrices.daily.toLocaleString("en-IN", { maximumFractionDigits: 2 })} per day</p></div><button type="button" onClick={(e) => handleStartConfiguredPlan(e.currentTarget)}>Continue to checkout →</button></div>}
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
