"use client";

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
    headline: "It started at home — with Laxmi.",
    lead: "We had a simple thought — if it is for our own family, we should know exactly where every drop comes from. So we brought home our very first cow, named her Laxmi along with a buffalo, and began our own little farm. Tending to her every dawn and tasting pure cream-top milk changed how we saw food. Soon neighbours asked for that same purity.",
    quote: "“If we are doing this for our family with Laxmi, why not share this trust with more families?”",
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
  const scrollToProfile = (id: ProfileData["id"]) => {
    const el = document.getElementById(`profile-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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
            Scroll down to explore each profile in full detail ↓
          </p>
        </header>

        <div className="ledger-trio-columns">
          {PROFILES.map((p, idx) => (
            <article
              key={p.id}
              className="ledger-trio-col"
              onClick={() => scrollToProfile(p.id)}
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
                <span className="ledger-trio-col-cue">0{idx + 1} • Scroll to open</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Layer 2: Full-Screen Profile Sections (No Overlap) */}
      <div className="ledger-sheets-stack">
        {PROFILES.map((p, idx) => (
          <article
            key={`sheet-${p.id}`}
            id={`profile-${p.id}`}
            className={`ledger-sheet-takeover sheet-${p.id}`}
            aria-labelledby={`sheet-title-${p.id}`}
          >
            {/* Sheet Header Bar */}
            <div className="sheet-top-bar">
              <div className="sheet-pill-tag">
                <span className="sheet-pill-bar" />
                <span>Chapter {p.stepNum} Profile</span>
              </div>
              <div className="sheet-scroll-cue">
                {idx < 2 ? "Scroll down for next profile ↓" : "Scroll to continue story ↓"}
              </div>
            </div>

            {/* Sheet Body: Split Stage with large portrait & detailed story */}
            <div className="sheet-main-body">
              <div className="sheet-portrait-pane">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={p.imageWidth}
                  height={p.imageHeight}
                  className="sheet-portrait-img"
                />
                <div className="sheet-portrait-badge">
                  <div>
                    <span className="badge-role">{p.role}</span>
                    <h4 className="badge-name">{p.name}</h4>
                  </div>
                  <span className="badge-num">{p.stepNum}</span>
                </div>
              </div>

              <div className="sheet-story-pane">
                <div className="sheet-story-content">
                  <span className="sheet-kicker">{p.kicker}</span>
                  <h3 id={`sheet-title-${p.id}`} className="sheet-heading">
                    {p.headline}
                  </h3>
                  <p className="sheet-lead">{p.lead}</p>
                  <blockquote className="sheet-quote">{p.quote}</blockquote>
                </div>

                <div className="sheet-stats-grid">
                  {p.stats.map((s) => (
                    <div key={s.label} className="sheet-stat-box">
                      <strong className="stat-label">{s.label}</strong>
                      <span className="stat-sub">{s.sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
