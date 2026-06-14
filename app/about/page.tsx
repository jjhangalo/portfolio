import React from "react";
import Link from "next/link";
import TopNavigation from "@/components/layout/TopNavigation";

export default function About() {
  return (
    <div className="bg-background text-text-primary antialiased min-h-screen flex flex-col relative" style={{ backgroundImage: 'radial-gradient(circle at 50% -20%, rgba(255, 255, 255, 0.03) 0%, transparent 50%)' }}>
      {/* TopNavBar */}
      <TopNavigation activePage="about" />

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-section-gap">
        <div className="px-6 md:px-grid-margin max-w-container-max mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            
            {/* Left Column - Structural Bio */}
            <div className="w-full lg:w-1/2 space-y-12">
              <div className="mb-16">
                <h1 className="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-text-primary mb-8 leading-tight">
                  Architecting logic.<br/>Reducing friction.
                </h1>
                <p className="font-body-lg text-body-lg text-text-secondary">
                  I am a software engineer and product architect building systems that give structure to business operations. 
                  My work focuses on removing friction through clear data models, automated workflows, and robust application architecture.
                </p>
              </div>

              {/* Trajectory / Experience Outline */}
              <div className="space-y-12">
                <div className="border-t border-border-low-contrast pt-4">
                  <span className="font-label-mono text-label-mono text-accent-blue block mb-8">PROFESSIONAL TRAJECTORY</span>
                  
                  <div className="space-y-12 border-l border-border-low-contrast pl-6 ml-2">
                    {/* Role 1 */}
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-accent-blue rounded-full ring-4 ring-background"></div>
                      <div className="font-label-mono-sm text-label-mono-sm text-text-secondary mb-2 tracking-widest">2023 — PRESENT</div>
                      <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary mb-1">Independent Systems Architect</h3>
                      <div className="font-label-mono-sm text-label-mono-sm text-text-secondary mb-4">LUANDA, AO</div>
                      <p className="font-body-md text-body-md text-text-secondary">
                        Designing and implementing bespoke business platforms, B2B workflow tools, and commerce infrastructure for institutional clients.
                      </p>
                    </div>

                    {/* Role 2 */}
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-surface-elevated border border-border-low-contrast rounded-full ring-4 ring-background"></div>
                      <div className="font-label-mono-sm text-label-mono-sm text-text-secondary mb-2 tracking-widest">2022 — 2023</div>
                      <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary mb-1">Lead Software Engineer</h3>
                      <div className="font-label-mono-sm text-label-mono-sm text-text-secondary mb-4">ENTERPRISE SOLUTIONS</div>
                      <p className="font-body-md text-body-md text-text-secondary">
                        Led technical teams in migrating legacy operational data to modern web architectures, significantly reducing processing latency.
                      </p>
                    </div>

                    {/* Role 3 */}
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-surface-elevated border border-border-low-contrast rounded-full ring-4 ring-background"></div>
                      <div className="font-label-mono-sm text-label-mono-sm text-text-secondary mb-2 tracking-widest">2019 — 2022</div>
                      <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary mb-1">Full-Stack Developer</h3>
                      <div className="font-label-mono-sm text-label-mono-sm text-text-secondary mb-4">DIGITAL AGENCIES</div>
                      <p className="font-body-md text-body-md text-text-secondary">
                        Built high-performance corporate platforms, CMS integrations, and robust APIs for retail and education sectors.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border-low-contrast pt-4">
                  <span className="font-label-mono text-label-mono text-text-secondary block mb-8">CORE COMPETENCIES</span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body-md text-body-md text-text-secondary">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-accent-blue rounded-none"></span> Next.js / React</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-text-secondary rounded-none"></span> TypeScript Ecosystem</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-text-secondary rounded-none"></span> Relational Databases</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-text-secondary rounded-none"></span> API Architecture</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-text-secondary rounded-none"></span> System Integration</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-text-secondary rounded-none"></span> Workflow Automation</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column - Portrait & Context */}
            <div className="w-full lg:w-1/2">
              <div className="sticky top-32">
                {/* Technical Placeholder Panel for Portrait */}
                <div className="w-full aspect-[3/4] bg-surface border border-border-low-contrast mb-8 p-6 flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
                  <div className="z-10 flex justify-between">
                    <span className="font-label-mono text-label-mono text-text-secondary">B. HANGALO</span>
                    <span className="font-label-mono text-label-mono text-text-secondary">SYS_ARCHITECT</span>
                  </div>
                  <div className="z-10 flex-grow flex items-center justify-center">
                    <div className="w-24 h-24 border border-border-low-contrast rounded-full flex items-center justify-center tech-glow">
                      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-text-secondary"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M15 13a4 4 0 0 0-5.89-3.26"/><path d="M12 22v-1"/><path d="M12 6a6 6 0 0 0-5.22 8.92"/><path d="M5 19v-2"/><path d="M19 19v-2"/><path d="M19 12a8 8 0 0 0-14.86-4.14"/><path d="M8.7 20c.5-.53 1.1-1.03 1.68-1.5"/></svg>
                    </div>
                  </div>
                  <div className="z-10 border-t border-border-low-contrast pt-4 mt-auto flex justify-between">
                    <span className="font-label-mono text-label-mono text-text-secondary">STATUS: ONLINE</span>
                    <span className="font-label-mono text-label-mono text-accent-blue">LOC: AO</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <p className="font-body-lg text-body-lg text-text-primary border-l-2 border-accent-blue pl-4">
                    &ldquo;I believe that code is merely a byproduct. The real deliverable is operational clarity and organizational velocity.&rdquo;
                  </p>
                  <div className="pt-4">
                    <Link href="/contact" className="inline-flex items-center justify-center bg-accent-blue text-white px-8 py-4 font-label-mono text-label-mono uppercase hover:bg-inverse-primary transition-colors w-full sm:w-auto">
                      Initiate Context
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-border-low-contrast bg-background">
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
