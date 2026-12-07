"use client";

/**
 * Renders the photorealistic 3D white milk-drip overlay seamlessly beneath
 * the navigation bar across both the hero section and all subpages.
 */
export default function MilkDripHeaderCanvas() {
  return (
    <div
      className="pointer-events-none absolute top-0 right-0 left-0 z-[1] select-none"
      aria-hidden="true"
    >
      {/* Solid milk backing matching exact inner drip RGB (#eae9ea) */}
      <div
        className="h-[68px] w-full sm:h-[78px]"
        style={{
          background: "linear-gradient(180deg, #F6F5F6 0%, #EAE9EA 100%)",
        }}
      />
      {/* Photorealistic 3D milk drips & droplets blending seamlessly below nav bar */}
      <img
        src="/images/milk-header-drip.png"
        alt=""
        className="-mt-3 block h-[135px] w-full object-fill drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] sm:-mt-4 sm:h-[195px]"
      />
    </div>
  );
}
