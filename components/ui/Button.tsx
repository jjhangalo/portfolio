import React from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "dark";
  type?: "button" | "submit" | "reset";
  className?: string;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 font-label-mono text-label-mono uppercase transition-colors duration-300 cursor-pointer";
  
  const variants = {
    primary: "bg-accent-blue text-white hover:bg-inverse-primary",
    secondary: "border border-text-primary text-text-primary hover:bg-surface",
    dark: "bg-text-primary text-background hover:bg-accent-blue hover:text-white",
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    if (href.startsWith("http") || href.startsWith("mailto:")) {
      return (
        <a href={href} className={combinedStyles}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
}
