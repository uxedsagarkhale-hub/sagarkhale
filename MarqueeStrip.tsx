"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { MARQUEE_ITEMS } from "@/lib/constants";

export default function MarqueeStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(trackRef.current, 
        { xPercent: -50 },
        {
          xPercent: 0,
          repeat: -1,
          duration: 76,
          ease: "none",
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Quintuple the items for seamless infinite loop
  const itemList = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section className="relative mt-16 md:mt-32 py-8 md:py-12 border-y border-border bg-surface overflow-hidden -rotate-2 scale-[1.08] shadow-2xl z-10">
      <div className="marquee-wrapper flex items-center">
        <div ref={trackRef} className="marquee-track flex items-center py-2 w-max">
          {itemList.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center text-xl md:text-3xl font-normal text-white/80 hover:text-accent transition-colors duration-300 whitespace-nowrap select-none mx-8 md:mx-14"
            >
              <span className="text-accent mr-4 text-xl">◆</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
