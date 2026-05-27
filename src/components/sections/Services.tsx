"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, Variants } from "framer-motion";
import { ArrowRight, Home, Building, Palette, Wrench, Ruler, Factory } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    title: "Residential Construction",
    description: "Luxury villas and modern homes built to perfection with premium materials.",
    icon: Home,
    href: "/services/residential",
  },
  {
    title: "Commercial Construction",
    description: "High-rise buildings, corporate offices, and modern retail spaces.",
    icon: Building,
    href: "/services/commercial",
  },
  {
    title: "Interior Design",
    description: "Cinematic interior spaces blending aesthetics with optimal functionality.",
    icon: Palette,
    href: "/services/interior-design",
  },
  {
    title: "Renovation",
    description: "Transforming existing structures into modern engineering marvels.",
    icon: Wrench,
    href: "/services/renovation",
  },
  {
    title: "Architecture",
    description: "Award-winning architectural designs tailored to modern standards.",
    icon: Ruler,
    href: "/services/architecture",
  },
  {
    title: "Steel Structures",
    description: "Industrial warehouses and heavy-duty steel framework engineering.",
    icon: Factory,
    href: "/services/steel-structures",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-secondary/30 relative" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm mb-4">
              <span className="w-8 h-[2px] bg-primary" />
              Our Expertise
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              Engineering Solutions for <br />
              Every Scale.
            </h2>
          </div>
          <Link 
            href="/services" 
            className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors group"
          >
            View All Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => (
            <motion.div key={i} variants={itemVariants} className="h-full">
              <Link href={service.href} className="block h-full group">
                <Card className="h-full bg-card hover:bg-secondary/50 border border-border transition-colors duration-300 relative overflow-hidden">
                  {/* Hover Border Glow Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-primary/20 via-transparent to-transparent transition-opacity duration-500" />
                  
                  <CardContent className="p-8 flex flex-col h-full relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-heading font-bold text-2xl mb-4 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground flex-grow">
                      {service.description}
                    </p>
                    <div className="mt-8 flex items-center gap-2 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                      Explore Service <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
