"use client";

import React, { useState } from "react";
import Image from "next/image";
import "./MilkSubscriptionBanner.css";

export type MilkTypeOption = "Cow Milk" | "Buffalo Milk";
export type PackSizeOption = "500 ml" | "1 L";

interface MilkSubscriptionBannerProps {
  onOpenModal?: (planDays?: number, milkType?: MilkTypeOption, packSize?: PackSizeOption) => void;
}

export interface SubscriptionPlan {
  days: number;
  label: string;
  totalPrice: number;
  perDayPrice: number;
  popular?: boolean;
}

const PLANS_BY_SIZE: Record<PackSizeOption, SubscriptionPlan[]> = {
  "500 ml": [
    { days: 7, label: "7 DAYS", totalPrice: 630, perDayPrice: 90 },
    { days: 15, label: "15 DAYS", totalPrice: 1290, perDayPrice: 86 },
    { days: 30, label: "30 DAYS", totalPrice: 2490, perDayPrice: 83, popular: true },
  ],
  "1 L": [
    { days: 7, label: "7 DAYS", totalPrice: 1190, perDayPrice: 170 },
    { days: 15, label: "15 DAYS", totalPrice: 2450, perDayPrice: 163 },
    { days: 30, label: "30 DAYS", totalPrice: 4750, perDayPrice: 158, popular: true },
  ],
};

export default function MilkSubscriptionBanner({ onOpenModal }: MilkSubscriptionBannerProps) {
  const [selectedPlan, setSelectedPlan] = useState<number>(7);
  const [milkType, setMilkType] = useState<MilkTypeOption>("Cow Milk");
  const [packSize, setPackSize] = useState<PackSizeOption>("1 L");

  const activePlans = PLANS_BY_SIZE[packSize];

  const handleSelectPlan = (days: number) => {
    setSelectedPlan(days);
  };

  const handleStartSubscription = () => {
    if (onOpenModal) {
      onOpenModal(selectedPlan, milkType, packSize);
    }
  };

  return (
    <div className="milk-plans-wrapper">
      <div className="milk-plans-container">
        
        {/* ======================================================== */}
        {/* LEFT COLUMN: Editorial Photographic Plate                */}
        {/* ======================================================== */}
        <div className="milk-plans-image-col">
          <div className="milk-plans-card">
            <Image
              src="/images/milk-subscription-crate.png"
              alt="Three milk bottles in a wooden farm crate, labelled for 7, 15 and 30 day plans"
              width={1254}
              height={1254}
              className="milk-plans-plate-img"
            />
            <span className="milk-plans-crate-tag">
              {packSize} • Cow &amp; Buffalo
            </span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* RIGHT COLUMN: Milk Plans Selector & Pricing              */}
        {/* ======================================================== */}
        <section className="milk-plans" id="milk-plans" aria-label="Milk Subscriptions">
          <p className="eyebrow">MILK SUBSCRIPTIONS</p>
          <h1>
            Fresh milk,
            <br />
            every morning.
          </h1>
          <p className="description">
            Pure milk from trusted farms, delivered to your doorstep in Hyderabad.
          </p>

          {/* Milk Type Toggle: Cow Milk Plans vs Buffalo Milk Plans */}
          <div className="milk-type-toggle" role="tablist" aria-label="Milk Type">
            <button
              type="button"
              role="tab"
              aria-selected={milkType === "Cow Milk"}
              className={`milk-type-btn ${milkType === "Cow Milk" ? "active" : ""}`}
              onClick={() => setMilkType("Cow Milk")}
            >
              Cow Milk Plans (A2)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={milkType === "Buffalo Milk"}
              className={`milk-type-btn ${milkType === "Buffalo Milk" ? "active" : ""}`}
              onClick={() => setMilkType("Buffalo Milk")}
            >
              Buffalo Milk Plans (Rich)
            </button>
          </div>

          {/* Pack Size Toggle: 500 ml vs 1 L */}
          <div className="pack-size-row">
            <span className="pack-size-label">PACK SIZE:</span>
            <div className="pack-size-pills" role="group" aria-label="Pack Size">
              {(["500 ml", "1 L"] as PackSizeOption[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={packSize === size}
                  className={`pack-size-pill ${packSize === size ? "active" : ""}`}
                  onClick={() => setPackSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <span className="pack-size-hint">
              Showing {packSize} prices ({milkType})
            </span>
          </div>

          <div className="plans" id="plans" role="radiogroup">
            {activePlans.map((plan) => {
              const isSelected = selectedPlan === plan.days;
              return (
                <button
                  key={plan.days}
                  type="button"
                  data-plan={plan.label}
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectPlan(plan.days)}
                  className={`plan ${isSelected ? "selected" : ""} ${plan.popular ? "popular" : ""}`}
                >
                  {plan.popular && <span className="popular-label">MOST POPULAR</span>}
                  <span className="check">{isSelected ? "✓" : ""}</span>
                  <strong>{plan.label}</strong>
                  <span className="price">₹{plan.totalPrice.toLocaleString("en-IN")}</span>
                  <span className="per-day">₹{plan.perDayPrice} per day</span>
                </button>
              );
            })}
          </div>

          <div className="milk-plans-cta-row">
            <button
              type="button"
              className="start-button"
              onClick={handleStartSubscription}
              aria-label={`Start ${selectedPlan} days ${milkType} ${packSize} subscription`}
            >
              Start milk subscription <span>→</span>
            </button>
            <span className="alt-size-note">
              {packSize === "1 L"
                ? "500 ml: ₹630 / ₹1,290 / ₹2,490"
                : "1 L: ₹1,190 / ₹2,450 / ₹4,750"}
            </span>
          </div>
        </section>

      </div>
    </div>
  );
}
