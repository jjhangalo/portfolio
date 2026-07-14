export interface Project {
  id: string;
  name: string;
  tag: string;
  status: string;
  type: string;
  index: string;
  description: string;
  image: string;
  url: string;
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
    image: "/images/cinematic-signal/flash-stage.png",
    url: "https://flash.ao",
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
    image: "/images/cinematic-signal/ramos-stage.png",
    url: "https://ramosglamour.com",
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
    image: "/images/cinematic-signal/argon-stage.png",
    url: "https://argon.vercel.app",
    blueprintLabel: "FIG. 03 / ADMIN_CORE"
  }
];

