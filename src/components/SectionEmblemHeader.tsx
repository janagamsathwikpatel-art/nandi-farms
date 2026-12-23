import React from "react";
import Link from "next/link";

interface SectionEmblemHeaderProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  headingId?: string;
  uppercase?: boolean;
  seeAllHref?: string;
  seeAllLabel?: string;
  className?: string;
}

/**
 * Shared Royal Nandi Heritage emblem header used across centered homepage sections
 * (sunburst halo, eyebrow pill, golden scroll & leaf crests, and lotus filigree divider).
 */
export default function SectionEmblemHeader({
  title,
  eyebrow,
  subtitle,
  headingId,
  uppercase = false,
  seeAllHref,
  seeAllLabel = "See All",
  className = "mb-5 sm:mb-6",
}: SectionEmblemHeaderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center text-center ${className}`}
    >
      {/* Soft golden sunburst halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-24 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,185,84,0.26)_0%,rgba(232,185,84,0.06)_55%,transparent_75%)] sm:w-96"
      />

      {eyebrow && (
        <span className="relative mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#D4A43A]/45 bg-[#FFF9EB]/95 px-3 py-0.5 text-[10px] font-bold tracking-[0.2em] text-[#8A560B] uppercase shadow-[0_1px_4px_rgba(168,111,18,0.12)] sm:text-[11px]">
          <span className="text-[#C89328]" aria-hidden="true">
            ✦
          </span>
          <span>{eyebrow}</span>
          <span className="text-[#C89328]" aria-hidden="true">
            ✦
          </span>
        </span>
      )}

      {/* Ornate crest + section title */}
      <div className="relative flex items-center justify-center gap-2.5 sm:gap-5">
        <svg
          width="64"
          height="28"
          viewBox="0 0 64 28"
          fill="none"
          aria-hidden="true"
          className="h-5 w-11 shrink-0 text-[#B88322] sm:h-7 sm:w-16"
        >
          <path
            d="M60 14H22"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M22 14C17 14 14 9 9 9C5 9 3 12 4 15C5 18 9 19 12 17C14 15.5 13.5 12.5 11 12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M36 14C32 9 27 7 23 8C25 12 30 14 36 14Z"
            fill="#2E5D2B"
            opacity="0.88"
          />
          <path
            d="M48 14C44 19 39 21 35 20C37 16 42 14 48 14Z"
            fill="#2E5D2B"
            opacity="0.88"
          />
          <circle cx="59" cy="14" r="2.2" fill="#D4A028" />
        </svg>

        <h2
          id={headingId}
          className={`font-serif text-[clamp(26px,3.8vw,48px)] font-extrabold leading-[1.08] tracking-[0.06em] text-[#681b18] drop-shadow-[0_2px_0_rgba(255,248,230,0.9)] ${
            uppercase ? "uppercase tracking-[0.09em]" : ""
          }`}
        >
          {title}
        </h2>

        <svg
          width="64"
          height="28"
          viewBox="0 0 64 28"
          fill="none"
          aria-hidden="true"
          className="h-5 w-11 shrink-0 -scale-x-100 text-[#B88322] sm:h-7 sm:w-16"
        >
          <path
            d="M60 14H22"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M22 14C17 14 14 9 9 9C5 9 3 12 4 15C5 18 9 19 12 17C14 15.5 13.5 12.5 11 12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M36 14C32 9 27 7 23 8C25 12 30 14 36 14Z"
            fill="#2E5D2B"
            opacity="0.88"
          />
          <path
            d="M48 14C44 19 39 21 35 20C37 16 42 14 48 14Z"
            fill="#2E5D2B"
            opacity="0.88"
          />
          <circle cx="59" cy="14" r="2.2" fill="#D4A028" />
        </svg>
      </div>

      {/* Sculpted lotus & diamond filigree divider */}
      <div
        aria-hidden="true"
        className="mt-1.5 flex items-center justify-center gap-2.5 text-[#C89B42]"
      >
        <span className="h-[1.5px] w-16 bg-gradient-to-r from-transparent to-[#C89B42] sm:w-32" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#C89B42]" />
        <svg width="28" height="18" viewBox="0 0 26 18" fill="none">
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
        <span className="h-[1.5px] w-16 bg-gradient-to-l from-transparent to-[#C89B42] sm:w-32" />
      </div>

      {subtitle && (
        <p className="relative mt-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#5B4938] uppercase sm:text-[12px]">
          {subtitle}
        </p>
      )}

      {seeAllHref && (
        <Link
          href={seeAllHref}
          className="relative mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#1b7a3d] hover:underline"
        >
          <span>{seeAllLabel}</span>
          <span aria-hidden="true">›</span>
        </Link>
      )}
    </div>
  );
}
