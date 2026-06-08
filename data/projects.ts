export interface Project {
  id: string;
  name: string;
  tag: string;
  status: string;
  type: string;
  index: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  blueprintLabel: string;
}

export const projects: Project[] = [
  {
    id: "flash",
    name: "Flash",
    tag: "B2B PLATFORM",
    status: "Active",
    type: "B2B Platform",
    index: "01 / FLASH",
    description: "A multi-tenant platform for training centers, built to manage courses, teachers, students, enrollments, content, and institutional operations.",
    imageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Digital blueprint overlay on a dark server grid representing administrative course flow controls.",
    blueprintLabel: "FIG. 01 / ED_OS"
  },
  {
    id: "ramos-glamour",
    name: "Ramos Glamour",
    tag: "COMMERCE OPERATIONS",
    status: "In Development",
    type: "Commerce / Brand Operations",
    index: "02 / RAMOS",
    description: "Digital infrastructure for a fashion business, focused on brand presence, campaign readiness, customer communication, and future online operations.",
    imageUrl: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2194&auto=format&fit=crop",
    imageAlt: "Minimalist structured layout showing campaign readiness workflows and communications modules.",
    blueprintLabel: "FIG. 02 / COMMERCE"
  },
  {
    id: "argon",
    name: "Argon",
    tag: "UNIVERSITY PLATFORM",
    status: "Paused",
    type: "University Platform",
    index: "03 / ARGON",
    description: "A university-focused academic operations platform designed to structure administrative workflows, academic data, and institutional processes.",
    imageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Stark grid alignment displaying academic workflows, registrar data structures and access matrices.",
    blueprintLabel: "FIG. 03 / ADMIN_CORE"
  },
  {
    id: "einstein",
    name: "Einstein",
    tag: "RESEARCH / SYSTEMS",
    status: "Experimental",
    type: "Internal Systems / Research",
    index: "04 / EINSTEIN",
    description: "Experimental system work around backend services, structured tools, automation, and product infrastructure.",
    imageUrl: "https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=2071&auto=format&fit=crop",
    imageAlt: "System backend network architecture lines, showcasing pipeline runs and experimental services automation.",
    blueprintLabel: "FIG. 04 / RESEARCH_INFRA"
  }
];
