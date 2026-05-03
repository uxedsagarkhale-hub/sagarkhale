"use client";

import HeroHeading from "./HeroHeading";
import HeroCard from "./HeroCard";
import HeroSpecialties from "./HeroSpecialties";
import HeroCanvasSequence from "./HeroCanvasSequence";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] xl:min-h-[100vh] 2xl:min-h-[1024px] 2xl:max-h-[1024px] flex flex-col justify-center overflow-hidden rounded-b-[40px] md:rounded-b-[60px]"
    >
      {/* Background Cinematic Sequence */}
      <HeroCanvasSequence />
      {/* Subtle overlay for text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/30 via-transparent to-black/80 mix-blend-multiply" />

      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-10 flex flex-col flex-1 pt-32 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 flex-1 mt-12">
          {/* Left — Heading */}
          <div className="w-full md:w-auto">
            <HeroHeading />
          </div>

          {/* Right — Body Text */}
          <div className="w-full md:w-auto md:max-w-md md:pl-8">
            <HeroCard />
          </div>
        </div>

        {/* Bottom — Specialties */}
        <div className="mt-auto pt-16">
          <HeroSpecialties />
        </div>
      </div>
    </section>
  );
}
