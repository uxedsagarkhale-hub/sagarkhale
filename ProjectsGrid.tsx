"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "@/lib/constants";

export default function ProjectsGrid() {
  return (
    <section id="projects" className="section-padding bg-bg relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <SectionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
            <div className="space-y-4">
              <span className="inline-block text-sm font-bold uppercase tracking-wider text-accent">
                Selected Work
              </span>
              <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-tight text-text max-w-2xl">
                Featured projects
              </h2>
            </div>
          </div>
        </SectionReveal>

        {/* Vertical Stack */}
        <div className="flex flex-col gap-10 md:gap-14">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
