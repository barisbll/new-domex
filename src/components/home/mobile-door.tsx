"use client";

import { useState, useEffect } from "react";

export function MobileDoor() {
  const [isOpen, setIsOpen] = useState(false);

  // Auto-open 1.5s after load
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="relative w-full h-full flex items-center justify-center"
      style={{ perspective: "1200px" }}
    >
      {/* Warm glow behind the door */}
      <div
        className="absolute rounded-lg transition-opacity duration-1000"
        style={{
          width: "55%",
          maxWidth: "240px",
          height: "75%",
          maxHeight: "420px",
          background: "radial-gradient(ellipse, #FFB347 0%, #FF8C00 40%, transparent 70%)",
          opacity: isOpen ? 0.7 : 0,
        }}
      />

      {/* Door frame */}
      <div
        className="relative"
        style={{
          width: "60%",
          maxWidth: "260px",
          height: "78%",
          maxHeight: "440px",
        }}
      >
        {/* Frame border */}
        <div className="absolute inset-0 rounded-sm" style={{ background: "#E8E3D8", padding: "6px" }}>
          <div className="w-full h-full" style={{ background: "#D4CFC5" }} />
        </div>

        {/* Door panel — hinges on left */}
        <div
          className="absolute cursor-pointer"
          style={{
            top: "6px",
            left: "6px",
            right: "6px",
            bottom: "6px",
            transformOrigin: "left center",
            transform: `rotateY(${isOpen ? -65 : 0}deg)`,
            transition: "transform 1.8s cubic-bezier(0.4, 0, 0.2, 1)",
            transformStyle: "preserve-3d",
          }}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {/* Door front face */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-4"
            style={{
              background: "linear-gradient(180deg, #7A5420 0%, #6B4513 50%, #5A3A0A 100%)",
              backfaceVisibility: "hidden",
              boxShadow: isOpen
                ? "inset -4px 0 12px rgba(0,0,0,0.3)"
                : "inset 0 0 8px rgba(0,0,0,0.15)",
              transition: "box-shadow 1.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            {/* Decorative panels */}
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-sm"
                style={{
                  width: "60%",
                  height: "22%",
                  background: "linear-gradient(180deg, #5A3A0A 0%, #4A3008 100%)",
                  boxShadow: "inset 0 1px 2px rgba(255,255,255,0.1), inset 0 -1px 2px rgba(0,0,0,0.2)",
                }}
              />
            ))}

            {/* Door handle */}
            <div
              className="absolute"
              style={{
                right: "12%",
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              <div
                className="rounded-sm"
                style={{
                  width: "6px",
                  height: "32px",
                  background: "linear-gradient(180deg, #D4A545 0%, #C4972A 50%, #B8860B 100%)",
                  boxShadow: "1px 1px 3px rgba(0,0,0,0.3)",
                }}
              />
              <div
                className="rounded-full -mt-1"
                style={{
                  width: "10px",
                  height: "10px",
                  marginLeft: "-2px",
                  background: "radial-gradient(circle at 30% 30%, #D4A545, #B8860B)",
                  boxShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                }}
              />
            </div>
          </div>

          {/* Door back face (visible when open) */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, #5A3A0A 0%, #4A3008 100%)",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
