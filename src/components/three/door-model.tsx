"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DoorModelProps {
  openAmount: number; // 0 = closed, 1 = fully open (~80 degrees)
  onDoorClick: () => void;
}

export function DoorModel({ openAmount, onDoorClick }: DoorModelProps) {
  const doorGroupRef = useRef<THREE.Group>(null);
  const targetRotation = openAmount * (Math.PI / 2.2); // ~80 degrees max

  useFrame(() => {
    if (doorGroupRef.current) {
      // Smooth interpolation toward target rotation
      doorGroupRef.current.rotation.y +=
        (targetRotation - doorGroupRef.current.rotation.y) * 0.05;
    }
  });

  // Door dimensions
  const doorWidth = 1.8;
  const doorHeight = 4;
  const doorDepth = 0.08;
  const frameThickness = 0.12;
  const frameDepth = 0.2;

  const woodColor = "#6B4513";
  const frameColor = "#E8E3D8";
  const handleColor = "#C4972A";

  return (
    <group position={[0, 0, 0]}>
      {/* Door Frame */}
      {/* Left frame */}
      <mesh position={[-(doorWidth / 2 + frameThickness / 2), 0, 0]}>
        <boxGeometry args={[frameThickness, doorHeight + frameThickness * 2, frameDepth]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      {/* Right frame */}
      <mesh position={[doorWidth / 2 + frameThickness / 2, 0, 0]}>
        <boxGeometry args={[frameThickness, doorHeight + frameThickness * 2, frameDepth]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      {/* Top frame */}
      <mesh position={[0, doorHeight / 2 + frameThickness / 2, 0]}>
        <boxGeometry args={[doorWidth + frameThickness * 2, frameThickness, frameDepth]} />
        <meshStandardMaterial color={frameColor} />
      </mesh>

      {/* Warm glow behind the door */}
      <pointLight
        position={[0, 0, -1.5]}
        color="#FFB347"
        intensity={5}
        distance={12}
      />
      <pointLight
        position={[0, -1, -2]}
        color="#FF8C00"
        intensity={2.5}
        distance={10}
      />
      <pointLight
        position={[0, 1.5, -1]}
        color="#FFD700"
        intensity={1.5}
        distance={8}
      />

      {/* Door Panel -- pivots on left edge (hinge), clickable */}
      <group ref={doorGroupRef} position={[-doorWidth / 2, 0, 0]}>
        {/* The door panel offset so it rotates from left edge */}
        <mesh
          position={[doorWidth / 2, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onDoorClick();
          }}
          onPointerOver={() => { document.body.style.cursor = "pointer"; }}
          onPointerOut={() => { document.body.style.cursor = "auto"; }}
        >
          <boxGeometry args={[doorWidth, doorHeight, doorDepth]} />
          <meshStandardMaterial color={woodColor} roughness={0.5} metalness={0.15} />
        </mesh>

        {/* Door panels (decorative inset rectangles) */}
        {[-1.2, 0, 1.2].map((y, i) => (
          <mesh
            key={i}
            position={[doorWidth / 2, y, doorDepth / 2 + 0.001]}
            onClick={(e) => {
              e.stopPropagation();
              onDoorClick();
            }}
            onPointerOver={() => { document.body.style.cursor = "pointer"; }}
            onPointerOut={() => { document.body.style.cursor = "auto"; }}
          >
            <boxGeometry args={[doorWidth * 0.6, 0.9, 0.01]} />
            <meshStandardMaterial color="#5A3A0A" roughness={0.65} />
          </mesh>
        ))}

        {/* Door handle */}
        <mesh
          position={[doorWidth - 0.2, 0, doorDepth / 2 + 0.04]}
          onClick={(e) => {
            e.stopPropagation();
            onDoorClick();
          }}
          onPointerOver={() => { document.body.style.cursor = "pointer"; }}
          onPointerOut={() => { document.body.style.cursor = "auto"; }}
        >
          <cylinderGeometry args={[0.03, 0.03, 0.3, 16]} />
          <meshStandardMaterial color={handleColor} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Handle base plate */}
        <mesh
          position={[doorWidth - 0.2, 0, doorDepth / 2 + 0.02]}
          onClick={(e) => {
            e.stopPropagation();
            onDoorClick();
          }}
          onPointerOver={() => { document.body.style.cursor = "pointer"; }}
          onPointerOut={() => { document.body.style.cursor = "auto"; }}
        >
          <boxGeometry args={[0.08, 0.4, 0.02]} />
          <meshStandardMaterial color={handleColor} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}
