"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { shopCategories } from "@/data/shopCategories";
import SectionEmblemHeader from "@/components/SectionEmblemHeader";
import "./ShopByCategoryRow.css";

export default function ShopByCategoryRow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      id="shop-by-category"
      className="nf-cat-row-section"
      aria-labelledby="nf-cat-row-title"
    >
      <div className="nf-cat-row-inner">
        <SectionEmblemHeader
          title={shopCategories.title}
          eyebrow="Curated Farm Aisles"
          subtitle={shopCategories.subtitle}
          headingId="nf-cat-row-title"
          seeAllHref={shopCategories.seeAll.href}
          seeAllLabel={shopCategories.seeAll.label}
        />

        <div className="nf-cat-row-carousel">
          <button
            type="button"
            className={`nf-cat-row-arrow is-left ${!canScrollLeft ? "is-muted" : ""}`}
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll categories left"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>

          <div
            ref={trackRef}
            className="nf-cat-row-track"
            onScroll={updateScrollButtons}
          >
            {shopCategories.categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="nf-cat-row-card"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={category.image} alt={category.name} loading="lazy" />
                <span>{category.name}</span>
              </Link>
            ))}
          </div>

          <button
            type="button"
            className={`nf-cat-row-arrow is-right ${!canScrollRight ? "is-muted" : ""}`}
            onClick={() => scrollTrack(1)}
            aria-label="Scroll categories right"
          >
            <ChevronRight size={20} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
}
