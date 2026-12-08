"use client";

import { useState } from "react";
import Image from "next/image";
import "./MilkSubscriptionPlans.css";

interface PlanItem {
  id: string;
  titleTop: string;
  titleSub: string;
  badge?: string;
  price: number;
  priceLabel: string;
  features: string[];
  variant: "trial" | "family" | "month";
}

const SUBSCRIPTION_PLANS: PlanItem[] = [
  {
    id: "sub-7-day-trial",
    titleTop: "7-Day",
    titleSub: "Trial Pass",
    price: 630,
    priceLabel: "₹630 / 7 Days",
    features: ["500ml Daily", "A2 Morning", "Chilled Glass"],
    variant: "trial",
  },
  {
    id: "sub-15-day-family",
    titleTop: "15-Day",
    titleSub: "Family Pass",
    badge: "MOST POPULAR",
    price: 1290,
    priceLabel: "₹1,290 / 15 Days",
    features: ["2 x 500ml Daily", "Priority 6 AM Drop", "Zero-Plastic Glass"],
    variant: "family",
  },
  {
    id: "sub-30-day-month",
    titleTop: "30-Day",
    titleSub: "Pure Month Pass",
    price: 2490,
    priceLabel: "₹2,490 / 30 Days",
    features: ["Monthly Priority", "Pause Anytime", "Best Value"],
    variant: "month",
  },
];

export default function MilkSubscriptionPlans() {
  const [addedPlanId, setAddedPlanId] = useState<string | null>(null);

  const handleSelectPlan = (plan: PlanItem) => {
    try {
      const existing = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
      const items = Array.isArray(existing) ? existing : [];
      const idx = items.findIndex((it: { id?: string }) => it.id === plan.id);
      if (idx >= 0) {
        items[idx].quantity = (Number(items[idx].quantity) || 0) + 1;
      } else {
        items.push({
          id: plan.id,
          name: `Nandi Farms ${plan.titleTop} ${plan.titleSub}`,
          price: plan.price,
          quantity: 1,
          image: "/images/goldie/nandi-bottle-v2.png",
        });
      }
      localStorage.setItem("nandi_cart_items", JSON.stringify(items));
      window.dispatchEvent(new Event("nandi_cart_updated"));
    } catch {
      // ignore storage errors in restricted browsing modes
    }
    setAddedPlanId(plan.id);
    setTimeout(() => setAddedPlanId((cur) => (cur === plan.id ? null : cur)), 1400);
  };

  return (
    <section
      id="milk-subscriptions"
      className="nf-sub-section"
      aria-labelledby="nf-sub-heading"
    >
      <div className="nf-sub-inner">
        <header className="nf-sub-header">
          <h2 id="nf-sub-heading" className="nf-sub-title">
            Nandi Farms Milk Subscription Plans
          </h2>
          <p className="nf-sub-subtitle">
            Pure A2 Desi Cow Milk &bull; Delivered Chilled in Glass
          </p>
        </header>

        <div className="nf-sub-grid">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isAdded = addedPlanId === plan.id;
            return (
              <article
                key={plan.id}
                className={`nf-pass-card nf-pass-card--${plan.variant}`}
              >
                <span className="nf-pass-cord" aria-hidden="true" />
                <span className="nf-pass-grommet" aria-hidden="true" />

                <div className="nf-pass-inner-border">
                  {plan.badge && (
                    <span className="nf-pass-popular-pill">{plan.badge}</span>
                  )}

                  <h3 className="nf-pass-heading">
                    <span className="nf-pass-days">{plan.titleTop}</span>
                    <span className="nf-pass-name">{plan.titleSub}</span>
                  </h3>

                  {plan.variant === "trial" && (
                    <div className="nf-pass-trial-body">
                      <div className="nf-pass-bottle-single">
                        <Image
                          src="/images/goldie/nandi-bottle-v2.png"
                          alt="Nandi Farms 7-Day Trial Pass Milk Bottle"
                          width={120}
                          height={220}
                          className="nf-pass-bottle-img"
                        />
                      </div>
                      <div className="nf-pass-trial-details">
                        <p className="nf-pass-price">{plan.priceLabel}</p>
                        <ul className="nf-pass-bullets">
                          {plan.features.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {plan.variant === "family" && (
                    <div className="nf-pass-family-stage">
                      <div className="nf-pass-family-bottles">
                        <Image
                          src="/images/goldie/nandi-bottle-v2.png"
                          alt="Nandi Farms Family Pass Left Bottle"
                          width={118}
                          height={216}
                          className="nf-pass-bottle-img nf-pass-bottle-tilt-left"
                        />
                        <Image
                          src="/images/goldie/nandi-bottle-v2.png"
                          alt="Nandi Farms Family Pass Right Bottle"
                          width={118}
                          height={216}
                          className="nf-pass-bottle-img nf-pass-bottle-tilt-right"
                        />
                      </div>
                      <p className="nf-pass-family-price">{plan.priceLabel}</p>
                    </div>
                  )}

                  {plan.variant === "month" && (
                    <div className="nf-pass-month-stage">
                      <Image
                        src="/images/goldie/nandi-bottle-v2.png"
                        alt="Nandi Farms 30-Day Pure Month Pass Bottle"
                        width={124}
                        height={224}
                        className="nf-pass-bottle-img"
                      />
                      <p className="nf-pass-month-price">{plan.priceLabel}</p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan)}
                    className="nf-pass-cta"
                  >
                    {isAdded ? "Added to Basket!" : "Choose Plan"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
