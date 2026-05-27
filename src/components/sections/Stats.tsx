"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { Building2, Users, Calendar, Award, CheckCircle } from "lucide-react";

const stats = [
  { label: "Completed Projects", value: 175, icon: CheckCircle, suffix: "+" },
  { label: "Years Experience", value: 13, icon: Calendar, suffix: "+" },
  { label: "Happy Clients", value: 175, icon: Users, suffix: "+" },
  { label: "Expert workers", value: 75, icon: Award, suffix: "+" },
  { label: "Ongoing Projects", value: 17, icon: Building2, suffix: "+" },
];

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-primary text-primary-foreground" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center">
              <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center mb-4">
                <stat.icon size={24} className="text-white" />
              </div>
              <div className="flex items-baseline gap-1 mb-2">
                <Counter value={stat.value} duration={2} isInView={isInView} />
                <span className="text-3xl md:text-5xl font-heading font-bold">{stat.suffix}</span>
              </div>
              <p className="text-sm md:text-base font-medium opacity-90">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, duration, isInView }: { value: number; duration: number; isInView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      // Easing function for smooth deceleration
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setCount(Math.floor(easeOutQuart * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration, isInView]);

  return <span className="text-4xl md:text-5xl font-heading font-bold">{count}</span>;
}
