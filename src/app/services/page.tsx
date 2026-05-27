"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Services } from "@/components/sections/Services";
import { CTA } from "@/components/sections/CTA";
import { CheckCircle2 } from "lucide-react";

const process = [
  "Initial Consultation & Site Visit",
  "Architectural Design & 3D Modeling",
  "Material Selection & Budgeting",
  "Construction & Engineering",
  "Quality Assurance & Inspection",
  "Project Handover & Support",
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-bg.png"
          alt="Our Services"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="container relative z-20 px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold text-white mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Comprehensive engineering solutions spanning residential luxury to heavy industrial developments.
          </motion.p>
        </div>
      </section>

      {/* Services Grid (Reused from Home) */}
      <div className="py-12 bg-background">
        <Services />
      </div>

      {/* Process Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-heading font-bold mb-6">Our Unified Approach</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We employ a streamlined, transparent process that integrates design, engineering, and construction. This ensures seamless communication, strict adherence to timelines, and unmatched quality control at every phase of development.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {process.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <span className="font-medium text-foreground">{step}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/company-intro.png"
                alt="Construction Process"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
