import React from "react";
import Link from "next/link";
import { footerLinks } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="w-full py-section-gap border-t border-border-low-contrast bg-background">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 md:px-grid-margin w-full max-w-container-max mx-auto gap-8">
        <Link 
          href="/" 
          className="font-headline-lg-mobile md:font-headline-lg text-text-primary hover:text-accent-blue transition-colors"
        >
          HANGALO
        </Link>
        <div className="font-label-mono text-[10px] text-text-secondary uppercase tracking-widest text-center md:text-left">
          © 2026 HANGALO. Software systems for operational clarity.
        </div>
        <div className="flex gap-6 font-label-mono text-[10px] uppercase tracking-widest">
          {footerLinks.map((link) => {
            const isExternal = link.href.startsWith("http");
            if (isExternal) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-blue hover:translate-y-[-2px] transition-all duration-300"
                >
                  {link.label}
                </a>
              );
            }
            return (
              <Link
                key={link.label}
                href={link.href}
                className="text-text-secondary hover:text-accent-blue hover:translate-y-[-2px] transition-all duration-300"
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
