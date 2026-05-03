"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, motion } from "framer-motion";

const FRAME_COUNT = 125;
const currentFrame = (index: number) =>
  `/images/home_asset/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

export default function HeroCanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [bgColor, setBgColor] = useState<string>("");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Preload frames
  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = new Array(FRAME_COUNT);
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        if (!isMounted) return;
        loadedCount++;
        loadedImages[i - 1] = img;
        
        // Extract edge color from first frame to seamlessly fill any 'contain' letterboxing
        if (i === 1) {
          const tempCanvas = document.createElement("canvas");
          tempCanvas.width = 1;
          tempCanvas.height = 1;
          const ctx = tempCanvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, 1, 1);
            const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
            setBgColor(`rgb(${r},${g},${b})`);
          }
        }

        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
        }
      };
    }

    return () => {
      isMounted = false;
    };
  }, []);

  // Render sequence
  useEffect(() => {
    if (images.length === 0) return;

    const render = (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d", { alpha: false });
      if (!context) return;

      // Map progress (0 -> 1) to frame index (0 -> FRAME_COUNT - 1)
      const frameIndex = Math.min(
        images.length - 1,
        Math.max(0, Math.floor(progress * images.length))
      );

      const img = images[frameIndex];
      if (!img) return;

      // Handle responsive sizing
      const parent = canvas.parentElement;
      if (parent) {
        if (canvas.width !== parent.clientWidth || canvas.height !== parent.clientHeight) {
          canvas.width = parent.clientWidth;
          canvas.height = parent.clientHeight;
        }
      }

      // "cover" fit calculations
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;

      // Fill background to blend letterboxing if any
      if (bgColor) {
        context.fillStyle = bgColor;
        context.fillRect(0, 0, canvas.width, canvas.height);
      } else {
        context.clearRect(0, 0, canvas.width, canvas.height);
      }

      // Draw the crisp cinematic frame
      context.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Render initially
    render(scrollYProgress.get());

    // Subscribe to smooth scroll updates
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      requestAnimationFrame(() => render(latest));
    });

    const handleResize = () => requestAnimationFrame(() => render(scrollYProgress.get()));
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [images, scrollYProgress, bgColor]);

  return (
    <motion.div 
      ref={containerRef} 
      className="absolute inset-0 z-0 w-full h-full pointer-events-none origin-center"
      initial={{ scale: 1.15, opacity: 0, filter: "blur(10px)" }}
      animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
    >
      {/* Fallback color matching the extracted edge color */}
      <div 
        className="absolute inset-0 w-full h-full transition-colors duration-1000" 
        style={{ backgroundColor: bgColor || 'transparent' }} 
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block w-full h-full"
      />
    </motion.div>
  );
}
