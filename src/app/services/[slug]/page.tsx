"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { CTA } from "@/components/sections/CTA";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* -------------------- IMAGE MAP -------------------- */
const imageMap: Record<string, string[]> = {
  "3D": [
    "/images/3D/1.jpeg",
    "/images/3D/2.jpeg",
    "/images/3D/3.jpeg",
    "/images/3D/4.jpeg",
    "/images/3D/5.jpeg",
    "/images/3D/6.jpeg",
    "/images/3D/7.jpeg",
    "/images/3D/8.jpeg",
  ],
  carpentry: [
    "/images/carpentry/1.jpeg",
    "/images/carpentry/2.jpeg",
    "/images/carpentry/3.jpeg",
    "/images/carpentry/4.jpeg",
    "/images/carpentry/5.jpeg",
  ],
  ceiling: [
    "/images/ceiling/1.jpeg",
    "/images/ceiling/2.jpeg",
    "/images/ceiling/3.jpeg",
    "/images/ceiling/4.jpeg",
  ],
  demo: ["/images/demo/1.jpeg", "/images/demo/2.jpeg"],
  electrical: ["/images/electrical/1.jpeg"],
  exterior: ["/images/exterior/1.jpeg"],
  flooring: [
    "/images/flooring/1.jpeg",
    "/images/flooring/2.jpeg",
    "/images/flooring/3.jpeg",
    "/images/flooring/4.jpeg",
  ],
  masonary: [
    "/images/masonary/1.jpeg",
    "/images/masonary/2.jpeg",
    "/images/masonary/3.jpeg",
    "/images/masonary/4.jpeg",
    "/images/masonary/5.jpeg",
  ],
  pavement: [
    "/images/pavement/1.jpeg",
    "/images/pavement/2.jpeg",
    "/images/pavement/3.jpeg",
  ],
  renovation: ["/images/renovation/1.jpeg", "/images/renovation/2.jpeg"],
  roof: ["/images/roof/1.jpeg", "/images/roof/2.jpeg", "/images/roof/3.jpeg"],
  weilding: ["/images/weilding/1.jpeg", "/images/weilding/2.jpeg"],
};

/* -------------------- SERVICE DATA -------------------- */
const serviceData: Record<string, any> = {
  "3D": {
    title: "3D Design & Visualization",
    subtitle: "Architectural Visualization",
    description:
      "We create immersive 3D architectural visualizations that bring your construction ideas to life before execution.",
    benefits: [
      "Realistic 3D Renderings",
      "Architectural Modeling",
      "Design Accuracy",
      "Client Visualization",
      "Faster Decision Making",
    ],
    faqs: [
      {
        q: "Why use 3D design?",
        a: "It helps you visualize the final outcome before construction starts.",
      },
    ],
  },

  carpentry: {
    title: "Carpentry Services",
    subtitle: "Woodwork & Finishing",
    description:
      "Expert carpentry solutions for interiors, furniture, and structural woodwork with precision craftsmanship.",
    benefits: [
      "Custom Furniture",
      "Interior Woodwork",
      "Durable Finishing",
      "Skilled Craftsmanship",
      "Modern Designs",
    ],
    faqs: [
      {
        q: "Do you handle custom furniture?",
        a: "Yes, we build fully customized wood furniture based on your design.",
      },
    ],
  },

  default: {
    title: "Construction Services",
    subtitle: "Engineering Excellence",
    description:
      "High-quality construction services tailored to your project requirements.",
    benefits: [
      "Professional Execution",
      "Quality Materials",
      "Skilled Workforce",
      "On-time Delivery",
      "Reliable Service",
    ],
    faqs: [
      {
        q: "What services do you offer?",
        a: "We provide full construction and engineering solutions.",
      },
    ],
  },
};

/* -------------------- PAGE -------------------- */
export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const images = imageMap[slug] || [
    "/images/hero-bg.png",
    "/images/company-intro.png",
  ];

  const data = serviceData[slug] || {
    title: slug.replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle: "Professional Service",
    description: "High-quality construction service tailored to your needs.",
    benefits: [
      "Expert Team",
      "Quality Work",
      "On-time Delivery",
      "Reliable Execution",
      "Customer Satisfaction",
    ],
    faqs: [
      {
        q: "What is included?",
        a: "Complete service execution from planning to delivery.",
      },
    ],
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative py-24 bg-black text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm mb-4"
        >
          {data.subtitle}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-heading font-bold text-white mb-6"
        >
          {data.title}
        </motion.h1>
      </section>

      {/* OVERVIEW */}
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
                  src={images[0]}
                  alt={slug}
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-secondary/30 p-8 md:p-12 rounded-3xl h-full border border-border">
                <h3 className="text-2xl font-heading font-bold mb-8">
                  Key Benefits
                </h3>

                <ul className="space-y-6">
                  {data.benefits.map((benefit: string, i: number) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-lg font-medium text-foreground">
                        {benefit}
                      </span>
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
            <h2 className="text-4xl font-heading font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Everything you need to know about {data.title}.
            </p>
          </div>

          <Accordion className="w-full">
            {data.faqs.map((faq: any, i: number) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card mb-4 rounded-xl border border-border px-6"
              >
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

      {/* GALLERY */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-heading font-bold mb-12">
            Project Gallery
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((img, i) => (
              <div
                key={i}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={img}
                  alt={`${slug} ${i}`}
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

/* -------------------- FADE COMPONENT -------------------- */
function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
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
