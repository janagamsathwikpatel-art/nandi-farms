"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

interface Bottle3DCanvasProps {
  scrollProgress: number;
  tilt: { x: number; y: number };
}

function createRealLabelTexture(bottleImg: HTMLImageElement | null) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (bottleImg) {
    // Crop the actual photographed Nandi Farms paper label from milk-full.png
    const sx = Math.round(bottleImg.naturalWidth * 0.235);
    const sy = Math.round(bottleImg.naturalHeight * 0.365);
    const sw = Math.round(bottleImg.naturalWidth * 0.53);
    const sh = Math.round(bottleImg.naturalHeight * 0.385);

    const drawW = 540;
    const drawH = canvas.height;

    // Front label (centered at u = 0.5)
    ctx.drawImage(bottleImg, sx, sy, sw, sh, canvas.width * 0.5 - drawW / 2, 0, drawW, drawH);

    // Back label (centered at seam u = 0 / 1.0)
    ctx.drawImage(bottleImg, sx, sy, sw, sh, -drawW / 2, 0, drawW, drawH);
    ctx.drawImage(bottleImg, sx, sy, sw, sh, canvas.width - drawW / 2, 0, drawW, drawH);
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
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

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
    const glassGeo = new THREE.LatheGeometry(glassPoints, 64);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      bumpMap: bumpTex,
      bumpScale: 0.008,
      reflectivity: 1.0,
      envMapIntensity: 1.75,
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
      color: 0xf7f0e0,
      roughness: 0.32,
      metalness: 0.02,
      envMapIntensity: 0.85,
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
      roughness: 0.55,
      metalness: 0.02,
      side: THREE.FrontSide,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.45;
    labelMesh.rotation.y = -Math.PI / 2;
    labelMesh.renderOrder = 2;
    bottleGroup.add(labelMesh);

    let disposed = false;
    const bottleImg = new window.Image();
    bottleImg.crossOrigin = "anonymous";
    bottleImg.src = "/nandi-motion/photos/milk-full.png";
    bottleImg.onload = () => {
      if (disposed) return;
      const updatedTex = createRealLabelTexture(bottleImg);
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
      const tiltMix = Math.min(1, Math.max(0, (p - 0.35) / 0.65));
      const targetRotZ = -0.12 * tiltMix;
      const targetRotX = t.y * 0.018;

      currentRotY += (targetRotY - currentRotY) * 0.12;
      currentRotZ += (targetRotZ - currentRotZ) * 0.1;
      currentRotX += (targetRotX - currentRotX) * 0.1;

      bottleGroup.rotation.set(currentRotX, currentRotY, currentRotZ);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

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
