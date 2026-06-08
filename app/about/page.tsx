import SectionLabel from "@/components/ui/SectionLabel";
import CTASection from "@/components/sections/CTASection";
import { trajectoryItems } from "@/data/trajectory";

export default function AboutPage() {
  return (
    <>
      {/* Biography Section */}
      <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast flex flex-col md:flex-row gap-16">
        <div className="w-full md:w-1/3">
          <SectionLabel>Biography</SectionLabel>
          <h1 className="font-display-xl-mobile md:font-display-xl text-text-primary leading-none sticky top-32">
            Bartolomeu Hangalo
          </h1>
        </div>
        <div className="w-full md:w-2/3 space-y-8">
          <p className="font-body-lg text-text-secondary leading-relaxed">
            I am a software engineer and product founder specialized in architecting and implementing business systems, institutional platforms, workflow tools, and digital infrastructure.
          </p>
          <p className="font-body-md text-text-muted leading-relaxed">
            Rejecting decorative clutter, my engineering methodology focuses on alignment, performance, and long-term maintenance. I translate complex administrative workflows into robust, structured digital platforms.
          </p>

          {/* Dark technical placeholder panel instead of a fake portrait */}
          <div className="w-full h-80 bg-surface border border-border-low-contrast relative overflow-hidden flex flex-col justify-between p-8 tech-glow">
            <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
            <div className="flex justify-between items-start z-10">
              <span className="font-label-mono text-text-muted">FIG. 05</span>
              <span className="font-label-mono text-text-muted">PORTRAIT_PLACEHOLDER.RAW</span>
            </div>
            
            <div className="z-10 text-center py-8">
              <svg className="w-10 h-10 mx-auto text-text-muted mb-2 animate-pulse" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              <span className="font-label-mono text-xs text-text-muted uppercase">Image Asset Pending Consultation</span>
            </div>

            <div className="z-10 border-t border-border-low-contrast pt-4 mt-auto">
              <span className="font-label-mono text-[10px] text-text-muted">OPERATIONAL STATUS: READY</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trajectory Section */}
      <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast">
        <div className="mb-16">
          <SectionLabel className="mb-2">Operational History</SectionLabel>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-text-primary">Career Trajectory</h2>
        </div>

        <div className="border-t border-border-low-contrast">
          {trajectoryItems.map((item) => (
            <div 
              key={item.id} 
              className="border-b border-border-low-contrast py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 hover:bg-surface/30 transition-colors"
            >
              <div className="col-span-1 md:col-span-4">
                <h3 className="font-body-lg text-text-primary font-medium">{item.category}</h3>
                <span className="font-label-mono text-[11px] text-accent-blue">{item.focus}</span>
              </div>
              <div className="col-span-1 md:col-span-8 font-body-md text-text-secondary">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
