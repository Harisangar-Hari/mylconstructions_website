"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { CTA } from "@/components/sections/CTA";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const serviceData: Record<string, any> = {
  "residential": {
    title: "Residential Construction",
    subtitle: "Luxury Homes & Villas",
    description: "We build bespoke luxury homes that blend modern aesthetics with structural integrity. Our residential projects are tailored to your lifestyle, ensuring every detail reflects your vision while adhering to world-class engineering standards.",
    benefits: [
      "Custom Architectural Design",
      "Premium Material Selection",
      "Energy Efficient Solutions",
      "Smart Home Integration",
      "End-to-end Project Management"
    ],
    faqs: [
      { q: "How long does a typical villa construction take?", a: "Depending on the complexity and scale, a luxury villa typically takes between 12 to 18 months from groundbreaking to final handover." },
      { q: "Do you handle obtaining building permits?", a: "Yes, our team handles all local council approvals and necessary permits as part of our comprehensive service." },
      { q: "Can I customize the materials used?", a: "Absolutely. We work closely with you during the planning phase to select materials that match your budget and aesthetic preferences." }
    ]
  },
  "commercial": {
    title: "Commercial Construction",
    subtitle: "Corporate Offices & Retail Spaces",
    description: "Delivering state-of-the-art commercial buildings optimized for business operations. We focus on scalable infrastructure, modern facades, and energy-efficient systems to create environments where businesses thrive.",
    benefits: [
      "High-rise Structural Engineering",
      "Optimized Space Utilization",
      "Advanced HVAC & MEP Systems",
      "LEED Certification Support",
      "Fast-track Construction Schedules"
    ],
    faqs: [
      { q: "Do you build multi-story office complexes?", a: "Yes, we have extensive experience in high-rise commercial developments." },
      { q: "How do you ensure minimal disruption in commercial zones?", a: "We employ strict logistics planning, noise control, and off-hour work schedules when operating in dense commercial areas." },
      { q: "Are your buildings energy efficient?", a: "We prioritize green building practices, utilizing advanced insulation and energy management systems." }
    ]
  },
  // Fallback for others
  "default": {
    title: "Engineering Services",
    subtitle: "Precision & Quality",
    description: "Our comprehensive engineering services provide robust solutions for all construction needs. We leverage modern technology and certified expertise to ensure the success of every project we undertake.",
    benefits: [
      "Certified Professional Engineers",
      "Quality Assurance & Testing",
      "Modern Technological Integration",
      "Safety First Approach",
      "Transparent Reporting"
    ],
    faqs: [
      { q: "What is your consultation process?", a: "We start with a detailed site visit followed by requirements gathering and a preliminary feasibility study." },
      { q: "Do you provide warranties for your work?", a: "Yes, all our structural work comes with a comprehensive long-term warranty." }
    ]
  }
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = serviceData[slug] || serviceData["default"];

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/company-intro.png"
          alt={data.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="container relative z-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm mb-4"
          >
            <span className="w-8 h-[2px] bg-primary" />
            {data.subtitle}
            <span className="w-8 h-[2px] bg-primary" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-heading font-bold text-white mb-6"
          >
            {data.title}
          </motion.h1>
        </div>
      </section>

      {/* Service Overview & Benefits */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="text-3xl font-heading font-bold mb-6">Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {data.description}
              </p>
              
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/hero-bg.png"
                  alt="Service Detail"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-secondary/30 p-8 md:p-12 rounded-3xl h-full border border-border">
                <h3 className="text-2xl font-heading font-bold mb-8">Key Benefits</h3>
                <ul className="space-y-6">
                  {data.benefits.map((benefit: string, i: number) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-lg font-medium text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about our {data.title.toLowerCase()} services.</p>
          </div>
          
          <Accordion className="w-full">
            {data.faqs.map((faq: any, i: number) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-card mb-4 rounded-xl border border-border px-6">
                <AccordionTrigger className="text-lg font-medium hover:no-underline hover:text-primary py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-heading font-bold mb-12">Project Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                <Image
                  src={i % 2 === 0 ? "/images/hero-bg.png" : "/images/company-intro.png"}
                  alt="Gallery image"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform">
                    <ChevronRight className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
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
