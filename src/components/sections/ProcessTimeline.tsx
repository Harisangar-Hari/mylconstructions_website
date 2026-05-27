"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const steps = [
  {
    title: "Initial Consultation",
    description: "We understand your vision, requirements, and budget to establish project goals.",
    number: "01",
  },
  {
    title: "Planning & Budgeting",
    description: "Detailed cost analysis, material selection, and timeline estimation.",
    number: "02",
  },
  {
    title: "Architectural Design",
    description: "Creating 3D models and blueprints for your approval before execution.",
    number: "03",
  },
  {
    title: "Construction Phase",
    description: "Our certified engineers bring the designs to life with precision and care.",
    number: "04",
  },
  {
    title: "Quality Assurance",
    description: "Rigorous testing and inspection to ensure structural integrity and finish.",
    number: "05",
  },
  {
    title: "Final Handover",
    description: "Delivering your completed project on time, ready for occupancy.",
    number: "06",
  },
];

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-24 bg-background relative" ref={containerRef}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            How We Work
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Our Streamlined Process
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Animated Center Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-secondary rounded-full -translate-x-1/2">
            <motion.div 
              style={{ height: lineHeight }} 
              className="w-full bg-primary rounded-full origin-top"
            />
          </div>

          <div className="flex flex-col gap-12 md:gap-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <TimelineStep 
                  key={step.number} 
                  step={step} 
                  isEven={isEven} 
                  index={index} 
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineStep({ step, isEven, index }: { step: any, isEven: boolean, index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div 
      ref={ref}
      className={`relative flex items-center md:justify-between w-full ${
        isEven ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      {/* Node */}
      <div className="absolute left-0 md:left-1/2 w-14 h-14 bg-background border-4 border-secondary rounded-full flex items-center justify-center -translate-x-1/2 z-10">
        <motion.div 
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-6 h-6 bg-primary rounded-full"
        />
      </div>

      {/* Content */}
      <div className={`w-full md:w-[45%] pl-20 md:pl-0 ${isEven ? "md:text-left" : "md:text-right"}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 50 : -50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden"
        >
          <div className="absolute -right-6 -top-6 text-9xl font-heading font-bold text-secondary/30 group-hover:text-primary/5 transition-colors pointer-events-none select-none">
            {step.number}
          </div>
          <h3 className="text-2xl font-heading font-bold mb-3 text-foreground relative z-10">
            {step.title}
          </h3>
          <p className="text-muted-foreground relative z-10">
            {step.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
