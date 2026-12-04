"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface SilkyMilkRibbonCanvasProps {
  active?: boolean;
}

/**
 * Renders a continuous, uncut, 3D sculpted silky cream-milk ribbon
 * flowing slowly and automatically from right to left behind the hero text.
 */
export default function SilkyMilkRibbonCanvas({ active = true }: SilkyMilkRibbonCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Warm creamy studio lighting to match the sculpted silk-milk sheen
    const hemi = new THREE.HemisphereLight(0xfffdf8, 0xc9ab87, 1.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfff3dc, 1.45);
    rimLight.position.set(-6, 3, 5);
    scene.add(rimLight);

    const warmUnderLight = new THREE.DirectionalLight(0xdfc09a, 0.85);
    warmUnderLight.position.set(0, -6, 4);
    scene.add(warmUnderLight);

    const createRibbonMesh = (
      segmentsX: number,
      segmentsV: number,
      colorHex: number,
      opacity: number
    ) => {
      const geo = new THREE.PlaneGeometry(24, 1.4, segmentsX, segmentsV);
      const mat = new THREE.MeshPhysicalMaterial({
        color: colorHex,
        roughness: 0.24,
        metalness: 0.02,
        clearcoat: 0.88,
        clearcoatRoughness: 0.16,
        sheen: 0.75,
        sheenRoughness: 0.35,
        sheenColor: new THREE.Color(0xffffff),
        side: THREE.DoubleSide,
        transparent: opacity < 1,
        opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      return { geo, mat, mesh };
    };

    const primary = createRibbonMesh(180, 12, 0xf2e4ce, 0.98);
    const secondary = createRibbonMesh(150, 10, 0xf7eee0, 0.78);

    const updateRibbonGeometry = (
      geo: ReturnType<typeof createRibbonMesh>["geo"],
      phase: number,
      yOffset: number,
      ampY: number,
      ampZ: number,
      freq: number,
      twistSpeed: number,
      ribbonHalfHeight: number
    ) => {
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;

      for (let i = 0; i < pos.count; i++) {
        const u = uv.getX(i); // 0..1 across width
        const v = uv.getY(i) * 2 - 1; // -1..1 across ribbon thickness

        const x = (u - 0.5) * 24;
        // Positive phase shifts wave smoothly from right to left continuously
        const t = x * freq + phase;

        const centerY =
          yOffset +
          Math.sin(t) * ampY +
          Math.sin(t * 1.7 + 1.3) * (ampY * 0.42);
        const centerZ =
          Math.cos(t * 0.9 + 0.6) * ampZ +
          Math.sin(t * 1.4) * (ampZ * 0.35);

        // Organic 3D silk twist + pinch/swell along the ribbon
        const twist =
          Math.sin(t * 0.75 + 0.4) * twistSpeed +
          Math.cos(t * 1.25) * (twistSpeed * 0.35);
        const swell =
          1.0 +
          0.42 * Math.sin(t * 1.15 + 0.8) +
          0.18 * Math.cos(t * 2.1);

        const localHalf = ribbonHalfHeight * Math.max(0.32, swell);
        const dy = Math.cos(twist) * v * localHalf;
        const dz = Math.sin(twist) * v * localHalf * 0.95;

        pos.setXYZ(i, x, centerY + dy, centerZ + dz);
      }

      pos.needsUpdate = true;
      geo.computeVertexNormals();
    };

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let lastTime = 0;
    let phase = 0;

    const animate = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000 || 1 / 60, 0.05);
      lastTime = time;

      if (active && !reducedMotion.matches) {
        phase += dt * 0.45;
      }

      updateRibbonGeometry(primary.geo, phase, -0.58, 0.72, 0.55, 0.42, 0.85, 0.52);
      updateRibbonGeometry(secondary.geo, phase * 0.82 + 1.9, 0.12, 0.52, 0.42, 0.52, 0.72, 0.30);

      renderer.render(scene, camera);

      if (active && !reducedMotion.matches) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      primary.geo.dispose();
      primary.mat.dispose();
      secondary.geo.dispose();
      secondary.mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [active]);

  return (
    <div
      ref={containerRef}
      className="pd-silky-ribbon-canvas"
      aria-hidden="true"
    />
  );
}
