"use client";

import { Suspense, useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { DoorModel } from "./door-model";

function CameraRig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    // Subtle parallax -- camera shifts slightly based on mouse
    camera.position.x += (mouse.current.x * 0.3 - camera.position.x) * 0.05;
    camera.position.y += (-mouse.current.y * 0.2 + 0.5 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function Scene({ openAmount }: { openAmount: number }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} castShadow />
      <directionalLight position={[-3, 3, 2]} intensity={0.3} color="#FFE4B5" />
      <CameraRig />
      <DoorModel openAmount={openAmount} />
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#F5F0E8" roughness={0.9} />
      </mesh>
    </>
  );
}

export function DoorScene() {
  const [openAmount, setOpenAmount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      // Open from 0 to 1 over the first viewport height of scrolling
      const progress = Math.min(scrollY / viewportHeight, 1);
      setOpenAmount(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-open slightly on load (inviting peek)
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpenAmount((prev) => Math.max(prev, 0.05));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0.5, 6], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <Scene openAmount={openAmount} />
      </Suspense>
    </Canvas>
  );
}
