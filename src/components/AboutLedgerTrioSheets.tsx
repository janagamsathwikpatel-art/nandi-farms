"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";

interface ProfileData {
  id: "ceo" | "laxmi" | "cofounder";
  stepNum: string;
  role: string;
  name: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  kicker: string;
  headline: string;
  lead: string;
  paragraphs?: ReactNode[];
  closingParagraphs?: ReactNode[];
  quote: string;
  stats: { label: string; sub: string }[];
}

const PROFILES: ProfileData[] = [
  {
    id: "ceo",
    stepNum: "01",
    role: "Founder & CEO",
    name: "Immani Chaitanya",
    image: "/images/immani-chaitanya-founder.jpeg",
    imageWidth: 1254,
    imageHeight: 1254,
    kicker: "Chapter 01 • The Founder's Journey",
    headline: "It started at home.",
    lead: "We had a simple thought — if it is for our family, we should know where it comes from.",
    paragraphs: [
      "We had a simple thought — if it is for our family, we should know where it comes from.",
      "So we brought home a cow and a buffalo and started our own little farm.",
      "We took care of them ourselves, watched what they were fed, how the milk was handled, and most importantly, we knew exactly what was going into our family's home.",
      <>
        There was no business behind it. It was simply{" "}
        <strong>our way of taking care of our own.</strong>
      </>,
      "Slowly, people around us noticed. Our relatives, friends and neighbours started asking if they could get the same milk for their families too. And that question stayed with us.",
    ],
    quote: "“If we are doing this for our family, why not share it with more families?”",
    closingParagraphs: [
      <>
        That small thought became <strong>NANDI FARMS</strong>.
      </>,
      "From a cow and a buffalo at home, to a farm built with the same belief — that what reaches your family should be something you can trust.",
      "We are growing, but the reason remains simple.",
    ],
    stats: [
      { label: "Family First", sub: "Backyard honesty origin" },
      { label: "4:30 AM", sub: "Dawn care & milking" },
      { label: "Glass Bottled", sub: "Zero chemical contact" },
    ],
  },
  {
    id: "laxmi",
    stepNum: "02",
    role: "Our First Cow • Origin",
    name: "Meet Laxmi",
    image: "/images/laxmi-first-cow.jpg",
    imageWidth: 1200,
    imageHeight: 896,
    kicker: "Chapter 02 • Living Standard & Heartbeat",
    headline: "One gentle cow changed our family forever.",
    lead: "Before there were stainless steel chillers or sunrise delivery routes across Hyderabad, there was Laxmi. She was never treated like livestock; she was family. Fed natural green grass, sheltered in peace, and tended by hand every dawn, Laxmi showed us what pure, untouched A2 milk truly tastes and feels like.",
    quote: "“One gentle cow at home became the heartbeat of a thousand family mornings.”",
    stats: [
      { label: "First Gir Cow", sub: "Mother of our standard" },
      { label: "Green Fodder", sub: "Stress-free open pasture" },
      { label: "Untouched", sub: "Pure natural cream-top" },
    ],
  },
  {
    id: "cofounder",
    stepNum: "03",
    role: "Co-Founder & Managing Director",
    name: "IVR Chowdary",
    image: "/images/ivr-chowdary-cofounder.jpeg",
    imageWidth: 1086,
    imageHeight: 1448,
    kicker: "Chapter 03 • Managing Director's Vow",
    headline: "Carrying Laxmi's promise forward every dawn.",
    lead: "When Chaitanya brought Laxmi home, it wasn't a business plan — it was a quiet family vow of pure nourishment. As we opened our farm to families across Hyderabad, my responsibility as Managing Director became preserving that exact backyard honesty at every step: natural green fodder, gentle cow care, untouched milking, 4°C chilling within minutes, and reusable glass bottles delivered before sunrise.",
    quote: "“If it isn't pure enough for our own family's table, it will never leave our farm gates.”",
    stats: [
      { label: "4°C Rapid Chill", sub: "Within 15 minutes of milking" },
      { label: "Sunrise Route", sub: "At doorsteps before 7 AM" },
      { label: "Zero Tolerance", sub: "No preservatives or mixing" },
    ],
  },
];

export default function AboutLedgerTrioSheets() {
  const [activeSheetIdx, setActiveSheetIdx] = useState<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeSheetIdx === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveSheetIdx(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeSheetIdx]);

  const activeProfile = activeSheetIdx !== null ? PROFILES[activeSheetIdx] : null;

  return (
    <section className="ledger-trio-wrapper" aria-label="Nandi Farms Leadership & Origin">
      {/* Background Architectural Trio Grid (Overview Base) */}
      <div className="ledger-trio-base">
        <header className="ledger-trio-masthead">
          <p className="ledger-trio-kicker">Dribbble Editorial Trio • The People &amp; First Cow</p>
          <h2 className="ledger-trio-title">
            Rooted in <em>family care</em>, carried forward with trust.
          </h2>
          <p className="ledger-trio-scroll-indicator">
            Scroll or select a profile to open in full detail ↓
          </p>
        </header>

        <div className="ledger-trio-columns">
          {PROFILES.map((p, idx) => (
            <article
              key={p.id}
              className="ledger-trio-col"
              onClick={() => setActiveSheetIdx(idx)}
              onWheel={(e) => {
                if (activeSheetIdx === null && e.deltaY > 8) {
                  e.preventDefault();
                  setActiveSheetIdx(idx);
                }
              }}
            >
              <div className="ledger-trio-col-arch">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={p.imageWidth}
                  height={p.imageHeight}
                  className="ledger-trio-col-img"
                  priority={idx === 0}
                />
              </div>
              <div className="ledger-trio-col-meta">
                <span className="ledger-trio-col-role">{p.role}</span>
                <h3 className="ledger-trio-col-name">{p.name}</h3>
                <p className="ledger-trio-col-desc">{p.quote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Single Active Full-Screen Profile Sheet (no other chapters shown) */}
      {activeProfile && (
        <div className="ledger-sheets-stack" role="dialog" aria-modal="true" aria-labelledby={`sheet-title-${activeProfile.id}`}>
          <article
            key={`sheet-${activeProfile.id}`}
            className={`ledger-sheet-takeover sheet-${activeProfile.id}`}
          >
            {/* Sheet Header Bar */}
            <div className="sheet-top-bar">
              <div className="sheet-pill-tag">
                <span className="sheet-pill-bar" />
                <span>Chapter {activeProfile.stepNum} Profile</span>
              </div>
              <button
                type="button"
                className="sheet-scroll-cue sheet-back-btn"
                onClick={() => setActiveSheetIdx(null)}
              >
                ← Back to profiles
              </button>
            </div>

            {/* Sheet Body: Split Stage with large portrait & detailed story */}
            <div
              ref={bodyRef}
              className="sheet-main-body"
              onWheel={(e) => {
                if (bodyRef.current && bodyRef.current.scrollTop <= 0 && e.deltaY < -18) {
                  setActiveSheetIdx(null);
                }
              }}
            >
              <div className="sheet-portrait-pane">
                <Image
                  src={activeProfile.image}
                  alt={activeProfile.name}
                  width={activeProfile.imageWidth}
                  height={activeProfile.imageHeight}
                  className="sheet-portrait-img"
                />
                <div className="sheet-portrait-badge">
                  <div>
                    <span className="badge-role">{activeProfile.role}</span>
                    <h4 className="badge-name">{activeProfile.name}</h4>
                  </div>
                  <span className="badge-num">{activeProfile.stepNum}</span>
                </div>
              </div>

              <div className="sheet-story-pane">
                <div className="sheet-story-content">
                  <span className="sheet-kicker">{activeProfile.kicker}</span>
                  <h3 id={`sheet-title-${activeProfile.id}`} className="sheet-heading">
                    {activeProfile.headline}
                  </h3>
                  {activeProfile.paragraphs ? (
                    <div className="sheet-lead-paragraphs">
                      {activeProfile.paragraphs.map((para, pIdx) => (
                        <p key={pIdx} className="sheet-lead">
                          {para}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="sheet-lead">{activeProfile.lead}</p>
                  )}
                  <blockquote className="sheet-quote">{activeProfile.quote}</blockquote>
                  {activeProfile.closingParagraphs && (
                    <div className="sheet-lead-paragraphs">
                      {activeProfile.closingParagraphs.map((para, cIdx) => (
                        <p key={cIdx} className="sheet-lead">
                          {para}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="sheet-stats-grid">
                  {activeProfile.stats.map((s) => (
                    <div key={s.label} className="sheet-stat-box">
                      <strong className="stat-label">{s.label}</strong>
                      <span className="stat-sub">{s.sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
