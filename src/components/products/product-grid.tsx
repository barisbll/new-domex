"use client";

import { InsideDoor } from "@/data/types";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  doors: InsideDoor[];
}

export function ProductGrid({ doors }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {doors.map((door, index) => (
        <ProductCard key={door.id} door={door} index={index} />
      ))}
    </div>
  );
}
