"use client";

/**
 * Renders just the photorealistic 3D white milk-falling drips directly from y = 0
 * across both the hero section and all subpages (zero separate flat top bar or seam).
 */
export default function MilkDripHeaderCanvas() {
  return (
    <div
      className="pointer-events-none absolute top-0 right-0 left-0 z-[1] select-none"
      aria-hidden="true"
    >
      <img
        src="/images/milk-header-drip.png"
        alt=""
        className="block h-[175px] w-full object-fill drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] sm:h-[245px]"
      />
    </div>
  );
}
