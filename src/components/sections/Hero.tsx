"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowRight, ChevronRight, Building2, HardHat, Award } from "lucide-react";

const stats = [
  { icon: Building2, label: "Projects", value: "175+" },
  { icon: HardHat, label: "Employees", value: "75+" },
  { icon: Award, label: "Awards", value: "12" },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background with Parallax */}
      <motion.div 
        style={{ y }} 
        className="absolute inset-0 w-full h-[120%]"
      >
        <Image
          src="/images/hero-bg.png"
          alt="Luxury Construction Site"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark Overlays for Cinematic Feel */}
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
      </motion.div>

      {/* Content */}
      <div className="container relative z-20 mx-auto px-4 md:px-6 pt-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground backdrop-blur-md mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium">Premium Construction in Sri Lanka</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white tracking-tight leading-[1.1] mb-6"
          >
            Building Sri Lanka&apos;s <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">
              Future With Precision
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed"
          >
            Delivering high-end residential, commercial, and industrial engineering solutions. Experience uncompromised quality and modern cinematic architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-12"
          >
            <Link href="/projects" className={buttonVariants({ variant: "default", size: "lg", className: "h-14 px-8 text-lg rounded-full" })}>
              View Our Work
            </Link>
            
            <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg", className: "h-14 px-8 text-lg rounded-full bg-background/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 hover:text-white" })}>
              Contact Us <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating Statistics Cards */}
      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        className="absolute bottom-10 right-4 md:right-10 z-20 hidden md:flex gap-4"
      >
        {stats.map((stat, i) => (
          <div 
            key={i}
            className="bg-background/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex items-center gap-4 shadow-2xl hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="bg-primary/20 p-3 rounded-full text-primary">
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-2xl font-heading font-bold text-white">{stat.value}</p>
              <p className="text-sm text-gray-300">{stat.label}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
