import { Hero } from "@/components/sections/Hero";
import { Partners } from "@/components/sections/Partners";
import { Intro } from "@/components/sections/Intro";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <Intro />
      <Services />
      <Projects />
      <WhyChooseUs />
      <ProcessTimeline />
      <Stats />
      <Testimonials />
      <BlogPreview />
      <CTA />
    </>
  );
}
