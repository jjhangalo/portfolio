import React from "react";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section className="px-6 md:px-grid-margin max-w-container-max mx-auto py-section-gap text-center space-y-12" id="contact-cta">
      <h2 className="font-display-xl-mobile md:font-display-xl text-text-primary max-w-4xl mx-auto leading-tight">
        Need a system that gives structure to your business?
      </h2>
      <div>
        <Button href="/contact" variant="dark">
          Initiate Contact
        </Button>
      </div>
    </section>
  );
}
