"use client";

import { motion } from "framer-motion";
import {
  Building,
  Factory,
  Home,
  Lightbulb,
  Warehouse,
  Wrench,
  PaintBucket,
  BathIcon,
  Table2,
} from "lucide-react";

const partners = [
  { name: "lanka-tar/CN", icon: Factory },
  { name: "Nippon/Tokyo", icon: Building },
  { name: "Lanka-Tiles/Mat-lanka/Rocell", icon: Home },
  { name: "Mega Electricals", icon: Lightbulb },
  { name: "Heavy Machineries", icon: Wrench },
  { name: "Dulux/Nippon/Casueway", icon: PaintBucket },
  { name: "Lanka-Tile/Rocell/Italian", icon: BathIcon },
  { name: "Teak/ABrand", icon: Table2 },
];

// Duplicate the array to create a seamless infinite loop
const sliderItems = [...partners, ...partners];

export function Partners() {
  return (
    <section className="py-12 bg-secondary/30 border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-8 text-center">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
          Trusted Suppliers
        </p>
      </div>

      <div className="relative flex w-full max-w-full overflow-hidden bg-transparent">
        {/* Gradient Masks for smooth fade out at edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 sm:w-24" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 sm:w-24" />

        <motion.div
          className="flex w-max items-center gap-8 px-4 sm:gap-12 sm:px-8 md:gap-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          }}
        >
          {sliderItems.map((partner, index) => (
            <div
              key={index}
              className="flex shrink-0 items-center gap-3 opacity-50 grayscale transition-all duration-300 group cursor-pointer hover:grayscale-0 hover:opacity-100"
            >
              <partner.icon className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-primary sm:h-8 sm:w-8" />
              <span className="font-heading text-sm font-semibold text-muted-foreground transition-colors group-hover:text-foreground sm:text-lg">
                {partner.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
