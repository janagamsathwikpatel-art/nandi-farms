"use client";

/**
 * Renders the exact uploaded milk-drip header image without modifications.
 */
export default function MilkDripHeaderCanvas() {
  return (
    <div
      className="pointer-events-none absolute top-0 right-0 left-0 z-[1] select-none"
      aria-hidden="true"
    >
      <img
        src="/images/milk-header-v3.png"
        alt=""
        className="block h-auto w-full object-contain"
      />
    </div>
  );
}
