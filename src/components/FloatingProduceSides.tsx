"use client";

import { useEffect, useState } from "react";
import "./FloatingProduceSides.css";

const leftProduce = [
  "/nandi-motion/photos/tomato.png",
  "/images/side-gutter-concepts/produce/mango.png",
  "/nandi-motion/photos/carrot.png",
  "/images/side-gutter-concepts/produce/strawberry.png",
  "/nandi-motion/photos/pepper.png",
  "/nandi-motion/photos/broccoli.png",
];

const rightProduce = [
  "/images/side-gutter-concepts/produce/strawberry.png",
  "/nandi-motion/photos/broccoli.png",
  "/images/side-gutter-concepts/produce/mango.png",
  "/nandi-motion/photos/tomato.png",
  "/nandi-motion/photos/carrot.png",
  "/nandi-motion/photos/pepper.png",
];

const leftLoop = [...leftProduce, ...leftProduce];
const rightLoop = [...rightProduce, ...rightProduce];

export default function FloatingProduceSides() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const dairy = document.getElementById("dairy-products");
      const footer = document.querySelector("footer");
      const dairyTop = dairy?.getBoundingClientRect().top ?? Infinity;
      const footerStart = footer?.getBoundingClientRect().top ?? Infinity;
      setVisible(dairyTop <= window.innerHeight * 0.72 && footerStart > window.innerHeight * 0.35);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className={"nf-floating-produce" + (visible ? " is-visible" : "")} aria-hidden="true">
      <div className="nf-produce-side nf-produce-left">
        <div className="nf-produce-track">
          {[...leftLoop, ...leftLoop].map((src, i) => <img key={i} src={src} alt="" />)}
        </div>
      </div>
      <div className="nf-produce-side nf-produce-right">
        <div className="nf-produce-track">
          {[...rightLoop, ...rightLoop].map((src, i) => <img key={i} src={src} alt="" />)}
        </div>
      </div>
    </div>
  );
}
