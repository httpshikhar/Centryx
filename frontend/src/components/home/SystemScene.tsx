"use client";

import { useRef, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface SystemSceneProps {
  progressRef: RefObject<number>;
  active: boolean;
}

const layerAccents = ["#0b7cff", "#f2efe8", "#ff5a2a", "#0b7cff", "#f2efe8", "#ff5a2a"];
const layerOrder = [0, 1, 2, 3, 4, 5];

function SystemCore({ progressRef }: { progressRef: RefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const layersRef = useRef<Array<THREE.Group | null>>([]);
  const stripMaterialsRef = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const orbRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;

    if (!group) {
      return;
    }

    const progress = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const assembly = THREE.MathUtils.smoothstep(progress, 0.04, 0.68);
    const activeLayer = Math.min(5, Math.floor(progress * 6));

    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      (progress - 0.5) * 0.9 + state.pointer.x * 0.22,
      4,
      delta
    );
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      -0.06 - state.pointer.y * 0.12,
      4,
      delta
    );

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      0.35 - state.pointer.x * 0.25,
      3,
      delta
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      0.4 - progress * 0.25 - state.pointer.y * 0.2,
      3,
      delta
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      10.4 - progress * 1.2,
      3,
      delta
    );
    state.camera.lookAt(0, 0, 0);

    for (const index of layerOrder) {
      const layer = layersRef.current[index];

      if (!layer) {
        continue;
      }

      const offset = index - 2.5;
      const side = index % 2 === 0 ? 1 : -1;
      const spread = THREE.MathUtils.lerp(0.98, 0.46, assembly);
      const targetX = THREE.MathUtils.lerp(side * (0.55 + index * 0.14), 0, assembly);

      const targetY =
        offset * spread + THREE.MathUtils.lerp(Math.sin(index * 1.7) * 0.35, 0, assembly);

      const targetZ = THREE.MathUtils.lerp(((index % 3) - 1) * 0.55, 0, assembly);

      layer.position.x = THREE.MathUtils.damp(layer.position.x, targetX, 5, delta);
      layer.position.y = THREE.MathUtils.damp(layer.position.y, targetY, 5, delta);
      layer.position.z = THREE.MathUtils.damp(layer.position.z, targetZ, 5, delta);
      layer.rotation.y = THREE.MathUtils.damp(
        layer.rotation.y,
        THREE.MathUtils.lerp(side * 0.42, 0, assembly),
        4,
        delta
      );
      layer.rotation.z = THREE.MathUtils.damp(
        layer.rotation.z,
        THREE.MathUtils.lerp(side * 0.08, 0, assembly),
        4,
        delta
      );

      const material = stripMaterialsRef.current[index];

      if (material) {
        const targetIntensity = index === activeLayer ? 2.8 : 0.4 + assembly * 0.35;
        material.emissiveIntensity = THREE.MathUtils.damp(
          material.emissiveIntensity,
          targetIntensity,
          5,
          delta
        );
      }
    }

    if (orbRef.current) {
      orbRef.current.position.y = THREE.MathUtils.damp(
        orbRef.current.position.y,
        THREE.MathUtils.lerp(2.92, 1.62, assembly),
        5,
        delta
      );
      orbRef.current.rotation.y += delta * 0.25;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {layerOrder.map((index) => (
        <group
          key={index}
          ref={(node) => {
            layersRef.current[index] = node;
          }}
        >
          <RoundedBox args={[2.8, 0.24, 1.85]} radius={0.09} smoothness={4}>
            <meshStandardMaterial
              color="#111827"
              metalness={0.92}
              roughness={0.24}
              envMapIntensity={1.25}
            />
          </RoundedBox>
          <mesh position={[0.74, 0, 0.932]}>
            <boxGeometry args={[0.86, 0.045, 0.02]} />
            <meshStandardMaterial
              ref={(node) => {
                stripMaterialsRef.current[index] = node;
              }}
              color={layerAccents[index]}
              emissive={layerAccents[index]}
              emissiveIntensity={0.6}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      <mesh ref={orbRef} position={[0, 2.92, 0]}>
        <sphereGeometry args={[0.34, 40, 40]} />
        <meshStandardMaterial color="#f2efe8" metalness={1} roughness={0.06} envMapIntensity={1.7} />
      </mesh>

      <mesh ref={ringRef} position={[0, -1.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.018, 12, 120]} />
        <meshStandardMaterial
          color="#0b7cff"
          emissive="#0b7cff"
          emissiveIntensity={2.6}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export function SystemScene({ progressRef, active }: SystemSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0.35, 0.4, 10.4], fov: 34, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 4]} intensity={2.4} color="#dbeafe" />
      <pointLight position={[-4, 1.5, 4]} intensity={36} distance={14} color="#0b7cff" />
      <pointLight position={[3, -2, 3]} intensity={16} distance={10} color="#ff5a2a" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.4}
          position={[5, 4, 4]}
          scale={[6, 6, 1]}
          color="#a8d0ff"
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          position={[-6, 0, 2]}
          scale={[4, 6, 1]}
          color="#0b7cff"
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          position={[0, -4, -5]}
          scale={[8, 2, 1]}
          color="#ff5a2a"
        />
        <Lightformer form="ring" intensity={2} position={[0, 5, 0]} scale={4} color="#ffffff" />
      </Environment>

      <SystemCore progressRef={progressRef} />
    </Canvas>
  );
}
