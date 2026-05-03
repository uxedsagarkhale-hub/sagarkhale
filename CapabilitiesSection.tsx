"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import { CAPABILITIES } from "@/lib/constants";
import { motion } from "framer-motion";

const CapabilityIcon = ({ id }: { id: string }) => {
  switch (id) {
    case "01": // UX Research
      return (
        <div 
          className="w-full h-full bg-current"
          style={{ 
            WebkitMaskImage: `url('/images/icons/research-v2.png')`,
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskImage: `url('/images/icons/research-v2.png')`,
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
          }} 
        />
      );
    case "02": // UI & Visual
      return (
        <div 
          className="w-full h-full bg-current"
          style={{ 
            WebkitMaskImage: `url('/images/icons/visual-v2.png')`,
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskImage: `url('/images/icons/visual-v2.png')`,
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
          }} 
        />
      );
    case "03": // AI Workflow
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          <path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"></path>
          <path d="M19 12l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"></path>
        </svg>
      );
    case "04": // Accessibility
      return (
        <div 
          className="w-full h-full bg-current"
          style={{ 
            WebkitMaskImage: `url('/images/icons/accessibility-v2.png')`,
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskImage: `url('/images/icons/accessibility-v2.png')`,
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
          }} 
        />
      );
    case "05": // Design Systems
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 12 12 17 22 12"></polyline>
          <polyline points="2 17 12 22 22 17"></polyline>
        </svg>
      );
    case "06": // Product Strategy
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="6"></circle>
          <circle cx="12" cy="12" r="2"></circle>
        </svg>
      );
    default:
      return null;
  }
};

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section-padding bg-bg relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionReveal>
          <div className="mb-16 md:mb-24">
            <span className="inline-block text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Capabilities
            </span>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight text-text max-w-2xl">
              What I bring
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {CAPABILITIES.map((cap, index) => (
            <SectionReveal key={cap.id} delay={index * 0.1}>
              <div 
                className="glass-card p-8 h-full flex flex-col group relative overflow-hidden hover:border-white/30 hover:shadow-[0_8px_30px_rgba(255,77,0,0.1)] hover:-translate-y-2 transition-all duration-300 cursor-default"
              >
                {/* Interactive hover glow sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Number */}
                  <span className="text-5xl font-black text-white/5 absolute -top-2 -right-2 transition-all duration-500">
                    {cap.id}
                  </span>

                  {/* Faded Logo - This is the ONLY element that changes color on hover */}
                  <div className="w-12 h-12 text-white/20 mb-8 transition-colors duration-500 group-hover:text-accent">
                    <CapabilityIcon id={cap.id} />
                  </div>

                  <h3 className="text-2xl font-bold text-text mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-muted mb-8 text-lg">
                    {cap.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6 border-t border-border">
                    {cap.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 text-muted-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
