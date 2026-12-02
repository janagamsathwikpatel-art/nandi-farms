"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

interface Bottle3DCanvasProps {
  scrollProgress: number;
  tilt: { x: number; y: number };
}

function createLabelTexture(logoImg: HTMLImageElement | null) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Warm parchment base
  ctx.fillStyle = "#efe3cb";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top & bottom subtle gold trim lines
  ctx.fillStyle = "#c8a472";
  ctx.fillRect(0, 14, canvas.width, 6);
  ctx.fillRect(0, canvas.height - 20, canvas.width, 6);

  // Subtle vertical seam lines separating front & back panels
  ctx.strokeStyle = "rgba(140, 98, 57, 0.18)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(canvas.width * 0.25, 36);
  ctx.lineTo(canvas.width * 0.25, canvas.height - 36);
  ctx.moveTo(canvas.width * 0.75, 36);
  ctx.lineTo(canvas.width * 0.75, canvas.height - 36);
  ctx.stroke();

  // FRONT PANEL (centered at x = 0.5 * width -> faces camera at rotation.y = 0)
  const frontCx = canvas.width * 0.5;
  if (logoImg) {
    const size = 390;
    ctx.drawImage(logoImg, frontCx - size / 2, (canvas.height - size) / 2, size, size);
  } else {
    ctx.fillStyle = "#233928";
    ctx.font = "bold 72px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Nandi Farms", frontCx, 270);
  }

  // BACK PANEL (at x = 0 / 1.0 -> faces camera at rotation.y = PI)
  // Draw centered at x = 0 and wrap around to x = width so it aligns seamlessly
  const drawBackPanel = (cx: number) => {
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#233928";
    ctx.font = "bold 46px Georgia, serif";
    ctx.fillText("NANDI FARMS", cx, 118);

    ctx.fillStyle = "#8c6239";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("PURE A2 GIR COW MILK", cx, 158);

    ctx.strokeStyle = "rgba(140, 98, 57, 0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 210, 184);
    ctx.lineTo(cx + 210, 184);
    ctx.stroke();

    ctx.fillStyle = "#233928";
    ctx.font = "600 25px sans-serif";
    const lines = [
      "Milked at Dawn  •  4:30 AM",
      "Rapid Chilled  •  4°C in 45 mins",
      "100% Grass-Fed  •  Zero Hormones",
      "Volume  •  500 ml Glass Bottle",
    ];
    lines.forEach((line, idx) => {
      ctx.fillText(line, cx, 236 + idx * 54);
    });
    ctx.restore();
  };

  drawBackPanel(0);
  drawBackPanel(canvas.width);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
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

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50);
    camera.position.set(0, 0.15, 6.2);

    // Studio Lighting
    const keyLight = new THREE.DirectionalLight(0xfff6e5, 1.8);
    keyLight.position.set(3.5, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.4);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xfff9ee, 0.75);
    scene.add(ambient);

    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);

    // 1. Outer Glass Bottle Profile (LatheGeometry)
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
      // Subtle screw-thread ridges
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
      roughness: 0.06,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
      envMapIntensity: 1.7,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.renderOrder = 3;
    bottleGroup.add(glassMesh);

    // 2. Inner Creamy A2 Milk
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
      envMapIntensity: 0.8,
    });
    const milkMesh = new THREE.Mesh(milkGeo, milkMat);
    milkMesh.renderOrder = 1;
    bottleGroup.add(milkMesh);

    // 3. 360° Wrap-Around Label (Front Logo + Back Purity Specs)
    const labelGeo = new THREE.CylinderGeometry(0.785, 0.785, 0.96, 64, 1, true);
    const initialTex = createLabelTexture(null);
    const labelMat = new THREE.MeshStandardMaterial({
      map: initialTex,
      roughness: 0.55,
      metalness: 0.02,
      side: THREE.FrontSide,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.45;
    // Align u=0.5 (front panel) with +Z camera axis
    labelMesh.rotation.y = -Math.PI / 2;
    labelMesh.renderOrder = 2;
    bottleGroup.add(labelMesh);

    // Load actual Nandi Farms logo onto label
    let disposed = false;
    const logoImg = new window.Image();
    logoImg.crossOrigin = "anonymous";
    logoImg.src = "/nandi-motion/nandi-logo.png";
    logoImg.onload = () => {
      if (disposed) return;
      const updatedTex = createLabelTexture(logoImg);
      labelMat.map?.dispose();
      labelMat.map = updatedTex;
      labelMat.needsUpdate = true;
    };

    // Resize observer
    const ro = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    // Animation loop (smoothly interpolates 360° scroll rotation + mouse tilt)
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
