"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Calendar, Building, Quote, CheckCircle2 } from "lucide-react";
import { CTA } from "@/components/sections/CTA";

// Mock data for projects
const projectData: Record<string, any> = {
  "skyline-luxury-tower": {
    title: "Skyline Luxury Tower",
    category: "Commercial",
    location: "Colombo 03, Sri Lanka",
    completion: "December 2025",
    client: "Skyline Holdings",
    architect: "DesignStudio LK",
    area: "120,000 sqft",
    value: "$45 Million",
    heroImage: "/images/hero-bg.png",
    overview: "A defining addition to the Colombo skyline, this 45-story commercial tower redefines modern workspace. Featuring state-of-the-art glass facades, LEED Platinum certification, and smart building management systems.",
    challenge: "Constructing a 45-story tower in a densely populated urban center presented massive logistical challenges, including material transport, noise restrictions, and a remarkably tight footprint.",
    solution: "We implemented a top-down construction method and utilized pre-fabricated steel structures for the upper floors to accelerate the timeline. Advanced acoustic barriers were used to minimize disruption.",
    technologies: ["BIM 3D Modeling", "Pre-fab Steel Framing", "Smart Glass Technology", "Automated HVAC", "Top-Down Construction"],
    testimonial: {
      text: "MYL Constructions handled the immense complexity of this urban project with absolute professionalism. The tower stands as a testament to their engineering prowess.",
      name: "Arun Weerasinghe",
      role: "Project Director, Skyline Holdings"
    }
  },
  "default": {
    title: "Project Showcase",
    category: "Featured Project",
    location: "Sri Lanka",
    completion: "2024",
    client: "Confidential",
    architect: "Partner Architects",
    area: "Various",
    value: "Confidential",
    heroImage: "/images/company-intro.png",
    overview: "This project exemplifies our commitment to engineering excellence. From the foundation to the final finishes, we utilized premium materials and innovative techniques to deliver superior results.",
    challenge: "Every project comes with its unique set of challenges, whether it's navigating complex soil conditions, adhering to strict timelines, or implementing cutting-edge architectural designs.",
    solution: "Our team of expert engineers and project managers worked collaboratively to devise innovative solutions, ensuring structural integrity and on-time delivery without compromising on aesthetics.",
    technologies: ["Advanced Concrete Tech", "Sustainable Materials", "Energy Efficient Design", "Precision Engineering"],
    testimonial: {
      text: "The quality of work delivered by MYL Constructions is truly impressive. They exceeded our expectations at every phase of the development.",
      name: "Satisfied Client",
      role: "Property Developer"
    }
  }
};

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = projectData[slug] || projectData["default"];

  return (
    <div className="pt-20">
      {/* Cinematic Hero */}
      <section className="relative h-[80vh] min-h-[600px] flex items-end pb-20 overflow-hidden">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
        
        <div className="container relative z-20 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <span className="px-4 py-1.5 bg-primary rounded-full text-primary-foreground text-sm font-medium">
                {project.category}
              </span>
              <span className="flex items-center gap-1.5 text-white/80 text-sm font-medium backdrop-blur-md bg-white/10 px-4 py-1.5 rounded-full">
                <MapPin size={14} /> {project.location}
              </span>
              <span className="flex items-center gap-1.5 text-white/80 text-sm font-medium backdrop-blur-md bg-white/10 px-4 py-1.5 rounded-full">
                <Calendar size={14} /> {project.completion}
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 leading-tight">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Project Statistics Bar */}
      <div className="bg-secondary/50 border-b border-border py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatBlock label="Client" value={project.client} />
            <StatBlock label="Architect" value={project.architect} />
            <StatBlock label="Total Area" value={project.area} />
            <StatBlock label="Project Value" value={project.value} />
          </div>
        </div>
      </div>

      {/* Project Details */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              <FadeIn>
                <h2 className="text-3xl font-heading font-bold mb-6">Project Overview</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {project.overview}
                </p>
              </FadeIn>

              <FadeIn>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-card border border-border p-8 rounded-3xl">
                    <h3 className="text-xl font-heading font-bold mb-4 text-destructive">The Challenge</h3>
                    <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
                  </div>
                  <div className="bg-card border border-border p-8 rounded-3xl">
                    <h3 className="text-xl font-heading font-bold mb-4 text-primary">The Solution</h3>
                    <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                  </div>
                </div>
              </FadeIn>

              {/* Image Gallery */}
              <FadeIn>
                <h2 className="text-3xl font-heading font-bold mb-6">Gallery</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-square rounded-2xl overflow-hidden">
                     <Image src="/images/company-intro.png" alt="Gallery" fill className="object-cover" />
                  </div>
                  <div className="relative aspect-square rounded-2xl overflow-hidden">
                     <Image src="/images/hero-bg.png" alt="Gallery" fill className="object-cover" />
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Sidebar */}
            <div className="space-y-12">
              <FadeIn>
                <div className="bg-secondary/30 p-8 rounded-3xl border border-border">
                  <h3 className="text-xl font-heading font-bold mb-6 flex items-center gap-2">
                    <Building className="text-primary" /> Technologies Used
                  </h3>
                  <ul className="space-y-4">
                    {project.technologies.map((tech: string, i: number) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="font-medium text-foreground">{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn>
                <div className="bg-primary/10 border border-primary/20 p-8 rounded-3xl relative">
                  <Quote className="w-12 h-12 text-primary/20 absolute top-6 left-6" />
                  <p className="text-lg italic font-medium text-foreground relative z-10 pt-10 mb-6">
                    "{project.testimonial.text}"
                  </p>
                  <div>
                    <h4 className="font-bold font-heading">{project.testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{project.testimonial.role}</p>
                  </div>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}

function StatBlock({ label, value }: { label: string, value: string }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider">{label}</p>
      <p className="font-heading font-bold text-lg md:text-xl text-foreground">{value}</p>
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
