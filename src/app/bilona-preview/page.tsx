"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./bilona-preview.css";

const steps = [
  { label: "Set", detail: "Cultured curd is ready in the earthen pot." },
  { label: "Churn", detail: "The bilona turns slowly, guided by hand." },
  { label: "Separate", detail: "Fresh makkhan rises naturally to the surface." },
  { label: "Crafted", detail: "The butter is gathered with care." },
];

export default function BilonaPreviewPage() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStep((value) => (value + 1) % steps.length), 1900);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <main className="bilona-preview">
      <div className="bilona-preview__bar"><span>LOCAL CONCEPT · THE HANDCRAFTED CHURN</span><Link href="/">Back to current homepage ↗</Link></div>
      <section className="bilona-hero" aria-labelledby="bilona-title">
        <div className={`bilona-hero__scene bilona-hero__scene--${step}`} role="img" aria-label={`Traditional bilona process: ${steps[step].detail}`} />
        <div className="bilona-hero__copy">
          <img src="/nandi-motion/nandi-logo.png" alt="Nandi Farms" />
          <p className="bilona-hero__eyebrow">OUR TRADITIONAL BILONA PROCESS</p>
          <h1 id="bilona-title">Made with time.<br /><em>Made with care.</em></h1>
          <p className="bilona-hero__description">From cultured curd to fresh makkhan, each turn is guided by hand.</p>
          <Link href="/shop/milk" className="bilona-hero__cta">Explore our dairy <span aria-hidden="true">→</span></Link>
        </div>
        <div className="bilona-hero__process" aria-label="Process steps">
          <div className="bilona-hero__progress">{steps.map((item, index) => <button key={item.label} type="button" onClick={() => { setStep(index); setPlaying(false); }} aria-current={step === index ? "step" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{item.label}</button>)}</div>
          <p key={step}>{steps[step].detail}</p>
          <button type="button" className="bilona-hero__play" onClick={() => setPlaying((value) => !value)}>{playing ? "Pause" : "Play"} process</button>
        </div>
      </section>
    </main>
  );
}
