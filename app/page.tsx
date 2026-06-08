import React from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { capabilities } from "@/data/capabilities";
import { getProjectPreviewUrl } from "@/lib/project-preview";

export default function Home() {
  const flashPreviewUrl = getProjectPreviewUrl(projects[0]?.url || "");

  return (
    <div className="bg-background text-text-primary min-h-screen font-body-md bg-grid flex flex-col relative">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md dark:bg-background/80 border-b border-border-low-contrast">
        <div className="flex justify-between items-center px-6 md:px-grid-margin py-6 w-full max-w-container-max mx-auto">
          <Link href="/" className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tighter text-text-primary dark:text-text-primary">
            HANGALO
          </Link>
          <div className="hidden md:flex items-center gap-8 font-label-mono text-label-mono uppercase">
            <Link href="/" className="text-primary border-b border-primary pb-1 hover:text-accent-blue transition-all duration-300">Home</Link>
            <Link href="/projects" className="text-on-surface-variant hover:text-primary hover:text-accent-blue transition-all duration-300">Projects</Link>
            <Link href="/about" className="text-on-surface-variant hover:text-primary hover:text-accent-blue transition-all duration-300">About</Link>
            <Link href="/contact" className="text-on-surface-variant hover:text-primary hover:text-accent-blue transition-all duration-300">Contact</Link>
          </div>
          {/* Mobile Menu Icon */}
          <button className="md:hidden text-text-primary">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap flex flex-col md:flex-row gap-16 border-b border-border-low-contrast">
          <div className="w-full md:w-3/5 space-y-8">
            <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-text-primary">
              Software systems for operational clarity.
            </h1>
            <p className="font-body-lg text-body-lg text-text-secondary max-w-2xl">
              I design and build business-focused software products for institutions. Rejecting clutter, I focus on
              structural integrity and precise alignment to architect digital solutions that streamline complex workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <a href="#work" className="inline-flex items-center justify-center bg-accent-blue text-white px-8 py-4 font-label-mono text-label-mono uppercase hover:bg-inverse-primary transition-colors">
                View Work
              </a>
              <Link href="/contact" className="inline-flex items-center justify-center border border-text-primary text-text-primary px-8 py-4 font-label-mono text-label-mono uppercase hover:bg-surface transition-colors">
                Start a Project
              </Link>
            </div>
          </div>
          
          {/* Abstract Blueprint Visual */}
          <div className="w-full md:w-2/5 hidden md:flex items-center justify-center relative">
            <div className="absolute inset-0 border border-border-low-contrast tech-glow z-0"></div>
            <div className="w-full h-full min-h-[400px] bg-surface border border-border-low-contrast p-8 flex flex-col justify-between z-10 relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 grayscale mix-blend-overlay transition-opacity duration-700 group-hover:opacity-40"
                style={{ backgroundImage: `url('${flashPreviewUrl}')` }}
                aria-label="A technical preview of the Flash platform, showing the system interface without artificial intelligence generation."
              ></div>
              <div className="flex justify-between items-start z-20">
                <span className="font-label-mono text-label-mono text-text-secondary">FIG. 01</span>
                <span className="font-label-mono text-label-mono text-text-secondary">SYSTEM ARCHITECTURE</span>
              </div>
              <div className="z-20 border-t border-border-low-contrast pt-4 mt-auto">
                <span className="font-label-mono text-label-mono text-text-secondary">STATUS: ACTIVE</span>
              </div>
            </div>
          </div>
        </section>

        {/* Manifesto */}
        <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="font-label-mono text-label-mono text-accent-blue block mb-4">MANIFESTO</span>
            <blockquote className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-primary leading-tight">
              &ldquo;Good software is not about more features. It is about clearer operations.&rdquo;
            </blockquote>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast" id="work">
          <div className="flex justify-between items-end mb-16">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-primary">
              Featured Work
            </h2>
            <span className="font-label-mono text-label-mono text-text-secondary hidden md:inline-block">STRUCTURAL BLUEPRINTS</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 md:gap-y-24">
            {projects.map((project, idx) => {
              const isFirst = idx === 0;
              const wrapperClass = isFirst ? "col-span-1 md:col-span-12 group cursor-pointer" : "col-span-1 md:col-span-6 group cursor-pointer";
              const previewUrl = getProjectPreviewUrl(project.url);
              
              return (
                <article key={project.id} className={wrapperClass}>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                    {isFirst ? (
                      <div className="flex flex-col md:flex-row border border-border-low-contrast bg-surface tech-glow overflow-hidden">
                        <div className="w-full md:w-3/5 h-64 md:h-[500px] relative">
                          <div
                            className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:grayscale-0 transition-all duration-700"
                            style={{ backgroundImage: `url('${previewUrl}')` }}
                          ></div>
                          <div className="absolute top-4 right-4 bg-background border border-border-low-contrast px-3 py-1">
                            <span className="font-label-mono-sm text-label-mono-sm text-text-primary">{project.tag}</span>
                          </div>
                        </div>
                        <div className="w-full md:w-2/5 p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-border-low-contrast relative">
                          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
                          <div className="space-y-4 relative z-10">
                            <span className="font-label-mono text-label-mono text-accent-blue">{project.index}</span>
                            <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-primary">
                              {project.name}
                            </h3>
                            <p className="font-body-md text-body-md text-text-secondary mt-4">
                              {project.description}
                            </p>
                          </div>
                          <div className="relative z-10 mt-12 md:mt-0">
                            <span className="inline-flex items-center gap-2 font-label-mono text-label-mono text-text-primary group-hover:text-accent-blue transition-colors uppercase">
                              View Project <span className="material-symbols-outlined">arrow_forward</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="border border-border-low-contrast bg-surface tech-glow h-full flex flex-col">
                        <div className="h-64 relative border-b border-border-low-contrast">
                          <div
                            className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:grayscale-0 transition-all duration-700"
                            style={{ backgroundImage: `url('${previewUrl}')` }}
                          ></div>
                          <div className="absolute top-4 right-4 bg-background border border-border-low-contrast px-3 py-1">
                            <span className="font-label-mono-sm text-label-mono-sm text-text-primary">{project.tag}</span>
                          </div>
                        </div>
                        <div className="p-8 flex-grow flex flex-col justify-between relative">
                          <div className="space-y-4 z-10">
                            <span className="font-label-mono text-label-mono text-accent-blue">{project.index}</span>
                            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary">{project.name}</h3>
                            <p className="font-body-md text-body-md text-text-secondary">
                              {project.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* Capabilities */}
        <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast flex flex-col md:flex-row">
          <div className="w-full md:w-1/3 mb-12 md:mb-0">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-primary sticky top-32">
              Capabilities
            </h2>
          </div>
          <div className="w-full md:w-2/3">
            <div className="grid grid-cols-1 border-t border-border-low-contrast">
              {capabilities.map((cap) => (
                <div key={cap.id} className="border-b border-border-low-contrast py-8 flex flex-col sm:flex-row gap-4 sm:gap-16 group hover:bg-surface/50 transition-colors">
                  <div className="font-label-mono text-label-mono text-text-secondary w-16 pt-1">{cap.num}</div>
                  <div>
                    <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary mb-4">{cap.title}</h3>
                    <p className="font-body-md text-body-md text-text-secondary max-w-xl">{cap.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap text-center space-y-12" id="contact">
          <h2 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-text-primary max-w-4xl mx-auto leading-tight">
            Need a system that gives structure to your business?
          </h2>
          <div>
            <Link href="mailto:contact@hangalo.com" className="inline-flex items-center justify-center bg-text-primary text-background px-8 py-4 font-label-mono text-label-mono uppercase hover:bg-accent-blue hover:text-white transition-colors">
              Initiate Contact
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-section-gap border-t border-border-low-contrast bg-background dark:bg-background">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 md:px-grid-margin w-full max-w-container-max mx-auto gap-8">
          <div className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-text-primary">
            HANGALO
          </div>
          <div className="font-label-mono text-label-mono-sm text-text-secondary uppercase tracking-widest text-center md:text-left">
            © 2026 HANGALO. ARCHITECTING DIGITAL STRUCTURES.
          </div>
          <div className="flex gap-6 font-label-mono text-label-mono-sm uppercase tracking-widest">
            <Link href="#" className="text-text-secondary hover:text-accent-blue hover:translate-y-[-2px] transition-all">GitHub</Link>
            <Link href="#" className="text-text-secondary hover:text-accent-blue hover:translate-y-[-2px] transition-all">LinkedIn</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
