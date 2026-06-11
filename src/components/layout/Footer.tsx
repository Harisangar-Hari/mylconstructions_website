import Link from "next/link";
import Image from "next/image";
import { Building2, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

const quickLinks = [
  { name: "About Us", path: "/about" },
  { name: "Our Projects", path: "/projects" },
  { name: "Services", path: "/services" },
  { name: "Latest News", path: "/blog" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];

const services = [
  { name: "Residential Construction", path: "/services/residential" },
  { name: "Commercial Buildings", path: "/services/commercial" },
  { name: "Interior Design", path: "/services/interior-design" },
  { name: "Renovation", path: "/services/renovation" },
  { name: "Architecture", path: "/services/architecture" },
];

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const TiktokIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12.31 2v13.01a3.49 3.49 0 1 1-3.49-3.49c.18 0 .35.01.52.04V8.77a7.2 7.2 0 0 0-.52-.02A7.24 7.24 0 1 0 16.02 16V9.67a9.9 9.9 0 0 0 5.18 1.47V7.9a6.7 6.7 0 0 1-4.49-1.78A6.75 6.75 0 0 1 15.2 2h-2.89z"/>
  </svg>
);

export function Footer() {
  return (

    <footer className="bg-card text-card-foreground border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg group-hover:scale-105 transition-transform">
                <Image src="/images/Logo.png" alt="MYL Constructions" width={50} height={50} />
                
              </div>
              <span className="font-heading font-bold text-xl tracking-tight">
                MYL <span className="text-primary">Constructions</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Building Sri Lanka's future with precision. We specialize in luxury residential, commercial, and industrial construction with an engineering-first approach.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://web.facebook.com/mylconstruction/" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <FacebookIcon />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="https://www.instagram.com/mylconstruction?igsh=MW5qNjIyOHY0NzBhbQ==" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <InstagramIcon />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://www.tiktok.com/@mylconstruction" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <TiktokIcon />
                <span className="sr-only">TikTok</span>
              </a>
              {/* <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <LinkedinIcon />
                <span className="sr-only">LinkedIn</span>
              </a> */}
              {/* <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <TwitterIcon />
                <span className="sr-only">Twitter</span>
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Our Services</h3>
            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={service.path} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  245,Palaly Road,Kantharmadam,<br />
                  Jaffna, Sri Lanka
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary shrink-0" />
                <a href="tel:+94764550633" className="text-muted-foreground hover:text-primary transition-colors">
                  +94 76 455 0633
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary shrink-0" />
                <a href="mailto:mylconstruction245@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  mylconstruction245@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/quote" className={buttonVariants({ variant: "default", size: "default", className: "w-full" })}>
                Get a Quote
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} MYL Constructions. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
