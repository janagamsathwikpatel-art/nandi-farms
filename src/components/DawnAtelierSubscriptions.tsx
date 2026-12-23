"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { getListedMilkPlanPrice } from "@/lib/milkSubscriptionPricing";
import MilkSubscriptionTerms from "./MilkSubscriptionTerms";
import "./DawnAtelierSubscriptions.css";

type MilkType = "Cow Milk" | "Buffalo Milk";
type PackSize = "500 ml" | "1 L" | "Custom amount";
type Duration = 7 | 15 | 30;

const BOTTLE_SRC = "/images/subscriptions/dawn-matching-cap-bottle.png";
const DURATIONS: Duration[] = [7, 15, 30];
const PRICES: Record<Exclude<PackSize, "Custom amount">, Record<Duration, { total: number; daily: number }>> = {
  "500 ml": { 7: { total: 630, daily: 90 }, 15: { total: 1290, daily: 86 }, 30: { total: 2490, daily: 83 } },
  "1 L": { 7: { total: 1190, daily: 170 }, 15: { total: 2450, daily: 163 }, 30: { total: 4750, daily: 158 } },
};

interface Props {
  onOpenModal: (days: Duration, milk: MilkType, size: string, total: number, daily: number) => void;
}

const formatPrice = (price: number) => price.toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function DawnAtelierSubscriptions({ onOpenModal }: Props) {
  const [milkType, setMilkType] = useState<MilkType>("Cow Milk");
  const [packSize, setPackSize] = useState<PackSize>("Custom amount");
  const [customLitres, setCustomLitres] = useState(1.5);
  const [selectedDays, setSelectedDays] = useState<Duration>(7);
  const [arrivedDays, setArrivedDays] = useState<Duration | null>(null);
  const [flyingDays, setFlyingDays] = useState<Duration | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [isOpening, setIsOpening] = useState(true);
  const bottleRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const planRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const animationRef = useRef<Animation | null>(null);
  const flightElementRef = useRef<HTMLImageElement | null>(null);
  const flightIdRef = useRef(0);

  const getPrice = (days: Duration) => {
    const litres = packSize === "500 ml" ? 0.5 : packSize === "1 L" ? 1 : customLitres;
    const listedTotal = getListedMilkPlanPrice(milkType, litres, days);
    if (listedTotal !== null) return { total: listedTotal, daily: listedTotal / days };
    if (packSize !== "Custom amount") return PRICES[packSize][days];
    const total = Math.round(PRICES["1 L"][days].total * customLitres);
    return { total, daily: total / days };
  };
  const selectedSize = packSize === "Custom amount" ? `${customLitres} L` : packSize;

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpening(false), window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 4800);
    return () => {
      window.clearTimeout(timer);
      animationRef.current?.cancel();
      flightElementRef.current?.remove();
    };
  }, []);

  const selectPlan = (days: Duration, onComplete?: () => void) => {
    setSelectedDays(days);
    if (isOpening) return;
    const from = bottleRefs.current[days]?.getBoundingClientRect();
    const compact = window.innerWidth <= 760;
    const to = planRefs.current[days]?.getBoundingClientRect();
    const flightId = ++flightIdRef.current;
    animationRef.current?.cancel();
    flightElementRef.current?.remove();
    flightElementRef.current = null;

    if (!from || !to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFlyingDays(null);
      setArrivedDays(days);
      onComplete?.();
      return;
    }

    setArrivedDays(null);
    setFlyingDays(days);
    const image = document.createElement("img");
    image.src = BOTTLE_SRC;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.className = "dawn-flight-bottle";
    image.style.left = `${from.left}px`;
    image.style.top = `${from.top}px`;
    image.style.width = `${from.width}px`;
    image.style.height = `${from.height}px`;
    document.body.appendChild(image);
    flightElementRef.current = image;

    const ratio = from.height / from.width;
    const targetWidth = Math.min(compact ? 26 : 38, to.width * 0.26, (to.height * 0.78) / ratio);
    const targetHeight = targetWidth * (from.height / from.width);
    const dx = to.right - targetWidth - 6 - from.left;
    const dy = to.bottom - targetHeight - 5 - from.top;
    const scale = targetWidth / from.width;
    const motion = image.animate(
      [
        { transform: "translate(0, 0) scale(1) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx * 0.48}px, ${dy * 0.35 - 46}px) scale(${Math.max(scale, 0.76)}) rotate(-5deg)`, opacity: 1, offset: 0.52 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(0deg)`, opacity: 1 },
      ],
      { duration: 850, easing: "cubic-bezier(.22,.8,.22,1)", fill: "forwards" },
    );
    animationRef.current = motion;
    const finish = () => {
      image.remove();
      if (flightElementRef.current === image) flightElementRef.current = null;
      if (flightId === flightIdRef.current) {
        setFlyingDays(null);
        setArrivedDays(days);
        onComplete?.();
      }
    };
    motion.onfinish = finish;
    motion.oncancel = () => image.remove();
  };

  const startSubscription = () => {
    if (isStarting || isOpening) return;
    setIsStarting(true);
    selectPlan(selectedDays, () => {
      setIsStarting(false);
      const price = getPrice(selectedDays);
      onOpenModal(selectedDays, milkType, selectedSize, price.total, price.daily);
    });
  };

  return (
    <section className="dawn-subscriptions" aria-labelledby="dawn-subscriptions-title">
      <div className="dawn-subscriptions__scene">
        <div className="dawn-subscriptions__intro">
          <span className="dawn-subscriptions__eyebrow">NANDI FARMS · MILK SUBSCRIPTIONS</span>
          <h1 id="dawn-subscriptions-title">Farm-fresh milk,<br /><em>on your schedule.</em></h1>
          <p>Choose your milk and plan. We’ll bring fresh mornings to your doorstep.</p>
        </div>

        <div className={`dawn-subscriptions__crate ${flyingDays !== null || arrivedDays !== null ? `has-away-${flyingDays ?? arrivedDays}` : ""}`} aria-hidden="true">
          <div className="dawn-subscriptions__opening-frame dawn-subscriptions__opening-frame--closed" />
          <div className="dawn-subscriptions__opening-frame dawn-subscriptions__opening-frame--half" />
          <div className="dawn-subscriptions__empty-slot dawn-subscriptions__empty-slot--7" />
          <div className="dawn-subscriptions__empty-slot dawn-subscriptions__empty-slot--15" />
          <div className="dawn-subscriptions__empty-slot dawn-subscriptions__empty-slot--30" />
          {DURATIONS.map((days) => (
            <div
              key={days}
              ref={(node) => { bottleRefs.current[days] = node; }}
              className={`dawn-subscriptions__bottle dawn-subscriptions__bottle--${days} ${arrivedDays === days || flyingDays === days ? "is-away" : ""}`}
            >
              <Image src={BOTTLE_SRC} alt="" fill sizes="(max-width: 700px) 64px, 110px" />
            </div>
          ))}
        </div>

        <div className="dawn-subscriptions__panel">
          <div className="dawn-subscriptions__panel-top"><span>MAKE IT YOUR MORNING</span><span>01 / 03</span></div>
          <fieldset className="dawn-subscriptions__field">
            <legend>Which milk would you like?</legend>
            <div className="dawn-subscriptions__milk-choices">
              {(["Cow Milk", "Buffalo Milk"] as MilkType[]).map((type) => (
                <button key={type} type="button" aria-pressed={milkType === type} onClick={() => setMilkType(type)}>
                  <span className="dawn-subscriptions__animal"><Image src={type === "Cow Milk" ? "/images/subscriptions/cow-choice.png" : "/images/subscriptions/buffalo-choice.png"} alt="" fill sizes="80px" /></span>
                  <span className="dawn-subscriptions__milk-copy"><strong>{type === "Cow Milk" ? "Cow milk" : "Buffalo milk"}</strong><small>{type === "Cow Milk" ? "ఆవు పాలు · from a cow" : "గేదె పాలు · from a buffalo"}</small></span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="dawn-subscriptions__field">
            <legend>How much milk each day?</legend>
            <div className="dawn-subscriptions__size-choices">
              {(["500 ml", "1 L", "Custom amount"] as PackSize[]).map((size) => (
                <button key={size} type="button" aria-pressed={packSize === size} onClick={() => setPackSize(size)}>{size}</button>
              ))}
            </div>
            {packSize === "Custom amount" && <div className="dawn-subscriptions__custom-row">
              <span>Choose the amount you need</span>
              <div className="dawn-subscriptions__stepper" aria-label="Custom milk quantity">
                <button type="button" aria-label="Decrease by half a litre" disabled={customLitres <= 1.5} onClick={() => setCustomLitres((litres) => Math.max(1.5, litres - 0.5))}>−</button>
                <output aria-live="polite">{customLitres} L</output>
                <button type="button" aria-label="Increase by half a litre" disabled={customLitres >= 5} onClick={() => setCustomLitres((litres) => Math.min(5, litres + 0.5))}>+</button>
              </div>
            </div>}
          </fieldset>
          <fieldset className="dawn-subscriptions__field">
            <legend>Choose your plan</legend>
            <div className="dawn-subscriptions__plans">
              {DURATIONS.map((days) => (
                <button
                  key={days}
                  ref={(node) => { planRefs.current[days] = node; }}
                  type="button"
                  aria-pressed={selectedDays === days}
                  onClick={() => { if (!isStarting) selectPlan(days); }}
                  className={selectedDays === days ? "is-selected" : ""}
                >
                  <strong>{days}</strong><span>days</span>
                  <b>₹{formatPrice(getPrice(days).total)}</b>
                  <small>₹{formatPrice(getPrice(days).daily)}/day</small>
                  {arrivedDays === days && <img className="dawn-subscriptions__arrived" src={BOTTLE_SRC} alt="" aria-hidden="true" />}
                </button>
              ))}
            </div>
            {packSize === "Custom amount" && <p className="dawn-subscriptions__rate-note">{milkType === "Buffalo Milk" && (customLitres === 1.5 || customLitres === 2) ? `Listed plan prices for ${customLitres} L.` : `Prices for ${customLitres} L, calculated from the current 1 L plans.`}</p>}
          </fieldset>
          <button className="dawn-subscriptions__start" type="button" onClick={startSubscription} disabled={isStarting || isOpening}>
            {isOpening ? "Opening your crate…" : isStarting ? "Preparing your plan" : "Start subscription"} <span aria-hidden="true">→</span>
          </button>
          <p className="dawn-subscriptions__footnote">Fresh milk on your chosen plan. Delivery details are confirmed before the first order.</p>
          <MilkSubscriptionTerms className="dawn-subscriptions__terms" />
        </div>
      </div>
    </section>
  );
}
