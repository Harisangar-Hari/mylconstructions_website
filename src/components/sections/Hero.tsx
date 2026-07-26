"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, Building2, HardHat, Award } from "lucide-react";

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
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      <motion.div style={{ y }} className="absolute inset-0 h-[125%] w-full">
        <Image
          src="/images/hero-bg.png"
          alt="Luxury Construction Site"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 z-10 bg-black/60" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-transparent to-transparent" />
      </motion.div>

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:text-sm"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span>Premium Construction in Sri Lanka</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mb-5 text-3xl font-heading font-bold leading-[1.05] tracking-tight text-white sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            Building Sri Lanka&apos;s <br />
            <span className="bg-gradient-to-r from-primary to-orange-300 bg-clip-text text-transparent">
              Future With Precision
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mb-7 max-w-2xl text-sm leading-relaxed text-gray-200 sm:mb-8 sm:text-lg md:text-xl"
          >
            Delivering high-end residential, commercial, and industrial
            engineering solutions. Experience uncompromised quality and modern
            cinematic architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              href="/projects"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className:
                  "h-11 rounded-full px-5 text-sm sm:h-14 sm:px-8 sm:text-lg",
              })}
            >
              View Our Work
            </Link>

            <Link
              href="/contact"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "h-11 rounded-full border-white/20 bg-background/10 px-5 text-sm text-white backdrop-blur-md hover:bg-white/20 hover:text-white sm:h-14 sm:px-8 sm:text-lg",
              })}
            >
              Contact Us <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="mt-8 grid gap-2.5 sm:grid-cols-2 md:absolute md:bottom-8 md:right-4 md:left-auto md:mt-0 md:grid-cols-3 md:gap-4 lg:right-8 xl:right-10"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-2xl border border-white/20 bg-slate-950/80 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 sm:gap-4 sm:p-5"
            >
              <div className="rounded-full bg-primary/20 p-3 text-primary">
                <stat.icon size={24} />
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-white sm:text-xl">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-300 sm:text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
