export interface TrajectoryItem {
  id: string;
  category: string;
  focus: string;
  description: string;
}

export const trajectoryItems: TrajectoryItem[] = [
  {
    id: "traj-se",
    category: "Software Engineering",
    focus: "Digital Infrastructure & Systems",
    description: "Structuring backend architectures, setting up reliable API endpoints, and organizing database operational patterns."
  },
  {
    id: "traj-pa",
    category: "Product Architecture",
    focus: "Technical Specifications & Alignments",
    description: "Designing layout maps, service flow blueprints, and technical structures before active codebase initialization."
  },
  {
    id: "traj-bp",
    category: "Business Platforms",
    focus: "Institutional Process Platforms",
    description: "Developing custom system interfaces supporting operational data entry, validation pipelines, and business workflows."
  },
  {
    id: "traj-fp",
    category: "Founder Projects",
    focus: "Product Life-cycle Management",
    description: "Directing the design and creation of course registers, student systems, and brand infrastructure platforms."
  }
];
