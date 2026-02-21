"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { InsideDoor } from "@/data/types";
import { DOOR_VARIANTS } from "@/data/variants";
import { VariantSelector } from "@/components/products/variant-selector";
import { Button } from "@/components/ui/button";
import { extractBaseUrl } from "@/lib/utils";

interface InsideDoorDetailProps {
  door: InsideDoor;
}

export function InsideDoorDetail({ door }: InsideDoorDetailProps) {
  const t = useTranslations("insideDoors");
  const [selectedVariant, setSelectedVariant] = useState(0);

  const baseUrl = extractBaseUrl(door.imgSrc);
  const variant = DOOR_VARIANTS[selectedVariant];
  const suffix = variant.imgSuffix ? `-${variant.imgSuffix}` : "";
  const imageUrl = `${baseUrl}${door.baseName}${suffix}-431x900.png`;

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Image — takes 3 cols on large */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="relative w-full max-w-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedVariant}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={imageUrl}
                    alt={`${door.name} - ${variant.name}`}
                    width={431}
                    height={900}
                    className="w-full h-auto"
                    unoptimized
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Info — takes 2 cols on large */}
          <div className="lg:col-span-2 space-y-8">
            <h1 className="text-3xl font-light text-primary tracking-wide">
              {door.name}
            </h1>

            <div>
              <p className="text-sm text-text-secondary mb-4">
                {t("durability.title")}
              </p>
              <VariantSelector
                variants={DOOR_VARIANTS}
                selectedIndex={selectedVariant}
                onSelect={setSelectedVariant}
              />
            </div>

            <Button href="/contact">{t("contactCta")}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
