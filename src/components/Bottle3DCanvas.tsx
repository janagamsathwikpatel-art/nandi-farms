"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

interface Bottle3DCanvasProps {
  scrollProgress: number;
  tilt: { x: number; y: number };
}

function createPhotoLabelTexture(bottleImg: HTMLImageElement | null) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Transparent background so 90° and 270° sides show pure creamy milk inside the 3D glass
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const drawCroppedPhotoLabel = (cx: number) => {
    const panelW = 680;
    const panelH = 492;
    const x = cx - panelW / 2;
    const y = (canvas.height - panelH) / 2;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, panelW, panelH, 36);
    ctx.clip();

    if (bottleImg) {
      // Crop the exact photographed paper label band from milk-full-capped.png (x: 22%..78%, y: 37%..76%)
      const sx = bottleImg.naturalWidth * 0.22;
      const sy = bottleImg.naturalHeight * 0.37;
      const sw = bottleImg.naturalWidth * 0.56;
      const sh = bottleImg.naturalHeight * 0.39;
      ctx.drawImage(bottleImg, sx, sy, sw, sh, x, y, panelW, panelH);
    } else {
      ctx.fillStyle = "#efe2c6";
      ctx.fillRect(x, y, panelW, panelH);
    }
    ctx.restore();
  };

  // Front (0°) at x = 0.5 * width, Back (180°) wrapped seamlessly at x = 0 & x = width
  drawCroppedPhotoLabel(canvas.width * 0.5);
  drawCroppedPhotoLabel(0);
  drawCroppedPhotoLabel(canvas.width);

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
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 512, 512);

  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < 480; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 1.1 + rand() * 2.6;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, "rgba(255,255,255,0.88)");
    grad.addColorStop(1, "rgba(128,128,128,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export default function Bottle3DCanvas({ scrollProgress, tilt }: Bottle3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(scrollProgress);
  const tiltRef = useRef(tilt);

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    tiltRef.current = tilt;
  }, [tilt]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 560;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 50);
    camera.position.set(0, 0.14, 6.4);

    // Studio Lighting
    const keyLight = new THREE.DirectionalLight(0xfff6e5, 2.0);
    keyLight.position.set(3.5, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xfff9ee, 0.9);
    scene.add(ambient);

    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);

    // 1. Outer Glass Bottle Profile (LatheGeometry matching milk-full-capped.png)
    const glassPoints = [
      new THREE.Vector2(0.0, -1.65),
      new THREE.Vector2(0.68, -1.65),
      new THREE.Vector2(0.76, -1.56),
      new THREE.Vector2(0.78, -1.42),
      new THREE.Vector2(0.78, 0.22),
      new THREE.Vector2(0.74, 0.46),
      new THREE.Vector2(0.54, 0.88),
      new THREE.Vector2(0.40, 1.22),
      new THREE.Vector2(0.40, 1.50),
      new THREE.Vector2(0.43, 1.54),
      new THREE.Vector2(0.39, 1.58),
    ];
    const glassGeo = new THREE.LatheGeometry(glassPoints, 64);
    const bumpTex = createCondensationBumpTexture();
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.34,
      roughness: 0.07,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
      envMapIntensity: 1.8,
      bumpMap: bumpTex,
      bumpScale: 0.014,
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
      new THREE.Vector2(0.69, 0.44),
      new THREE.Vector2(0.51, 0.85),
      new THREE.Vector2(0.37, 1.12),
      new THREE.Vector2(0.0, 1.12),
    ];
    const milkGeo = new THREE.LatheGeometry(milkPoints, 64);
    const milkMat = new THREE.MeshStandardMaterial({
      color: 0xf7f0e0,
      roughness: 0.3,
      metalness: 0.02,
      envMapIntensity: 0.85,
    });
    const milkMesh = new THREE.Mesh(milkGeo, milkMat);
    milkMesh.renderOrder = 1;
    bottleGroup.add(milkMesh);

    // 3. 3D Crimped Gold Crown Cap
    const capGroup = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd9a844,
      metalness: 0.88,
      roughness: 0.22,
      envMapIntensity: 1.6,
    });
    const capTopGeo = new THREE.CylinderGeometry(0.45, 0.47, 0.22, 48);
    const capTop = new THREE.Mesh(capTopGeo, goldMat);
    capTop.position.y = 1.62;
    capGroup.add(capTop);

    // Crimped crown ridges around cap skirt
    const ridgeGeo = new THREE.CylinderGeometry(0.032, 0.038, 0.19, 10);
    const ridgeCount = 24;
    for (let i = 0; i < ridgeCount; i++) {
      const a = (i / ridgeCount) * Math.PI * 2;
      const ridge = new THREE.Mesh(ridgeGeo, goldMat);
      ridge.position.set(Math.cos(a) * 0.46, 1.59, Math.sin(a) * 0.46);
      capGroup.add(ridge);
    }
    bottleGroup.add(capGroup);

    // 4. Curved Photographed Nandi Farms Label (Front 0° & Back 180°, pure milk on sides)
    const labelGeo = new THREE.CylinderGeometry(0.785, 0.785, 1.04, 64, 1, true);
    const initialTex = createPhotoLabelTexture(null);
    const labelMat = new THREE.MeshStandardMaterial({
      map: initialTex,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.52,
      metalness: 0.02,
      side: THREE.FrontSide,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.45;
    labelMesh.rotation.y = -Math.PI / 2;
    labelMesh.renderOrder = 2;
    bottleGroup.add(labelMesh);

    // Load actual photographed bottle to extract real paper label
    let disposed = false;
    const bottleImg = new window.Image();
    bottleImg.crossOrigin = "anonymous";
    bottleImg.src = "/images/milk-full-capped.png";
    bottleImg.onload = () => {
      if (disposed) return;
      const updatedTex = createPhotoLabelTexture(bottleImg);
      labelMat.map?.dispose();
      labelMat.map = updatedTex;
      labelMat.needsUpdate = true;
    };

    const ro = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    let currentRotY = 0;
    let currentRotZ = 0;
    let currentRotX = 0;

    const animate = () => {
      if (disposed) return;
      const p = progressRef.current;
      const t = tiltRef.current;

      const targetRotY = p * Math.PI * 2 + t.x * 0.024;
      const targetRotZ = -0.12 * p;
      const targetRotX = t.y * 0.018;

      currentRotY += (targetRotY - currentRotY) * 0.14;
      currentRotZ += (targetRotZ - currentRotZ) * 0.12;
      currentRotX += (targetRotX - currentRotX) * 0.12;

      bottleGroup.rotation.set(currentRotX, currentRotY, currentRotZ);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      glassGeo.dispose();
      glassMat.dispose();
      bumpTex.dispose();
      milkGeo.dispose();
      milkMat.dispose();
      capTopGeo.dispose();
      ridgeGeo.dispose();
      goldMat.dispose();
      labelGeo.dispose();
      labelMat.map?.dispose();
      labelMat.dispose();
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
      aria-label="Interactive 3D Nandi Farms gold-capped glass milk bottle"
    />
  );
}
