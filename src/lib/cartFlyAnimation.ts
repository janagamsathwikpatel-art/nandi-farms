"use client";

/**
 * Triggers a playful sparkle burst + glowing golden-ring product orb that arcs
 * from the clicked "Add to cart" button into the header Basket/Cart icon.
 */
export function triggerCartFlyAnimation(
  sourceEl: HTMLElement | null,
  imageSrc?: string,
) {
  if (typeof window === "undefined" || !sourceEl) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const startRect = sourceEl.getBoundingClientRect();
  const startX = startRect.left + startRect.width / 2;
  const startY = startRect.top + startRect.height / 2;

  // Locate visible header basket target (homepage .pd-basket-btn or subpage .nf-basket)
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>(
      ".pd-basket-btn, .nf-basket, a[href='/checkout']",
    ),
  );
  const targetEl =
    candidates.find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.top < 140;
    }) || candidates[0];

  const endRect = targetEl
    ? targetEl.getBoundingClientRect()
    : new DOMRect(window.innerWidth - 70, 32, 40, 24);
  const endX = endRect.left + endRect.width / 2;
  const endY = endRect.top + endRect.height / 2;

  // Overlay container
  const layer = document.createElement("div");
  layer.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;";
  document.body.appendChild(layer);

  // 1. Button golden glow pulse
  const ring = document.createElement("div");
  ring.style.cssText = `
    position:fixed;
    left:${startRect.left}px;
    top:${startRect.top}px;
    width:${startRect.width}px;
    height:${startRect.height}px;
    border-radius:999px;
    border:3px solid #f5be2e;
    box-shadow:0 0 18px rgba(245,190,46,0.55);
    pointer-events:none;
  `;
  layer.appendChild(ring);
  ring.animate(
    [
      { transform: "scale(0.96)", opacity: 1 },
      { transform: "scale(1.16)", opacity: 0 },
    ],
    { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
  );

  // 2. Sparkle burst around clicked button
  const colors = ["#f5be2e", "#4e6b1d", "#ee8254", "#f5be2e", "#4e6b1d"];
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI * 2 * i) / 10 + (i % 2 === 0 ? 0.1 : -0.1);
    const dist = 34 + (i % 3) * 14;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const p = document.createElement("div");
    const isStar = i % 2 === 0;
    const col = colors[i % colors.length];
    p.innerHTML = isStar ? "✦" : "•";
    p.style.cssText = `
      position:fixed;
      left:${startX}px;
      top:${startY}px;
      font-size:${isStar ? 16 : 18}px;
      line-height:1;
      color:${col};
      transform:translate(-50%,-50%);
      pointer-events:none;
    `;
    layer.appendChild(p);
    p.animate(
      [
        { transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.15)`,
          opacity: 1,
          offset: 0.45,
        },
        {
          transform: `translate(calc(-50% + ${dx * 1.35}px), calc(-50% + ${dy * 1.35}px)) scale(0.3)`,
          opacity: 0,
        },
      ],
      { duration: 560, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
    );
  }

  // 3. Curved flying product orb with golden halo + trailing sparkles
  const ctrlX = (startX + endX) / 2 + (endX >= startX ? 40 : -40);
  const ctrlY = Math.min(startY, endY) - 130;

  const orb = document.createElement("div");
  orb.style.cssText = `
    position:fixed;
    left:0;
    top:0;
    width:52px;
    height:52px;
    border-radius:999px;
    background:#fffcf5;
    border:3px solid #f5be2e;
    box-shadow:0 0 0 6px rgba(245,190,46,0.28), 0 10px 24px rgba(0,0,0,0.18);
    overflow:hidden;
    display:flex;
    align-items:center;
    justify-content:center;
    pointer-events:none;
    will-change:transform,opacity;
  `;
  if (imageSrc) {
    const img = document.createElement("img");
    img.src = imageSrc;
    img.alt = "";
    img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:999px;";
    orb.appendChild(img);
  } else {
    orb.innerHTML = `<span style="font-size:20px;color:#4e6b1d;">✦</span>`;
  }
  layer.appendChild(orb);

  const duration = 680;
  const startTime = performance.now();
  let lastTrailAt = 0;

  const spawnTrailDot = (x: number, y: number, idx: number) => {
    const dot = document.createElement("div");
    const isStar = idx % 3 === 0;
    const col = colors[idx % colors.length];
    dot.textContent = isStar ? "✦" : "•";
    dot.style.cssText = `
      position:fixed;
      left:${x}px;
      top:${y}px;
      font-size:${isStar ? 14 : 16}px;
      line-height:1;
      color:${col};
      transform:translate(-50%,-50%);
      pointer-events:none;
    `;
    layer.appendChild(dot);
    dot.animate(
      [
        { transform: "translate(-50%, -50%) scale(1)", opacity: 0.95 },
        { transform: "translate(-50%, -50%) scale(0.2)", opacity: 0 },
      ],
      { duration: 360, easing: "ease-out", fill: "forwards" },
    );
  };

  let trailIdx = 0;
  const step = (now: number) => {
    const rawT = Math.min(1, (now - startTime) / duration);
    // Ease-in-out cubic
    const t =
      rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

    const x =
      (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * ctrlX + t * t * endX;
    const y =
      (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * ctrlY + t * t * endY;
    const scale = rawT < 0.25 ? 0.75 + rawT * 1.4 : Math.max(0.42, 1.1 - rawT * 0.65);

    orb.style.transform = `translate3d(${x - 26}px, ${y - 26}px, 0) scale(${scale})`;
    orb.style.opacity = rawT > 0.88 ? String((1 - rawT) / 0.12) : "1";

    if (now - lastTrailAt > 36 && rawT < 0.92) {
      lastTrailAt = now;
      spawnTrailDot(x, y, trailIdx++);
    }

    if (rawT < 1) {
      requestAnimationFrame(step);
    } else {
      // 4. Header basket celebration pop
      if (targetEl) {
        targetEl.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.24)", offset: 0.4 },
            { transform: "scale(0.95)", offset: 0.75 },
            { transform: "scale(1)" },
          ],
          { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }
      const halo = document.createElement("div");
      halo.style.cssText = `
        position:fixed;
        left:${endX - 28}px;
        top:${endY - 18}px;
        width:56px;
        height:36px;
        border-radius:999px;
        border:3px solid #f5be2e;
        pointer-events:none;
      `;
      layer.appendChild(halo);
      halo.animate(
        [
          { transform: "scale(0.75)", opacity: 1 },
          { transform: "scale(1.45)", opacity: 0 },
        ],
        { duration: 420, easing: "ease-out", fill: "forwards" },
      );

      setTimeout(() => {
        layer.remove();
      }, 450);
    }
  };

  requestAnimationFrame(step);
}
