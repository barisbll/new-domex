"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lightbox } from "@/components/gallery/lightbox";

const images = Array.from({ length: 44 }, (_, i) => `/images/installations/realisation_${i + 1}.jpeg`);

export default function InstallationsPage() {
  const t = useTranslations("installations");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-light text-center text-primary mb-12 tracking-wide">
          {t("title")}
        </h1>

        {/* Masonry Grid using CSS columns */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => setLightboxIndex(index)}
            >
              <div className="rounded-lg overflow-hidden">
                <Image
                  src={src}
                  alt={`Installation ${index + 1}`}
                  width={400}
                  height={300}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : images.length - 1))}
          onNext={() => setLightboxIndex((prev) => (prev! < images.length - 1 ? prev! + 1 : 0))}
        />
      )}
    </div>
  );
}
