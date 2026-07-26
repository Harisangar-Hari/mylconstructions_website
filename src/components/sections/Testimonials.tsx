"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Rajesh Fernando",
    role: "CEO, TechPark Colombo",
    text: "MYL Constructions delivered our commercial complex 2 months ahead of schedule. Their attention to detail and engineering precision is unmatched in Sri Lanka.",
    rating: 5,
    initials: "RF",
  },
  {
    name: "Amina Perera",
    role: "Homeowner, Galle",
    text: "Building a house is stressful, but MYL made it a seamless experience. The architectural design is breathtaking and the build quality is absolutely premium.",
    rating: 5,
    initials: "AP",
  },
  {
    name: "Dr. Saman Silva",
    role: "Director, City Hospital",
    text: "We contracted MYL for the new hospital wing. Their adherence to safety standards and healthcare construction guidelines was highly commendable.",
    rating: 5,
    initials: "SS",
  },
  {
    name: "Kumari Jayawardena",
    role: "Founder, Luxe Hotels",
    text: "Our boutique hotel was brought to life by their incredible team. The luxury finishes and modern aesthetic perfectly matched our vision.",
    rating: 5,
    initials: "KJ",
  },
];

const sliderItems = [...testimonials, ...testimonials];

export function Testimonials() {
  return (
    <section className="py-24 bg-secondary/30 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 mb-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-primary font-medium tracking-wider uppercase text-sm mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            Client Reviews
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Trusted by Visionaries
          </h2>
        </div>
      </div>

      <div className="relative flex w-full max-w-full overflow-hidden bg-transparent py-4">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 sm:w-24" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 sm:w-24" />

        <motion.div
          className="flex w-max items-stretch gap-4 px-4 sm:gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          }}
        >
          {sliderItems.map((testimonial, i) => (
            <Card
              key={i}
              className="w-[280px] shrink-0 border-border bg-card shadow-sm transition-colors hover:border-primary/30 sm:w-[340px] md:w-[420px]"
            >
              <CardContent className="p-8 flex flex-col h-full whitespace-normal">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground italic mb-8 flex-grow text-lg">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-heading font-bold text-lg">
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
