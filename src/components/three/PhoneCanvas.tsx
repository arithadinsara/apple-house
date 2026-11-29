"use client";

import type { HeroMotion } from "@/components/hero/finishes";
import { IPhoneMesh } from "@/components/three/IPhoneMesh";
import { useScreenTexture } from "@/components/three/useScreenTexture";
import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

class ModelErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function Studio() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const texture = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return env;
  }, [gl]);

  useLayoutEffect(() => {
    scene.environment = texture;
    return () => {
      scene.environment = null;
      texture.dispose();
    };
  }, [scene, texture]);

  return null;
}

function SoftShadow() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
    gradient.addColorStop(0, "rgba(0,0,0,0.5)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return map;
  }, []);

  if (!texture) return null;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.58, 0]}>
      <planeGeometry args={[3.4, 3.4]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

/**
 * Loads /public/models/iphone.glb when you add one.
 * Name the frame mesh with "body", "frame", "titanium", or "chassis"
 * and the display mesh with "screen" or "display" to pick up color and wallpaper.
 */
function GlbPhone({ color }: { color: string }) {
  const gltf = useGLTF("/models/iphone.glb");
  const { texture, update } = useScreenTexture();
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const tint = useRef(new THREE.Color(color));

  useEffect(() => {
    tint.current.set(color);
  }, [color]);

  useLayoutEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const max = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.7 / max;
    scene.scale.setScalar(scale);
    scene.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
  }, [scene]);

  useFrame(({ clock }) => {
    update(clock.elapsedTime);
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      const name = mesh.name.toLowerCase();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => {
        const mat = material as THREE.MeshStandardMaterial;
        if (!mat?.color) return;
        if (name.includes("screen") || name.includes("display")) {
          mat.map = texture;
          mat.emissiveMap = texture;
          mat.emissive = new THREE.Color("#ffffff");
          mat.emissiveIntensity = 0.85;
        } else if (
          name.includes("body") ||
          name.includes("frame") ||
          name.includes("titanium") ||
          name.includes("chassis")
        ) {
          mat.color.lerp(tint.current, 0.08);
          mat.metalness = 1;
          mat.roughness = 0.32;
        }
      });
    });
  });

  return <primitive object={scene} />;
}

function PhoneRig({
  color,
  motion,
  desktop,
}: {
  color: string;
  motion: MutableRefObject<HeroMotion>;
  desktop: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const [useGlb, setUseGlb] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/models/iphone.glb", { method: "HEAD" })
      .then((response) => {
        const length = Number(response.headers.get("content-length") || 0);
        const type = response.headers.get("content-type") || "";
        if (!cancelled && response.ok && length > 800 && !type.includes("text/html")) {
          setUseGlb(true);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useFrame(({ clock }) => {
    const node = group.current;
    if (!node) return;
    const live = motion.current;
    const progress = live.progress;
    const bob = Math.sin(clock.elapsedTime * 1.15) * 0.07;
    const scale = (desktop ? 1 : 0.78) * (1 + Math.sin(progress * Math.PI) * 0.32);
    node.scale.setScalar(scale);
    node.position.y = (desktop ? 0 : 0.32) + bob;
    node.rotation.y = -0.45 + progress * Math.PI * 2 + live.tiltX * 0.28;
    node.rotation.x = THREE.MathUtils.lerp(node.rotation.x, -live.tiltY * 0.22, 0.12);
    node.rotation.z = -0.04;
  });

  const procedural = <IPhoneMesh color={color} />;

  return (
    <group position={[desktop ? 1.08 : 0, 0, 0]}>
      <SoftShadow />
      <group ref={group}>
        <ModelErrorBoundary fallback={procedural}>
          {useGlb ? <Suspense fallback={procedural}>{<GlbPhone color={color} />}</Suspense> : procedural}
        </ModelErrorBoundary>
      </group>
    </group>
  );
}

export function PhoneCanvas({
  color,
  motion,
  desktop,
}: {
  color: string;
  motion: MutableRefObject<HeroMotion>;
  desktop: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.5], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.2;
      }}
      style={{ pointerEvents: "none" }}
    >
      <Studio />
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 5]} intensity={2.4} />
      <directionalLight position={[-5, 1.5, -2]} intensity={1.15} color="#c5d7ff" />
      <directionalLight position={[0, -2.5, 3]} intensity={0.4} color="#ffd0b4" />
      <PhoneRig color={color} motion={motion} desktop={desktop} />
    </Canvas>
  );
}
