"use client";

import type { PhonePose } from "@/components/phone/PhotoTurntable";
import { buildPhone } from "@/components/phone/phoneGeometry";
import { useThree, useFrame, Canvas } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const VIEW_MARGIN = 1.24;

function colorFrom(edge: string) {
  const match = edge.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!match) return new THREE.Color(edge || "#b7b4ae");
  return new THREE.Color(Number(match[1]) / 255, Number(match[2]) / 255, Number(match[3]) / 255);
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

function PhotoFace({
  url,
  geometry,
  position,
  rotation,
  scale,
  mirror,
  cropX,
  cropY,
}: {
  url: string;
  geometry: THREE.BufferGeometry;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  mirror: boolean;
  cropX: number;
  cropY: number;
}) {
  const gl = useThree((state) => state.gl);
  const material = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false, side: THREE.DoubleSide }), []);

  useEffect(() => {
    let alive = true;
    const loader = new THREE.TextureLoader();
    loader.load(url, (texture) => {
      if (!alive) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = gl.capabilities.getMaxAnisotropy();
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;
      const repeatX = 1 - cropX * 2;
      const repeatY = 1 - cropY * 2;
      if (mirror) {
        texture.repeat.set(-repeatX, repeatY);
        texture.offset.set(cropX + repeatX, cropY);
      } else {
        texture.repeat.set(repeatX, repeatY);
        texture.offset.set(cropX, cropY);
      }
      texture.needsUpdate = true;
      const previous = material.map;
      material.map = texture;
      material.needsUpdate = true;
      previous?.dispose();
    });
    return () => {
      alive = false;
    };
  }, [cropX, cropY, gl, material, mirror, url]);

  useEffect(() => {
    return () => {
      material.map?.dispose();
      material.dispose();
    };
  }, [material]);

  return <mesh geometry={geometry} material={material} position={position} rotation={rotation} scale={scale} />;
}

function PhoneModel({
  front,
  back,
  edge,
  ratio,
  getPose,
}: {
  front: string;
  back: string;
  edge: string;
  ratio: number;
  getPose: (delta: number) => PhonePose;
}) {
  const group = useRef<THREE.Group>(null);
  const poseRef = useRef(getPose);
  poseRef.current = getPose;
  const last = useRef(performance.now());
  const build = useMemo(() => buildPhone(ratio), [ratio]);
  const backFace = useMemo(() => {
    const geometry = build.face.clone();
    const uv = geometry.getAttribute("uv");
    for (let i = 0; i < uv.count; i += 1) {
      uv.setXY(i, 1 - uv.getX(i), 1 - uv.getY(i));
    }
    uv.needsUpdate = true;
    return geometry;
  }, [build.face]);
  const { camera, size } = useThree();

  const materials = useMemo(() => {
    const color = colorFrom(edge);
    const metal = new THREE.MeshPhysicalMaterial({
      color,
      metalness: 0.96,
      roughness: 0.34,
      clearcoat: 0.72,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.25,
      side: THREE.DoubleSide,
    });
    const button = new THREE.MeshPhysicalMaterial({
      color: color.clone().lerp(new THREE.Color("#ffffff"), 0.14),
      metalness: 1,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.4,
    });
    const band = new THREE.MeshStandardMaterial({
      color: color.clone().lerp(new THREE.Color("#2a2a2c"), 0.16),
      metalness: 0.85,
      roughness: 0.42,
    });
    const port = new THREE.MeshStandardMaterial({
      color: "#1c1c1e",
      metalness: 0.4,
      roughness: 0.46,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      metalness: 0,
      roughness: 0.05,
      transparent: true,
      opacity: 0.045,
      envMapIntensity: 1.5,
      depthWrite: false,
    });
    return { metal, button, band, port, glass };
  }, [edge]);

  useEffect(() => {
    return () => {
      build.side.dispose();
      build.face.dispose();
      backFace.dispose();
    };
  }, [backFace, build]);

  useEffect(() => {
    return () => {
      materials.metal.dispose();
      materials.button.dispose();
      materials.band.dispose();
      materials.port.dispose();
      materials.glass.dispose();
    };
  }, [materials]);

  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const fov = THREE.MathUtils.degToRad(cam.fov);
    cam.position.set(0, 0, (build.height / 2 / Math.tan(fov / 2)) * VIEW_MARGIN);
    cam.lookAt(0, 0, 0);
    cam.updateProjectionMatrix();
  }, [build.height, camera, size.height, size.width]);

  useFrame(() => {
    const node = group.current;
    if (!node) return;
    const now = performance.now();
    const delta = Math.min(0.05, (now - last.current) / 1000);
    last.current = now;
    const pose = poseRef.current(delta);
    node.rotation.y = THREE.MathUtils.degToRad(pose.rotateY);
    node.rotation.x = THREE.MathUtils.degToRad(pose.rotateX);
    node.scale.setScalar(pose.scale);
    node.position.y = -pose.y * ((build.height * VIEW_MARGIN) / Math.max(1, size.height));
  });

  return (
    <group ref={group}>
      <mesh geometry={build.side} material={materials.metal} />
      <PhotoFace
        url={front}
        geometry={build.face}
        position={[0, 0, build.faceZ]}
        mirror={false}
        cropX={build.cropX}
        cropY={build.cropY}
      />
      <PhotoFace
        url={back}
        geometry={backFace}
        position={[0, 0, -build.faceZ]}
        rotation={[Math.PI, 0, 0]}
        mirror={false}
        cropX={build.cropX}
        cropY={build.cropY}
      />
      <mesh geometry={build.face} material={materials.glass} position={[0, 0, build.faceZ + 0.004]} />
      {build.buttons.map((button) => (
        <mesh key={`${button.x}-${button.y}`} position={[button.x, button.y, 0]} material={materials.button}>
          <capsuleGeometry args={[button.radius, button.length, 10, 24]} />
        </mesh>
      ))}
      {build.bands.map((band) => (
        <mesh key={`${band.x}-${band.y}`} position={[band.x, band.y, 0]} material={materials.band}>
          <boxGeometry args={[0.008, 0.012, build.depth * 0.46]} />
        </mesh>
      ))}
      <mesh position={[0, build.port.y, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.port}>
        <capsuleGeometry args={[build.port.radius, build.port.length, 8, 16]} />
      </mesh>
      {build.speakers.map((speaker) => (
        <mesh
          key={speaker.x}
          position={[speaker.x, speaker.y, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={materials.port}
        >
          <capsuleGeometry args={[speaker.radius, speaker.length, 6, 12]} />
        </mesh>
      ))}
    </group>
  );
}

export function DeviceStage({
  front,
  back,
  edge,
  ratio,
  getPose,
}: {
  front: string;
  back: string;
  edge: string;
  ratio: number;
  getPose: (delta: number) => PhonePose;
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 24, position: [0, 0, 8], near: 0.05, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", premultipliedAlpha: true }}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <Studio />
      <ambientLight intensity={0.55} />
      <directionalLight position={[3.2, 4.2, 5.5]} intensity={3.2} />
      <directionalLight position={[-4.5, 1.6, 3]} intensity={1.8} color="#d5e2ff" />
      <directionalLight position={[1.5, -2.4, -4]} intensity={1.15} color="#f0d0bc" />
      <PhoneModel front={front} back={back} edge={edge} ratio={ratio} getPose={getPose} />
    </Canvas>
  );
}
