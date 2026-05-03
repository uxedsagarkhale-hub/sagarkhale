"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

export default function ProjectCard({ project, index, className = "" }: ProjectCardProps) {
  // Split category into tags
  const tags = project.category.split(" · ");

  return (
    <Link href={project.externalLink || "#"} target="_blank" rel="noopener noreferrer" className={`block w-full ${className}`}>
      <motion.article
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          duration: 0.8,
          ease: [0.25, 1, 0.5, 1],
          delay: index * 0.08,
        }}
        className="group relative bg-gradient-to-br from-white/[0.04] to-transparent backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/[0.05] hover:border-white/10 hover:shadow-[0_20px_60px_-15px_rgba(255,77,0,0.1)] transition-all duration-700 min-h-[420px] md:min-h-[480px] hover:-translate-y-2 hover:scale-[1.01]"
        data-cursor-hover
      >
        {/* Dynamic Sweep Glow on Hover */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out pointer-events-none" />

        {/* Content Wrapper */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 h-full">

          {/* Left: Content */}
          <div className="relative z-10 flex flex-col justify-between p-8 md:p-12 lg:p-14">
            <div>
              {/* Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-white/50 tracking-wider uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-white leading-[1.15] mb-6 group-hover:text-white/90 transition-colors duration-300">
                {project.title}
              </h3>

              {/* Arrow */}
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500 mb-8">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/60 group-hover:text-white transition-colors -rotate-45 group-hover:rotate-0 duration-500">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </div>
            </div>

            {/* Bottom description */}
            <div className="mt-auto">
              <div className="w-10 h-px bg-white/20 mb-5" />
              <p className="text-sm md:text-base text-white/40 leading-relaxed max-w-sm">
                {project.overview}
              </p>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative z-10 flex items-center justify-center p-6 md:p-10 lg:p-12 lg:pl-0 h-full">
            <div className="relative w-full h-full min-h-[280px] md:min-h-[360px] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-all duration-1000 group-hover:scale-[1.06] group-hover:-rotate-1 origin-center"
              />
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
