"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { MobileDoor } from "./mobile-door";

// Dynamic import with no SSR for the 3D scene
const DoorScene = dynamic(
  () => import("@/components/three/door-scene").then((mod) => ({ default: mod.DoorScene })),
  { ssr: false }
);

export function Hero() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative min-h-screen w-full bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-center min-h-screen gap-2 lg:gap-12">
        {/* Text — left side on desktop, below on mobile */}
        <div className="order-2 lg:order-1 flex-1 flex flex-col items-center lg:items-start text-center lg:text-left pt-8 lg:pt-0">
          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.3em" }}
            animate={{ opacity: 1, letterSpacing: "0.15em" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-light text-primary"
          >
            DOMEX
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="mt-4 text-lg md:text-xl lg:text-2xl text-primary max-w-md font-medium"
          >
            {t("title")}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="mt-2 text-sm md:text-base text-text-secondary max-w-md"
          >
            {t("subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" }}
            className="mt-8"
          >
            <Button href="/inside-doors">{t("cta")}</Button>
          </motion.div>
        </div>

        {/* 3D Door — desktop only */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="hidden lg:block order-2 flex-1 w-full h-[85vh]"
        >
          <DoorScene />
        </motion.div>

        {/* CSS Door — mobile only */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="lg:hidden order-1 w-full h-[60vh]"
        >
          <MobileDoor />
        </motion.div>
      </div>
    </section>
  );
}
