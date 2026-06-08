export interface NavLink {
  label: string;
  href: string;
}

export const navigationLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks: NavLink[] = [
  { label: "GitHub", href: "https://github.com/jjhangalo" },
  { label: "LinkedIn", href: "https://linkedin.com/in/hangalo" },
  { label: "Contact", href: "/contact" },
];
