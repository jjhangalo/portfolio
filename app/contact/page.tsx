import SectionLabel from "@/components/ui/SectionLabel";
import ContactForm from "@/components/sections/ContactForm";

export default function ContactPage() {
  return (
    <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap flex flex-col md:flex-row gap-16">
      {/* Information Column */}
      <div className="w-full md:w-2/5 space-y-8">
        <div>
          <SectionLabel className="mb-2">Channels</SectionLabel>
          <h1 className="font-display-xl-mobile md:font-display-xl text-text-primary leading-none">
            Initiate Contact
          </h1>
        </div>
        
        <p className="font-body-lg text-text-secondary leading-relaxed">
          Specify your institutional workflow challenges, performance bottlenecks, or architectural needs. My communication channel is direct, secure, and reviewed within one business day.
        </p>

        <div className="space-y-6 pt-6 font-label-mono text-xs text-text-secondary">
          <div className="border-t border-border-low-contrast pt-4">
            <span className="text-text-muted block uppercase mb-1">DIRECT LINK</span>
            <a 
              href="mailto:contact@hangalo.com" 
              className="text-text-primary hover:text-accent-blue transition-colors"
            >
              contact@hangalo.com
            </a>
          </div>

          <div className="border-t border-border-low-contrast pt-4">
            <span className="text-text-muted block uppercase mb-1">REPOSITORIES</span>
            <a 
              href="https://github.com/jjhangalo" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-text-primary hover:text-accent-blue transition-colors"
            >
              github.com/jjhangalo
            </a>
          </div>

          <div className="border-t border-border-low-contrast pt-4">
            <span className="text-text-muted block uppercase mb-1">NETWORKS</span>
            <a 
              href="https://linkedin.com/in/hangalo" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-text-primary hover:text-accent-blue transition-colors"
            >
              linkedin.com/in/hangalo
            </a>
          </div>
        </div>
      </div>

      {/* Form Column */}
      <div className="w-full md:w-3/5">
        <ContactForm />
      </div>
    </section>
  );
}
