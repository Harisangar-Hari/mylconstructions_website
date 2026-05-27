"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const offices = [

  {
    city: "Jaffna",
    address: "245 Palay Road, Kantharmadam, Jaffna",
    phone: "+94 764550633",
    email: "mylconstruction245@gmail.com",
    hours: "Mon-Fri: 8:30 AM - 5:30 PM",
  }
];

export default function ContactPage() {
  const handleWhatsAppSubmit = (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const firstName = formData.get("firstName");
  const lastName = formData.get("lastName");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const subject = formData.get("subject");
  const message = formData.get("message");

  const whatsappMessage = `
New Contact Form Message

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Message:
${message}
  `;

  const encodedMessage = encodeURIComponent(whatsappMessage);

  window.open(
    `https://wa.me/94764550633?text=${encodedMessage}`,
    "_blank"
  );
};
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-6"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground"
          >
            Whether you have a multi-million dollar commercial project or a luxury residential vision, our engineering experts are ready to discuss your requirements.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-background relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <FadeIn>
              <div className="bg-card p-8 md:p-12 rounded-3xl border border-border shadow-xl">
                <h2 className="text-3xl font-heading font-bold mb-8">Send a Message</h2>
                <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">First Name</label>
                      <Input placeholder="John" name="firstName" className="bg-background h-12" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Last Name</label>
                      <Input placeholder="Doe" name="lastName" className="bg-background h-12" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <Input type="email" name="email" placeholder="john@example.com" className="bg-background h-12" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input type="tel" name="phone" placeholder="+94 77 123 4567" className="bg-background h-12" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Subject</label>
                    <Input name="subject" placeholder="Project Inquiry" className="bg-background h-12" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <Textarea name="message" placeholder="Tell us about your project..." className="bg-background min-h-[150px] resize-y" />
                  </div>

                  <Button type="submit" size="lg" className="w-full cursor-pointer rounded-full h-14 text-lg">
                    Send Message <Send size={18} className="ml-2" />
                  </Button>
                </form>
              </div>
            </FadeIn>

            {/* Office Info & Map */}
            <div className="space-y-12">
              <FadeIn delay={0.2}>
                <h2 className="text-3xl font-heading font-bold mb-8">Our Offices</h2>
                <div className="grid grid-cols-1 gap-8">
                  {offices.map((office, i) => (
                    <div key={i} className="bg-secondary/20 p-8 rounded-2xl border border-border hover:border-primary/30 transition-colors">
                      <h3 className="text-2xl font-heading font-bold mb-6 text-primary">{office.city}</h3>
                      <div className="space-y-4 text-muted-foreground">
                        <div className="flex items-start gap-3">
                          <MapPin size={20} className="text-foreground shrink-0 mt-1" />
                          <span>{office.address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone size={20} className="text-foreground shrink-0" />
                          <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="hover:text-primary transition-colors">{office.phone}</a>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail size={20} className="text-foreground shrink-0" />
                          <a href={`mailto:${office.email}`} className="hover:text-primary transition-colors">{office.email}</a>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock size={20} className="text-foreground shrink-0" />
                          <span>{office.hours}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>

              {/* Map Placeholder */}
              <FadeIn delay={0.4}>
  <a
    href="https://maps.app.goo.gl/nng89kJkYAttf6E56"
    target="_blank"
    rel="noopener noreferrer"
    className="block w-full"
  >
    <div className="w-full h-[300px] rounded-3xl border border-border overflow-hidden relative group cursor-pointer">
      
      {/* Google Map */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3933.02397988435!2d80.01976647535037!3d9.67899187847535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afe5557b8a42645%3A0xb475dff98195afbe!2sMYL%20Construction%20%26%20Engineering%20(PVT)%20Ltd!5e0!3m2!1sen!2slk!4v1779772571043!5m2!1sen!2slk"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className=" group-hover:grayscale-0 transition-all duration-500"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
        <MapPin size={48} className="text-white mb-2 animate-bounce" />
        <span className="font-heading font-bold text-lg text-white">
          Open in Google Maps
        </span>
      </div>
    </div>
  </a>
</FadeIn>
            </div>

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
