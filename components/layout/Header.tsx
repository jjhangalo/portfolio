"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigationLinks } from "@/data/navigation";
import styles from "./layout.module.css";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link className={styles.mark} href="/" aria-label="Bartolomeu Hangalo, home">
          BH
        </Link>

        <nav className={styles.navigation} aria-label="Primary navigation">
          {navigationLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={`${styles.navLink} ${isActive ? styles.navActive : ""}`}
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.identity}>
          <span>Bartolomeu Hangalo</span>
          <span>Software Engineer &amp; Product Architect</span>
          <span className={styles.availability}>Available for selected work</span>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className={styles.menuButton}
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? <X aria-hidden="true" size={22} /> : <List aria-hidden="true" size={22} />}
        </button>
      </div>

      {isOpen ? (
        <nav className={styles.mobileNavigation} id="mobile-navigation" aria-label="Mobile navigation">
          {navigationLinks.map((link, index) => {
            const isActive = pathname === link.href;
            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={isActive ? styles.navActive : undefined}
                href={link.href}
                key={link.href}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
                <span>{String(index + 1).padStart(2, "0")}</span>
              </Link>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
