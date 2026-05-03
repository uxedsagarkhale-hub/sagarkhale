"use client";

import { motion } from "framer-motion";
import { EASE_SMOOTH } from "@/lib/animations";

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function SectionReveal({
  children,
  className = "",
  delay = 0,
}: SectionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.8,
        ease: EASE_SMOOTH,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
