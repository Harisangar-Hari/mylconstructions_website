"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight, MapPin, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const categories = ["All", "Residential", "Commercial", "Industrial"];

const projects = [
  {
    id: 1,
    title: "Skyline Luxury Tower",
    category: "Commercial",
    location: "Colombo 03",
    image: "/images/hero-bg.png",
    stats: "45 Floors • 120,000 sqft",
    span: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    id: 2,
    title: "Azure Seafront Villa",
    category: "Residential",
    location: "Galle",
    image: "/images/company-intro.png",
    stats: "5 Beds • 8,500 sqft",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    title: "EcoTech Logistics Hub",
    category: "Industrial",
    location: "Katunayake",
    image: "/images/hero-bg.png",
    stats: "Steel Frame • 500,000 sqft",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    title: "The Oasis Shopping Mall",
    category: "Commercial",
    location: "Kandy",
    image: "/images/company-intro.png",
    stats: "Mixed Use • 300,000 sqft",
    span: "col-span-1 row-span-2",
  },
  {
    id: 5,
    title: "Modernist Concrete Home",
    category: "Residential",
    location: "Nugegoda",
    image: "/images/hero-bg.png",
    stats: "Minimalist • 4,200 sqft",
    span: "col-span-1 md:col-span-2 row-span-1",
  },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProjects = projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  return (
    <section className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm mb-4">
              <span className="w-8 h-[2px] bg-primary" />
              Featured Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              Masterpieces We've <br /> Built.
            </h2>
          </div>

          {/* Filtering */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]"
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
                  "relative rounded-2xl overflow-hidden group cursor-pointer",
                  project.span
                )}
              >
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
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-foreground text-xs font-medium rounded-full">
                        {project.category}
                      </span>
                      <span className="flex items-center gap-1 text-white/80 text-xs font-medium backdrop-blur-md bg-black/30 px-3 py-1 rounded-full">
                        <MapPin size={12} /> {project.location}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-heading font-bold text-white mb-1">
                      {project.title}
                    </h3>
                    
                    <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      <p className="text-gray-300 text-sm font-medium">
                        {project.stats}
                      </p>
                      <Button size="icon" variant="ghost" className="rounded-full text-white hover:bg-white/20 hover:text-white">
                        <Maximize2 size={18} />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href="/projects" className="flex items-center">
              Explore All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
