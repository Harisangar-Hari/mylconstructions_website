"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, Variants } from "framer-motion";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const blogPosts = [
  {
    id: 1,
    title: "House Construction Cost in Sri Lanka: 2026 Guide",
    category: "Insights",
    date: "May 15, 2026",
    readTime: "5 min read",
    image: "/images/hero-bg.png",
    excerpt: "A comprehensive breakdown of material costs, labor rates, and hidden expenses when building a home.",
    slug: "house-construction-cost-sri-lanka-2026",
  },
  {
    id: 2,
    title: "Modern Sri Lankan House Designs: Trends to Watch",
    category: "Design",
    date: "May 02, 2026",
    readTime: "4 min read",
    image: "/images/company-intro.png",
    excerpt: "Explore the shift towards tropical modernism, open floor plans, and sustainable cooling solutions.",
    slug: "modern-sri-lankan-house-designs",
  },
  {
    id: 3,
    title: "Steel vs Concrete Buildings for Commercial Spaces",
    category: "Engineering",
    date: "April 28, 2026",
    readTime: "6 min read",
    image: "/images/hero-bg.png",
    excerpt: "Analyzing the pros and cons of steel framing versus traditional concrete for high-rise developments.",
    slug: "steel-vs-concrete-buildings",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function BlogPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm mb-4">
              <span className="w-8 h-[2px] bg-primary" />
              Industry Insights
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              Latest News & Updates
            </h2>
          </div>
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors group"
          >
            Read All Articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={itemVariants}>
              <Link href={`/blog/${post.slug}`} className="block h-full group">
                <Card className="h-full bg-card overflow-hidden border-border hover:shadow-xl transition-all duration-500">
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium z-10 shadow-sm">
                      {post.category}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <CalendarDays size={14} /> {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} /> {post.readTime}
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-xl mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-3 mb-6">
                      {post.excerpt}
                    </p>
                    <div className="text-sm font-medium text-primary flex items-center gap-2 group-hover:gap-3 transition-all">
                      Read Article <ArrowRight size={16} />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
