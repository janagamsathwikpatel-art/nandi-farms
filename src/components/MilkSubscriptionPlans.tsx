"use client";

import { useState } from "react";
import Image from "next/image";
import "./MilkSubscriptionPlans.css";

interface SubscriptionPlan {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  badge?: string;
  features: string[];
  variant: "trial" | "family" | "month";
}

const PLANS: SubscriptionPlan[] = [
  {
    id: "sub-7day-trial",
    title: "7-Day",
    subtitle: "Trial Pass",
    price: 630,
    features: ["500ml Daily", "A2 Morning", "Chilled Glass"],
    variant: "trial",
  },
  {
    id: "sub-15day-family",
    title: "15-Day",
    subtitle: "Family Pass",
    price: 1275,
    badge: "MOST POPULAR",
    features: ["1 Litre Daily", "Dawn Milking", "Zero-Plastic Drop"],
    variant: "family",
  },
  {
    id: "sub-30day-month",
    title: "30-Day",
    subtitle: "Pure Month Pass",
    price: 2400,
    features: ["500ml / 1L Choice", "Priority 7 AM", "Flexible Pause"],
    variant: "month",
  },
];

export default function MilkSubscriptionPlans() {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleSelectPlan = (plan: SubscriptionPlan) => {
    try {
      const existing = JSON.parse(localStorage.getItem("nandi_cart_items") || "[]");
      const items = Array.isArray(existing) ? existing : [];
      const idx = items.findIndex((it: { id?: string }) => it.id === plan.id);
      if (idx >= 0) {
        items[idx].quantity = (Number(items[idx].quantity) || 0) + 1;
      } else {
        items.push({
          id: plan.id,
          name: `${plan.title} ${plan.subtitle}`,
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
    setAddedId(plan.id);
    setTimeout(() => setAddedId(null), 1300);
  };

  return (
    <section
      id="milk-subscriptions"
      className="sub-plans-section"
      aria-labelledby="sub-plans-heading"
    >
      {/* Pastoral Left & Right Pencil Sketches */}
      <img
        src="/images/subscriptions/left-farm-sketch.png"
        alt=""
        aria-hidden="true"
        className="sub-sketch sub-sketch-left"
      />
      <img
        src="/images/subscriptions/right-farm-sketch.png"
        alt=""
        aria-hidden="true"
        className="sub-sketch sub-sketch-right"
      />

      <div className="sub-plans-inner">
        <header className="sub-plans-header">
          <h2 id="sub-plans-heading" className="sub-plans-title">
            Nandi Farms Milk Subscription Plans
          </h2>
          <p className="sub-plans-subtitle">
            Pure A2 Desi Cow Milk &bull; Delivered Chilled in Glass
          </p>
        </header>

        <div className="sub-plans-grid">
          {PLANS.map((plan) => {
            const isAdded = addedId === plan.id;

            if (plan.variant === "trial") {
              return (
                <article key={plan.id} className="sub-tag sub-tag-trial">
                  <span className="sub-tag-cord" aria-hidden="true" />
                  <span className="sub-tag-eyelet" aria-hidden="true" />
                  <div className="sub-tag-frame">
                    <h3 className="sub-tag-heading">{plan.title}</h3>
                    <p className="sub-tag-sub">{plan.subtitle}</p>

                    <div className="sub-trial-box">
                      <div className="sub-trial-bottle-wrap">
                        <Image
                          src="/images/goldie/nandi-bottle-v2.png"
                          alt="Nandi Farms A2 glass milk bottle"
                          width={110}
                          height={175}
                          className="sub-bottle-img"
                        />
                      </div>
                      <div className="sub-trial-details">
                        <div className="sub-trial-price">₹{plan.price}</div>
                        <ul className="sub-trial-list">
                          {plan.features.map((f) => (
                            <li key={f}>&bull; {f}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan)}
                      className="sub-plan-btn sub-plan-btn-dark"
                    >
                      {isAdded ? "Added to Basket!" : "Choose 7-Day Pass"}
                    </button>
                  </div>
                </article>
              );
            }

            if (plan.variant === "family") {
              return (
                <article key={plan.id} className="sub-tag sub-tag-family">
                  <span className="sub-tag-cord" aria-hidden="true" />
                  <span className="sub-tag-eyelet" aria-hidden="true" />
                  <div className="sub-tag-frame">
                    {plan.badge && <span className="sub-popular-pill">{plan.badge}</span>}
                    <h3 className="sub-tag-heading sub-tag-heading-gold">{plan.title}</h3>
                    <p className="sub-tag-sub sub-tag-sub-gold">{plan.subtitle}</p>

                    <div className="sub-family-bottles">
                      <Image
                        src="/images/goldie/nandi-bottle-v2.png"
                        alt="Nandi Farms family pack milk bottle"
                        width={112}
                        height={178}
                        className="sub-family-bottle sub-family-bottle-left"
                      />
                      <Image
                        src="/images/goldie/nandi-bottle-v2.png"
                        alt="Nandi Farms family pack milk bottle"
                        width={112}
                        height={178}
                        className="sub-family-bottle sub-family-bottle-right"
                      />
                      <img
                        src="/images/subscriptions/card2-splash.png"
                        alt=""
                        aria-hidden="true"
                        className="sub-family-splash"
                      />
                    </div>

                    <p className="sub-family-price">₹{plan.price} &bull; 1L Daily</p>

                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan)}
                      className="sub-plan-btn sub-plan-btn-gold"
                    >
                      {isAdded ? "Added to Basket!" : "Choose 15-Day Pass"}
                    </button>
                  </div>
                </article>
              );
            }

            return (
              <article key={plan.id} className="sub-tag sub-tag-month">
                <span className="sub-tag-cord" aria-hidden="true" />
                <span className="sub-tag-eyelet" aria-hidden="true" />
                <div className="sub-tag-frame">
                  <h3 className="sub-tag-heading sub-tag-heading-dark">{plan.title}</h3>
                  <p className="sub-tag-sub sub-tag-sub-dark">{plan.subtitle}</p>

                  <div className="sub-month-bottle-wrap">
                    <Image
                      src="/images/goldie/nandi-bottle-v2.png"
                      alt="Nandi Farms monthly subscription milk bottle"
                      width={114}
                      height={180}
                      className="sub-bottle-img"
                    />
                  </div>

                  <p className="sub-month-price">₹{plan.price} / Month</p>

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan)}
                    className="sub-plan-btn sub-plan-btn-dark"
                  >
                    {isAdded ? "Added to Basket!" : "Choose 30-Day Pass"}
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
