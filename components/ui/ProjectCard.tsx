import React from "react";
import { Project } from "@/data/projects";
import { getProjectPreviewUrl } from "@/lib/project-preview";

interface ProjectCardProps {
  project: Project;
  layout?: "full" | "half";
}

export default function ProjectCard({ project, layout = "half" }: ProjectCardProps) {
  const isFull = layout === "full";
  const previewUrl = getProjectPreviewUrl(project.url);

  const wrapperClass = isFull
    ? "col-span-1 md:col-span-12 group cursor-pointer block"
    : "col-span-1 md:col-span-6 group cursor-pointer block h-full";

  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className={wrapperClass}>
      {isFull ? (
        <article className="flex flex-col md:flex-row border border-border-low-contrast bg-surface tech-glow overflow-hidden transition-all duration-300 hover:border-accent-blue/30">
          {/* Image container */}
          <div className="w-full md:w-3/5 h-64 md:h-[500px] relative overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700" 
              style={{ backgroundImage: `url('${previewUrl}')` }}
              role="img"
              aria-label={`Preview of ${project.name}`}
            />
            <div className="absolute top-4 right-4 bg-background border border-border-low-contrast px-3 py-1 flex items-center gap-2">
              <span className="font-label-mono-sm text-text-primary">{project.tag}</span>
              <span className="text-[9px] font-label-mono px-1.5 py-0.5 bg-surface-elevated text-text-muted rounded-xs border border-border-low-contrast">{project.status}</span>
            </div>
          </div>
          
          {/* Content container */}
          <div className="w-full md:w-2/5 p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-border-low-contrast relative">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <span className="font-label-mono text-accent-blue">{project.index}</span>
              <h3 className="font-headline-lg-mobile md:font-headline-lg text-text-primary group-hover:text-accent-blue transition-colors">
                {project.name}
              </h3>
              <p className="font-body-md text-text-secondary mt-4">
                {project.description}
              </p>
            </div>
            
            <div className="relative z-10 mt-12 md:mt-0">
              <span className="inline-flex items-center gap-2 font-label-mono text-text-primary group-hover:text-accent-blue transition-colors uppercase">
                View Project 
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </div>
          </div>
        </article>
      ) : (
        <article className="border border-border-low-contrast bg-surface tech-glow h-full flex flex-col transition-all duration-300 hover:border-accent-blue/30">
          {/* Image container */}
          <div className="h-64 relative border-b border-border-low-contrast overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700" 
              style={{ backgroundImage: `url('${previewUrl}')` }}
              role="img"
              aria-label={`Preview of ${project.name}`}
            />
            <div className="absolute top-4 right-4 bg-background border border-border-low-contrast px-3 py-1 flex items-center gap-2">
              <span className="font-label-mono-sm text-text-primary">{project.tag}</span>
              <span className="text-[9px] font-label-mono px-1.5 py-0.5 bg-surface-elevated text-text-muted rounded-xs border border-border-low-contrast">{project.status}</span>
            </div>
          </div>
          
          {/* Content container */}
          <div className="p-8 flex-grow flex flex-col justify-between relative">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
            
            <div className="space-y-4 z-10">
              <span className="font-label-mono text-accent-blue">{project.index}</span>
              <h3 className="font-headline-lg-mobile text-text-primary group-hover:text-accent-blue transition-colors">
                {project.name}
              </h3>
              <p className="font-body-md text-text-secondary">
                {project.description}
              </p>
            </div>
            
            <div className="z-10 mt-8 flex justify-end">
              <span className="inline-flex items-center gap-1 font-label-mono text-text-muted group-hover:text-accent-blue transition-colors uppercase">
                View Project
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </div>
          </div>
        </article>
      )}
    </a>
  );
}

