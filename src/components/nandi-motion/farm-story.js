import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export const chapters = [
  { name: "Beginnings", progress: 0 },
  { name: "Milk", progress: 0.27 },
  { name: "Harvest", progress: 0.5 },
  { name: "Eggs", progress: 0.75 },
  { name: "Together", progress: 1 },
];
const clamp = THREE.MathUtils.clamp;
const norm = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const smooth = (t) => t * t * (3 - 2 * t);
const mix = THREE.MathUtils.lerp;
function track(keys, p) {
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i][0])
      return mix(
        keys[i - 1][1],
        keys[i][1],
        smooth(norm(p, keys[i - 1][0], keys[i][0])),
      );
  }
  return keys.at(-1)[1];
}
function normalize(object, size) {
  object.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(object),
    center = box.getCenter(new THREE.Vector3()),
    extent = box.getSize(new THREE.Vector3());
  object.position.sub(center);
  const outer = new THREE.Group(),
    inner = new THREE.Group();
  inner.add(object);
  inner.scale.setScalar(size / Math.max(extent.x, extent.y, extent.z));
  outer.add(inner);
  return outer;
}
function splitHeadings(root) {
  const originals = [];
  root.querySelectorAll(".split-heading").forEach((el) => {
    originals.push([el, el.innerHTML]);
    const accessible = el.cloneNode(true);
    accessible.querySelectorAll("br").forEach((br) => br.replaceWith(" "));
    el.setAttribute(
      "aria-label",
      accessible.textContent.replace(/\s+/g, " ").trim(),
    );
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
      nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const f = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((word) => {
        if (/^\s+$/.test(word)) {
          f.append(document.createTextNode(word));
          return;
        }
        const wrap = document.createElement("span");
        wrap.className = "split-word";
        wrap.setAttribute("aria-hidden", "true");
        [...word].forEach((ch) => {
          const s = document.createElement("span");
          s.className = "split-char";
          s.textContent = ch;
          wrap.append(s);
        });
        f.append(wrap);
      });
      node.replaceWith(f);
    });
  });
  return () =>
    originals.forEach(([el, html]) => {
      el.innerHTML = html;
      el.removeAttribute("aria-label");
    });
}

export function createFarmStory(root, callbacks) {
  let disposed = false,
    frame = 0,
    renderer,
    composer,
    scene,
    camera,
    environment,
    ctx,
    master,
    trigger,
    cleanupText = () => {},
    observer;
  let paused = false,
    lastChapter = -1,
    small = innerWidth <= 760;
  const state = { p: 0 };
  const q = (s) => root.querySelector(s),
    qa = (s) => [...root.querySelectorAll(s)];
  const groups = {},
    produce = [],
    resources = new Set(),
    rimClones = [],
    photoActors = [];
  let photoBack, photoFront;
  const pointer = { x: 0, y: 0 };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let photoFillUniform = { value: 0.04 };
  let capBase = 1.6;
  const stage = q(".story-stage");
  function go(p) {
    const max = ScrollTrigger.maxScroll(window);
    gsap.to(window, { duration: 0 });
    window.scrollTo({
      top: clamp(p, 0, 1) * max,
      behavior: reduced.matches ? "instant" : "smooth",
    });
  }
  function materials(object) {
    object.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
        if (o.material) {
          o.material = o.material.clone();
          o.material.roughness = 0.48;
          o.material.metalness = 0;
          o.material.envMapIntensity = 0.75;
          resources.add(o.material);
        }
        if (o.geometry) resources.add(o.geometry);
      }
    });
  }
  function show(panel, a, b, tl) {
    const el = q(panel);
    if (a === 0) {
      tl.set(el, { visibility: "visible", opacity: 1, y: 0 }, 0)
        .to(el, { opacity: 0, y: -40, duration: 1.5 }, b - 1.5)
        .set(el, { visibility: "hidden" }, b);
      return;
    }
    tl.set(el, { visibility: "visible" }, a).fromTo(
      el,
      { opacity: 0, y: small ? 28 : 35 },
      { opacity: 1, y: 0, duration: 1.8, ease: "power1.out" },
      a,
    );
    const chars = [...el.querySelectorAll(".split-char")];
    if (chars.length)
      tl.fromTo(
        chars,
        { opacity: 0, y: 18, rotate: 3 },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          duration: 1.2,
          stagger: Math.min(0.042, 1.4 / chars.length),
          ease: "power2.out",
        },
        a + 0.15,
      );
    if (b < 100)
      tl.to(
        el,
        { opacity: 0, y: -40, duration: 1.5, ease: "power1.in" },
        b - 1.5,
      ).set(el, { visibility: "hidden" }, b);
  }
  function setupTimeline() {
    cleanupText();
    cleanupText = splitHeadings(root);
    ctx?.revert();
    ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.to(state, { p: 100, duration: 100, ease: "none" }, 0);
      show(".panel-hero", 0, 8, tl);
      show(".panel-origin", 10, 16, tl);
      show(".panel-milk", 25, 34, tl);
      show(".panel-harvest", 47, 57, tl);
      show(".tray-scene", 85, 94, tl);
      show(".finale", 96, 101, tl);
      tl.fromTo(
        ".bottle-note",
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 1.5 },
        35,
      ).to(".bottle-note", { autoAlpha: 0, duration: 1 }, 41);
      tl.set(".harvest-note", { autoAlpha: 0 }, 0).fromTo(
        ".harvest-note",
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.5, immediateRender: false },
        69.5,
      ).to(".harvest-note", { autoAlpha: 0, duration: 0.7 }, 71.5);
      tl.set(".scene-word", { opacity: 1 }, 0)
        .to(".scene-word", { opacity: 0, duration: 1.5 }, 41)
        .set(
          ".scene-word",
          {
            textContent: "HARVEST",
            color: "#58724525",
            fontSize: small ? "30vw" : "17vw",
          },
          44,
        )
        .to(".scene-word", { opacity: 1, duration: 2 }, 46)
        .to(".scene-word", { opacity: 0, duration: 0.5 }, 56.7)
        .set(".scene-word", { opacity: 0 }, 74);
      const word = q(".ingredient-word");
      [
        ["TOMATOES", 58],
        ["CARROTS", 60.5],
        ["GREENS", 63],
        ["PEPPERS", 65.5],
      ].forEach(([text, t], i) => {
        const accent = q(`.ingredient-accent-${["tomato", "carrot", "broccoli", "pepper"][i]}`);
        tl.set(accent, { opacity: 0, rotation: -14, x: innerWidth * 0.55, y: small ? 35 : 30 }, 0)
          .to(accent, { opacity: 1, duration: 0.3 }, t)
          .to(accent, { x: -innerWidth * 0.45, duration: 2.4, ease: "none" }, t)
          .to(accent, { opacity: 0, duration: 0.35, ease: "none" }, t + 2.05);
        tl.set(
          word,
          {
            textContent: text,
            rotation: -14,
            opacity: 0,
            x: innerWidth * 0.55,
            y: small ? 35 : 30,
            color: ["#a80c08", "#b85a1f", "#45652d", "#707e22"][i],
          },
          t,
        )
          .to(word, { opacity: 1, duration: 0.3 }, t)
          .to(
            word,
            {
              x: -innerWidth * 0.45,
              duration: 2.4,
              ease: "none",
            },
            t,
          )
          .to(
            word,
            {
              opacity: 0,
              duration: 0.35,
              ease: "none",
            },
            t + 2.05,
          );
      });
      tl.set(".egg-reveal", { autoAlpha: 0 }, 0)
        .to(".egg-reveal", { autoAlpha: 1, duration: 0.7 }, 74)
        .fromTo(".egg-reveal-whole", { autoAlpha: 0, scale: 0.8, yPercent: 10 }, { autoAlpha: 1, scale: 1, yPercent: 0, duration: 1.1 }, 75)
        .to(".egg-reveal-whole", { autoAlpha: 0, duration: 0.15 }, 77.2)
        .set(".egg-reveal-shell", { autoAlpha: 1 }, 77.2)
        .fromTo(".egg-reveal-shell-top", { yPercent: 0 }, { yPercent: -75, duration: 1.5, ease: "power1.inOut" }, 77.2)
        .fromTo(".egg-reveal-shell-bottom", { yPercent: 0 }, { yPercent: 32, duration: 1.5, ease: "power1.inOut" }, 77.2)
        .fromTo(".egg-reveal-word, .egg-reveal-title", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 78.4)
        .fromTo(".egg-reveal-small", { autoAlpha: 0, x: 0, y: 0, scale: 0.3 }, {
          autoAlpha: 1, x: (i) => [-280, 260, -350, 355, -280, 280][i] * (small ? Math.min(0.8, (innerWidth / 2 - 45) / 355) : 1),
          y: (i) => [-140, -140, -15, -15, 125, 125][i] * (small ? 0.55 : 1),
          scale: 1, duration: 1.5, stagger: 0.12, ease: "power1.out",
        }, 78.5)
        .to(".egg-reveal", { autoAlpha: 0, duration: 0.8 }, 84.2);

      master = tl;
      trigger = ScrollTrigger.create({
        trigger: q(".story-scroll"),
        start: "top top",
        end: "bottom bottom",
        animation: tl,
        scrub: reduced.matches ? true : 0.7,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress * 100;
          const idx = p < 18 ? 0 : p < 43 ? 1 : p < 74 ? 2 : p < 95 ? 3 : 4;
          if (idx !== lastChapter) {
            lastChapter = idx;
            callbacks.onChapter(idx);
          }
          q(".progress-track i").style.transform = `scaleX(${self.progress})`;
          const visibility = [
            [".panel-hero", 0, 8],
            [".panel-origin", 10, 16],
            [".panel-milk", 25, 34],
            [".panel-harvest", 47, 57],
            [".tray-scene", 85, 94],
            [".finale", 96, 101],
          ];
          visibility.forEach(([sel, a, b]) =>
            q(sel).classList.toggle("is-active", p >= a && p < b),
          );
          root.dataset.scene =
            p < 43 ? "milk" : p < 74 ? "harvest" : p < 95 ? "eggs" : "together";
          root.dataset.eggReveal = String(p >= 74 && p < 85);
          root.dataset.progress = self.progress.toFixed(3);
        },
      });
    }, root);
    ScrollTrigger.refresh();
  }
  const bg0 = new THREE.Color("#f4eddf"),
    bg1 = new THREE.Color("#e4ebce"),
    bg2 = new THREE.Color("#edddc8"),
    bg3 = new THREE.Color("#f1e7d4"),
    background = new THREE.Color();
  function paintEggs(p) {
    const eggs = qa(".flying-egg"),
      w = innerWidth,
      h = innerHeight;
    const appear = smooth(norm(p, 75.7, 78));
    const hen = q(".farm-hen"),
      henScale = small ? 0.5 : 0.7,
      walking = norm(p, 73, 77);
    const henX = track(
      [
        [0, -350],
        [73, -350],
        [76, w * 0.71],
        [77, w * 0.72],
        [80, w + 350],
        [100, w + 350],
      ],
      p,
    );
    const bob = Math.sin(walking * 40) * 1.6;
    gsap.set(hen, {
      x: henX,
      y: h * (small ? 0.77 : 0.73) - 340 * henScale,
      scale: henScale,
      opacity: smooth(norm(p, 73, 74)) * (1 - smooth(norm(p, 78, 80))),
      transformOrigin: "0 0",
    });
    q(".hen-body").style.transform =
      `translateY(${bob}px) rotate(${Math.sin(walking * 20) * 1.2}deg)`;
    [0, 1].forEach((i) => {
      const phase = walking * 36 + i * Math.PI,
        hx = i === 0 ? 113 : 173,
        hy = 284 + bob,
        ax = hx + Math.sin(phase) * 18,
        ay = 330 - Math.max(0, Math.cos(phase)) * 16,
        dx = ax - hx,
        dy = ay - hy,
        d = clamp(Math.hypot(dx, dy), 1, 65.9),
        a =
          Math.atan2(dy, dx) +
          Math.acos(clamp((32 * 32 + d * d - 34 * 34) / (64 * d), -1, 1)),
        kx = hx + Math.cos(a) * 32,
        ky = hy + Math.sin(a) * 32,
        b = Math.atan2(ay - ky, ax - kx);
      q(`.hen-upper-${i}`).style.transform =
        `translate(${hx - 3.5}px,${hy}px) rotate(${(a * 180) / Math.PI - 90}deg)`;
      q(`.hen-lower-${i}`).style.transform =
        `translate(${kx - 3.5}px,${ky}px) rotate(${(b * 180) / Math.PI - 90}deg)`;
      q(`.hen-foot-${i}`).style.transform =
        `translate(${ax - 8.14}px,${ay - 0.86}px)`;
    });
    const travel = smooth(norm(p, 81.5, 88));
    const dock = smooth(norm(p, 88, 92));
    const exit = Math.pow(norm(p, 92.5, 94), 2);
    eggs.forEach((egg, i) => {
      const width = i === 0 ? 140 : 129,
        height = i === 0 ? 195 : 180;
      const start = {
        x: w * (small ? (i === 0 ? 0.4 : 0.76) : i === 0 ? 0.67 : 0.88),
        y: h * (small ? 0.78 : 0.59),
        s: small ? 0.8 : 1.2,
      };
      const mid = {
        x: w * (i === 0 ? 0.29 : 0.71),
        y: h * (small ? 0.56 : 0.52),
        s: small ? 0.95 : 1.35,
      };
      const rect = q(
        `.tray-destination[data-colour="${i === 0 ? "brown" : "white"}"]`,
      ).getBoundingClientRect();
      const target = {
        x: rect.left + rect.width / 2,
        y:
          rect.bottom -
          (height * Math.min(rect.width / width, rect.height / height)) / 2,
        s: Math.min(rect.width / width, rect.height / height) * 0.98,
      };
      let x =
          mix(start.x, mid.x, travel) +
          Math.sin(travel * Math.PI) * (i === 0 ? -1 : 1) * (small ? 35 : 100),
        y =
          mix(start.y, mid.y, travel) -
          Math.sin(travel * Math.PI) * (small ? 30 : 70),
        s = mix(start.s, mid.s, travel);
      const arc = Math.sin(dock * Math.PI);
      x = mix(x, target.x, dock) + arc * (i === 0 ? -1 : 1) * (small ? 30 : 85);
      y = mix(y, target.y, dock) - arc * (small ? 75 : 125);
      s = mix(s, target.s, dock);
      const roll =
        (1 - travel) * Math.sin(norm(p, 75, 81) * Math.PI) * -32 +
        (i === 0 ? -1 : 1) * arc * 10;
      gsap.set(egg, {
        x: x - width / 2,
        y: y - height / 2 + (1 - appear) * 100,
        scale: s,
        rotation: roll,
        opacity: appear * (1 - exit),
        filter: `drop-shadow(${mix(10, 1, dock)}px ${mix(14, 2, dock)}px ${mix(7, 1, dock)}px #50392135)`,
      });
      const rim = q(`.${i === 0 ? "brown" : "white"}-tray .tray-rim`),
        r = rim.getBoundingClientRect(),
        clone = rimClones[i];
      if (clone) {
        Object.assign(clone.style, {
          left: `${r.left}px`,
          top: `${r.top}px`,
          width: `${r.width}px`,
          height: `${r.height}px`,
          opacity: String(smooth(norm(p, 85, 87)) * (1 - exit)),
          clipPath: getComputedStyle(rim).clipPath,
        });
      }
    });
  }
  function update(p, time) {
    if (!groups.bottle) return;
    small = innerWidth <= 760;
    background
      .copy(bg0)
      .lerp(bg1, smooth(norm(p, 43, 48)))
      .lerp(bg2, smooth(norm(p, 72, 77)))
      .lerp(bg3, smooth(norm(p, 94, 98)));
    stage.style.backgroundColor = `#${background.getHexString()}`;
    const mobileScale = small ? 0.78 : 1;
    const xRight = small ? 0.5 : 2.55,
      yBase = small ? -1.5 : -0.08;
    const finale = smooth(norm(p, 94, 98));
    const bottle = groups.bottle;
    bottle.visible = p < 45 || p > 94;
    bottle.position.x = track(
      [
        [0, xRight],
        [34, xRight],
        [38, small ? 0 : 0.0],
        [42, small ? 1.0 : 2.3],
        [45, 2.5],
        [94, small ? -1.1 : -2.0],
        [98, small ? -1.1 : -2.0],
        [100, small ? -1.1 : -2.0],
      ],
      p,
    );
    bottle.position.y = track(
      [
        [0, yBase],
        [37, yBase],
        [45, 7],
        [93, 7],
        [94, 2.5],
        [98, small ? 1.3 : 1.25],
        [100, small ? 1.3 : 1.25],
      ],
      p,
    );
    bottle.rotation.y =
      track(
        [
          [0, -0.12],
          [7, 0.02],
          [26, 0.04],
          [34, 0.08],
          [41, Math.PI * 2 + 0.1],
          [45, Math.PI * 2 + 0.4],
          [94, 0],
          [98, 0.12],
          [100, 0.12],
        ],
        p,
      ) + (paused || reduced.matches ? 0 : Math.sin(time * 0.4) * 0.018);
    if (groups.photographic) {
      bottle.rotation.y =
        p > 34 && p < 43 ? Math.sin(norm(p, 34, 43) * Math.PI * 2) * 0.18 : 0;
    }
    bottle.rotation.z = track(
      [
        [0, 0.035],
        [34, 0],
        [42, -0.1],
        [45, -0.2],
        [94, -0.1],
        [98, 0],
      ],
      p,
    );
    bottle.scale.setScalar(
      mobileScale *
        track(
          [
            [0, 1],
            [37, 1],
            [45, 0.8],
            [94, 0.8],
            [98, 0.49],
            [100, 0.49],
          ],
          p,
        ),
    );
    const capLift = track(
      [
        [0, 0],
        [14, 0],
        [17, 0.88],
        [22, 0.88],
        [25, 0],
        [100, 0],
      ],
      p,
    );
    groups.cap.position.y = capBase + capLift;
    groups.cap.position.x = capLift * -0.8;
    groups.cap.rotation.z = capLift * -0.65;
    const fill = track(
      [
        [0, 0.03],
        [16, 0.03],
        [23, 0.96],
        [100, 0.96],
      ],
      p,
    );
    photoFillUniform.value = mix(0.04, 0.84, fill);
    groups.stream.visible = p > 16 && p < 23.3 && !reduced.matches;
    groups.stream.scale.set(0.8 + Math.sin(p * 7) * 0.15, 1, 1);
    groups.stream.position.copy(bottle.position);
    groups.stream.position.y += 3.9 * mobileScale;
    groups.stream.scale.multiplyScalar(mobileScale);
    const basket = groups.basket;
    basket.visible = (p > 40 && p < 75) || p > 94;
    basket.position.x = track(
      [
        [0, 7],
        [40, 7],
        [47, xRight],
        [56, xRight],
        [59, small ? 0 : 0.0],
        [68, small ? 0 : 0.0],
        [72, small ? 0 : 1.9],
        [75, -7],
        [94, 0],
        [98, 0],
        [100, 0],
      ],
      p,
    );
    basket.position.y = track(
      [
        [0, -0.6],
        [47, small ? -1.8 : -0.5],
        [68, small ? -1.8 : -0.5],
        [75, -4],
        [94, 3],
        [98, small ? 1.15 : 1.13],
        [100, small ? 1.15 : 1.13],
      ],
      p,
    );
    basket.rotation.y = track(
      [
        [0, -0.2],
        [56, -0.2],
        [68, Math.PI * 2 + 0.1],
        [74, Math.PI * 2 + 0.3],
        [94, -0.2],
        [100, -0.2],
      ],
      p,
    );
    basket.rotation.x = 0.1;
    basket.scale.setScalar(
      track(
        [
          [0, small ? 0.9 : 1.13],
          [72, small ? 0.9 : 1.13],
          [94, 0.8],
          [98, small ? 0.55 : 0.68],
          [100, small ? 0.55 : 0.68],
        ],
        p,
      ),
    );
    if (groups.finalEgg) {
      groups.finalEgg.visible = false;
      groups.finalEgg.position.set(small ? 1.25 : 2.15, small ? 1.25 : 1.2, 0);
      groups.finalEgg.scale.setScalar(finale * (small ? 0.75 : 1));
      groups.finalEgg.rotation.z = 0.16;
    }
    basket.updateMatrixWorld(true);
    const veggieCenter = track(
      [
        [0, xRight],
        [33, xRight],
        [38, 0],
        [43, xRight],
        [56, xRight],
        [60, 0],
        [68, 0],
        [73, 0],
        [95, 0],
      ],
      p,
    );
    produce.forEach((item) => {
      const i = item.typeIndex * 5 + item.variantIndex;
      item.object.visible = p > 10 && p < 74 && item.variantIndex < 5;
      if (!item.object.visible) return;
      const angle =
        item.seed + p * 0.08 + (paused || reduced.matches ? 0 : time * 0.08);
      const r = (small ? 1.8 : 3.5) + (i % 3) * 0.3;
      const enter = smooth(norm(p, 10 + i * 0.15, 17 + i * 0.1));
      const landing = smooth(norm(p, 67.8 + i * 0.025, 70.4 + i * 0.025));
      item.object.userData.basketLanding = landing;
      let x = veggieCenter + Math.sin(angle) * r,
        y = Math.cos(angle * 1.39 + i) * 2.9 + (1 - enter) * 8,
        z = Math.cos(angle) * 1.7;
      if (small) y = -1.8 + Math.cos(angle * 1.39 + i) * 1.2 + (1 - enter) * 8;
      const basketPosition = basket.localToWorld(new THREE.Vector3(
        (item.typeIndex - 1.5) * 0.55 + (item.variantIndex - 2) * 0.14,
        0.10 + (item.variantIndex % 3) * 0.16,
        -0.30 + (item.variantIndex % 3) * 0.22,
      ));
      x = mix(x, basketPosition.x, landing);
      y = mix(y, basketPosition.y, landing);
      z = mix(z, basketPosition.z, landing);
      item.object.position.set(x, y, z);
      const size = mix(item.base, item.base * 0.75 * basket.scale.x, landing);
      item.object.scale.setScalar(size);
      item.object.rotation.set(0, 0, mix(Math.sin(angle * 0.7) * 0.65, (item.variantIndex - 2) * 0.08, landing));
      // Once the vegetables reach the basket, render them in the 3D scene so
      // its actual front and back weave can occlude them naturally.
      const prop = item.object.children[0];
      prop.material.visible = landing > 0.9;
      prop.material.depthWrite = landing > 0.9;
    });
    if (groups.finalHarvest) groups.finalHarvest.visible = p > 94;
    if (groups.ground) groups.ground.visible = false;
    groups.ambientEggs?.forEach((egg, i) => {
      egg.visible = false;
      egg.position.set(
        (small ? 1.2 : 3) + Math.sin(p * 0.25 + i * 2) * (small ? 1.1 : 2),
        Math.cos(p * 0.2 + i) * 2,
        Math.sin(i * 4) * 0.9,
      );
      egg.rotation.set(0, 0, Math.sin(p * 0.12 + i) * 0.3);
    });
    camera.position.x += (pointer.x * 0.1 - camera.position.x) * 0.035;
    camera.position.y += (pointer.y * 0.06 - camera.position.y) * 0.035;
    camera.lookAt(0, 0, 0);
    if (p >= 85 && p < 96) paintEggs(p);
    else {
      qa(".flying-egg").forEach((e) => (e.style.opacity = "0"));
      rimClones.forEach((e) => (e.style.opacity = "0"));
      q(".farm-hen").style.opacity = "0";
    }
    if (p > 94) {
      const f = smooth(norm(p, 94, 98));
      qa(".flying-egg").forEach((egg, i) => {
        const w = i === 0 ? 140 : 129,
          h = i === 0 ? 195 : 180;
        gsap.set(egg, {
          x:
            innerWidth *
              (small ? (i === 0 ? 0.82 : 0.87) : i === 0 ? 0.68 : 0.73) -
            w / 2,
          y: innerHeight * (small ? 0.35 : 0.34) - h / 2 + (1 - f) * 100,
          scale: f * (small ? 0.62 : 0.85) * (i === 0 ? 1 : 0.88),
          rotation: i === 0 ? -10 : 9,
          opacity: f,
        });
      });
    }
  }
  function paintPhotos() {
    if (!photoActors.length) return;
    scene.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);
    const point = new THREE.Vector3(),
      worldPos = new THREE.Vector3();
    const screen = (mesh, x, y, z = 0) => {
      point.set(x, y, z);
      mesh.localToWorld(point);
      point.project(camera);
      return {
        x: (point.x * 0.5 + 0.5) * innerWidth,
        y: (-0.5 * point.y + 0.5) * innerHeight,
      };
    };
    photoActors.forEach(({ mesh, node, name }) => {
      let visible = true,
        parent = mesh;
      while (parent) {
        if (!parent.visible) {
          visible = false;
          break;
        }
        parent = parent.parent;
      }
      if (mesh.material.visible) visible = false;
      node.style.display = visible ? "block" : "none";
      if (!visible) return;
      const w = mesh.geometry.parameters.width,
        h = mesh.geometry.parameters.height,
        tl = screen(mesh, -w / 2, h / 2),
        tr = screen(mesh, w / 2, h / 2),
        bl = screen(mesh, -w / 2, -h / 2),
        im = mesh.material.map.image;
      node.style.transform = `matrix(${(tr.x - tl.x) / im.width},${(tr.y - tl.y) / im.width},${(bl.x - tl.x) / im.height},${(bl.y - tl.y) / im.height},${tl.x},${tl.y})`;
      mesh.getWorldPosition(worldPos);
      const bottlePart = name.startsWith("milk-");
      const landing = mesh.parent?.userData.basketLanding || 0;
      const front = bottlePart || landing > 0.75 || worldPos.z > 0.12;
      const layer = front ? photoFront : photoBack;
      if (node.parentElement !== layer) layer.append(node);
      node.style.zIndex = String(
        bottlePart
          ? Math.round(mesh.renderOrder + 30)
          : Math.round(worldPos.z * 10 + 20),
      );
      node.style.filter = bottlePart
        ? "none"
        : `blur(${Math.max(0, Math.abs(worldPos.z) - 1.1) * 0.9}px)`;
      if (name === "milk-full")
        node.style.clipPath = `inset(${(1 - photoFillUniform.value) * 100}% 0 0 0)`;
      else if (landing > 0.75) {
        // Keep the basket's front weave in front of the produce while the
        // upper portions remain visible inside the opening.
        const rim = screen(groups.basket, 0, -0.20, 0.75);
        const clipped = Math.max(0, Math.min(100, ((bl.y - rim.y) / (bl.y - tl.y)) * 100));
        node.style.clipPath = `inset(0 0 ${clipped * smooth(norm(landing, 0.75, 1))}% 0)`;
      } else node.style.clipPath = "";
    });
  }
  async function init() {
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        premultipliedAlpha: false,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.setSize(innerWidth, innerHeight);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.93;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      q(".world").append(renderer.domElement);
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        38,
        innerWidth / innerHeight,
        0.1,
        80,
      );
      camera.position.set(0, 0, 10.5);
      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      environment = pmrem.fromScene(room, 0.04);
      scene.environment = environment.texture;
      room.dispose();
      pmrem.dispose();
      const ambient = new THREE.HemisphereLight(0xfff7e7, 0xc3cfac, 0.9);
      scene.add(ambient);
      const key = new THREE.DirectionalLight(0xfff6de, 2.1);
      key.position.set(-4, 7, 6);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.normalBias = 0.05;
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xfaffef, 1.2);
      rim.position.set(4, 3, -5);
      scene.add(rim);
      const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
      fillLight.position.set(3, 0, 6);
      scene.add(fillLight);
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new OutputPass());
      const manager = new THREE.LoadingManager();
      manager.onProgress = (url, loaded, total) =>
        callbacks.onProgress(Math.min(95, Math.round((loaded / total) * 90)));
      const loader = new GLTFLoader(manager);
      const [loadedBasket] = await Promise.all([
        loader.loadAsync("/nandi-motion/models/basket/basket.gltf"),
        ...qa(".egg-process img,.tray-art img").map((im) =>
          im.decode().catch(() => {}),
        ),
        document.fonts.ready,
      ]);
      if (disposed) return;
      const bottle = new THREE.Group();
      groups.bottle = bottle;
      scene.add(bottle);
      const basketRaw = loadedBasket.scene;
      materials(basketRaw);
      const basket = normalize(basketRaw, 3.1);
      groups.basket = basket;
      scene.add(basket);
      groups.finalHarvest = new THREE.Group();
      basket.add(groups.finalHarvest);
      groups.ambientEggs = [];
      const textureLoader = new THREE.TextureLoader(manager);
      const photoNames = [
        "milk-empty",
        "milk-full",
        "milk-cap-gold-fitted",
        "milk-stream",
        "tomato",
        "carrot",
        "broccoli",
        "pepper",
      ];
      const photoTextures = await Promise.all(
        photoNames.map((name) =>
          textureLoader.loadAsync(`/nandi-motion/photos/${name}.png`),
        ),
      );
      if (disposed) return;
      const textures = Object.fromEntries(
        photoNames.map((name, i) => [name, photoTextures[i]]),
      );
      for (const texture of photoTextures) {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      }
      photoBack = document.createElement("div");
      photoFront = document.createElement("div");
      photoBack.className = "photo-layer photo-layer-back";
      photoFront.className = "photo-layer photo-layer-front";
      stage.append(photoBack, photoFront);
      function photo(name, height) {
        const texture = textures[name],
          img = texture.image;
        const mat = new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          alphaTest: 0.012,
          depthWrite: false,
          side: THREE.DoubleSide,
          toneMapped: false,
          visible: false,
        });
        const plane = new THREE.Mesh(
          new THREE.PlaneGeometry((height * img.width) / img.height, height),
          mat,
        );
        const node = document.createElement("img");
        node.src = img.currentSrc || img.src;
        node.alt = "";
        node.width = img.width;
        node.height = img.height;
        node.className = "photo-actor";
        node.setAttribute("aria-hidden", "true");
        photoFront.append(node);
        photoActors.push({ mesh: plane, node, name });
        plane.castShadow = false;
        return plane;
      }
      bottle.clear();
      const emptyPhoto = photo("milk-empty", 4.3);
      emptyPhoto.renderOrder = 2;
      bottle.add(emptyPhoto);
      const fullPhoto = photo("milk-full", 4.3);
      fullPhoto.position.z = 0.007;
      fullPhoto.renderOrder = 3;
      fullPhoto.material.onBeforeCompile = (shader) => {
        shader.uniforms.uPhotoFill = photoFillUniform;
        shader.vertexShader =
          "varying vec2 vPhotoUv;\n" +
          shader.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\nvPhotoUv=uv;",
          );
        shader.fragmentShader =
          "uniform float uPhotoFill;varying vec2 vPhotoUv;\n" +
          shader.fragmentShader.replace(
            "#include <clipping_planes_fragment>",
            "#include <clipping_planes_fragment>\nif(vPhotoUv.y>uPhotoFill)discard;",
          );
      };
      bottle.add(fullPhoto);
      const realCap = photo("milk-cap-gold-fitted", 0.42);
      realCap.renderOrder = 5;
      realCap.position.z = 0.02;
      groups.cap = realCap;
      capBase = 1.98;
      bottle.add(realCap);
      if (groups.stream) scene.remove(groups.stream);
      const realStream = photo("milk-stream", 3.6);
      realStream.renderOrder = 5;
      scene.add(realStream);
      groups.stream = realStream;
      produce.forEach((item) => scene.remove(item.object));
      produce.length = 0;
      ["tomato", "carrot", "broccoli", "pepper"].forEach((name, index) => {
        for (let n = 0; n < 5; n++) {
          const prop = photo(name, index === 1 ? 1.5 : 1.05),
            anchor = new THREE.Group();
          anchor.add(prop);
          scene.add(anchor);
          produce.push({
            object: anchor,
            typeIndex: index,
            variantIndex: n,
            base: 0.8 + (n % 3) * 0.15,
            seed: n * 2.3 + index * 1.7,
          });
        }
      });
      groups.finalHarvest.clear();
      for (let i = 0; i < 9; i++) {
        const type = i % 4,
          name = ["tomato", "carrot", "broccoli", "pepper"][type],
          prop = photo(name, type === 1 ? 1.4 : 1.05);
        prop.position.set(
          ((i % 3) - 1) * 0.75,
          0.34 + Math.floor(i / 3) * 0.08,
          -0.30 + Math.floor(i / 3) * 0.22,
        );
        prop.rotation.z = (i % 2 ? 1 : -1) * 0.25;
        if (type === 1) prop.scale.setScalar(0.75);
        // Render inside the 3D basket so its front rim overlaps the produce.
        prop.material.visible = true;
        prop.material.depthWrite = true;
        groups.finalHarvest.add(prop);
      }
      groups.ambientEggs.forEach((e) => scene.remove(e));
      groups.ambientEggs = [];
      const eggTexture = await textureLoader.loadAsync(
        "/nandi-motion/egg-brown-body.png",
      );
      eggTexture.colorSpace = THREE.SRGBColorSpace;
      for (let i = 0; i < 4; i++) {
        const e = new THREE.Mesh(
          new THREE.PlaneGeometry(0.35 + (i % 2) * 0.15, 0.5 + (i % 2) * 0.2),
          new THREE.MeshBasicMaterial({
            map: eggTexture,
            transparent: true,
            depthWrite: false,
            alphaTest: 0.4,
            toneMapped: false,
          }),
        );
        scene.add(e);
        groups.ambientEggs.push(e);
      }
      groups.photographic = true;
      qa(".tray-rim").forEach((rim) => {
        const clone = rim.cloneNode();
        clone.className = "floating-tray-rim";
        clone.setAttribute("aria-hidden", "true");
        stage.append(clone);
        rimClones.push(clone);
      });
      setupTimeline();
      callbacks.onProgress(100);
      callbacks.onReady();
      let clock = 0,
        lastTime = performance.now();
      const loop = (now) => {
        if (disposed) return;
        if (!paused && !reduced.matches)
          clock += Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        const rawP = state.p,
          p = reduced.matches
            ? rawP < 8
              ? 0
              : rawP < 16
                ? 12
                : rawP < 43
                  ? 27
                  : rawP < 57
                    ? 50
                  : rawP < 68
                      ? rawP
                      : rawP < 73
                        ? 69
                      : rawP < 85
                        ? 79
                        : rawP < 95
                          ? 92
                          : 100
            : rawP;
        update(p, clock);
        paintPhotos();
        composer.render();
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
      observer = new ResizeObserver(() => {
        renderer.setSize(innerWidth, innerHeight);
        composer.setSize(innerWidth, innerHeight);
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
        ScrollTrigger.refresh();
      });
      observer.observe(stage);
    } catch (error) {
      console.error("Nandi story could not start", error);
      callbacks.onError(
        "The farm story could not load. Please refresh to try again.",
      );
    }
  }
  function pointerMove(event) {
    pointer.x = (event.clientX / innerWidth - 0.5) * 2;
    pointer.y = -(event.clientY / innerHeight - 0.5) * 2;
  }
  function reducedChange() {
    trigger?.kill();
    master?.kill();
    setupTimeline();
  }
  window.addEventListener("pointermove", pointerMove, { passive: true });
  reduced.addEventListener("change", reducedChange);
  init();
  return {
    go,
    setPaused: (value) => {
      paused = value;
    },
    destroy() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("pointermove", pointerMove);
      reduced.removeEventListener("change", reducedChange);
      trigger?.kill();
      master?.kill();
      ctx?.revert();
      cleanupText();
      rimClones.forEach((r) => r.remove());
      photoBack?.remove();
      photoFront?.remove();
      scene?.traverse((o) => {
        if (o.isMesh) {
          o.geometry?.dispose();
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material?.dispose();
        }
      });
      environment?.dispose();
      composer?.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    },
  };
}
