"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/* ── types ─────────────────────────────────────── */
type OrbitControlsLike = {
  update: () => void;
  enablePan: boolean;
  enableDamping: boolean;
  dampingFactor: number;
  autoRotate: boolean;
  autoRotateSpeed: number;
  minDistance: number;
  maxDistance: number;
  maxPolarAngle: number;
  minPolarAngle: number;
  dispose: () => void;
};

/* ── helpers ────────────────────────────────────── */
function box(w: number, h: number, d: number, color: string, roughness = 0.85) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 });
  return new THREE.Mesh(geo, mat);
}

function buildPixelCharacter(): THREE.Group {
  const g = new THREE.Group();

  const add = (
    ox: number, oy: number, oz: number,
    w: number, h: number, d: number,
    color: string, roughness = 0.85
  ) => {
    const m = box(w, h, d, color, roughness);
    m.position.set(ox, oy, oz);
    g.add(m);
  };

  // Shoes
  add(-0.17, 0.07, 0.06,  0.22, 0.12, 0.38, "#1a0e00");
  add( 0.17, 0.07, 0.06,  0.22, 0.12, 0.38, "#1a0e00");
  // Legs
  add(-0.17, 0.44, 0,     0.22, 0.62, 0.26, "#1c1c5a");
  add( 0.17, 0.44, 0,     0.22, 0.62, 0.26, "#1c1c5a");
  // Belt
  add(0, 0.77, 0,         0.52, 0.08, 0.28, "#5c3a00");
  // Body
  add(0, 1.05, 0,         0.58, 0.50, 0.30, "#1e56c8");
  // Collar
  add(0, 1.28, 0.10,      0.20, 0.08, 0.06, "#e8e8e8");
  // Arms
  add(-0.38, 1.00, 0,     0.20, 0.48, 0.24, "#1e56c8");
  add( 0.38, 1.00, 0,     0.20, 0.48, 0.24, "#1e56c8");
  // Hands
  add(-0.38, 0.74, 0,     0.20, 0.16, 0.20, "#f4c430");
  add( 0.38, 0.74, 0,     0.20, 0.16, 0.20, "#f4c430");
  // Neck
  add(0, 1.37, 0,         0.16, 0.12, 0.16, "#f4c430");
  // Head
  add(0, 1.65, 0,         0.52, 0.52, 0.44, "#f4c430");
  // Hair top
  add(0, 1.96, 0,         0.54, 0.14, 0.46, "#2a1200");
  // Hair sides
  add(-0.27, 1.72, 0,     0.04, 0.34, 0.40, "#2a1200");
  add( 0.27, 1.72, 0,     0.04, 0.34, 0.40, "#2a1200");
  // Eyes
  add(-0.14, 1.66, 0.22,  0.10, 0.08, 0.02, "#0a0a2a");
  add( 0.14, 1.66, 0.22,  0.10, 0.08, 0.02, "#0a0a2a");
  // Eye shines
  add(-0.12, 1.68, 0.23,  0.03, 0.03, 0.01, "#ffffff", 0.2);
  add( 0.16, 1.68, 0.23,  0.03, 0.03, 0.01, "#ffffff", 0.2);
  // Mouth
  add(0, 1.56, 0.22,      0.14, 0.04, 0.02, "#c0603a");

  return g;
}

function buildScene(w: number, h: number) {
  /* Scene */
  const scene = new THREE.Scene();

  /* Camera */
  const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
  camera.position.set(0, 0.5, 3.5);

  /* Renderer */
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  /* Lights */
  scene.add(new THREE.AmbientLight("#ffffff", 0.5));

  const sun = new THREE.DirectionalLight("#ffe0a0", 1.6);
  sun.position.set(3, 6, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  const fill = new THREE.PointLight("#6080ff", 0.6);
  fill.position.set(-3, 2, -2);
  scene.add(fill);

  const rim = new THREE.PointLight("#00d4ff", 0.5);
  rim.position.set(0, -1, 3);
  scene.add(rim);

  /* Contact shadow plane */
  const shadowGeo = new THREE.PlaneGeometry(3, 3);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: "#00d4ff",
    opacity: 0.18,
    transparent: true,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.96;
  scene.add(shadowPlane);

  /* Character */
  const character = buildPixelCharacter();
  character.position.y = -0.9;
  character.traverse((c) => { if (c instanceof THREE.Mesh) c.castShadow = true; });
  scene.add(character);

  return { scene, camera, renderer, character };
}

/* ── Component ──────────────────────────────────── */
interface Props {
  src?: string;
  height?: string;
}

export default function CharacterModel({ height = "100%" }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth || 400;
    const h = mount.clientHeight || 520;

    const { scene, camera, renderer, character } = buildScene(w, h);
    mount.appendChild(renderer.domElement);

    /* OrbitControls — dynamic import so it doesn't SSR */
    let controls: OrbitControlsLike | null = null;
    let animId = 0;
    let disposed = false;

    import("three/addons/controls/OrbitControls.js").then(({ OrbitControls }) => {
      if (disposed) return;

      controls = new OrbitControls(camera, renderer.domElement) as unknown as OrbitControlsLike;
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.2;
      controls.minDistance = 2;
      controls.maxDistance = 6;
      controls.maxPolarAngle = Math.PI * 0.8;
      controls.minPolarAngle = Math.PI * 0.1;

      const animate = () => {
        animId = requestAnimationFrame(animate);
        controls!.update();
        // Idle bob
        character.position.y = -0.9 + Math.sin(Date.now() * 0.002) * 0.05;
        renderer.render(scene, camera);
      };
      animate();
    });

    /* Resize handler */
    const onResize = () => {
      if (!mount) return;
      const nw = mount.clientWidth;
      const nh = mount.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      controls?.dispose();
      ro.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          (obj.material as THREE.Material).dispose();
        }
      });
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: "100%", height, touchAction: "none" }}
    />
  );
}
