"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Over 13+ Years of Engineering Excellence",
  "ISO 9001:2015 Certified Quality Management",
  "Award-Winning Architectural Designs",
  "Commitment to Sustainable Building",
];

export function Intro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-background overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero_image.jpg"
                alt="MYL Constructions Modern Office"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border border-white/20 rounded-3xl z-10" />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="absolute -bottom-6 -right-6 md:right-10 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl max-w-[200px]"
            >
              <h3 className="font-heading font-bold text-4xl mb-1">13+</h3>
              <p className="text-sm font-medium leading-tight">Years of building excellence in Sri Lanka.</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm">
              <span className="w-8 h-[2px] bg-primary" />
              Company Overview
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold leading-[1.2]">
              Shaping Landscapes, <br />
              <span className="text-muted-foreground">Defining Structures.</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              At MYL Constructions, we believe in building more than just structures; we build legacies. 
              With a robust foundation of engineering expertise and a passion for modern architecture, 
              we have transformed the skyline of Sri Lanka. From luxury residential villas to massive 
              commercial complexes, our precision-driven approach ensures quality at every phase.
            </p>

            <ul className="mt-4 grid gap-4">
              {features.map((feature, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-3 text-foreground font-medium"
                >
                  <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
