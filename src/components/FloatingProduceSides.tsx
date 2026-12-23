"use client";

import { useEffect, useState } from "react";
import "./FloatingProduceSides.css";

const orangeButterfly = "/images/hero/butterflies/common-tiger.png";
const yellowButterfly = "/images/hero/butterflies/grass-yellow.png";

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
      <div className="nf-butterfly-side nf-butterfly-left">
        <img className="nf-side-butterfly nf-side-butterfly-a" src={orangeButterfly} alt="" />
        <img className="nf-side-butterfly nf-side-butterfly-b" src={yellowButterfly} alt="" />
      </div>
      <div className="nf-butterfly-side nf-butterfly-right">
        <img className="nf-side-butterfly nf-side-butterfly-c" src={yellowButterfly} alt="" />
        <img className="nf-side-butterfly nf-side-butterfly-d" src={orangeButterfly} alt="" />
      </div>
    </div>
  );
}
