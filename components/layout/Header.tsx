"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationLinks } from "@/data/navigation";
import MobileNavigation from "./MobileNavigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md dark:bg-background/80 border-b border-border-low-contrast">
      <div className="flex justify-between items-center px-6 md:px-grid-margin py-6 w-full max-w-container-max mx-auto">
        <Link 
          href="/" 
          className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tighter text-text-primary dark:text-text-primary hover:text-accent-blue transition-colors"
        >
          HANGALO
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-label-mono text-label-mono uppercase">
          {navigationLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-all duration-300 ${
                  isActive
                    ? "text-primary border-b border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary hover:text-accent-blue"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Navigation Trigger & Panel */}
        <MobileNavigation />
      </div>
    </header>
  );
}
