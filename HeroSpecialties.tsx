"use client";

import { motion } from "framer-motion";
import { SPECIALTIES } from "@/lib/constants";
import { EASE_SMOOTH } from "@/lib/animations";

export default function HeroSpecialties() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE_SMOOTH, delay: 1 }}
      className="w-full"
    >
      <div className="grid grid-cols-2 md:flex md:flex-row justify-between gap-8 w-full border-t border-white/20 pt-6">
        {SPECIALTIES.map((s, i) => (
          <div key={s.id} className="flex flex-col gap-2">
            <span className="text-accent text-sm font-bold tracking-wider opacity-90">
              #{s.id}
            </span>
            <span className="text-base md:text-lg text-white font-medium tracking-wide">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
