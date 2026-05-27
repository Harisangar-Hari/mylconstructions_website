"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" ref={ref}>
      {/* Animated Background */}
      <div className="absolute inset-0 bg-foreground z-0" />
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 -left-1/4 w-[150%] h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:250px_250px] animate-[slide_20s_linear_infinite]" />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full z-0 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
            Ready to Build Your <br />
            <span className="text-primary">Dream Project?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Get in touch with our engineering experts today for a free consultation and a detailed quotation tailored to your requirements.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="/quote" className={buttonVariants({ variant: "default", size: "lg", className: "w-full sm:w-auto h-14 px-8 text-lg rounded-full" })}>
              Get Quotation <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            
            <a href="tel:+94764550633" className={buttonVariants({ variant: "outline", size: "lg", className: "w-full sm:w-auto h-14 px-8 text-lg rounded-full bg-white text-black border-transparent hover:bg-gray-200" })}>
              <Phone className="mr-2 h-5 w-5" /> Call Now
            </a>

            <a href="https://wa.me/94764550633" target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "lg", className: "w-full sm:w-auto h-14 px-8 text-lg rounded-full bg-green-500 border-transparent text-white hover:bg-green-600 hover:text-white" })}>
              <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
