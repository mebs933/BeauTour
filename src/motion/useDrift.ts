import { useFrame } from "@react-three/fiber";
import { RefObject, useRef } from "react";
import * as THREE from "three";

interface DriftConfig {
  positionIntensity?: number;
  rotationIntensity?: number;
  speed?: number;
  offset?: number;
}

export function useDrift(
  ref: RefObject<THREE.Object3D | null>,
  {
    positionIntensity = 0.1,
    rotationIntensity = 0.05,
    speed = 1,
    offset: providedOffset,
  }: DriftConfig = {}
) {
  const initialPos = useRef<THREE.Vector3 | null>(null);
  const initialRot = useRef<THREE.Euler | null>(null);

  // Lazy init random offset
  const randomOffsetRef = useRef<number | null>(null);
  if (randomOffsetRef.current === null) {
    randomOffsetRef.current = Math.random() * 100;
  }

  const offset = providedOffset ?? randomOffsetRef.current;

  useFrame((state) => {
    if (!ref.current) return;

    if (!initialPos.current) {
      initialPos.current = ref.current.position.clone();
      initialRot.current = ref.current.rotation.clone();
    }

    const t = state.clock.getElapsedTime() * speed + offset;

    // Rigid drift: Apply sine waves to position based on initial position
    ref.current.position.y =
      initialPos.current.y + Math.sin(t) * positionIntensity;
    ref.current.position.x =
      initialPos.current.x + Math.sin(t * 0.5) * (positionIntensity * 0.5);

    // Subtle rotation drift based on initial rotation
    ref.current.rotation.z =
      initialRot.current.z + Math.sin(t * 0.3) * rotationIntensity;
    ref.current.rotation.x =
      initialRot.current.x + Math.cos(t * 0.2) * (rotationIntensity * 0.5);
  });
}
