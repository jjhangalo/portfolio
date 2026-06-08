export interface Capability {
  id: string;
  num: string;
  title: string;
  description: string;
}

export const capabilities: Capability[] = [
  {
    id: "product-architecture",
    num: "01",
    title: "Product Architecture",
    description: "Designing the structure behind reliable digital products before a single interface becomes expensive technical debt."
  },
  {
    id: "workflow-automation",
    num: "02",
    title: "Workflow Automation",
    description: "Transforming repetitive operational processes into clear, traceable, and maintainable digital workflows."
  },
  {
    id: "system-integration",
    num: "03",
    title: "System Integration",
    description: "Connecting platforms, data, teams, and processes into cohesive systems that reduce operational friction."
  },
  {
    id: "business-platforms",
    num: "04",
    title: "Business Platforms",
    description: "Building internal and customer-facing platforms that support real organizational work, not decorative software."
  }
];
