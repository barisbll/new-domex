"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { InsideDoor } from "@/data/types";

interface ProductCardProps {
  door: InsideDoor;
  index: number;
}

export function ProductCard({ door, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link href={`/inside-doors/${door.id}`} className="group block">
        <div className="bg-surface rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
          <div className="p-6 flex items-center justify-center h-56 bg-muted/30">
            <Image
              src={door.imgSrc}
              alt={door.name}
              width={144}
              height={300}
              className="h-44 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
          </div>
          <div className="p-4 text-center">
            <h3 className="text-sm font-medium text-primary">{door.name}</h3>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
