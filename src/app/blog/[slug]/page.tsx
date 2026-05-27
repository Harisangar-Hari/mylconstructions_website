"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarDays, Clock, ArrowLeft, Share2 } from "lucide-react";
import { CTA } from "@/components/sections/CTA";

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

// Mock data
const postData: Record<string, any> = {
  "house-construction-cost-sri-lanka-2026": {
    title: "House Construction Cost in Sri Lanka: 2026 Guide",
    category: "Insights",
    date: "May 15, 2026",
    readTime: "5 min read",
    image: "/images/hero-bg.png",
    author: {
      name: "Rajiv Fernando",
      role: "Lead Engineer",
      avatar: "/images/company-intro.png",
    },
    content: `
      <h2>The Changing Landscape of Construction Costs</h2>
      <p>Building a home in Sri Lanka in 2026 requires careful planning due to fluctuating material costs and labor shortages. Our comprehensive guide breaks down the essential expenses to help you budget effectively.</p>
      
      <h3>1. Foundation and Structural Costs</h3>
      <p>The foundation is the most critical part of your home. Depending on soil conditions and structural requirements, foundation work can account for 10-15% of the total budget. We recommend investing in high-grade concrete and reinforced steel to ensure longevity.</p>
      
      <blockquote>
        "A strong foundation is not an expense; it's the ultimate insurance policy for your luxury home." - Rajiv Fernando
      </blockquote>

      <h3>2. Material Selections</h3>
      <p>Premium materials such as imported marble, high-end aluminum extrusions, and smart glass significantly impact the cost. However, locally sourced sustainable materials offer excellent alternatives without compromising on aesthetics.</p>
      
      <ul>
        <li><strong>Concrete & Steel:</strong> Essential for the frame, subject to global market rates.</li>
        <li><strong>Finishes:</strong> The most variable cost component (tiles, paint, fixtures).</li>
        <li><strong>MEP (Mechanical, Electrical, Plumbing):</strong> Crucial for modern smart homes.</li>
      </ul>

      <h3>3. Labor and Project Management</h3>
      <p>Skilled labor remains at a premium. Engaging a reputed construction firm like MYL Constructions ensures your project is managed by certified engineers, mitigating risks of delays and cost overruns.</p>
    `,
  },
  "default": {
    title: "Understanding Modern Construction Dynamics",
    category: "Engineering",
    date: "April 20, 2026",
    readTime: "4 min read",
    image: "/images/company-intro.png",
    author: {
      name: "Editorial Team",
      role: "MYL Constructions",
      avatar: "/images/hero-bg.png",
    },
    content: `
      <h2>Embracing the Future</h2>
      <p>The construction industry is rapidly evolving. From BIM technology to sustainable materials, staying ahead of the curve is essential for delivering world-class projects.</p>
      <p>This article provides an overview of the latest trends shaping the architectural landscape in Sri Lanka and beyond.</p>
    `,
  }
};

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = postData[slug] || postData["default"];

  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="pt-20 bg-background">
      {/* Article Header */}
      <section className="container mx-auto px-4 md:px-6 pt-12 pb-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft size={16} /> Back to all articles
        </Link>
        
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="px-3 py-1 bg-primary/10 text-primary font-medium rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1"><CalendarDays size={14} /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-8 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-center gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
            </div>
            <div className="text-left">
              <p className="font-bold font-heading">{post.author.name}</p>
              <p className="text-sm text-muted-foreground">{post.author.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="container mx-auto px-4 md:px-6 mb-16">
        <div className="relative w-full max-w-5xl mx-auto aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl">
          <motion.div style={{ y, height: "120%" }} className="absolute inset-0 -top-[10%]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="container mx-auto px-4 md:px-6 pb-24">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-12">
          
          {/* Share Sidebar */}
          <div className="hidden md:block w-16 shrink-0">
            <div className="sticky top-32 flex flex-col gap-4">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest rotate-180" style={{ writingMode: 'vertical-rl' }}>Share</span>
              <div className="w-[1px] h-12 bg-border mx-auto my-2" />
              <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors mx-auto">
                <FacebookIcon />
              </button>
              <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors mx-auto">
                <TwitterIcon />
              </button>
              <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors mx-auto">
                <LinkedinIcon />
              </button>
            </div>
          </div>

          {/* Markdown Content */}
          <article 
            className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-heading prose-headings:font-bold prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-2xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
        
        {/* Mobile Share */}
        <div className="md:hidden max-w-3xl mx-auto mt-12 pt-8 border-t border-border flex items-center justify-between">
          <span className="font-medium flex items-center gap-2"><Share2 size={18} /> Share Article</span>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground"><FacebookIcon /></button>
            <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground"><TwitterIcon /></button>
            <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground"><LinkedinIcon /></button>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
