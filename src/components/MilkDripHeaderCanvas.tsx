"use client";

/**
 * Renders the looping animated milk-drip header video directly without
 * modifying or keying out its background, with a soft bottom-edge blend
 * so the complete milk drops flow smoothly above the hero and subpages.
 */
export default function MilkDripHeaderCanvas() {
  return (
    <div
      className="pointer-events-none absolute top-0 right-0 left-0 z-[1] overflow-hidden select-none"
      aria-hidden="true"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)",
      }}
    >
      <video
        src="/videos/nandi-milk-header.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="block h-[165px] w-full object-cover object-top sm:h-[220px]"
      />
    </div>
  );
}
