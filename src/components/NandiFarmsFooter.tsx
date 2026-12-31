"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import "./NandiFarmsFooter.css";

function FooterContactLinks() {
  return (
    <div className="footer-contact-links" aria-label="Contact Nandi Farms">
      <span className="footer-contact-heading">GET IN TOUCH</span>
      <div className="footer-contact-items">
        <a href="tel:+919949777844" aria-label="Call Nandi Farms at 9949777844">
          <Phone aria-hidden="true" size={19} /> 9949777844
        </a>
        <a href="tel:+919133533733" aria-label="Call Nandi Farms at 9133533733">
          <Phone aria-hidden="true" size={19} /> 9133533733
        </a>
        <a href="https://www.instagram.com/ydaily_natural?utm_source=qr&igsh=MTd1MWlpanR2N3BreQ==" target="_blank" rel="noopener noreferrer" aria-label="Open Y Daily Natural on Instagram">
          <span className="footer-social-icon footer-social-icon--instagram"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></span>
          Instagram
        </a>
        <a href="https://whatsapp.com/channel/0029VaCxOXK6hENlgi8UWQ1m" target="_blank" rel="noopener noreferrer" aria-label="Open Nandi Farms WhatsApp channel">
          <span className="footer-social-icon footer-social-icon--whatsapp"><MessageCircle aria-hidden="true" size={20} /></span>
          WhatsApp Channel
        </a>
      </div>
    </div>
  );
}

interface NandiFarmsFooterProps {
  onOpenContact?: () => void;
  onOpenSubscription?: () => void;
}

export default function NandiFarmsFooter({
  onOpenSubscription,
}: NandiFarmsFooterProps) {
  const [activeModal, setActiveModal] = useState<{
    title: string;
    content: string;
  } | null>(null);

  const openInfoModal = (title: string, content: string) => {
    setActiveModal({ title, content });
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="nandi-footer-container" id="nandi-footer" aria-label="Nandi Farms Footer">
      {/* High-Resolution Left Produce Still Life (Direct Image 2 Cutout - Scaled to Footer Start) */}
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
        <div className="footer-mobile-layout">
          <div className="footer-mobile-intro">
            <img
              src="/images/footer/nandi-farms-calf-logo-v3.png"
              alt="Nandi Farms"
              className="footer-mobile-brand-logo"
              width={140}
              height={135}
              loading="eager"
            />
            <p>Pure A2 dairy &amp; farm-fresh goodness<br />delivered before sunrise.</p>
          </div>
          <nav className="footer-mobile-nav" aria-label="Footer links">
            <div>
              <h3>FARM SHOP</h3>
              <Link href="/shop/milk">Milk &amp; Dairy</Link>
              <Link href="/shop/vegetables">Vegetables</Link>
              <Link href="/shop/eggs">Eggs &amp; Pantry</Link>
            </div>
            <div>
              <h3>MILK PLANS</h3>
              <Link href="/#plans">Cow Milk</Link>
              <Link href="/#plans">Buffalo Milk</Link>
              <Link href="/subscriptions">Manage Plan</Link>
            </div>
            <div>
              <h3>SUPPORT</h3>
              <Link href="/about">About Us</Link>
              <Link href="/contact">Contact Us</Link>
              <Link href="/checkout">Checkout</Link>
            </div>
          </nav>
          <FooterContactLinks />
          <p className="footer-mobile-copyright">&copy; 2026 Nandi Farms &bull; Grown with care</p>
          </div>

        {/* Top Action Row (Desktop) */}
        <div className="footer-top-action-row">
          <Link href="/shop" className="footer-view-shop-link">
            VIEW FARM SHOP &rarr;
          </Link>
        </div>

        {/* Main 4-Column Horizontal Row */}
        <div className="footer-columns-row">
          {/* Brand Column with Logo & Story (Desktop) */}
          <section className="footer-brand-section">
            <div className="footer-brand-logo-wrap">
              <img
                src="/images/footer/nandi-farms-calf-logo-v3.png"
                alt="Nandi Farms"
                className="footer-brand-logo-img"
                width={140}
                height={135}
                loading="eager"
              />
            </div>
            <h2>It started at home.</h2>
            <p>One cow, one buffalo, and a simple promise to our family.</p>
            <Link className="story-link" href="/about">
              Read our story &rarr;
            </Link>
          </section>

          {/* Farm Shop Column */}
          <section className="footer-nav-col farm-shop-col">
            <h3>FARM SHOP</h3>
            <Link href="/shop/milk" className="footer-nav-link">Milk &amp; Dairy</Link>
            <Link href="/shop/vegetables" className="footer-nav-link">Vegetables &amp; Fruit</Link>
            <Link href="/shop/eggs" className="footer-nav-link">Eggs &amp; Pantry</Link>
          </section>

          {/* Milk Plans Column */}
          <section className="footer-nav-col milk-plans-col">
            <h3>MILK PLANS</h3>
            {onOpenSubscription ? (
              <button
                type="button"
                className="footer-link-btn solid-underline"
                onClick={onOpenSubscription}
              >
                Explore Milk Plans
              </button>
            ) : (
              <Link
                href="/#plans"
                className="footer-nav-link solid-underline"
              >
                Explore Milk Plans
              </Link>
            )}
            <button
              type="button"
              className="footer-link-btn solid-underline"
              onClick={onOpenSubscription}
            >
              Manage Deliveries
            </button>
          </section>

          {/* Customer Care Column */}
          <section className="footer-nav-col customer-care-col">
            <h3>CUSTOMER CARE</h3>
            <div className="footer-customer-care-links">
              <Link href="/shop" className="footer-nav-link">Delivery Areas</Link>
              <Link href="/contact" className="footer-nav-link">
                Contact Us
              </Link>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() =>
                  openInfoModal(
                    "Privacy Policy",
                    "At Nandi Farms, we uphold rigorous customer data security. We protect all user details, payment interactions, and delivery records with end-to-end encryption."
                  )
                }
              >
                Privacy Policy
              </button>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() =>
                  openInfoModal(
                    "Terms & Conditions",
                    "Subscription memberships may be paused or customized with zero penalty anytime through your daily dashboard or customer care line."
                  )
                }
              >
                Terms &amp; Conditions
              </button>
            </div>
          </section>
        </div>
        <div className="footer-desktop-contact"><FooterContactLinks /></div>
      </div>

      {/* Subtle Bottom Copyright Bar */}
      <div className="footer-bottom-bar">
        <span>&copy; Nandi Farms</span>
        <a href="#nandi-footer" onClick={scrollToTop}>
          Back to top &uarr;
        </a>
      </div>

      {/* Traditional Folk Ribbon Motif Strip Along Footer Bottom */}
      <div className="footer-bottom-folk-border" aria-hidden="true">
        <picture>
          <source srcSet="/images/footer/nandi-farms-footer-folk-border.webp" type="image/webp" />
          <img
            src="/images/footer/nandi-farms-footer-folk-border.png"
            alt=""
            className="footer-bottom-folk-border-img"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>

      {/* Modal Dialog */}
      {activeModal && (
        <div
          className="nandi-footer-modal-backdrop"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="nandi-footer-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nandi-footer-modal-head">
              <h3>{activeModal.title}</h3>
              <button
                type="button"
                className="nandi-footer-modal-close"
                onClick={() => setActiveModal(null)}
                aria-label="Close dialog"
              >
                &times;
              </button>
            </div>
            <div className="nandi-footer-modal-body">
              <p>{activeModal.content}</p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
