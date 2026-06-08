import ProjectCard from "@/components/ui/ProjectCard";
import SectionLabel from "@/components/ui/SectionLabel";
import CTASection from "@/components/sections/CTASection";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <>
      <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap border-b border-border-low-contrast">
        <div className="max-w-3xl mb-16 space-y-6">
          <SectionLabel>Archive</SectionLabel>
          <h1 className="font-display-xl-mobile md:font-display-xl text-text-primary leading-none">
            System Blueprints
          </h1>
          <p className="font-body-lg text-text-secondary">
            A comprehensive index of digital infrastructure, workflow engines, and system integrations engineered for operational clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 md:gap-y-24">
          {projects.map((project, idx) => (
            // Alternate layout patterns: full-width for first and last, half-width for middle entries
            <ProjectCard 
              key={project.id} 
              project={project} 
              layout={idx % 3 === 0 ? "full" : "half"} 
            />
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
