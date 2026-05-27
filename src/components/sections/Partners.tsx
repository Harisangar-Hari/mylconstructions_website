"use client";

import { motion } from "framer-motion";
import { Building, Factory, Home, Lightbulb, Warehouse, Wrench ,PaintBucket,BathIcon,Table2} from "lucide-react";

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
      
      <div className="relative w-full overflow-hidden flex bg-transparent">
        {/* Gradient Masks for smooth fade out at edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        <motion.div
          className="flex whitespace-nowrap items-center gap-16 md:gap-24 px-8"
          animate={{ x: [0, -1035] }} // Adjust width based on content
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
              className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 group cursor-pointer"
            >
              <partner.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-heading font-semibold text-lg text-muted-foreground group-hover:text-foreground transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
