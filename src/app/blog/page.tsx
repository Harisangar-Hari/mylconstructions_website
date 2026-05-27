"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, CalendarDays, Clock, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { CTA } from "@/components/sections/CTA";

const categories = ["All", "Insights", "Design", "Engineering", "News"];

const allPosts = [
  {
    id: 1,
    title: "House Construction Cost in Sri Lanka: 2026 Guide",
    category: "Insights",
    date: "May 15, 2026",
    readTime: "5 min read",
    image: "/images/hero-bg.png",
    excerpt: "A comprehensive breakdown of material costs, labor rates, and hidden expenses when building a home in the current economic climate.",
    slug: "house-construction-cost-sri-lanka-2026",
    featured: true,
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
    featured: false,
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
    featured: false,
  },
  {
    id: 4,
    title: "Best Flooring Materials for High-Traffic Areas",
    category: "Design",
    date: "April 15, 2026",
    readTime: "3 min read",
    image: "/images/company-intro.png",
    excerpt: "Choosing between polished concrete, luxury vinyl, and porcelain tiles for your next commercial project.",
    slug: "best-flooring-materials",
    featured: false,
  },
  {
    id: 5,
    title: "MYL Constructions Wins National Engineering Award",
    category: "News",
    date: "March 30, 2026",
    readTime: "2 min read",
    image: "/images/hero-bg.png",
    excerpt: "We are proud to announce our latest achievement at the Annual Construction Excellence Awards.",
    slug: "national-engineering-award",
    featured: false,
  },
  {
    id: 6,
    title: "Sustainable Building: Solar Integration in 2026",
    category: "Engineering",
    date: "March 12, 2026",
    readTime: "5 min read",
    image: "/images/company-intro.png",
    excerpt: "How modern architecture is seamlessly incorporating solar panels into building facades and roofing.",
    slug: "sustainable-building-solar",
    featured: false,
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = allPosts.find(post => post.featured);
  
  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && !post.featured;
  });

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 md:py-24 bg-secondary/30 border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Construction Insights</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Expert advice, engineering trends, and the latest news from the world of luxury construction and modern architecture.
            </p>
            
            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                type="text" 
                placeholder="Search articles..." 
                className="pl-12 h-14 rounded-full bg-background border-border text-lg shadow-sm focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Featured Post (Only show if no search/filter) */}
          {featuredPost && activeCategory === "All" && searchQuery === "" && (
            <div className="mb-20">
              <h2 className="text-2xl font-heading font-bold mb-8 flex items-center gap-2">
                <span className="w-4 h-4 bg-primary rounded-full animate-pulse" />
                Featured Article
              </h2>
              <Link href={`/blog/${featuredPost.slug}`} className="group">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-card border border-border rounded-3xl overflow-hidden hover:border-primary/50 transition-colors shadow-md">
                  <div className="relative h-64 lg:h-full min-h-[400px] w-full overflow-hidden">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      priority
                    />
                  </div>
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                      <span className="px-3 py-1 bg-primary/10 text-primary font-medium rounded-full">
                        {featuredPost.category}
                      </span>
                      <span className="flex items-center gap-1"><CalendarDays size={14}/> {featuredPost.date}</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                      {featuredPost.title}
                    </h3>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 font-medium text-primary">
                      Read Full Article <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-border">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Post Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={post.id}
                  >
                    <Link href={`/blog/${post.slug}`} className="block h-full group">
                      <Card className="h-full bg-card overflow-hidden border-border hover:shadow-xl transition-all duration-500">
                        <div className="relative h-60 w-full overflow-hidden">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md text-foreground px-3 py-1 rounded-full text-xs font-medium z-10">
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
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <p className="text-xl text-muted-foreground">No articles found matching your criteria.</p>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
