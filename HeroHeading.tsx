"use client";

import { motion } from "framer-motion";
import { EASE_SMOOTH } from "@/lib/animations";

export default function HeroHeading() {
  return (
    <div className="space-y-4">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_SMOOTH, delay: 0.1 }}
        className="text-lg md:text-xl font-medium text-white tracking-wide"
      >
        Hey, I&apos;m a
      </motion.p>

      {/* Main heading */}
      <motion.h1
        className="text-[clamp(4.5rem,12vw,9rem)] font-extrabold leading-[0.95] tracking-tight text-white"
        initial="initial"
        animate="animate"
        variants={{
          initial: {},
          animate: {
            transition: { staggerChildren: 0.15, delayChildren: 0.2 },
          },
        }}
      >
        <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
          <motion.span
            className="block"
            variants={{
              initial: { opacity: 0, y: "100%" },
              animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_SMOOTH } },
            }}
          >
            Product
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
          <motion.span
            className="block"
            variants={{
              initial: { opacity: 0, y: "100%" },
              animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_SMOOTH } },
            }}
          >
            Designer
          </motion.span>
        </span>
      </motion.h1>
    </div>
  );
}
