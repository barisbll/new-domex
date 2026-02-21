"use client";

import { Suspense, useRef, useEffect, useState, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { DoorModel } from "./door-model";

function CameraRig() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    // Subtle parallax -- camera shifts slightly based on mouse
    const cam = state.camera;
    cam.position.x += (mouse.current.x * 0.8 - cam.position.x) * 0.05;
    cam.position.y += (-mouse.current.y * 0.5 + 0.5 - cam.position.y) * 0.05;
    cam.lookAt(0, 0, 0);
  });

  return null;
}

function Scene({ openAmount, onDoorClick }: { openAmount: number; onDoorClick: () => void }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.0}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3, 3, 2]} intensity={0.4} color="#FFE4B5" />
      <CameraRig />
      <DoorModel openAmount={openAmount} onDoorClick={onDoorClick} />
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
  const [isOpen, setIsOpen] = useState(false);

  // Auto-open door 1.5 seconds after load
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleDoorClick = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  // Animate openAmount toward target based on isOpen state
  useEffect(() => {
    const target = isOpen ? 1 : 0;
    let animFrame: number;

    const animate = () => {
      setOpenAmount((prev) => {
        const diff = target - prev;
        if (Math.abs(diff) < 0.005) return target;
        animFrame = requestAnimationFrame(animate);
        return prev + diff * 0.025;
      });
    };

    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, [isOpen]);

  return (
    <Canvas
      camera={{ position: [0, 0.5, 6], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <Scene openAmount={openAmount} onDoorClick={handleDoorClick} />
      </Suspense>
    </Canvas>
  );
}
