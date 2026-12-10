"use client";

import React from "react";
import Link from "next/link";
import "./NandiFarmsFooter.css";

interface NandiFarmsFooterProps {
  onOpenContact?: () => void;
  onOpenSubscription?: () => void;
}

export default function NandiFarmsFooter({
  onOpenSubscription,
}: NandiFarmsFooterProps) {
  return (
    <footer className="nandi-footer-container" id="nandi-footer" aria-label="Nandi Farms Footer">
      {/* Left Produce Still Life */}
      <div className="footer-left-produce-wrapper" aria-hidden="true">
        <picture className="footer-left-produce-pic">
          <source srcSet="/images/footer/nandi-farms-footer-produce-cutout.webp?v=12" type="image/webp" />
          <img
            src="/images/footer/nandi-farms-footer-produce-cutout.png?v=12"
            alt="Nandi Farms Fresh Produce"
            className="footer-left-produce-img"
            width={475}
            height={974}
            loading="eager"
            decoding="async"
          />
        </picture>
      </div>

      <div className="nandi-footer-content">
        {/* Top Brand Row: Logo + Tagline */}
        <div className="footer-top-brand-row">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/footer/nandi-farms-calf-logo-v3.png"
            alt="Nandi Farms"
            className="footer-brand-logo-img"
            width={140}
            height={135}
            loading="eager"
          />
          <p className="footer-top-tagline">
            Pure A2 dairy &amp; farm-fresh goodness<br />
            delivered before sunrise.
          </p>
        </div>

        {/* 3-Column Links Row */}
        <div className="footer-columns-row">
          <section className="footer-nav-col">
            <h3>FARM SHOP</h3>
            <Link href="/shop/milk" className="footer-nav-link">Milk &amp; Dairy</Link>
            <Link href="/shop/vegetables" className="footer-nav-link">Vegetables</Link>
            <Link href="/shop/eggs" className="footer-nav-link">Eggs &amp; Pantry</Link>
          </section>

          <section className="footer-nav-col">
            <h3>MILK PLANS</h3>
            {onOpenSubscription ? (
              <button type="button" className="footer-link-btn" onClick={onOpenSubscription}>
                Cow Milk
              </button>
            ) : (
              <Link href="/#plans" className="footer-nav-link">Cow Milk</Link>
            )}
            {onOpenSubscription ? (
              <button type="button" className="footer-link-btn" onClick={onOpenSubscription}>
                Buffalo Milk
              </button>
            ) : (
              <Link href="/#plans" className="footer-nav-link">Buffalo Milk</Link>
            )}
            {onOpenSubscription ? (
              <button type="button" className="footer-link-btn" onClick={onOpenSubscription}>
                Manage Plan
              </button>
            ) : (
              <Link href="/#plans" className="footer-nav-link">Manage Plan</Link>
            )}
          </section>

          <section className="footer-nav-col">
            <h3>SUPPORT</h3>
            <Link href="/about" className="footer-nav-link">About Us</Link>
            <Link href="/contact" className="footer-nav-link">Contact Us</Link>
            <Link href="/checkout" className="footer-nav-link">Checkout</Link>
          </section>
        </div>

        {/* Bottom Copyright Line */}
        <div className="footer-bottom-bar">
          <span>&copy; 2026 Nandi Farms &bull; Grown with care</span>
        </div>
      </div>
    </footer>
  );
}
