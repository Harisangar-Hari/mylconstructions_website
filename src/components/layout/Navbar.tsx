"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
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
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOpenSections, setMobileOpenSections] = useState<
    Record<string, boolean>
  >({});
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const originalOverflow = document.body.style.overflow;
    const originalHeight = document.body.style.height;

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100dvh";
    } else {
      document.body.style.overflow = originalOverflow;
      document.body.style.height = originalHeight;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.height = originalHeight;
    };
  }, [mobileMenuOpen]);

  const toggleSection = (name: string) => {
    setMobileOpenSections((s) => ({ ...s, [name]: !s[name] }));
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ease-in-out border-b border-transparent",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border shadow-sm"
          : "bg-transparent",
      )}
    >
      <div className="container mx-auto flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <div className="rounded-lg bg-white p-2 text-primary-foreground transition-transform group-hover:scale-105">
            <Image
              src="/images/Logo.png"
              alt="MYL Constructions"
              width={50}
              height={50}
            />
          </div>
          <span className="font-heading text-base font-bold tracking-tight sm:text-xl">
            MYL <span className="text-primary">Constructions</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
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
                        <ul className="grid w-[200px] gap-3 rounded-xl border border-border bg-popover/95 p-4 shadow-lg backdrop-blur-md">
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

        <div className="hidden items-center gap-4 lg:flex">
          <ThemeToggle />
          <Link
            href="/quote"
            className={buttonVariants({
              variant: "default",
              size: "default",
              className: "rounded-full px-5 font-medium sm:px-6",
            })}
          >
            Get Quotation
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "-mr-2 rounded-full p-2 relative z-50",
              isScrolled ? "text-foreground" : "text-white",
            )}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="lg:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-xl"
          >
            <div className="container mx-auto h-full max-h-[100dvh] overflow-y-auto px-4 pt-16 pb-8 sm:px-6">
              {routes.map((route) => (
                <div key={route.name} className="flex flex-col gap-2">
                  {route.subItems ? (
                    <button
                      onClick={() => toggleSection(route.name)}
                      className={cn(
                        "flex w-full items-center justify-between py-3 text-left text-lg font-medium transition-colors",
                        pathname === route.path
                          ? "text-primary"
                          : "text-foreground",
                      )}
                      aria-expanded={!!mobileOpenSections[route.name]}
                    >
                      <span>{route.name}</span>
                      <span className="ml-2 text-sm text-muted-foreground">
                        {mobileOpenSections[route.name] ? "−" : "+"}
                      </span>
                    </button>
                  ) : (
                    <Link
                      href={route.path}
                      className={cn(
                        "py-3 text-lg font-medium transition-colors",
                        pathname === route.path && "text-primary",
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {route.name}
                    </Link>
                  )}

                  {route.subItems && mobileOpenSections[route.name] && (
                    <div className="ml-2 flex flex-col gap-2 border-l border-border pl-4">
                      {route.subItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.path}
                          className={cn(
                            "py-2 text-muted-foreground transition-colors hover:text-primary",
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

              <div className="flex flex-col gap-4 border-t border-border pt-4">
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
