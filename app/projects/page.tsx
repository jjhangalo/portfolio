import React from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { getProjectPreviewUrl } from "@/lib/project-preview";

export default function Projects() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col blueprint-bg">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md dark:bg-background/80 border-b border-border-low-contrast">
        <div className="flex justify-between items-center px-6 md:px-grid-margin py-6 w-full max-w-container-max mx-auto">
          <Link href="/" className="font-headline-lg text-headline-lg tracking-tighter text-text-primary dark:text-text-primary">
            HANGALO
          </Link>
          <nav className="hidden md:flex gap-8">
            <Link href="/" className="font-label-mono text-label-mono uppercase text-on-surface-variant hover:text-accent-blue transition-all duration-300">Home</Link>
            <Link href="/projects" className="font-label-mono text-label-mono uppercase text-primary border-b border-primary pb-1 opacity-70 transition-opacity">Projects</Link>
            <Link href="/about" className="font-label-mono text-label-mono uppercase text-on-surface-variant hover:text-accent-blue transition-all duration-300">About</Link>
            <Link href="/contact" className="font-label-mono text-label-mono uppercase text-on-surface-variant hover:text-accent-blue transition-all duration-300">Contact</Link>
          </nav>
          <button className="md:hidden text-text-primary">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="flex-grow pt-[120px] pb-section-gap px-4 md:px-grid-margin max-w-container-max mx-auto w-full">
        {/* Page Header */}
        <div className="mb-section-gap border-b border-border-low-contrast pb-8">
          <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-text-primary mb-4">
            Selected Works
          </h1>
          <p className="font-body-lg text-body-lg text-text-secondary max-w-2xl">
            A curated technical gallery detailing architected digital solutions, ranging from high-performance web applications to complex data interfaces.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-grid-gutter gap-y-section-gap">
          {projects.map((project, index) => {
            const isLeftText = index % 2 === 0;
            const previewUrl = getProjectPreviewUrl(project.url);

            return (
              <article key={project.id} className="col-span-1 md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-x-grid-gutter border-b border-border-low-contrast pb-section-gap group">
                {isLeftText ? (
                  <>
                    <div className="md:col-span-4 flex flex-col justify-between order-2 md:order-1 pt-4 md:pt-0">
                      <div>
                        <div className="flex items-center gap-4 mb-6">
                          <span className="font-label-mono-sm text-label-mono-sm uppercase text-secondary">{project.type}</span>
                          <span className="w-8 h-[1px] bg-border-low-contrast"></span>
                          <span className={`font-label-mono-sm text-label-mono-sm uppercase ${project.status === 'Active' ? 'text-accent-blue' : 'text-text-secondary'}`}>
                            {project.status}
                          </span>
                        </div>
                        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-primary mb-4">
                          {project.name}
                        </h2>
                        <p className="font-body-md text-body-md text-text-secondary">
                          {project.description}
                        </p>
                      </div>
                      <div className="mt-8">
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-label-mono text-label-mono uppercase text-text-primary border border-border-low-contrast px-6 py-3 hover:border-accent-blue hover:text-accent-blue transition-colors">
                          View Project <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </a>
                      </div>
                    </div>
                    <div className="md:col-span-8 order-1 md:order-2">
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="block w-full aspect-[16/9] bg-surface border border-border-low-contrast overflow-hidden relative group-hover:border-outline transition-colors duration-500">
                        <div 
                          className="w-full h-full bg-cover bg-center opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" 
                          style={{ backgroundImage: `url('${previewUrl}')` }}
                          role="img"
                          aria-label={`Preview of ${project.name}`}
                        />
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="md:col-span-8 order-1">
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="block w-full aspect-[16/9] bg-surface border border-border-low-contrast overflow-hidden relative group-hover:border-outline transition-colors duration-500">
                        <div 
                          className="w-full h-full bg-cover bg-center opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" 
                          style={{ backgroundImage: `url('${previewUrl}')` }}
                          role="img"
                          aria-label={`Preview of ${project.name}`}
                        />
                      </a>
                    </div>
                    <div className="md:col-span-4 flex flex-col justify-between order-2 pt-4 md:pt-0 md:pl-8">
                      <div>
                        <div className="flex items-center gap-4 mb-6">
                          <span className="font-label-mono-sm text-label-mono-sm uppercase text-secondary">{project.type}</span>
                          <span className="w-8 h-[1px] bg-border-low-contrast"></span>
                          <span className={`font-label-mono-sm text-label-mono-sm uppercase ${project.status === 'Active' ? 'text-accent-blue' : 'text-text-secondary'}`}>
                            {project.status}
                          </span>
                        </div>
                        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-primary mb-4">
                          {project.name}
                        </h2>
                        <p className="font-body-md text-body-md text-text-secondary">
                          {project.description}
                        </p>
                      </div>
                      <div className="mt-8">
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-label-mono text-label-mono uppercase text-text-primary border border-border-low-contrast px-6 py-3 hover:border-accent-blue hover:text-accent-blue transition-colors">
                          View Project <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-section-gap border-t border-border-low-contrast bg-background dark:bg-background">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 md:px-grid-margin w-full max-w-container-max mx-auto gap-8">
          <div className="font-headline-lg text-headline-lg text-text-primary">
            HANGALO
          </div>
          <div className="flex gap-6">
            <Link href="#" className="font-label-mono text-label-mono-sm uppercase tracking-widest text-text-secondary hover:text-accent-blue transition-colors">GitHub</Link>
            <Link href="#" className="font-label-mono text-label-mono-sm uppercase tracking-widest text-text-secondary hover:text-accent-blue transition-colors">LinkedIn</Link>
            <Link href="/contact" className="font-label-mono text-label-mono-sm uppercase tracking-widest text-text-secondary hover:text-accent-blue transition-colors">Contact</Link>
          </div>
          <div className="font-label-mono text-label-mono-sm uppercase tracking-widest text-secondary dark:text-secondary">
            © 2026 HANGALO. Software systems for operational clarity.
          </div>
        </div>
      </footer>
    </div>
  );
}
