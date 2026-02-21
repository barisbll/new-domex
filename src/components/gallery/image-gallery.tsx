"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryImage {
  id: string;
  bigSrc: string;
  smallSrc: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = images[selectedIndex];

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Main Image */}
      <div className="flex-1 flex justify-center items-center min-h-[400px] lg:min-h-[600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src={selected.bigSrc}
              alt={`Door ${selected.id}`}
              width={400}
              height={800}
              className="max-h-[500px] lg:max-h-[700px] w-auto object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnail Strip */}
      <div className="w-full lg:w-auto flex flex-row lg:flex-col lg:grid lg:grid-cols-3 gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[700px] pb-2 lg:pb-0">
        {images.map((img, index) => (
          <button
            key={img.id}
            onClick={() => setSelectedIndex(index)}
            className={`flex-none cursor-pointer rounded-md overflow-hidden transition-all duration-200 ${
              selectedIndex === index
                ? "ring-2 ring-accent shadow-md"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={img.smallSrc}
              alt={`Thumbnail ${img.id}`}
              width={100}
              height={200}
              className="w-20 h-auto lg:w-24 object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
