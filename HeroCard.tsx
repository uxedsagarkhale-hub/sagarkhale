"use client";

import { motion } from "framer-motion";
import { HERO_BODY } from "@/lib/constants";
import { EASE_SMOOTH } from "@/lib/animations";

export default function HeroCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE_SMOOTH, delay: 0.6 }}
      className="max-w-sm md:ml-auto"
    >
      <h3 className="text-2xl md:text-[28px] font-bold text-white mb-4 leading-[1.3]">
        Great design should <br className="hidden md:block" />
        feel invisible.
      </h3>
      <p className="text-sm md:text-base text-white/70 font-medium leading-relaxed">
        {HERO_BODY}
      </p>
    </motion.div>
  );
}
