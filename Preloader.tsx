"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { usePreloader } from "@/components/providers/PreloaderContext";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { setReady } = usePreloader();

  useEffect(() => {
    // Lock scroll during loading
    document.body.style.overflow = "hidden";
    
    let startTime = Date.now();
    const duration = 2500; // 2.5 seconds loading time
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(newProgress);
      
      if (elapsed >= duration) {
        clearInterval(interval);
        
        // Wait a beat at 100% before triggering exit
        setTimeout(() => {
          setIsLoading(false);
          setReady(true); // Broadcast to AppWrapper to mount main content
          
          // Restore scroll after curtain animation finishes
          setTimeout(() => {
            document.body.style.overflow = "";
          }, 1000); 
        }, 300);
      }
    }, 30);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [setReady]);

  return (
    <AnimatePresence>
      {isLoading && (
        <div className="fixed inset-0 z-[9999] pointer-events-none flex flex-col">
          {/* 4 Background Columns */}
          <div className="absolute inset-0 flex w-full h-full">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="w-1/4 h-full bg-[#050505]"
                initial={{ y: 0 }}
                exit={{ y: i % 2 === 0 ? "-100%" : "100%" }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: i * 0.1 }}
              />
            ))}
          </div>

          {/* Foreground Content Wrapper */}
          <motion.div 
            className="absolute inset-0 w-full h-full flex flex-col pointer-events-none"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Top Loading Bar */}
            <div className="absolute top-0 left-0 h-[3px] w-full bg-white/5 origin-left">
              <motion.div 
                className="w-full h-full bg-[#FF4D00] shadow-[0_0_15px_rgba(255,77,0,0.5)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.1, ease: "linear" }}
                style={{ originX: 0 }}
              />
            </div>

            {/* Bottom Content Container */}
            <div className="absolute inset-0 flex items-end justify-between px-8 pb-8 md:px-12 md:pb-12 pointer-events-none">
              
              {/* Loading Text (Left) */}
              <div className="text-white/40 text-xs md:text-sm font-mono uppercase tracking-[0.3em] mb-4 md:mb-6 flex">
                Loading
                <span className="w-4 ml-1 flex">
                  <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}>.</motion.span>
                  <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}>.</motion.span>
                  <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}>.</motion.span>
                </span>
              </div>

              {/* Progress Number (Right) */}
              <div className="text-white text-[clamp(6rem,15vw,12rem)] font-light tracking-tighter leading-none flex items-baseline">
                {progress}
                <span className="text-[clamp(2rem,5vw,4rem)] text-white/40 ml-2">%</span>
              </div>
            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
