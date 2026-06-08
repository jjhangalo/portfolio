import React from "react";
import { Capability } from "@/data/capabilities";

interface CapabilityItemProps {
  capability: Capability;
}

export default function CapabilityItem({ capability }: CapabilityItemProps) {
  return (
    <div className="border-b border-border-low-contrast py-8 flex flex-col sm:flex-row gap-4 sm:gap-16 group hover:bg-surface/50 transition-colors">
      <div className="font-label-mono text-text-secondary w-16 pt-1">
        {capability.num}
      </div>
      <div>
        <h3 className="font-headline-lg-mobile text-text-primary mb-4 group-hover:text-accent-blue transition-colors">
          {capability.title}
        </h3>
        <p className="font-body-md text-text-secondary max-w-xl">
          {capability.description}
        </p>
      </div>
    </div>
  );
}
