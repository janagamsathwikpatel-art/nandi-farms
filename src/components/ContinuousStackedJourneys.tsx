"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollMilkJourney from "./ScrollMilkJourney";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ContinuousStackedJourneysProps {
  onShopFresh?: (category: string, subFilter?: string) => void;
}

export default function ContinuousStackedJourneys({ onShopFresh }: ContinuousStackedJourneysProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current || !stageRef.current) return;

    let maxScroll = 0;
    let bottleTravel = 0;
    const updateMeasurements = () => {
      const content = contentRef.current;
      if (!content) return;
      maxScroll = Math.max(0, content.offsetHeight - window.innerHeight + 80);
      const rows = content.querySelectorAll<HTMLElement>(".journey-milestone-row");
      if (rows.length >= 2) {
        const first = rows[0];
        const last = rows[rows.length - 1];
        bottleTravel = Math.max(
          last.offsetTop + last.offsetHeight / 2 - first.offsetTop - first.offsetHeight / 2,
          0,
        );
      }
    };

    updateMeasurements();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: trackRef.current,
        pin: stageRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: updateMeasurements,
        onUpdate: ({ progress }) => {
          const amount = Math.min(1, progress / 0.95);
          if (contentRef.current) gsap.set(contentRef.current, { y: -amount * maxScroll, force3D: true });
          gsap.set(".milk-central-bottle-inner", { y: amount * bottleTravel, force3D: true });
        },
      });
    }, trackRef);

    window.addEventListener("resize", updateMeasurements);
    return () => {
      window.removeEventListener("resize", updateMeasurements);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={trackRef} id="farm-journeys-continuous-stack" className="relative w-full overflow-visible" style={{ height: "200vh" }}>
      <div ref={stageRef} className="w-full h-screen overflow-hidden bg-[#FAF6ED] relative select-text" style={{ transform: "translate3d(0, 0, 0)" }}>
        <div ref={contentRef} className="w-full will-change-transform">
          <ScrollMilkJourney onShopFresh={() => onShopFresh?.("milk")} />
        </div>
      </div>
    </div>
  );
}
