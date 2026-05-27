"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Target, Lightbulb, HeartHandshake, CheckCircle2 } from "lucide-react";
import { Stats } from "@/components/sections/Stats";

const values = [
  { icon: Shield, title: "Integrity", desc: "Uncompromising honesty and ethical standards in every project." },
  { icon: Target, title: "Precision", desc: "Meticulous attention to detail, ensuring flawless execution." },
  { icon: Lightbulb, title: "Innovation", desc: "Embracing modern technology and sustainable practices." },
  { icon: HeartHandshake, title: "Partnership", desc: "Building lasting relationships with our clients based on trust." },
];

const team = [
  { name: "Rajiv Fernando", role: "Founder & Lead Architect", image: "/images/hero-bg.png" },
  { name: "Dr. Anil Silva", role: "Chief Structural Engineer", image: "/images/company-intro.png" },
  { name: "Priyanka Perera", role: "Head of Interior Design", image: "/images/hero-bg.png" },
  { name: "Sunil Jayasuriya", role: "Project Director", image: "/images/company-intro.png" },
];

const timeline = [
  { year: "2001", title: "Foundation", desc: "MYL Constructions was founded in Colombo with a small team of 5 engineers." },
  { year: "2008", title: "Commercial Expansion", desc: "Secured our first major high-rise commercial project in the heart of the city." },
  { year: "2015", title: "ISO Certification", desc: "Achieved ISO 9001:2015 for our outstanding quality management systems." },
  { year: "2020", title: "National Award", desc: "Won the 'Best Construction Firm' award at the National Engineering Awards." },
  { year: "2026", title: "Looking Ahead", desc: "Pioneering sustainable and smart building technologies across Sri Lanka." },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/group_image.jpeg"
          alt="About MYL Constructions"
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
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Engineering excellence and architectural innovation since 2013. We are the architects of tomorrow's skyline.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            <FadeIn>
              <h2 className="text-3xl font-heading font-bold mb-4 text-primary">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To deliver world-class engineering and construction solutions that exceed client expectations through quality, innovation, and sustainable practices, while ensuring the highest standards of safety and professional integrity.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="text-3xl font-heading font-bold mb-4 text-primary">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be the premier construction company in Sri Lanka, recognized globally for our commitment to excellence, technological advancement, and our contribution to building resilient communities and futuristic infrastructures.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold">Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-card p-8 rounded-2xl border border-border text-center hover:-translate-y-2 transition-transform duration-300 h-full">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                    <val.icon size={32} />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-4">{val.title}</h3>
                  <p className="text-muted-foreground">{val.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4">Our Journey</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">From a small startup to a national leader in engineering.</p>
          </div>
          
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-secondary -translate-x-1/2" />
            
            {timeline.map((item, i) => (
              <FadeIn key={i} delay={i * 0.2}>
                <div className={`relative flex items-center mb-12 w-full ${i % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                  <div className="absolute left-4 md:left-1/2 w-6 h-6 bg-primary rounded-full -translate-x-1/2 border-4 border-background" />
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
                    <h3 className="text-2xl font-bold text-primary font-heading mb-2">{item.year}</h3>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <Stats />

      {/* Leadership Team */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4">Leadership Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Meet the visionaries guiding MYL Constructions.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-center group-hover:text-primary transition-colors">{member.name}</h3>
                  <p className="text-muted-foreground text-center font-medium">{member.role}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-heading font-bold mb-12">Our Accreditations</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col items-center gap-4 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                <CheckCircle2 size={48} className="text-primary" />
                <span className="font-medium text-sm">ISO {9000 + i}:2015</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FadeIn({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
