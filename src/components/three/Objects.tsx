import { useFrame } from "@react-three/fiber";
import { group, sphere, box, torus, cylinder } from "@/react-three/tls";
import { useRef } from "react";

export const FloatingObjects = () => {
  const cubeRef = useRef();

  useFrame(() => {
    if (cubeRef.current) {
      cubeRef.current.rotation.y += 0.01;
      cubeRef.current.rotation.x += 0.005;
    }
  });

  return (
    <group ref={cubeRef}>
      <sphere args={[1, 24, 24]} position={[-2, 2, -3]} color="#4f46e5" opacity={0.8} />
      <box args={[2, 2, 2]} position={[2, 0, -2]} color="#ec4899" opacity={0.8} />
      <torus args={[1.5, 0.4, 24, 24]} position={[0, -1, -4]} rotation={[-1.57, 0, 0]} color="#10b981" opacity={0.8} />
      <cylinder args={[1, 1.5, 2, 24, 24]} position={[2, -2, 0]} color="#f59e0b" opacity={0.8} />
    </group>
  );
};

export const RotatingPlane = () => {
  useFrame(() => {
    // Rotation handled in component
  });

  return (
    <mesh rotation={[-0.5, 0, 0]}>
      <planeGeometry width=8 height=8 />
      <meshStandardMaterial
        color="#f472b6"
        opacity={0.3}
        transparent
        side={DoubleSide}
      />
    </mesh>
  );
};