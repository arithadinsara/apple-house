"use client";

import { useScreenTexture } from "@/components/three/useScreenTexture";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Procedural iPhone 15 Pro stand-in: titanium body, Dynamic Island,
 * and a triple-camera plateau. Swap in /public/models/iphone.glb
 * and the canvas will prefer that file automatically.
 */
export function IPhoneMesh({ color }: { color: string }) {
  const { texture, update } = useScreenTexture();
  const frame = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        metalness: 0.94,
        roughness: 0.28,
        clearcoat: 0.4,
        clearcoatRoughness: 0.35,
      }),
    [],
  );
  const plate = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        metalness: 1,
        roughness: 0.32,
      }),
    [],
  );
  const target = useRef(new THREE.Color(color));
  const primed = useRef(false);

  useEffect(() => {
    target.current.set(color);
    if (!primed.current) {
      frame.color.copy(target.current);
      plate.color.copy(frame.color).multiplyScalar(0.86);
      primed.current = true;
    }
  }, [color, frame, plate]);

  useEffect(() => {
    return () => {
      frame.dispose();
      plate.dispose();
      texture.dispose();
    };
  }, [frame, plate, texture]);

  useFrame(({ clock }) => {
    frame.color.lerp(target.current, 0.08);
    plate.color.copy(frame.color).multiplyScalar(0.86);
    update(clock.elapsedTime);
  });

  return (
    <group>
      <RoundedBox args={[1.32, 2.72, 0.16]} radius={0.2} smoothness={8} material={frame} />

      <RoundedBox args={[1.2, 2.56, 0.02]} radius={0.16} position={[0, 0, 0.072]} smoothness={6}>
        <meshStandardMaterial color="#050506" roughness={0.55} metalness={0.15} />
      </RoundedBox>

      <mesh position={[0, 0, 0.086]}>
        <planeGeometry args={[1.12, 2.46]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      <mesh position={[0, 1.02, 0.094]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.046, 0.18, 4, 16]} />
        <meshStandardMaterial color="#070708" roughness={0.4} />
      </mesh>

      <mesh position={[0.69, 0.42, 0]} material={frame}>
        <boxGeometry args={[0.03, 0.42, 0.05]} />
      </mesh>
      <mesh position={[-0.69, 0.72, 0]} material={frame}>
        <boxGeometry args={[0.03, 0.16, 0.05]} />
      </mesh>
      <mesh position={[-0.69, 0.42, 0]} material={frame}>
        <boxGeometry args={[0.03, 0.28, 0.05]} />
      </mesh>
      <mesh position={[-0.69, 0.08, 0]} material={frame}>
        <boxGeometry args={[0.03, 0.28, 0.05]} />
      </mesh>

      <RoundedBox
        args={[0.52, 0.52, 0.07]}
        radius={0.1}
        smoothness={6}
        position={[-0.3, 0.9, -0.1]}
        material={plate}
      />
      {[
        [-0.42, 1.02],
        [-0.18, 1.02],
        [-0.3, 0.76],
      ].map(([x, y]) => (
        <group key={`${x}-${y}`} position={[x, y, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.075, 0.075, 0.04, 28]} />
            <meshStandardMaterial color="#0b0c10" metalness={0.7} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.012, 0]}>
            <cylinderGeometry args={[0.048, 0.048, 0.02, 28]} />
            <meshStandardMaterial color="#1a2744" metalness={0.4} roughness={0.05} />
          </mesh>
          <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.055, 0.072, 28]} />
            <meshStandardMaterial color="#d5d7de" metalness={1} roughness={0.22} />
          </mesh>
        </group>
      ))}
      <mesh position={[-0.12, 0.78, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.03, 20]} />
        <meshStandardMaterial color="#f3e2bc" emissive="#f3e2bc" emissiveIntensity={0.25} />
      </mesh>
    </group>
  );
}
