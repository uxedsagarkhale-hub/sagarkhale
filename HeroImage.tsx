"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export default function HeroImage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current || !glowRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(imageRef.current, {
      scale: 0.9,
      opacity: 0,
      duration: 1.4,
      delay: 0.4,
    })
      .from(
        glowRef.current,
        {
          opacity: 0,
          scale: 0.8,
          duration: 1.5,
        },
        "-=1"
      )
      .to(glowRef.current, {
        opacity: 0.5,
        scale: 1.1,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] flex justify-center lg:justify-end items-end pb-12 lg:pb-0 lg:items-center">
      {/* Background large glow */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[500px] aspect-square rounded-full z-0 pointer-events-none blur-3xl"
        style={{ background: "var(--color-accent-glow)" }}
      />

      {/* Image container */}
      <div
        ref={imageRef}
        className="relative z-10 w-full max-w-[400px] lg:max-w-[450px] aspect-[3/4] overflow-hidden"
      >
        <Image
          src="/images/hero-portrait.jpg"
          alt="Sagar Khale — Product Designer"
          fill
          priority
          className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
          sizes="(max-width: 768px) 80vw, 450px"
        />

        {/* Gradient overlays to blend into background */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(to top, var(--color-bg) 0%, transparent 40%)",
          }}
        />
        <div
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(to right, var(--color-bg) 0%, transparent 20%, transparent 80%, var(--color-bg) 100%)",
          }}
        />
      </div>
    </div>
  );
}
