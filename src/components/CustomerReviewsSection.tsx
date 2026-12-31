"use client";

import React from "react";

interface ReviewItem {
  id: string;
  initials: string;
  avatarBg: string;
  name: string;
  location: string;
  badge: string;
  quote: string;
  featured?: boolean;
}

const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    initials: "LN",
    avatarBg: "#1f4e29",
    name: "Lakshmi Narayana",
    location: "Jubilee Hills",
    badge: "180+ Bottles",
    quote:
      "The thick cream layer reminds me of my grandmother’s village milk—delivered quietly at 5:45 AM every single morning.",
  },
  {
    id: "rev-2",
    initials: "SR",
    avatarBg: "#8a4b08",
    name: "Sneha Reddy",
    location: "Banjara Hills",
    badge: "Top Review ★",
    quote:
      "Granular, aromatic Bilona cow ghee transformed our morning dosas and kids’ lunches. Zero artificial smell!",
    featured: true,
  },
  {
    id: "rev-3",
    initials: "KV",
    avatarBg: "#681b18",
    name: "Karthik Varma",
    location: "Kondapur",
    badge: "Repeat Buyer",
    quote:
      "Authentic Andhra Avakaya taste with crisp mango pieces and cold-pressed oil. Even our guests asked where we ordered it from.",
  },
  {
    id: "rev-4",
    initials: "AR",
    avatarBg: "#4b6254",
    name: "Anitha Rao",
    location: "Gachibowli",
    badge: "6 AM Verified",
    quote:
      "Switched to Nandi Buffalo Milk 4 months ago—makes the thickest homemade curd without any starter trouble.",
  },
  {
    id: "rev-5",
    initials: "PR",
    avatarBg: "#5b7c65",
    name: "Prasad Rao",
    location: "Begumpet",
    badge: "Daily Plan",
    quote:
      "Filter coffee and morning chai taste twice as rich with Nandi A2 Cow Milk. Truly farm-fresh purity.",
  },
  {
    id: "rev-6",
    initials: "HP",
    avatarBg: "#7a4409",
    name: "Harini Prasad",
    location: "Madhapur",
    badge: "30-Day Plan",
    quote:
      "Love returning our rinsed glass bottles in the crate every morning. Zero plastic and 100% punctual before 6:30 AM.",
    featured: true,
  },
];

/**
 * Renders the Model 3C emerald-gold gradient testimonial marquee directly above the footer.
 * Scrolls slowly from right to left and pauses automatically on hover or touch.
 */
export default function CustomerReviewsSection() {
  const trackItems = [...CUSTOMER_REVIEWS, ...CUSTOMER_REVIEWS];

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="w-full overflow-hidden bg-[#faf5ea] py-10 sm:py-14"
    >
      <style>{`
        @keyframes nandiReviewsMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .nandi-reviews-track {
          display: flex;
          width: max-content;
          animation: nandiReviewsMarquee 42s linear infinite;
          will-change: transform;
        }
        .nandi-reviews-marquee:hover .nandi-reviews-track,
        .nandi-reviews-marquee:focus-within .nandi-reviews-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .nandi-reviews-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto mb-9 max-w-[1280px] px-4 text-center sm:mb-11">
        <h2
          id="customer-reviews-heading"
          className="font-serif text-[clamp(26px,3.8vw,44px)] font-extrabold leading-[1.1] tracking-[0.02em] text-[#681b18]"
        >
          What Our <span className="text-[#1f4e29]">Customers Are Saying</span>
        </h2>

        <div
          aria-hidden="true"
          className="mt-2 flex items-center justify-center gap-2.5 text-[#C89B42]"
        >
          <span className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-[#C89B42] sm:w-28" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C89B42]" />
          <svg width="26" height="17" viewBox="0 0 26 18" fill="none">
            <path
              d="M13 2C11 6 11 11 13 15C15 11 15 6 13 2Z"
              stroke="currentColor"
              strokeWidth="1.3"
              fill="#FFF7E2"
            />
            <path
              d="M13 15C9 13 7 9 8 5C10 7 12 11 13 15Z"
              stroke="currentColor"
              strokeWidth="1.3"
              fill="#FFF7E2"
            />
            <path
              d="M13 15C17 13 19 9 18 5C16 7 14 11 13 15Z"
              stroke="currentColor"
              strokeWidth="1.3"
              fill="#FFF7E2"
            />
            <path
              d="M13 15C7 15 4 12 3 9C7 9 10 12 13 15Z"
              stroke="currentColor"
              strokeWidth="1.3"
              fill="#FFF7E2"
            />
            <path
              d="M13 15C19 15 22 12 23 9C19 9 16 12 13 15Z"
              stroke="currentColor"
              strokeWidth="1.3"
              fill="#FFF7E2"
            />
          </svg>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C89B42]" />
          <span className="h-[1.5px] w-16 bg-gradient-to-l from-transparent to-[#C89B42] sm:w-28" />
        </div>
      </div>

      {/* Auto-scrolling left marquee; pauses cleanly on mouse hover */}
      <div className="nandi-reviews-marquee relative w-full overflow-hidden pt-8 pb-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#faf5ea] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#faf5ea] to-transparent sm:w-24"
        />

        <div className="nandi-reviews-track gap-5 px-3 sm:gap-6">
          {trackItems.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              className={`group relative w-[270px] shrink-0 rounded-[20px] p-[2px] transition-transform duration-300 hover:-translate-y-1.5 sm:w-[300px] ${
                review.featured
                  ? "bg-gradient-to-br from-[#1f4e29] via-[#d4a43a] to-[#40916c] shadow-[0_18px_38px_rgba(31,78,41,0.16)]"
                  : "bg-gradient-to-br from-[#2D6A4F]/35 via-[#D9A441]/45 to-[#52B788]/30 shadow-[0_12px_28px_rgba(68,42,16,0.07)] hover:from-[#1f4e29] hover:via-[#d4a43a] hover:to-[#40916c]"
              }`}
            >
              <div className="relative flex h-full flex-col justify-between rounded-[18px] bg-white px-5 pt-11 pb-5 sm:px-6">
                {/* Overlapping Gold-Ringed Circular Avatar */}
                <div
                  className="absolute -top-7 left-5 flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-[#FFF9EB] text-[16px] font-extrabold text-white shadow-[0_0_0_2px_#D4A43A,0_8px_18px_rgba(80,42,18,0.16)]"
                  style={{ backgroundColor: review.avatarBg }}
                >
                  {review.initials}
                </div>

                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-[17px] font-bold leading-snug text-[#681b18] sm:text-[18px]">
                      {review.name}
                    </h3>
                    <span className="shrink-0 rounded-full border border-[#e5c685] bg-[#fff4da] px-2.5 py-0.5 text-[10px] font-bold whitespace-nowrap text-[#8a560b]">
                      {review.badge}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-[10.5px] font-bold tracking-[0.09em] text-[#1f4e29] uppercase">
                      {review.location}
                    </span>
                    <span
                      className="text-[13px] tracking-[1.5px] text-[#e8a728]"
                      aria-label="5 out of 5 stars"
                    >
                      ★★★★★
                    </span>
                  </div>

                  <div className="my-3.5 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="font-serif text-[26px] font-black leading-none text-[#681b18]"
                    >
                      “
                    </span>
                    <span className="mt-[-4px] flex-1 border-b border-dotted border-[#dfc594]" />
                  </div>

                  <p className="text-[13.5px] leading-[1.55] text-[#432b20] italic">
                    {review.quote}
                  </p>
                </div>

                {/* Emerald-Gold accent bar */}
                <div
                  aria-hidden="true"
                  className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-[#efe2c8]"
                >
                  <div
                    className={`h-full rounded-full bg-gradient-to-r from-[#1f4e29] to-[#d4a43a] transition-all duration-500 ${
                      review.featured ? "w-[72%]" : "w-[42%] group-hover:w-[72%]"
                    }`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
