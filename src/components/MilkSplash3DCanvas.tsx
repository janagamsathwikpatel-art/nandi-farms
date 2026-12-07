"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

interface MilkSplash3DCanvasProps {
  impactProgress: number; // 0 (before landing) -> 1 (full splash crown)
}

/**
 * Real-time Three.js 3D milk splash eruption when the bottle falls into the
 * ground milk pool: a rippling milk pool, 8 upward-curving sculpted splash arms,
 * and 48 rising 3D milk droplets/bubbles wrapping behind and in front of the
 * exact DOM bottle (via depth-only occluder cylinder).
 */
export default function MilkSplash3DCanvas({ impactProgress }: MilkSplash3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const impactRef = useRef(impactProgress);

  useEffect(() => {
    impactRef.current = impactProgress;
  }, [impactProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 620;

    let renderer: InstanceType<typeof THREE.WebGLRenderer>;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0.45, 7.0);
    camera.lookAt(0, -0.1, 0);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.1);
    keyLight.position.set(3.5, 6, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimLight.position.set(-4, 4, -3);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xfffaf0, 0.95);
    scene.add(ambient);

    // Invisible depth-only occluder matching the landed bottle in the center
    const occluderGeo = new THREE.CylinderGeometry(0.66, 0.70, 3.0, 48);
    const occluderMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: true,
    });
    const occluderMesh = new THREE.Mesh(occluderGeo, occluderMat);
    occluderMesh.position.y = -0.15;
    occluderMesh.renderOrder = 0;
    scene.add(occluderMesh);

    const milkMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbf7ee,
      roughness: 0.14,
      metalness: 0.0,
      clearcoat: 0.92,
      clearcoatRoughness: 0.10,
      sheen: 0.35,
      sheenColor: new THREE.Color(0xffffff),
      envMapIntensity: 0.9,
      transparent: true,
      opacity: 1,
    });

    const splashGroup = new THREE.Group();
    splashGroup.position.y = -1.35;
    scene.add(splashGroup);

    // 1. Creamy milk pool on the ground
    const poolGeo = new THREE.CylinderGeometry(1.75, 1.85, 0.08, 64);
    const poolMesh = new THREE.Mesh(poolGeo, milkMat);
    poolMesh.position.y = -0.02;
    poolMesh.renderOrder = 1;
    splashGroup.add(poolMesh);

    // 2. Sculpted 3D splash crown collar around bottle base
    const collarPts = [];
    const collarSteps = 96;
    for (let i = 0; i < collarSteps; i++) {
      const a = (i / collarSteps) * Math.PI * 2;
      const r = 0.88 + 0.16 * Math.sin(a * 5) + 0.08 * Math.cos(a * 3);
      const y = 0.24 + 0.18 * Math.sin(a * 6) + 0.09 * Math.cos(a * 4);
      collarPts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    const collarCurve = new THREE.CatmullRomCurve3(collarPts, true);
    const collarGeo = new THREE.TubeGeometry(collarCurve, 128, 0.16, 16, true);
    const collarMesh = new THREE.Mesh(collarGeo, milkMat);
    collarMesh.renderOrder = 2;
    splashGroup.add(collarMesh);

    // 3. 10 upward-reaching 3D splash arms curving up & out around the bottle
    const armGeos: InstanceType<typeof THREE.TubeGeometry>[] = [];
    const armCount = 10;
    for (let i = 0; i < armCount; i++) {
      const angle = (i / armCount) * Math.PI * 2 + (i % 2) * 0.15;
      const reach = 1.45 + (i % 3) * 0.38;
      const peakH = 1.45 + (i % 4) * 0.42;
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);
      const pts = [
        new THREE.Vector3(ca * 0.72, 0.05, sa * 0.72),
        new THREE.Vector3(ca * (reach * 0.68), peakH * 0.38, sa * (reach * 0.68)),
        new THREE.Vector3(ca * (reach * 0.95), peakH * 0.82, sa * (reach * 0.95)),
        new THREE.Vector3(ca * (reach * 0.82), peakH, sa * (reach * 0.82)),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, 32, 0.085, 12, false);
      // Taper arm tip from thick base to droplet-like tip
      const pos = geo.attributes.position;
      const c = new THREE.Vector3();
      const v = new THREE.Vector3();
      for (let k = 0; k < pos.count; k++) {
        const ringIdx = Math.floor(k / 13);
        const u = Math.min(1, ringIdx / 32);
        curve.getPointAt(u, c);
        v.fromBufferAttribute(pos, k).sub(c);
        const taper = 1.25 * (1 - u * 0.72);
        v.multiplyScalar(taper).add(c);
        pos.setXYZ(k, v.x, v.y, v.z);
      }
      geo.computeVertexNormals();
      armGeos.push(geo);
      const armMesh = new THREE.Mesh(geo, milkMat);
      armMesh.renderOrder = 2;
      splashGroup.add(armMesh);
    }

    // 4. 48 rising 3D milk droplets & bubbles erupting upward
    const dropGeo = new THREE.SphereGeometry(1, 14, 14);
    const drops: {
      mesh: InstanceType<typeof THREE.Mesh>;
      baseX: number;
      baseY: number;
      baseZ: number;
      phase: number;
      speed: number;
    }[] = [];

    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2 * 2.3;
      const r = 0.95 + (i % 7) * 0.22;
      const y = 0.45 + (i % 8) * 0.30;
      const sz = 0.032 + (i % 5) * 0.016;
      const mesh = new THREE.Mesh(dropGeo, milkMat);
      mesh.scale.setScalar(sz);
      mesh.renderOrder = 2;
      splashGroup.add(mesh);
      drops.push({
        mesh,
        baseX: Math.cos(a) * r,
        baseY: y,
        baseZ: Math.sin(a) * r,
        phase: i * 0.7,
        speed: 1.2 + (i % 4) * 0.35,
      });
    }

    let disposed = false;
    const fitCamera = (w: number, h: number) => {
      camera.aspect = w / h;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      camera.position.z = Math.max(2.35 / Math.tan(halfFov), 1.65 / (Math.tan(halfFov) * camera.aspect));
      camera.updateProjectionMatrix();
    };
    fitCamera(width, height);

    const ro = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 620;
      fitCamera(w, h);
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    let currentImpact = 0;
    let prev = 0;

    const animate = (time: number) => {
      if (disposed) return;
      const dt = Math.min((time - prev) / 1000 || 1 / 60, 0.05);
      prev = time;
      const damp = 1 - Math.exp(-10 * dt);
      currentImpact += (impactRef.current - currentImpact) * damp;

      // Erupt upward dynamically as bottle lands
      const easeOut = 1 - Math.pow(1 - Math.min(1, Math.max(0, currentImpact)), 2.2);
      splashGroup.scale.set(0.55 + 0.45 * easeOut, Math.max(0.02, easeOut), 0.55 + 0.45 * easeOut);
      milkMat.opacity = Math.min(1, currentImpact * 1.4);

      const tSec = time * 0.001;
      for (const d of drops) {
        const lift = Math.sin(tSec * d.speed + d.phase) * 0.14;
        d.mesh.position.set(d.baseX, d.baseY * easeOut + lift, d.baseZ);
      }
      splashGroup.rotation.y = Math.sin(tSec * 0.45) * 0.08;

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
      poolGeo.dispose();
      collarGeo.dispose();
      armGeos.forEach((g) => g.dispose());
      dropGeo.dispose();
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
      className="pd-milk-splash-3d-canvas"
      aria-hidden="true"
    />
  );
}
