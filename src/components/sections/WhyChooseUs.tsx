"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Diamond, Clock, Banknote, HardHat, Cpu } from "lucide-react";

const reasons = [
  {
    title: "Certified Engineers",
    description: "Our team consists of industry-leading, globally certified structural engineers.",
    icon: ShieldCheck,
  },
  {
    title: "Premium Materials",
    description: "We source only the highest quality materials to ensure durability and luxury.",
    icon: Diamond,
  },
  {
    title: "On-Time Delivery",
    description: "Strict project management ensures we deliver on our promises, on schedule.",
    icon: Clock,
  },
  {
    title: "Transparent Pricing",
    description: "No hidden costs. Detailed breakdowns provided before construction begins.",
    icon: Banknote,
  },
  {
    title: "Safety Standards",
    description: "Uncompromising commitment to safety protocols for our team and clients.",
    icon: HardHat,
  },
  {
    title: "Modern Technology",
    description: "Utilizing BIM, drone surveys, and 3D modeling for precision engineering.",
    icon: Cpu,
  },
];

export function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      className="py-24 bg-foreground text-background relative overflow-hidden" 
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-white/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            The MYL Advantage
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Why Partner With Us?
          </h2>
          <p className="text-gray-400 text-lg">
            We don't just build structures; we engineer excellence. Our commitment to quality, 
            transparency, and innovation sets us apart in the Sri Lankan construction industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-background/20 transition-colors duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <reason.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
