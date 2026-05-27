"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/sections/CTA";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { DialogTitle } from "@radix-ui/react-dialog";

const categories = ["All", "Exteriors", "Interiors", "Drone Footage", "Site Progress"];

const galleryItems = [
  { id: 1, type: "image", category: "Exteriors", src: "/images/hero-bg.png", alt: "Skyline Tower Exterior", span: "col-span-1 md:col-span-2 row-span-2" },
  { id: 2, type: "image", category: "Interiors", src: "/images/company-intro.png", alt: "Luxury Villa Interior", span: "col-span-1 row-span-1" },
  { id: 3, type: "video", category: "Drone Footage", src: "/images/hero-bg.png", alt: "Colombo Site Aerial View", span: "col-span-1 md:col-span-2 row-span-1" },
  { id: 4, type: "image", category: "Interiors", src: "/images/company-intro.png", alt: "Modern Office Layout", span: "col-span-1 row-span-2" },
  { id: 5, type: "video", category: "Site Progress", src: "/images/hero-bg.png", alt: "Foundation Laying", span: "col-span-1 row-span-1" },
  { id: 6, type: "image", category: "Exteriors", src: "/images/company-intro.png", alt: "Shopping Mall Facade", span: "col-span-1 md:col-span-2 row-span-1" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<any>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-6"
          >
            Media Gallery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            A visual journey through our construction process. Browse high-resolution project images, cinematic drone footage, and time-lapse site progress.
          </motion.p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Filtering */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-6 py-3 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  key={item.id}
                  className={cn(
                    "relative rounded-xl overflow-hidden group cursor-pointer",
                    item.span
                  )}
                  onClick={() => setLightboxItem(item)}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {item.type === "video" ? <PlayCircle size={32} /> : <Maximize2 size={24} />}
                    </div>
                  </div>

                  {/* Label */}
                  <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-md text-foreground px-3 py-1 rounded-full text-xs font-medium z-10">
                    {item.category}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={!!lightboxItem} onOpenChange={(open) => !open && setLightboxItem(null)}>
        <DialogContent className="max-w-[90vw] md:max-w-5xl p-0 bg-transparent border-none shadow-none">
          <VisuallyHidden><DialogTitle>Gallery View</DialogTitle></VisuallyHidden>
          {lightboxItem && (
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black flex items-center justify-center">
              {lightboxItem.type === "video" ? (
                <div className="text-white text-center">
                  <PlayCircle size={64} className="mx-auto mb-4 opacity-50" />
                  <p>Video playback placeholder</p>
                </div>
              ) : (
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  fill
                  className="object-contain"
                  quality={100}
                />
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <CTA />
    </div>
  );
}
