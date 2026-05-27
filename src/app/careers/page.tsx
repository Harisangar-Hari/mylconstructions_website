"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Clock, ArrowRight, HeartPulse, GraduationCap, Plane, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const benefits = [
  { icon: HeartPulse, title: "Health & Wellness", desc: "Comprehensive health insurance for you and your family." },
  { icon: GraduationCap, title: "Continuous Learning", desc: "Annual stipend for certifications and professional development." },
  { icon: Plane, title: "Paid Time Off", desc: "Generous vacation days and paid holidays to recharge." },
  { icon: Coffee, title: "Modern Workspace", desc: "Ergonomic offices, free snacks, and a collaborative environment." },
];

const jobs = [
  { title: "Senior Structural Engineer", location: "Colombo HQ", type: "Full-Time", department: "Engineering" },
  { title: "Project Manager", location: "Galle Site", type: "Contract", department: "Management" },
  { title: "Architectural Drafter", location: "Colombo HQ", type: "Full-Time", department: "Design" },
  { title: "Site Supervisor", location: "Kandy Site", type: "Full-Time", department: "Operations" },
];

export default function CareersPage() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const data = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    interest: formData.get("interest"),
    coverLetter: formData.get("coverLetter"),
    resumeUrl: formData.get("resumeUrl"),
  };

  const response = await fetch("/api/careers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (result.success) {
    alert("Application Submitted Successfully");
  } else {
    alert("Failed to submit application");
  }
};
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/company-intro.png"
          alt="Careers at MYL Constructions"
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
            Join Our Team
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Build your career with Sri Lanka's leading engineering firm. We're always looking for passionate talent to shape the future.
          </motion.p>
        </div>
      </section>

      {/* Culture & Benefits */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4">Why Work With Us?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              At MYL Constructions, we believe our people are our greatest asset. We foster a culture of innovation, safety, and continuous growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-secondary/30 p-8 rounded-2xl border border-border h-full flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mb-6 text-primary shadow-sm">
                    <benefit.icon size={32} />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-secondary/30 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-4xl font-heading font-bold mb-4">Open Positions</h2>
              <p className="text-muted-foreground">Find your next role at MYL Constructions.</p>
            </div>
            <Button variant="outline" className="rounded-full">View All Roles</Button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {jobs.map((job, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-card p-6 md:p-8 rounded-2xl border border-border hover:border-primary/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                  <div>
                    <h3 className="text-2xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground font-medium">
                      <span className="flex items-center gap-1.5"><Briefcase size={16}/> {job.department}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={16}/> {job.location}</span>
                      <span className="flex items-center gap-1.5"><Clock size={16}/> {job.type}</span>
                    </div>
                  </div>
                  <Button className="rounded-full md:opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Apply Now <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold mb-4">Don't see a fit?</h2>
            <p className="text-muted-foreground">Submit your resume and we'll keep you in mind for future opportunities.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 md:p-12 rounded-3xl border border-border shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name</label>
                <Input name="firstName" placeholder="John" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Name</label>
                <Input name="lastName" placeholder="Doe" className="bg-background" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <Input name="email" type="email" placeholder="john.doe@example.com" className="bg-background" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Area of Interest</label>
              <Input name="interest" placeholder="e.g., Civil Engineering, Project Management" className="bg-background" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Cover Letter (Optional)</label>
              <Textarea name="coverLetter" placeholder="Tell us why you'd be a great fit..." className="bg-background min-h-[120px]" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Resume/CV URL</label>
              <Input name="resumeUrl" type="url" placeholder="Link to LinkedIn or Portfolio" className="bg-background" />
            </div>

            <Button  type="submit" size="lg" className="w-full cursor-pointer rounded-full mt-4">
              Submit Application
            </Button>
          </form>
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
