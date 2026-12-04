"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

interface Bottle3DCanvasProps {
  scrollProgress: number;
  capOpenProgress?: number;
  tilt: { x: number; y: number };
}

function createRealLabelTexture(bottleImg: HTMLImageElement | null) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Full-wraparound warm cream parchment paper band (matches real bottle label)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bgGrad.addColorStop(0, "#e5d5bc");
  bgGrad.addColorStop(0.15, "#efe2cc");
  bgGrad.addColorStop(0.85, "#ede0ca");
  bgGrad.addColorStop(1, "#e2d1b7");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (bottleImg) {
    // Crop the full Nandi Farms crest + calf mascot without clipping any leaf, horn, or border
    const sx = Math.round(bottleImg.naturalWidth * 0.20);
    const sy = Math.round(bottleImg.naturalHeight * 0.40);
    const sw = Math.round(bottleImg.naturalWidth * 0.60);
    const sh = Math.round(bottleImg.naturalHeight * 0.38);

    const tmp = document.createElement("canvas");
    const drawW = 680;
    const drawH = 490;
    tmp.width = drawW;
    tmp.height = drawH;
    const tctx = tmp.getContext("2d")!;
    tctx.drawImage(bottleImg, sx, sy, sw, sh, 0, 0, drawW, drawH);

    // Feather outer 10% paper edges horizontally & vertically so the crest blends seamlessly into the label band
    tctx.globalCompositeOperation = "destination-in";
    const edgeGradX = tctx.createLinearGradient(0, 0, drawW, 0);
    edgeGradX.addColorStop(0, "rgba(0,0,0,0)");
    edgeGradX.addColorStop(0.10, "rgba(0,0,0,1)");
    edgeGradX.addColorStop(0.90, "rgba(0,0,0,1)");
    edgeGradX.addColorStop(1, "rgba(0,0,0,0)");
    tctx.fillStyle = edgeGradX;
    tctx.fillRect(0, 0, drawW, drawH);

    const edgeGradY = tctx.createLinearGradient(0, 0, 0, drawH);
    edgeGradY.addColorStop(0, "rgba(0,0,0,0)");
    edgeGradY.addColorStop(0.10, "rgba(0,0,0,1)");
    edgeGradY.addColorStop(0.90, "rgba(0,0,0,1)");
    edgeGradY.addColorStop(1, "rgba(0,0,0,0)");
    tctx.fillStyle = edgeGradY;
    tctx.fillRect(0, 0, drawW, drawH);

    const drawY = (canvas.height - drawH) / 2;
    // Front label (centered at u = 0.5)
    ctx.drawImage(tmp, canvas.width * 0.5 - drawW / 2, drawY);
    // Back label (centered at seam u = 0 / 1.0)
    ctx.drawImage(tmp, -drawW / 2, drawY);
    ctx.drawImage(tmp, canvas.width - drawW / 2, drawY);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function createCondensationBumpTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, 512, 512);

  // Deterministic micro condensation droplets on chilled glass
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 420; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 1.2 + rand() * 3.2;
    const grad = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, 0, x, y, r);
    grad.addColorStop(0, "rgba(255,255,255,0.95)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export default function Bottle3DCanvas({ scrollProgress, capOpenProgress = 0, tilt }: Bottle3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(scrollProgress);
  const capOpenRef = useRef(capOpenProgress);
  const tiltRef = useRef(tilt);

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    capOpenRef.current = capOpenProgress;
  }, [capOpenProgress]);

  useEffect(() => {
    tiltRef.current = tilt;
  }, [tilt]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 560;

    let renderer: InstanceType<typeof THREE.WebGLRenderer>;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50);
    camera.position.set(0, 0.12, 6.2);

    const keyLight = new THREE.DirectionalLight(0xfff6e6, 1.75);
    keyLight.position.set(3.5, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.35);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xfffaf0, 0.8);
    scene.add(ambient);

    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);

    const bumpTex = createCondensationBumpTexture();

    // 1. True 3D Outer Glass Bottle Profile (LatheGeometry)
    const glassPoints = [
      new THREE.Vector2(0.0, -1.65),
      new THREE.Vector2(0.68, -1.65),
      new THREE.Vector2(0.76, -1.56),
      new THREE.Vector2(0.78, -1.42),
      new THREE.Vector2(0.78, 0.22),
      new THREE.Vector2(0.74, 0.45),
      new THREE.Vector2(0.56, 0.85),
      new THREE.Vector2(0.41, 1.18),
      new THREE.Vector2(0.41, 1.42),
      new THREE.Vector2(0.44, 1.46),
      new THREE.Vector2(0.41, 1.50),
      new THREE.Vector2(0.44, 1.54),
      new THREE.Vector2(0.41, 1.58),
      new THREE.Vector2(0.44, 1.62),
      new THREE.Vector2(0.40, 1.66),
      new THREE.Vector2(0.35, 1.66),
    ];
    const glassGeo = new THREE.LatheGeometry(glassPoints, 128);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6faf5,
      transparent: true,
      opacity: 1,
      transmission: 0.94,
      thickness: 0.08,
      ior: 1.5,
      roughness: 0.08,
      metalness: 0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      bumpMap: bumpTex,
      bumpScale: 0.008,
      reflectivity: 1.0,
      envMapIntensity: 1.25,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.renderOrder = 3;
    bottleGroup.add(glassMesh);

    // 2. Inner Creamy A2 Milk Core
    const milkPoints = [
      new THREE.Vector2(0.0, -1.56),
      new THREE.Vector2(0.71, -1.56),
      new THREE.Vector2(0.73, -1.42),
      new THREE.Vector2(0.73, 0.22),
      new THREE.Vector2(0.69, 0.43),
      new THREE.Vector2(0.52, 0.82),
      new THREE.Vector2(0.38, 1.08),
      new THREE.Vector2(0.0, 1.08),
    ];
    const milkGeo = new THREE.LatheGeometry(milkPoints, 64);
    const milkMat = new THREE.MeshStandardMaterial({
      color: 0xf5f0e2,
      roughness: 0.52,
      metalness: 0,
      envMapIntensity: 0.9,
    });
    const milkMesh = new THREE.Mesh(milkGeo, milkMat);
    milkMesh.renderOrder = 1;
    bottleGroup.add(milkMesh);

    // 3. Curved 3D Label (real photographed Nandi Farms label on front & back)
    const labelGeo = new THREE.CylinderGeometry(0.785, 0.785, 1.24, 64, 1, true);
    const labelMat = new THREE.MeshStandardMaterial({
      map: createRealLabelTexture(null),
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.85,
      metalness: 0.0,
      envMapIntensity: 0.35,
      side: THREE.FrontSide,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.45;
    labelMesh.rotation.y = Math.PI;
    labelMesh.renderOrder = 2;
    bottleGroup.add(labelMesh);

    // Rolled gold closure with individually modelled grip flutes in its own capGroup for opening animation.
    const capGroup = new THREE.Group();
    capGroup.position.y = 1.66;
    bottleGroup.add(capGroup);

    const capGeo = new THREE.CylinderGeometry(0.455, 0.455, 0.18, 96);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xcaa14c,
      metalness: 0.85,
      roughness: 0.28,
      transparent: true,
      opacity: 1,
    });
    const cap = new THREE.Mesh(capGeo, capMat);
    capGroup.add(cap);
    const fluteGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.14, 6);
    for (let i = 0; i < 48; i++) {
      const a = i / 48 * Math.PI * 2;
      const flute = new THREE.Mesh(fluteGeo, capMat);
      flute.position.set(Math.cos(a) * 0.453, 0, Math.sin(a) * 0.453);
      capGroup.add(flute);
    }

    let disposed = false;
    const bottleImg = new window.Image();
    bottleImg.crossOrigin = "anonymous";
    bottleImg.onload = () => {
      if (disposed) return;
      const updatedTex = createRealLabelTexture(bottleImg);
      labelMat.map?.dispose();
      labelMat.map = updatedTex;
      labelMat.needsUpdate = true;
    };
    bottleImg.src = "/images/milk-full-capped.png";

    const fitCamera = (w: number, h: number) => {
      camera.aspect = w / h;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      camera.position.z = Math.max(1.95 / Math.tan(halfFov), 1.05 / (Math.tan(halfFov) * camera.aspect));
      camera.updateProjectionMatrix();
    };
    fitCamera(width, height);

    const ro = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 560;
      fitCamera(w, h);
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    let currentRotY = 0;
    let currentRotZ = 0;
    let currentRotX = 0;
    let currentCapOpen = 0;
    let previousTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const animate = (time: number) => {
      if (disposed) return;
      const dt = Math.min((time - previousTime) / 1000 || 1 / 60, 0.05);
      previousTime = time;
      const damping = 1 - Math.exp(-9 * dt);
      const p = progressRef.current;
      const t = tiltRef.current;
      const targetCapOpen = reducedMotion.matches ? 0 : capOpenRef.current;

      const targetRotY = reducedMotion.matches ? 0 : -p * Math.PI * 2 + t.x * 0.008;
      const tiltMix = Math.min(1, Math.max(0, (p - 0.35) / 0.65));
      const targetRotZ = reducedMotion.matches ? 0 : -0.10 * tiltMix;
      const targetRotX = reducedMotion.matches ? 0 : t.y * 0.006;

      currentRotY += (targetRotY - currentRotY) * damping;
      currentRotZ += (targetRotZ - currentRotZ) * damping;
      currentRotX += (targetRotX - currentRotX) * damping;
      currentCapOpen += (targetCapOpen - currentCapOpen) * damping;

      bottleGroup.rotation.set(currentRotX, currentRotY, currentRotZ);

      // Unscrew, lift, and tilt gold cap off the bottle mouth as user scrolls into Section 3
      capGroup.position.set(currentCapOpen * 0.42, 1.66 + currentCapOpen * 1.15, 0);
      capGroup.rotation.set(0, currentCapOpen * Math.PI * 1.5, -currentCapOpen * 0.55);
      capMat.opacity = Math.max(0, 1 - Math.max(0, (currentCapOpen - 0.72) / 0.28));

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      bumpTex.dispose();
      glassGeo.dispose();
      glassMat.dispose();
      milkGeo.dispose();
      milkMat.dispose();
      labelGeo.dispose();
      labelMat.map?.dispose();
      labelMat.dispose();
      capGeo.dispose();
      capMat.dispose();
      fluteGeo.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pure-dawn-bottle-canvas"
      role="img"
      aria-label="Interactive 3D Nandi Farms glass milk bottle"
    />
  );
}
