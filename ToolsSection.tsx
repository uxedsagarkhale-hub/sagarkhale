"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import { TOOL_CATEGORIES } from "@/lib/constants";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ToolsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y0 = useTransform(scrollYProgress, [0, 1], ["100px", "-60px"]);
  const y1 = useTransform(scrollYProgress, [0, 1], ["140px", "-80px"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["80px", "-50px"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["120px", "-70px"]);
  const parallaxValues = [y0, y1, y2, y3];

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-[#0a0a0a] border-y border-white/[0.05] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(255,77,0,0.05),transparent_50%)] pointer-events-none" />

      <div className="relative z-10 w-full">
        
        {/* Top: Heading */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-16 md:mb-24">
          <SectionReveal>
            <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-accent mb-4">
              Tools I Use
            </span>
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.05] text-white tracking-tight">
              My design stack
            </h2>
          </SectionReveal>
        </div>

        {/* Bottom: Stacked vertically on mobile, horizontal scroll on desktop */}
        <div 
          className="flex flex-col md:flex-row md:overflow-x-auto gap-12 lg:gap-16 pb-16 md:snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          style={{
             paddingLeft: 'max(1.5rem, calc((100vw - 1400px) / 2 + 2.5rem))',
             paddingRight: 'max(1.5rem, calc((100vw - 1400px) / 2 + 2.5rem))'
          }}
        >
          {TOOL_CATEGORIES.map((cat, index) => (
            <motion.div 
              key={cat.category} 
              className="w-full md:w-[400px] flex-shrink-0 md:snap-center translate-y-0 md:[transform:translateY(var(--parallax-y))]" 
              style={{ "--parallax-y": parallaxValues[index % parallaxValues.length] } as any}
            >
              <SectionReveal delay={index * 0.1}>
                {/* Category Header */}
                <h3 className="text-xl md:text-2xl font-medium text-white/80 mb-8 flex items-center gap-4">
                  {cat.category}
                  <span className="flex-1 h-px bg-white/10" />
                </h3>
                
                {/* Vertical Stack of Coupon Cards */}
                <div className="flex flex-col gap-5 md:gap-6">
                  {cat.tools.map((tool) => (
                    <div 
                      key={tool.name} 
                      className="group relative flex items-center gap-5 p-5 md:p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/30 hover:shadow-[0_8px_30px_rgba(255,77,0,0.1)] hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-default"
                    >
                      {/* Interactive hover glow sweep */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out pointer-events-none" />
                      
                      {/* Coupon cutouts (visual detail) */}
                      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0a0a0a] border-r border-white/10 group-hover:border-white/30 transition-colors z-10" />
                      <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0a0a0a] border-l border-white/10 group-hover:border-white/30 transition-colors z-10" />

                      {/* Icon Box */}
                      <div className="relative w-14 h-14 flex-shrink-0 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 z-10">
                        <Image
                          src={tool.logo}
                          alt={tool.name}
                          width={32}
                          height={32}
                          className="w-8 h-8 object-contain brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                      
                      {/* Text */}
                      <span className="text-xl md:text-2xl font-medium text-white/70 group-hover:text-white transition-colors z-10">
                        {tool.name}
                      </span>
                      
                      {/* Arrow indicator */}
                      <div className="ml-auto opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-10">
                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionReveal>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
