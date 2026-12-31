"use client";

import NandiHeader from "@/components/NandiHeader";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import "./visit-farm.css";

function GoldSproutDivider() {
  return (
    <div className="vf-sprout-divider" aria-hidden="true">
      <span className="vf-sprout-line" />
      <svg
        width="20"
        height="16"
        viewBox="0 0 24 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 16V8M12 8C12 4.5 15.5 2 19 2.5C18.5 6 15.5 8 12 8ZM12 10C12 6.8 8.8 4.5 5 5C5.5 8.5 8.5 10 12 10Z"
          stroke="#B58E43"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="vf-sprout-line" />
    </div>
  );
}

const PILLARS = [
  {
    num: "1",
    title: "Explore the land",
    description:
      "Walk through thriving orchards, vegetables and seasonal crops.",
    image: "/images/visit-farm/pillar-1-papaya.jpg",
    alt: "Papaya growing naturally on the farm",
    caption: "Papaya — a tropical favourite growing naturally on the farm.",
  },
  {
    num: "2",
    title: "Meet the animals",
    description:
      "Get to know our farm animals and the care they receive each day.",
    image: "/images/visit-farm/pillar-2-animals.jpg",
    alt: "Farm caretaker feeding fresh green fodder to a cow",
    caption: "Every animal receives thoughtful care each day.",
  },
  {
    num: "3",
    title: "See the care",
    description:
      "Discover how soil, water, plants and animals work together in harmony.",
    image: "/images/visit-farm/pillar-3-cabbage.jpg",
    alt: "Fresh cabbage rows growing on the farm",
    caption: "Cabbage — fresh, nutritious and grown with care.",
  },
];

const ROW_ONE_CHAPTERS = [
  {
    ch: "Ch. 1",
    title: "The Orchard",
    image: "/images/visit-farm/ch1-orchard.jpg",
    caption: "Young orchard trees thriving in rich, living soil.",
  },
  {
    ch: "Ch. 2",
    title: "Mango in Bloom",
    image: "/images/visit-farm/ch2-mango-bloom.jpg",
    caption: "Mango in bloom — the promise of nature's next harvest.",
  },
];

const ROW_TWO_CHAPTERS = [
  {
    ch: "Ch. 3",
    title: "Mango Fruits",
    image: "/images/visit-farm/ch3-mango-fruits.jpg",
    caption: "Growing strong, healthy mangoes.",
  },
  {
    ch: "Ch. 4",
    title: "Farm Animal Care",
    image: "/images/visit-farm/concept-cow-care.png",
    caption: "Gentle grooming and daily care for healthy, happy animals.",
  },
  {
    ch: "Ch. 5",
    title: "Feeding Time",
    image: "/images/visit-farm/ch5-feeding.jpg",
    caption: "Wholesome, nutrient-rich feed that keeps our animals strong.",
  },
];

const ROW_THREE_CHAPTERS = [
  {
    ch: "Ch. 6",
    title: "Water & Comfort",
    image: "/images/visit-farm/ch6-water.jpg",
    caption: "Clean water and a calm, comfortable environment.",
  },
  {
    ch: "Ch. 7",
    title: "Our Farm Animals",
    image: "/images/visit-farm/ch7-animals.jpg",
    caption: "A healthy farm family, nurtured with care.",
  },
  {
    ch: "Ch. 8",
    title: "Growing Together",
    image: "/images/visit-farm/ch8-growing.jpg",
    caption: "Vegetables growing in a balanced farm ecosystem.",
  },
  {
    ch: "Ch. 9",
    title: "Farm Fields",
    image: "/images/visit-farm/ch9-tomato.jpg",
    caption: "Tomato — a vibrant crop from our fields.",
  },
  {
    ch: "Ch. 10",
    title: "Life on the Farm",
    image: "/images/visit-farm/ch10-life.jpg",
    caption: "Our farm animals — part of a healthy, natural cycle.",
  },
];

export default function VisitFarmPage() {
  return (
    <div className="vf-page">
      <div className="vf-header-shell">
        <NandiHeader />
      </div>

      <div className="vf-canvas">
        {/* Top-left & Top-right Sepia Botanical Ornaments */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/visit-farm/corner-mango-left.png"
          alt=""
          aria-hidden="true"
          className="vf-corner-ornament vf-corner-left"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/visit-farm/corner-blossom-right.png"
          alt=""
          aria-hidden="true"
          className="vf-corner-ornament vf-corner-right"
        />

        <main className="vf-main">
        {/* Top Hero Heading */}
        <header className="vf-hero-head">
          <p className="vf-brand-kicker">Nandi Farms</p>
          <p className="vf-page-subkicker">Visit the Farm</p>
          <h1 className="vf-hero-title">A Day at Nandi Farms</h1>
          <p className="vf-hero-subtitle">
            Come closer to the care behind every morning
          </p>
          <GoldSproutDivider />
        </header>

        {/* Hero Orchard Card */}
        <section className="vf-hero-card" aria-label="Our Orchard">
          <div className="vf-hero-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/visit-farm/hero-orchard.jpg"
              alt="Our orchard — young trees, healthy crops and a continuously growing farm ecosystem."
            />
          </div>
          <p className="vf-card-caption">
            Our orchard — young trees, healthy crops and a continuously growing
            farm ecosystem.
          </p>
        </section>

        {/* 3 Numbered Pillars */}
        <section className="vf-pillars-grid" aria-label="Farm Experience Pillars">
          {PILLARS.map((pillar) => (
            <div key={pillar.num} className="vf-pillar-col">
              <div className="vf-pillar-head">
                <span className="vf-num-badge" aria-hidden="true">
                  {pillar.num}
                </span>
                <h2 className="vf-pillar-title">{pillar.title}</h2>
                <p className="vf-pillar-desc">{pillar.description}</p>
              </div>
              <article className="vf-pillar-card">
                <div className="vf-pillar-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pillar.image} alt={pillar.alt} />
                </div>
                <p className="vf-card-caption">{pillar.caption}</p>
              </article>
            </div>
          ))}
        </section>

        {/* Gallery Section Header */}
        <section aria-labelledby="farm-pictures-heading">
          <div className="vf-gallery-head">
            <GoldSproutDivider />
            <h2 id="farm-pictures-heading" className="vf-gallery-title">
              The Farm Experience in Pictures
            </h2>
            <p className="vf-gallery-subtitle">
              Moments from our living, growing farm — trees, crops, animals and
              the everyday care that keeps it all thriving.
            </p>
          </div>

          <div className="vf-chapters-stack">
            {/* Row 1: Ch 1 - Ch 2 */}
            <div className="vf-row-2">
              {ROW_ONE_CHAPTERS.map((item) => (
                <article key={item.ch} className="vf-chapter-card">
                  <div className="vf-chapter-media">
                    <span className="vf-chapter-pill">
                      <strong>{item.ch}</strong>
                      <span>{item.title}</span>
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={`${item.ch} ${item.title}`} />
                  </div>
                  <p className="vf-chapter-caption">{item.caption}</p>
                </article>
              ))}
            </div>

            {/* Row 2: Ch 3 - Ch 5 */}
            <div className="vf-row-3">
              {ROW_TWO_CHAPTERS.map((item) => (
                <article key={item.ch} className="vf-chapter-card">
                  <div className="vf-chapter-media">
                    <span className="vf-chapter-pill">
                      <strong>{item.ch}</strong>
                      <span>{item.title}</span>
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={`${item.ch} ${item.title}`} />
                  </div>
                  <p className="vf-chapter-caption">{item.caption}</p>
                </article>
              ))}
            </div>

            {/* Row 3: Ch 6 - Ch 10 */}
            <div className="vf-row-5">
              {ROW_THREE_CHAPTERS.map((item) => (
                <article key={item.ch} className="vf-chapter-card">
                  <div className="vf-chapter-media">
                    <span className="vf-chapter-pill">
                      <strong>{item.ch}</strong>
                      <span>{item.title}</span>
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={`${item.ch} ${item.title}`} />
                  </div>
                  <p className="vf-chapter-caption">{item.caption}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Line */}
        <section className="vf-closing-banner" aria-label="Farm Closing Motto">
          <h2 className="vf-closing-title">
            Started for Family. Grown for Every Family.
          </h2>
        </section>
      </main>

        {/* Bottom Sepia Farm Trees Horizon */}
        <div className="vf-bottom-horizon-wrap" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/visit-farm/bottom-farm-horizon.png"
            alt=""
            className="vf-bottom-horizon-img"
          />
        </div>
      </div>

      <NandiFarmsFooter />
    </div>
  );
}
