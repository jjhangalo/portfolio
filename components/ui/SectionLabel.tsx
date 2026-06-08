import React from "react";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <span className={`font-label-mono text-label-mono text-accent-blue block uppercase tracking-widest ${className}`}>
      {children}
    </span>
  );
}
