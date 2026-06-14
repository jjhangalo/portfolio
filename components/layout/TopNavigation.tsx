"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export type PageId = "home" | "projects" | "about" | "contact";

interface TopNavigationProps {
  activePage: PageId;
}

export default function TopNavigation({ activePage }: TopNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Lock body scroll when menu is open to prevent broken interactions
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { id: "home", label: "Home", href: "/" },
    { id: "projects", label: "Projects", href: "/projects" },
    { id: "about", label: "About", href: "/about" },
    { id: "contact", label: "Contact", href: "/contact" },
  ];

  const getDesktopLinkClass = (id: string) => {
    // Desktop active state
    if (id === activePage) {
      return "text-primary border-b border-primary pb-1 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-4 focus-visible:ring-offset-background transition-all duration-300";
    }
    return "text-on-surface-variant hover:text-primary transition-all duration-300 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-4 focus-visible:ring-offset-background";
  };

  const getMobileLinkClass = (id: string) => {
    // Mobile active state
    if (id === activePage) {
      return "text-primary text-2xl border-l-2 border-primary pl-4 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors block py-2";
    }
    return "text-on-surface-variant text-2xl hover:text-primary hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors block py-2 pl-4 border-l-2 border-transparent";
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md dark:bg-background/80 border-b border-border-low-contrast">
      <div className="flex justify-between items-center px-6 md:px-grid-margin py-6 w-full max-w-container-max mx-auto">
        <Link 
          href="/" 
          className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tighter text-text-primary dark:text-text-primary z-50 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          onClick={closeMenu}
        >
          HANGALO
        </Link>
        
        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 font-label-mono text-label-mono uppercase m-0 p-0 list-none">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link 
                href={link.href} 
                className={getDesktopLinkClass(link.id)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button 
          type="button"
          className="md:hidden text-text-primary z-50 relative flex items-center justify-center p-3 -mr-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? (
            // Close Icon SVG
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            // Hamburger Icon SVG
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div 
          id="mobile-navigation"
          className="fixed inset-0 bg-background z-40 flex flex-col pt-32 px-6 md:hidden overflow-y-auto overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <ul className="flex flex-col gap-6 font-label-mono text-label-mono uppercase mt-8 p-0 m-0 list-none">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  className={getMobileLinkClass(link.id)}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="mt-auto pb-12 pt-12">
            <span className="font-label-mono text-label-mono-sm text-text-secondary">
              © 2026 HANGALO.
            </span>
          </div>
        </div>
      )}
    </nav>
  );
}
