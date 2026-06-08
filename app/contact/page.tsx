import React from "react";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="bg-background text-text-primary font-body-md min-h-screen flex flex-col relative overflow-x-hidden selection:bg-accent-blue selection:text-white">
      {/* Decorative Blueprint Background element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-grid opacity-10 pointer-events-none transform rotate-12 translate-x-1/3 -translate-y-1/4" style={{ maskImage: 'radial-gradient(circle, black 30%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 30%, transparent 70%)' }}></div>

      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border-low-contrast">
        <div className="flex justify-between items-center px-6 md:px-grid-margin py-6 w-full max-w-container-max mx-auto">
          <Link href="/" className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tighter text-text-primary">
            HANGALO
          </Link>
          <div className="hidden md:flex items-center gap-8 font-label-mono text-label-mono uppercase">
            <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors hover:text-accent-blue transition-all duration-300">Home</Link>
            <Link href="/projects" className="text-on-surface-variant hover:text-primary transition-colors hover:text-accent-blue transition-all duration-300">Projects</Link>
            <Link href="/about" className="text-on-surface-variant hover:text-primary transition-colors hover:text-accent-blue transition-all duration-300">About</Link>
            <Link href="/contact" className="text-primary border-b border-primary pb-1 hover:text-accent-blue transition-all duration-300">Contact</Link>
          </div>
          <button className="md:hidden text-text-primary">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-32 md:pt-48 pb-section-gap relative z-10">
        <div className="px-6 md:px-grid-margin max-w-container-max mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            
            {/* Left Column - Intro */}
            <div className="w-full lg:w-5/12 space-y-12">
              <div>
                <span className="font-label-mono text-label-mono text-accent-blue block mb-4 uppercase">System Initialization</span>
                <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-text-primary mb-8 leading-tight">
                  Initiate a new project.
                </h1>
                <p className="font-body-lg text-body-lg text-text-secondary max-w-md">
                  Whether you need to architect a new internal platform from scratch or restructure existing operational technical debt, I am available for new partnerships.
                </p>
              </div>

              <div className="space-y-8 border-t border-border-low-contrast pt-8">
                <div>
                  <h3 className="font-label-mono-sm text-label-mono-sm uppercase text-text-secondary mb-2 tracking-widest">Direct Line</h3>
                  <a href="mailto:contact@hangalo.com" className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary hover:text-accent-blue transition-colors">
                    contact@hangalo.com
                  </a>
                </div>
                <div>
                  <h3 className="font-label-mono-sm text-label-mono-sm uppercase text-text-secondary mb-2 tracking-widest">Base of Operations</h3>
                  <p className="font-body-md text-body-md text-text-primary">
                    Luanda, Angola<br/>
                    (Available globally for remote architecture)
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - The Form */}
            <div className="w-full lg:w-7/12">
              <div className="bg-surface border border-border-low-contrast p-8 md:p-12 tech-glow">
                <div className="flex items-center gap-3 mb-10 pb-4 border-b border-border-low-contrast">
                  <span className="w-2 h-2 bg-accent-blue animate-pulse"></span>
                  <h2 className="font-label-mono text-label-mono uppercase text-text-primary tracking-widest">Project Inquiry</h2>
                </div>

                <form className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label htmlFor="name" className="font-label-mono-sm text-label-mono-sm uppercase text-text-secondary">Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        className="w-full bg-background border border-border-low-contrast px-4 py-3 text-text-primary font-body-md focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all rounded-none"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="font-label-mono-sm text-label-mono-sm uppercase text-text-secondary">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full bg-background border border-border-low-contrast px-4 py-3 text-text-primary font-body-md focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all rounded-none"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="type" className="font-label-mono-sm text-label-mono-sm uppercase text-text-secondary">Project Type</label>
                    <div className="relative">
                      <select 
                        id="type" 
                        className="w-full bg-background border border-border-low-contrast px-4 py-3 text-text-primary font-body-md focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all rounded-none appearance-none"
                      >
                        <option value="platform">Business Platform Architecture</option>
                        <option value="workflow">Workflow Automation</option>
                        <option value="integration">System Integration</option>
                        <option value="consulting">Technical Consulting</option>
                        <option value="other">Other / Custom Request</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-text-secondary">
                        <span className="material-symbols-outlined text-sm">expand_more</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="context" className="font-label-mono-sm text-label-mono-sm uppercase text-text-secondary">Project Context</label>
                    <textarea 
                      id="context" 
                      rows={5} 
                      className="w-full bg-background border border-border-low-contrast px-4 py-3 text-text-primary font-body-md focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all rounded-none resize-y"
                      placeholder="Briefly describe the operational problem you are trying to solve..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full bg-text-primary text-background px-8 py-4 font-label-mono text-label-mono uppercase hover:bg-accent-blue hover:text-white transition-colors flex justify-center items-center gap-2 group">
                    Send Request
                    <span className="material-symbols-outlined text-sm transform group-hover:translate-x-1 transition-transform">send</span>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-border-low-contrast bg-background relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-grid-margin w-full max-w-container-max mx-auto gap-4">
          <div className="font-label-mono text-label-mono-sm uppercase tracking-widest text-text-secondary">
            © 2026 HANGALO. ARCHITECTING DIGITAL STRUCTURES.
          </div>
          <div className="flex gap-6 font-label-mono text-label-mono-sm uppercase tracking-widest">
            <Link href="#" className="text-text-secondary hover:text-accent-blue transition-colors">GitHub</Link>
            <Link href="#" className="text-text-secondary hover:text-accent-blue transition-colors">LinkedIn</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
