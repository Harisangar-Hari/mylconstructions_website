"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Building2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const routes = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  {
    name: "Services",
    path: "/services",
    subItems: [
      { name: "3D", path: "/services/3D" },
      { name: "carpentry", path: "/services/carpentry" },
      { name: "ceiling", path: "/services/ceiling" },
      { name: "demo", path: "/services/demo" },
      { name: "electrical", path: "/services/electrical" },
      { name: "exterior", path: "/services/exterior" },
      { name: "flooring", path: "/services/flooring" },
      { name: "masonary", path: "/services/masonary" },
      { name: "pavement", path: "/services/pavement" },
      { name: "renovation", path: "/services/renovation" },
      { name: "weilding", path: "/services/weilding" },
      { name: "roof", path: "/services/roof" },
    ],
  },
  { name: "Projects", path: "/projects" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border shadow-sm py-3"
          : "bg-transparent py-5",
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-white text-primary-foreground p-2 rounded-lg group-hover:scale-105 transition-transform">
            <Image
              src="/images/Logo.png"
              alt="MYL Constructions"
              width={50}
              height={50}
            />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">
            MYL <span className="text-primary">Constructions</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              {routes.map((route) => (
                <NavigationMenuItem key={route.name}>
                  {route.subItems ? (
                    <>
                      <NavigationMenuTrigger
                        className={cn(
                          "bg-transparent hover:bg-secondary/50 focus:bg-secondary/50",
                          pathname.startsWith(route.path) && "text-primary",
                        )}
                      >
                        {route.name}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid w-[200px] gap-3 p-4 bg-popover/95 backdrop-blur-md rounded-xl shadow-lg border border-border">
                          {route.subItems.map((item) => (
                            <li key={item.name}>
                              <Link
                                href={item.path}
                                className={cn(
                                  "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary/50 hover:text-primary focus:bg-secondary/50 focus:text-primary",
                                  pathname === item.path &&
                                    "bg-secondary/50 text-primary font-medium",
                                )}
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <Link
                      href={route.path}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent hover:bg-secondary/50 focus:bg-secondary/50",
                        pathname === route.path && "text-primary font-medium",
                      )}
                    >
                      {route.name}
                    </Link>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle />
          <Link
            href="/quote"
            className={buttonVariants({
              variant: "default",
              size: "default",
              className: "rounded-full font-medium px-6",
            })}
          >
            Get Quotation
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 -mr-2 text-foreground"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {routes.map((route) => (
                <div key={route.name} className="flex flex-col gap-2">
                  <Link
                    href={route.path}
                    className={cn(
                      "text-lg font-medium py-2 transition-colors hover:text-primary",
                      pathname === route.path && "text-primary",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {route.name}
                  </Link>
                  {route.subItems && (
                    <div className="flex flex-col pl-4 gap-2 border-l border-border ml-2">
                      {route.subItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.path}
                          className={cn(
                            "py-2 text-muted-foreground hover:text-primary transition-colors",
                            pathname === item.path &&
                              "text-primary font-medium",
                          )}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-border flex flex-col gap-4">
                <Link
                  href="/quote"
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonVariants({
                    variant: "default",
                    size: "lg",
                    className: "w-full rounded-full",
                  })}
                >
                  Get Quotation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
