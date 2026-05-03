"use client";

import { EXPERIENCES } from "@/lib/constants";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const ExperienceCard = ({ exp, index }: { exp: any; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 80%", "end 20%"]
  });

  const cometTop = useTransform(scrollYProgress, [0, 1], ["-100%", "100%"]);
  const cometOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        ease: [0.25, 1, 0.5, 1],
        delay: 0.05,
      }}
      className="group relative border-t border-white/[0.08] py-10 md:py-14"
    >
      {/* Scroll Progress Line (Comet Tail) */}
      <div className="absolute -left-6 md:-left-10 top-0 bottom-0 w-[2px] bg-white/[0.05] overflow-hidden">
        <motion.div
          style={{ top: cometTop, opacity: cometOpacity }}
          className="absolute left-0 w-full h-[120%] -mt-[10%]"
        >
          {/* Tail Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent to-transparent" />
          {/* Glowing Head */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-4 rounded-full bg-white shadow-[0_0_12px_rgba(255,77,0,1)]" />
        </motion.div>
      </div>

      {/* Company name */}
      <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-4 group-hover:text-accent transition-colors duration-300">
        {exp.company}
      </h3>

      {/* Role & Period */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <span className="text-sm font-semibold text-white/50 uppercase tracking-wider">
          {exp.role}
        </span>
        <span className="text-sm text-white/30 tabular-nums">
          {exp.period}
        </span>
      </div>

      {/* Bullets as paragraph */}
      <div className="space-y-3">
        {exp.bullets.map((bullet: string, i: number) => (
          <p key={i} className="text-base text-white/40 leading-relaxed">
            {bullet}
          </p>
        ))}
      </div>

      {/* Scroll indicator dot (Bottom right of card) */}
      <div className="flex justify-end mt-8">
        <div className="w-3 h-3 rounded-full bg-white/10 group-hover:bg-accent group-hover:shadow-[0_0_12px_rgba(255,77,0,0.5)] transition-all duration-500" />
      </div>
    </motion.div>
  );
};

export default function ExperienceSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const [headingHeight, setHeadingHeight] = useState(280); // Default estimate

  useEffect(() => {
    if (headingRef.current) {
      setHeadingHeight(headingRef.current.offsetHeight);
    }

    const handleResize = () => {
      if (headingRef.current) {
        setHeadingHeight(headingRef.current.offsetHeight);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const firstExperiences = EXPERIENCES.slice(0, -1);
  const lastExperience = EXPERIENCES[EXPERIENCES.length - 1];

  return (
    <section
      id="experience"
      className="relative bg-[#0a0a0a]"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        "--heading-height": `${headingHeight}px`,
      } as React.CSSProperties}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        
        {/* Block 1: Sticky Heading + First N-1 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-16">
          
          {/* Left: Sticky heading */}
          <div className="lg:col-span-4 pt-20 md:pt-32 pb-0">
            <div className="lg:sticky lg:top-[30vh]" ref={headingRef}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              >
                <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-accent mb-6">
                  Experience
                </span>
                <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.05] text-white tracking-tight">
                  Where I&apos;ve worked
                </h2>
                <p className="text-base text-white/40 mt-6 max-w-xs leading-relaxed">
                  3+ years leading design across SaaS, enterprise B2B, and consumer products.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right: Scrolling first cards */}
          <div 
            className="lg:col-span-7 lg:col-start-6 pt-12 md:pt-32 space-y-0 lg:pb-[var(--heading-height)]"
          >
            {firstExperiences.map((exp, index) => (
              <ExperienceCard key={index} exp={exp} index={index} />
            ))}
          </div>
        </div>

        {/* Block 2: Last Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-16">
          <div 
            className="lg:col-span-7 lg:col-start-6 space-y-0 pb-12 md:pb-32 lg:-mt-[var(--heading-height)]"
          >
            <ExperienceCard exp={lastExperience} index={EXPERIENCES.length - 1} />
          </div>
        </div>

      </div>
    </section>
  );
}
