import React from "react";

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
 * Quiet Heritage minimal section heading:
 * small uppercase taupe eyebrow, crisp maroon serif title, and a fine gold diamond hairline divider.
 */
export default function SectionEmblemHeader({
  title,
  eyebrow = "NANDI FARMS",
  subtitle,
  headingId,
  uppercase = false,
  className = "mb-6 sm:mb-8",
}: SectionEmblemHeaderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center text-center ${className}`}
    >
      <p className="mb-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7D6C5A]">
        {eyebrow}
      </p>

      <h2
        id={headingId}
        className={`font-serif font-semibold text-[#681b18] text-[26px] sm:text-[32px] md:text-[36px] leading-[1.15] tracking-[-0.015em] ${
          uppercase ? "uppercase" : ""
        }`}
      >
        {title}
      </h2>

      {/* Minimalist gold hairline divider with central diamond */}
      <div
        className="mt-3 flex items-center justify-center gap-3"
        aria-hidden="true"
      >
        <span className="block h-[1px] w-10 sm:w-12 bg-[#C8A45D]/70" />
        <span className="block h-1.5 w-1.5 rotate-45 bg-[#B58E43]" />
        <span className="block h-[1px] w-10 sm:w-12 bg-[#C8A45D]/70" />
      </div>

      {subtitle ? (
        <p className="mt-2.5 max-w-xl text-xs sm:text-sm text-[#6E5D4F] leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
