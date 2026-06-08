import Button from "@/components/ui/Button";
import ProjectCard from "@/components/ui/ProjectCard";
import CapabilityItem from "@/components/ui/CapabilityItem";
import SectionLabel from "@/components/ui/SectionLabel";
import CTASection from "@/components/sections/CTASection";
import { projects } from "@/data/projects";
import { capabilities } from "@/data/capabilities";

export default function Home() {
  // Grab the first project as featured, and the rest for half-width slots
  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <>
      {/* Hero Section */}
      <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap flex flex-col md:flex-row gap-16 border-b border-border-low-contrast">
        <div className="w-full md:w-3/5 space-y-8 flex flex-col justify-center">
          <h1 className="font-display-xl-mobile md:font-display-xl text-text-primary leading-none animate-fade-in">
            Software systems for operational clarity.
          </h1>
          <p className="font-body-lg text-text-secondary max-w-2xl">
            I design and build business-focused software products for institutions. Rejecting clutter, I focus on structural integrity and precise alignment to architect digital solutions that streamline complex workflows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <Button href="#work" variant="primary">
              View Work
            </Button>
            <Button href="/contact" variant="secondary">
              Start a Project
            </Button>
          </div>
        </div>
        
        {/* Abstract Blueprint Visual */}
        <div className="w-full md:w-2/5 hidden md:flex items-center justify-center relative">
          <div className="absolute inset-0 border border-border-low-contrast tech-glow z-0" />
          <div className="w-full h-full min-h-[400px] bg-surface border border-border-low-contrast p-8 flex flex-col justify-between z-10 relative overflow-hidden group">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-20 grayscale mix-blend-overlay transition-opacity duration-700 group-hover:opacity-45" 
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=2071&auto=format&fit=crop')" }}
              role="img"
              aria-label="Abstract digital infrastructure layout line drawings represent system architectural structures."
            />
            <div className="flex justify-between items-start z-20">
              <span className="font-label-mono text-text-secondary">FIG. 01</span>
              <span className="font-label-mono text-text-secondary">SYSTEM ARCHITECTURE</span>
            </div>
            <div className="z-20 border-t border-border-low-contrast pt-4 mt-auto">
              <span className="font-label-mono text-text-secondary">STATUS: ACTIVE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <SectionLabel className="mb-4">Manifesto</SectionLabel>
          <blockquote className="font-headline-lg-mobile md:font-headline-lg text-text-primary leading-tight">
            &ldquo;Good software is not about more features. It is about clearer operations.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast" id="work">
        <div className="flex justify-between items-end mb-16">
          <div>
            <SectionLabel className="mb-2">Portfolio</SectionLabel>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-text-primary">Featured Work</h2>
          </div>
          <span className="font-label-mono text-text-secondary hidden md:inline-block">STRUCTURAL BLUEPRINTS</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 md:gap-y-24">
          {featuredProject && (
            <ProjectCard project={featuredProject} layout="full" />
          )}
          
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} layout="half" />
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast flex flex-col md:flex-row">
        <div className="w-full md:w-1/3 mb-12 md:mb-0">
          <SectionLabel className="mb-2">Expertise</SectionLabel>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-text-primary sticky top-32">Capabilities</h2>
        </div>
        <div className="w-full md:w-2/3">
          <div className="grid grid-cols-1 border-t border-border-low-contrast">
            {capabilities.map((cap) => (
              <CapabilityItem key={cap.id} capability={cap} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection />
    </>
  );
}
