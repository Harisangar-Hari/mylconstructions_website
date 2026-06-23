"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, Variants } from "framer-motion";
import {
  ArrowRight,
  Home,
  Building,
  Palette,
  Wrench,
  Ruler,
  Factory,
  Hammer,
  HardHat,
  Cable,
  Warehouse,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const folders = [
  "3D",
  "carpentry",
  "ceiling",
  "demo",
  "electrical",
  "exterior",
  "flooring",
  "masonary",
  "pavement",
  "renovation",
  "roof",
  "weilding",
];

const iconMap = {
  "3D": Ruler,
  carpentry: Hammer,
  ceiling: Home,
  demo: Wrench,
  electrical: Cable,
  exterior: Building,
  flooring: Palette,
  masonary: HardHat,
  pavement: Factory,
  renovation: Wrench,
  roof: Home,
  weilding: Warehouse,
};

const descriptionMap = {
  "3D": "Advanced 3D visualization and architectural design solutions for modern construction projects.",
  carpentry:
    "Precision carpentry services delivering quality craftsmanship for every project.",
  ceiling:
    "Custom ceiling installation and finishing solutions with premium workmanship.",
  demo: "Safe and efficient demolition services for residential and commercial buildings.",
  electrical:
    "Reliable electrical installation, maintenance, and wiring solutions.",
  exterior:
    "Professional exterior finishing services that enhance beauty and durability.",
  flooring:
    "Premium flooring installation with modern materials and flawless finishes.",
  masonary:
    "Expert masonry work including brickwork, blockwork, and structural construction.",
  pavement:
    "High-quality pavement and driveway construction built for long-lasting performance.",
  renovation:
    "Complete renovation services that transform old spaces into modern environments.",
  roof: "Durable roofing solutions designed for maximum protection and longevity.",
  weilding:
    "Professional welding and steel fabrication services for all construction needs.",
};

const services = folders.map((folder) => ({
  title: folder
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase()),
  description:
    descriptionMap[folder as keyof typeof descriptionMap] ??
    "Professional construction solutions tailored to your requirements.",
  icon: iconMap[folder as keyof typeof iconMap] ?? Building,
  href: `/services/${folder}`,
}));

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
    <section
      id="services"
      ref={ref}
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-8">
          <div>
            <p className="text-primary font-semibold tracking-wider uppercase mb-4">
              Our Expertise
            </p>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold max-w-3xl leading-tight">
              Engineering Solutions for <br />
              Every Scale.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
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
                      Explore Service
                      <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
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
