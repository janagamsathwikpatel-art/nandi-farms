"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./DawnAtelierSubscriptions.css";

type MilkType = "Cow Milk" | "Buffalo Milk";
type PackSize = "500 ml" | "1 L";
type Duration = 7 | 15 | 30;

const BOTTLE_SRC = "/images/subscriptions/dawn-real-bottle.png";
const DURATIONS: Duration[] = [7, 15, 30];
const PRICES: Record<PackSize, Record<Duration, { total: number; daily: number }>> = {
  "500 ml": { 7: { total: 630, daily: 90 }, 15: { total: 1290, daily: 86 }, 30: { total: 2490, daily: 83 } },
  "1 L": { 7: { total: 1190, daily: 170 }, 15: { total: 2450, daily: 163 }, 30: { total: 4750, daily: 158 } },
};

interface Props {
  onOpenModal: (days: Duration, milk: MilkType, size: PackSize, total: number, daily: number) => void;
}

export default function DawnAtelierSubscriptions({ onOpenModal }: Props) {
  const [milkType, setMilkType] = useState<MilkType>("Cow Milk");
  const [packSize, setPackSize] = useState<PackSize>("1 L");
  const [selectedDays, setSelectedDays] = useState<Duration>(7);
  const [arrivedDays, setArrivedDays] = useState<Duration | null>(null);
  const [flyingDays, setFlyingDays] = useState<Duration | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const bottleRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const planRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const arrivalRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<Animation | null>(null);
  const flightElementRef = useRef<HTMLImageElement | null>(null);
  const flightIdRef = useRef(0);

  useEffect(() => () => {
    animationRef.current?.cancel();
    flightElementRef.current?.remove();
  }, []);

  const selectPlan = (days: Duration, onComplete?: () => void) => {
    setSelectedDays(days);
    const from = bottleRefs.current[days]?.getBoundingClientRect();
    const compact = window.innerWidth <= 760;
    const to = (compact ? planRefs.current[days] : arrivalRef.current)?.getBoundingClientRect();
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

    const targetWidth = compact ? Math.min(46, to.width * 0.32) : Math.min(82, to.width);
    const targetHeight = targetWidth * (from.height / from.width);
    const dx = (compact ? to.right - targetWidth - 10 : to.left) - from.left;
    const dy = to.top + (to.height - targetHeight) / 2 - from.top;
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
    if (isStarting) return;
    setIsStarting(true);
    selectPlan(selectedDays, () => {
      setIsStarting(false);
      onOpenModal(selectedDays, milkType, packSize, PRICES[packSize][selectedDays].total, PRICES[packSize][selectedDays].daily);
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
          <div className="dawn-subscriptions__opening-frames" />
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
          <div ref={arrivalRef} className="dawn-subscriptions__arrival" aria-hidden="true">
            {arrivedDays !== null && <img src={BOTTLE_SRC} alt="" />}
          </div>
          <div className="dawn-subscriptions__panel-top"><span>MAKE IT YOUR MORNING</span><span>01 / 03</span></div>
          <fieldset className="dawn-subscriptions__field">
            <legend>Milk type</legend>
            <div className="dawn-subscriptions__toggle">
              {(["Cow Milk", "Buffalo Milk"] as MilkType[]).map((type) => (
                <button key={type} type="button" aria-pressed={milkType === type} onClick={() => setMilkType(type)}>{type}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="dawn-subscriptions__field">
            <legend>Size per delivery</legend>
            <div className="dawn-subscriptions__toggle">
              {(["500 ml", "1 L"] as PackSize[]).map((size) => (
                <button key={size} type="button" aria-pressed={packSize === size} onClick={() => setPackSize(size)}>{size}</button>
              ))}
            </div>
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
                  <b>₹{PRICES[packSize][days].total.toLocaleString("en-IN")}</b>
                  <small>₹{PRICES[packSize][days].daily}/day</small>
                  {arrivedDays === days && <img className="dawn-subscriptions__arrived" src={BOTTLE_SRC} alt="" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </fieldset>
          <button className="dawn-subscriptions__start" type="button" onClick={startSubscription} disabled={isStarting}>
            {isStarting ? "Preparing your plan" : "Start subscription"} <span aria-hidden="true">→</span>
          </button>
          <p className="dawn-subscriptions__footnote">Fresh milk, delivered every morning. Pause or change anytime.</p>
        </div>
      </div>
    </section>
  );
}
