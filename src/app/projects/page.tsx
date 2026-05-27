"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/sections/CTA";
import Link from "next/link";

const categories = ["All", "Residential", "Commercial", "Industrial"];

const allProjects = [
  {
    id: 1,
    title: "Skyline Luxury Tower",
    category: "Commercial",
    location: "Colombo 03",
    image: "/images/hero-bg.png",
    stats: "45 Floors • 120,000 sqft",
    span: "col-span-1 md:col-span-2 row-span-2",
    slug: "skyline-luxury-tower",
  },
  {
    id: 2,
    title: "Azure Seafront Villa",
    category: "Residential",
    location: "Galle",
    image: "/images/company-intro.png",
    stats: "5 Beds • 8,500 sqft",
    span: "col-span-1 row-span-1",
    slug: "azure-seafront-villa",
  },
  {
    id: 3,
    title: "EcoTech Logistics Hub",
    category: "Industrial",
    location: "Katunayake",
    image: "/images/hero-bg.png",
    stats: "Steel Frame • 500,000 sqft",
    span: "col-span-1 row-span-1",
    slug: "ecotech-logistics-hub",
  },
  {
    id: 4,
    title: "The Oasis Shopping Mall",
    category: "Commercial",
    location: "Kandy",
    image: "/images/company-intro.png",
    stats: "Mixed Use • 300,000 sqft",
    span: "col-span-1 row-span-2",
    slug: "oasis-shopping-mall",
  },
  {
    id: 5,
    title: "Modernist Concrete Home",
    category: "Residential",
    location: "Nugegoda",
    image: "/images/hero-bg.png",
    stats: "Minimalist • 4,200 sqft",
    span: "col-span-1 md:col-span-2 row-span-1",
    slug: "modernist-concrete-home",
  },
  {
    id: 6,
    title: "Lanka Steel Warehouse",
    category: "Industrial",
    location: "Biyagama",
    image: "/images/company-intro.png",
    stats: "Heavy Duty • 100,000 sqft",
    span: "col-span-1 md:col-span-3 row-span-1",
    slug: "lanka-steel-warehouse",
  }
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = allProjects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Explore our diverse range of engineering masterpieces across Sri Lanka. From luxury living spaces to massive industrial hubs.
          </motion.p>
        </div>
      </section>

      {/* Portfolio Grid */}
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
            className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  key={project.id}
                  className={cn(
                    "relative rounded-3xl overflow-hidden group cursor-pointer",
                    project.span
                  )}
                >
                  <Link href={`/projects/${project.slug}`} className="block h-full w-full">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    
                    {/* Cinematic Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    
                    {/* Content */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                      <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-3 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-foreground text-xs font-medium rounded-full">
                            {project.category}
                          </span>
                          <span className="flex items-center gap-1 text-white/80 text-xs font-medium backdrop-blur-md bg-black/30 px-3 py-1 rounded-full">
                            <MapPin size={12} /> {project.location}
                          </span>
                        </div>
                        
                        <h3 className="text-3xl font-heading font-bold text-white mb-2">
                          {project.title}
                        </h3>
                        
                        <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                          <p className="text-gray-300 text-sm font-medium">
                            {project.stats}
                          </p>
                          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                            <Maximize2 size={18} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      <CTA />
    </div>
  );
}
