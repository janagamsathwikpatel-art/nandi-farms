"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

interface MilkOrbit3DCanvasProps {
  tilt?: { x: number; y: number };
}

/**
 * Renders a tilted 3D orbital milk splash ring & flying milk droplets
 * swirling continuously 360° around an invisible depth-occluder cylinder
 * so the back arc passes behind the exact DOM milk bottle and the front
 * arc sweeps cleanly in front of it.
 */
export default function MilkOrbit3DCanvas({ tilt = { x: 0, y: 0 } }: MilkOrbit3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef(tilt);

  useEffect(() => {
    tiltRef.current = tilt;
  }, [tilt]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 560;

    let renderer: InstanceType<typeof THREE.WebGLRenderer>;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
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
    camera.position.set(0, 0.15, 6.4);

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 2.0);
    keyLight.position.set(3.5, 5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.4);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xfffaf0, 0.95);
    scene.add(ambient);

    // Invisible depth-only occluder matching the center bottle body
    const occluderGeo = new THREE.CylinderGeometry(0.68, 0.72, 3.15, 48);
    const occluderMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: true,
    });
    const occluderMesh = new THREE.Mesh(occluderGeo, occluderMat);
    occluderMesh.position.y = -0.15;
    occluderMesh.renderOrder = 0;
    scene.add(occluderMesh);

    // Tilted 3D orbital splash ring group
    const tiltContainer = new THREE.Group();
    tiltContainer.position.y = -0.15;
    tiltContainer.rotation.set(0.24, 0, -0.30);
    scene.add(tiltContainer);

    const orbitGroup = new THREE.Group();
    tiltContainer.add(orbitGroup);

    const milkMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbf7ee,
      roughness: 0.14,
      metalness: 0.0,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      sheen: 0.35,
      sheenColor: new THREE.Color(0xffffff),
      envMapIntensity: 0.85,
    });

    // Primary thick orbital milk wave ring (variable-radius sculpted splash)
    const createSplashRing = (
      radius: number,
      tubeRadius: number,
      waveAmpY: number,
      waveAmpR: number,
      phaseOffset: number,
      radialSegments: number
    ) => {
      const pts = [];
      const steps = 120;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const r = radius + Math.sin(a * 3 + phaseOffset) * waveAmpR;
        const y = Math.sin(a * 2 + phaseOffset) * waveAmpY + Math.cos(a * 5) * (waveAmpY * 0.25);
        pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
      }
      const curve = new THREE.CatmullRomCurve3(pts, true);
      const geo = new THREE.TubeGeometry(curve, 160, tubeRadius, 18, true);

      // Taper thickness smoothly around the orbit for organic splash crest feel
      const pos = geo.attributes.position;
      const center = new THREE.Vector3();
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        const segIdx = Math.floor(i / 19);
        const u = segIdx / 160;
        curve.getPointAt(u % 1, center);
        v.fromBufferAttribute(pos, i).sub(center);
        const scale = 0.65 + 0.55 * (0.5 + 0.5 * Math.sin(u * Math.PI * 4 + phaseOffset));
        v.multiplyScalar(scale).add(center);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      geo.computeVertexNormals();
      return geo;
    };

    const mainSplashGeo = createSplashRing(1.08, 0.115, 0.16, 0.09, 0.0, 18);
    const mainSplashMesh = new THREE.Mesh(mainSplashGeo, milkMat);
    mainSplashMesh.renderOrder = 2;
    orbitGroup.add(mainSplashMesh);

    const secondarySplashGeo = createSplashRing(1.16, 0.055, 0.22, 0.12, 1.8, 14);
    const secondarySplashMesh = new THREE.Mesh(secondarySplashGeo, milkMat);
    secondarySplashMesh.renderOrder = 2;
    orbitGroup.add(secondarySplashMesh);

    // Orbiting 3D milk droplets around the ring
    const dropletGeo = new THREE.SphereGeometry(1, 14, 14);
    const droplets: InstanceType<typeof THREE.Mesh>[] = [];
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2 + (i % 3) * 0.18;
      const r = 1.08 + ((i % 5) - 2) * 0.085;
      const y = ((i % 4) - 1.5) * 0.17;
      const size = 0.024 + (i % 4) * 0.014;
      const drop = new THREE.Mesh(dropletGeo, milkMat);
      drop.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      drop.scale.set(size * 1.2, size * 0.95, size);
      drop.renderOrder = 2;
      orbitGroup.add(drop);
      droplets.push(drop);
    }

    let disposed = false;
    const fitCamera = (w: number, h: number) => {
      camera.aspect = w / h;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      camera.position.z = Math.max(2.0 / Math.tan(halfFov), 1.35 / (Math.tan(halfFov) * camera.aspect));
      camera.updateProjectionMatrix();
    };
    fitCamera(width, height);

    const ro = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 560;
      fitCamera(w, h);
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    let prev = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const animate = (time: number) => {
      if (disposed) return;
      const dt = Math.min((time - prev) / 1000 || 1 / 60, 0.05);
      prev = time;

      if (!reducedMotion.matches) {
        orbitGroup.rotation.y += dt * 1.15;
        tiltContainer.rotation.x = 0.24 + tiltRef.current.y * 0.004;
        tiltContainer.rotation.z = -0.30 + tiltRef.current.x * 0.004;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      occluderGeo.dispose();
      occluderMat.dispose();
      mainSplashGeo.dispose();
      secondarySplashGeo.dispose();
      dropletGeo.dispose();
      milkMat.dispose();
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
      className="pd-milk-orbit-3d-canvas"
      aria-hidden="true"
    />
  );
}
