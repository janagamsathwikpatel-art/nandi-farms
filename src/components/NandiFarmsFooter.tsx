"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import "./NandiFarmsFooter.css";

const APP_STORE_URL = "https://apps.apple.com";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.kivraservices.nandifarms";
const INSTAGRAM_URL = "https://www.instagram.com/ydaily_natural?utm_source=qr&igsh=MTd1MWlpanR2N3BreQ==";
const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029VaCxOXK6hENlgi8UWQ1m";
const CONTACT_NUMBERS = ["9949777844", "9133533733"];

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

  const renderSocialLinks = (wrapperClass: string) => (
    <div className={wrapperClass}>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="footer-social-pill footer-social-pill--instagram"
        aria-label="Follow Nandi Farms on Instagram"
      >
        <svg
          className="footer-social-icon footer-social-icon--instagram"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" fill="none" stroke="#ffffff" strokeWidth="1.9" />
          <circle cx="12" cy="12" r="3.4" fill="none" stroke="#ffffff" strokeWidth="1.9" />
          <circle cx="16.5" cy="7.5" r="1.15" fill="#ffffff" />
        </svg>
        <span>Instagram</span>
      </a>
      <a
        href={WHATSAPP_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="footer-social-pill footer-social-pill--whatsapp"
        aria-label="Join Nandi Farms WhatsApp Channel"
      >
        <svg
          className="footer-social-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10.5" fill="#25D366" />
          <path
            d="M16.95 14.32c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.97 2.63 1.11 2.81c.14.18 1.91 2.92 4.63 4.09.65.28 1.15.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z"
            fill="#ffffff"
          />
        </svg>
        <span>WhatsApp Channel</span>
      </a>
    </div>
  );

  const renderAppBadges = (wrapperClass: string) => (
    <div className={wrapperClass}>
      <span className="footer-apps-eyebrow">Get the Nandi Farms App</span>
      <div className="footer-apps-badges">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-app-badge"
          aria-label="Download Nandi Farms on the App Store"
        >
          <svg
            className="footer-app-badge-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.71-1.3Z" />
          </svg>
          <span className="footer-app-badge-text">
            <span className="footer-app-badge-sub">Download on the</span>
            <span className="footer-app-badge-main">App Store</span>
          </span>
        </a>
        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-app-badge"
          aria-label="Get Nandi Farms on Google Play"
        >
          <svg
            className="footer-app-badge-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3.61 1.814L13.793 12 3.61 22.186a1.48 1.48 0 0 1-.47-1.09V2.904c0-.43.18-.818.47-1.09zm1.213-.513l11.158 6.442-2.662 2.662L4.823 1.301zm12.695 7.33l3.18 1.836c.91.525.91 1.541 0 2.066l-3.18 1.836-2.927-2.927 2.927-2.811zM13.319 13.595l2.662 2.662-11.158 6.442 8.496-9.104z" />
          </svg>
          <span className="footer-app-badge-text">
            <span className="footer-app-badge-sub">Get it on</span>
            <span className="footer-app-badge-main">Google Play</span>
          </span>
        </a>
      </div>
    </div>
  );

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
          <div className="footer-mobile-connect">
            <div className="footer-mobile-phones">
              <span className="footer-connect-label">CALL US</span>
              <div className="footer-phone-list">
                {CONTACT_NUMBERS.map((num) => (
                  <a key={num} href={`tel:+91${num}`} className="footer-phone-link">
                    {num}
                  </a>
                ))}
              </div>
            </div>
            {renderSocialLinks("footer-social-row footer-social-row--mobile")}
          </div>
          {renderAppBadges("footer-apps-block footer-apps-block--mobile")}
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
            {renderAppBadges("footer-apps-block footer-apps-block--desktop")}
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
              <div className="footer-contact-numbers">
                {CONTACT_NUMBERS.map((num) => (
                  <a
                    key={num}
                    href={`tel:+91${num}`}
                    className="footer-contact-phone"
                    aria-label={`Call Nandi Farms at ${num}`}
                  >
                    <svg className="footer-phone-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                    </svg>
                    <span>{num}</span>
                  </a>
                ))}
              </div>
              {renderSocialLinks("footer-social-row footer-social-row--desktop")}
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
