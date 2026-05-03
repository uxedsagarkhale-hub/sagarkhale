"use client";

import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_AVAILABILITY, SOCIAL_LINKS, STATS } from "@/lib/constants";
import SectionReveal from "@/components/ui/SectionReveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const getSocialIcon = (label: string) => {
  switch (label.toLowerCase()) {
    case "linkedin":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
      );
    case "dribbble":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/></svg>
      );
    case "behance":
      return (
        <div 
          className="w-[18px] h-[18px] bg-current"
          style={{ 
            WebkitMaskImage: `url('/images/icons/behance.png')`,
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskImage: `url('/images/icons/behance.png')`,
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
          }} 
        />
      );
    case "resume":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
      );
    default:
      return null;
  }
};

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end start"],
  });

  // Skyline moves up as footer scrolls into view
  const skylineY = useTransform(scrollYProgress, [0, 1], [80, 0]);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement> | React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="px-4 md:px-6 pb-4 w-full mt-10">
      <footer 
        ref={footerRef}
        id="contact" 
        className="bg-surface relative overflow-hidden flex flex-col justify-center rounded-[40px] md:rounded-[60px] border border-white/5 shadow-2xl"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: "url('/images/footer-bg.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }} />

        {/* Skyline at bottom — white, 20% opacity, parallax, 40% width */}
        <motion.img 
          src="/images/footer-skyline.png" 
          alt="" 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40%] z-[1] pointer-events-none opacity-20"
          style={{ filter: 'brightness(0) invert(1)', y: skylineY }}
        />

        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-6 relative z-10 flex flex-col flex-1">
          <SectionReveal className="flex flex-col w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-stretch">
              {/* Left Col */}
              <div className="flex flex-col justify-between h-full">
                <div className="space-y-10 mb-16">
                <div>
                  <span className="inline-block text-sm font-bold uppercase tracking-wider text-white mb-4">
                    Let&apos;s Talk
                  </span>
                  <h2 className="text-[clamp(3rem,6vw,5rem)] font-bold leading-[0.95] text-white mb-6">
                    Let&apos;s build <br/> something great
                  </h2>
                  <p className="text-xl text-white/80 max-w-md">
                    Open to full-time roles, freelance collaborations, and interesting problems.
                  </p>
                </div>

                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/20 max-w-lg">
                  {STATS.map((stat, i) => (
                    <div key={i}>
                      <p className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</p>
                      <p className="text-xs text-white/70 uppercase tracking-wider font-medium">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Col */}
              <div className="flex flex-col lg:items-end justify-between h-full">
                <div className="space-y-6 lg:text-right w-full">
                  <a 
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="block text-2xl md:text-3xl lg:text-4xl font-medium text-white hover:text-white/80 transition-colors animated-underline w-fit lg:ml-auto"
                    data-cursor-hover
                  >
                    {CONTACT_EMAIL} ↗
                  </a>
                  <p className="text-xl text-white/80">{CONTACT_PHONE}</p>
                  <p className="text-sm text-white bg-white/15 px-4 py-2 rounded-full inline-block mt-4 lg:ml-auto font-medium">
                    {CONTACT_AVAILABILITY}
                  </p>
                </div>

                <div className="mt-auto flex flex-col md:flex-row lg:justify-end items-center gap-8 md:gap-12 w-full pt-10">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-medium text-white/70 hover:text-white transition-colors flex items-center gap-2 group"
                      data-cursor-hover
                    >
                      <span className="text-white/50 flex items-center justify-center group-hover:text-white transition-colors">
                        {getSocialIcon(link.label)}
                      </span>
                      {link.label}
                      <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-white">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Bar — pinned to bottom */}
            <div className="mt-40 pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm font-medium text-white/70">
                © {new Date().getFullYear()} Sagar Khale. All rights reserved.
              </p>
              <a 
                href="#hero" 
                onClick={scrollToTop}
                className="text-sm text-white/70 hover:text-white transition-colors flex items-center gap-2" 
                data-cursor-hover
              >
                Back to top 
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center bg-white/10">↑</span>
              </a>
            </div>
          </SectionReveal>
        </div>
      </footer>
    </div>
  );
}
