"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import CTAButton from "@/components/ui/CTAButton";
import {
  ABOUT_LABEL,
  ABOUT_HEADING,
  ABOUT_BODY,
  ABOUT_CTA,
} from "@/lib/constants";

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-bg relative">
      {/* Subtle ambient glow */}
      <div
        className="absolute top-1/2 left-0 w-[40%] h-[60%] -translate-y-1/2 pointer-events-none opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, #FF4D0015 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Label + Heading */}
          <SectionReveal>
            <div className="space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {ABOUT_LABEL}
              </span>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] text-text">
                {ABOUT_HEADING}
              </h2>
            </div>
          </SectionReveal>

          {/* Right — Body + CTA */}
          <SectionReveal delay={0.15}>
            <div className="space-y-8">
              <p className="text-base md:text-lg text-muted leading-relaxed">
                {ABOUT_BODY}
              </p>

              <div className="space-y-4">
                <p className="text-sm font-semibold text-text">{ABOUT_CTA}</p>
                <CTAButton
                  label="Let's connect"
                  href="mailto:sage@example.com"
                />
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div>
                  <p className="text-3xl md:text-4xl font-bold text-text">8+</p>
                  <p className="text-xs text-muted mt-1">Years of Experience</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-bold text-text">40+</p>
                  <p className="text-xs text-muted mt-1">Projects Shipped</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-bold text-text">12</p>
                  <p className="text-xs text-muted mt-1">Happy Clients</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
