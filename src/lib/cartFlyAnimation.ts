"use client";

/**
 * Triggers a 2-phase celebration animation when clicking "Add to cart":
 * 1) A slow, rich 5-orb cascade of golden-halo product orbs + sparkles arcs into the header Basket.
 * 2) Upon landing, the Basket pops and showers mini product orbs + golden/green/coral sparkles
 *    falling gently down across the website viewport.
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

  const layer = document.createElement("div");
  layer.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;";
  document.body.appendChild(layer);

  const colors = ["#f5be2e", "#4e6b1d", "#ee8254", "#f5be2e", "#74a12e"];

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
    box-shadow:0 0 22px rgba(245,190,46,0.65);
    pointer-events:none;
  `;
  layer.appendChild(ring);
  ring.animate(
    [
      { transform: "scale(0.95)", opacity: 1 },
      { transform: "scale(1.22)", opacity: 0 },
    ],
    { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
  );

  // 2. 18-particle celebration burst around clicked button
  for (let i = 0; i < 18; i++) {
    const angle = (Math.PI * 2 * i) / 18 + (i % 2 === 0 ? 0.08 : -0.08);
    const dist = 42 + (i % 3) * 18;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const p = document.createElement("div");
    const isStar = i % 2 === 0;
    const col = colors[i % colors.length];
    p.textContent = isStar ? "✦" : "•";
    p.style.cssText = `
      position:fixed;
      left:${startX}px;
      top:${startY}px;
      font-size:${isStar ? 18 : 20}px;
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
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.2)`,
          opacity: 1,
          offset: 0.45,
        },
        {
          transform: `translate(calc(-50% + ${dx * 1.45}px), calc(-50% + ${dy * 1.45}px)) scale(0.3)`,
          opacity: 0,
        },
      ],
      { duration: 850, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
    );
  }

  const spawnSparkle = (x: number, y: number, idx: number, dur = 620) => {
    const dot = document.createElement("div");
    const isStar = idx % 2 === 0;
    const col = colors[idx % colors.length];
    dot.textContent = isStar ? "✦" : "•";
    const ox = ((idx % 5) - 2) * 5;
    const oy = ((idx % 3) - 1) * 5;
    dot.style.cssText = `
      position:fixed;
      left:${x + ox}px;
      top:${y + oy}px;
      font-size:${isStar ? 16 : 18}px;
      line-height:1;
      color:${col};
      transform:translate(-50%,-50%);
      pointer-events:none;
    `;
    layer.appendChild(dot);
    dot.animate(
      [
        { transform: "translate(-50%, -50%) scale(1.05)", opacity: 0.95 },
        { transform: "translate(-50%, -50%) scale(0.2)", opacity: 0 },
      ],
      { duration: dur, easing: "ease-out", fill: "forwards" },
    );
  };

  // Phase 2: All-at-once Basket burst & falling rain across the website
  const triggerFallingShower = () => {
    if (targetEl) {
      targetEl.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.28)", offset: 0.35 },
          { transform: "scale(0.94)", offset: 0.7 },
          { transform: "scale(1)" },
        ],
        { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }

    const halo = document.createElement("div");
    halo.style.cssText = `
      position:fixed;
      left:${endX - 34}px;
      top:${endY - 22}px;
      width:68px;
      height:44px;
      border-radius:999px;
      border:3px solid #f5be2e;
      box-shadow:0 0 20px rgba(245,190,46,0.7);
      pointer-events:none;
    `;
    layer.appendChild(halo);
    halo.animate(
      [
        { transform: "scale(0.7)", opacity: 1 },
        { transform: "scale(1.7)", opacity: 0 },
      ],
      { duration: 600, easing: "ease-out", fill: "forwards" },
    );

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // 10 mini product orbs + 24 golden/green/coral sparkles falling down together across the screen
    const totalFalling = 34;
    for (let i = 0; i < totalFalling; i++) {
      const isOrb = i < 10;
      const el = document.createElement("div");

      if (isOrb) {
        const size = 30 + (i % 3) * 8;
        el.style.cssText = `
          position:fixed;
          left:0;
          top:0;
          width:${size}px;
          height:${size}px;
          border-radius:999px;
          background:#fffcf5;
          border:2.5px solid #f5be2e;
          box-shadow:0 0 0 4px rgba(245,190,46,0.24), 0 8px 18px rgba(0,0,0,0.14);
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
          img.style.cssText =
            "width:100%;height:100%;object-fit:cover;border-radius:999px;";
          el.appendChild(img);
        } else {
          el.innerHTML = `<span style="font-size:15px;color:#4e6b1d;">✦</span>`;
        }
      } else {
        const isStar = i % 2 === 0;
        const col = colors[i % colors.length];
        el.textContent = isStar ? "✦" : "•";
        el.style.cssText = `
          position:fixed;
          left:0;
          top:0;
          font-size:${isStar ? 18 + (i % 3) * 4 : 16 + (i % 3) * 4}px;
          line-height:1;
          color:${col};
          pointer-events:none;
          will-change:transform,opacity;
        `;
      }

      layer.appendChild(el);

      // Spread out from the Basket across the whole width as they fall down
      const spreadX =
        endX + ((i / totalFalling) * vw * 0.92 - vw * 0.82) + ((i % 3) - 1) * 28;
      const clampedEndX = Math.max(24, Math.min(vw - 36, spreadX));
      const midX = endX + (clampedEndX - endX) * 0.45;
      const midY = endY + 55 + (i % 4) * 28;
      const dropY = vh + 50;
      const rot = ((i % 2 === 0 ? 1 : -1) * (120 + (i % 5) * 45));
      const fallDur = 1350 + (i % 5) * 140;
      const delay = (i % 4) * 45;

      el.animate(
        [
          {
            transform: `translate3d(${endX}px, ${endY}px, 0) scale(0.45) rotate(0deg)`,
            opacity: 1,
          },
          {
            transform: `translate3d(${midX}px, ${midY}px, 0) scale(1.05) rotate(${rot * 0.4}deg)`,
            opacity: 1,
            offset: 0.25,
          },
          {
            transform: `translate3d(${clampedEndX}px, ${dropY}px, 0) scale(0.85) rotate(${rot}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: fallDur,
          delay,
          easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          fill: "forwards",
        },
      );
    }

    setTimeout(() => {
      layer.remove();
    }, 2200);
  };

  // Phase 1: 5 staggered golden-halo product orbs gliding slowly along arc to Basket
  const ctrlX = (startX + endX) / 2 + (endX >= startX ? 45 : -45);
  const ctrlY = Math.min(startY, endY) - 145;
  const orbDelays = [0, 120, 240, 360, 480];
  const orbSizes = [50, 42, 36, 30, 26];
  const flyDuration = 1250;
  let landedCount = 0;

  orbDelays.forEach((delay, idx) => {
    const size = orbSizes[idx];
    const half = size / 2;
    const orb = document.createElement("div");
    orb.style.cssText = `
      position:fixed;
      left:0;
      top:0;
      width:${size}px;
      height:${size}px;
      border-radius:999px;
      background:#fffcf5;
      border:3px solid #f5be2e;
      box-shadow:0 0 0 6px rgba(245,190,46,0.26), 0 10px 24px rgba(0,0,0,0.18);
      overflow:hidden;
      display:flex;
      align-items:center;
      justify-content:center;
      opacity:0;
      pointer-events:none;
      will-change:transform,opacity;
    `;
    if (imageSrc) {
      const img = document.createElement("img");
      img.src = imageSrc;
      img.alt = "";
      img.style.cssText =
        "width:100%;height:100%;object-fit:cover;border-radius:999px;";
      orb.appendChild(img);
    } else {
      orb.innerHTML = `<span style="font-size:18px;color:#4e6b1d;">✦</span>`;
    }
    layer.appendChild(orb);

    const orbStart = performance.now() + delay;
    let lastTrail = 0;
    let trailIdx = idx;

    const tick = (now: number) => {
      if (now < orbStart) {
        requestAnimationFrame(tick);
        return;
      }
      const rawT = Math.min(1, (now - orbStart) / flyDuration);
      const t =
        rawT < 0.5
          ? 4 * rawT * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      const x =
        (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * ctrlX + t * t * endX;
      const y =
        (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * ctrlY + t * t * endY;
      const scale =
        rawT < 0.2 ? 0.7 + rawT * 1.6 : Math.max(0.45, 1.05 - rawT * 0.55);

      orb.style.transform = `translate3d(${x - half}px, ${y - half}px, 0) scale(${scale})`;
      orb.style.opacity = rawT > 0.9 ? String((1 - rawT) / 0.1) : "1";

      if (idx === 0 && now - lastTrail > 45 && rawT < 0.94) {
        lastTrail = now;
        spawnSparkle(x, y, trailIdx++);
      }

      if (rawT < 1) {
        requestAnimationFrame(tick);
      } else {
        orb.remove();
        landedCount++;
        if (landedCount === orbDelays.length) {
          triggerFallingShower();
        }
      }
    };

    requestAnimationFrame(tick);
  });
}
