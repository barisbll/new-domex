"use client";

import { DoorVariant } from "@/data/types";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";

interface VariantSelectorProps {
  variants: DoorVariant[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export function VariantSelector({ variants, selectedIndex, onSelect }: VariantSelectorProps) {
  const locale = useLocale();

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {variants.map((variant, index) => (
        <button
          key={variant.imgSuffix || "default"}
          onClick={() => onSelect(index)}
          className="group flex flex-col items-center gap-1 cursor-pointer"
          title={locale === "pl" ? variant.name : variant.nameEn}
        >
          <div className="relative">
            <div
              className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                selectedIndex === index
                  ? "border-accent shadow-[0_0_10px_rgba(184,134,11,0.3)] scale-110"
                  : "border-muted hover:border-accent/50"
              }`}
              style={{ backgroundColor: variant.colorCode }}
            />
            {selectedIndex === index && (
              <motion.div
                layoutId="variant-indicator"
                className="absolute -inset-1 rounded-full border-2 border-accent"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
          </div>
          <span className="text-xs text-text-secondary group-hover:text-primary transition-colors">
            {locale === "pl" ? variant.name : variant.nameEn}
          </span>
        </button>
      ))}
    </div>
  );
}
