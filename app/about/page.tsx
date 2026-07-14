import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import styles from "@/app/interior.module.css";

const trajectory = [
  {
    year: "2023 — Present",
    role: "Independent Systems Architect",
    context: "Luanda, AO",
    description: "Designing and implementing business platforms, workflow tools, and commerce infrastructure for institutional clients.",
  },
  {
    year: "2022 — 2023",
    role: "Lead Software Engineer",
    context: "Enterprise solutions",
    description: "Led technical teams moving operational data and processes into modern web architectures.",
  },
  {
    year: "2019 — 2022",
    role: "Full-Stack Developer",
    context: "Digital agencies",
    description: "Built corporate platforms, content integrations, and APIs for retail and education work.",
  },
];

const capabilities = [
  "Product architecture",
  "Next.js and React",
  "TypeScript systems",
  "Relational data models",
  "API architecture",
  "System integration",
  "Workflow automation",
  "Technical direction",
];

export default function About() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <Header />
      <main className={styles.main} id="main-content">
        <section className={styles.routeHero} aria-labelledby="about-title">
          <div>
            <p className={styles.routeEyebrow}>About / How I work</p>
            <h1 className={`${styles.routeTitle} ${styles.routeTitleWide}`} id="about-title">
              Architecting logic. Reducing friction.
            </h1>
          </div>
          <p className={styles.routeLead}>
            I am a software engineer and product architect building systems that give structure to business operations.
          </p>
        </section>

        <section className={styles.aboutStatement} aria-labelledby="work-title">
          <div>
            <p className={styles.sectionLabel}>The work behind the interface</p>
            <h2 id="work-title">Clarity is the real deliverable.</h2>
          </div>
          <p className={styles.aboutBody}>
            My work focuses on removing friction through clear data models, deliberate workflows, and robust application architecture. The interface matters, but it earns trust only when the system beneath it supports the people doing the work.
          </p>
        </section>

        <section className={styles.principles} aria-label="Working principles">
          <article className={styles.principle}>
            <span>01</span>
            <h3>Understand the operation</h3>
            <p>Start with people, decisions, constraints, and the real sequence of work.</p>
          </article>
          <article className={styles.principle}>
            <span>02</span>
            <h3>Make complexity legible</h3>
            <p>Turn scattered rules and data into a model the team can understand and maintain.</p>
          </article>
          <article className={styles.principle}>
            <span>03</span>
            <h3>Build for continuity</h3>
            <p>Ship software that can evolve without losing reliability or its operational purpose.</p>
          </article>
        </section>

        <section className={styles.experience} aria-labelledby="trajectory-title">
          <div>
            <p className={styles.sectionLabel}>Professional trajectory</p>
            <h2 className={styles.experienceTitle} id="trajectory-title">Built through delivery.</h2>
          </div>
          <div className={styles.timeline}>
            {trajectory.map((item) => (
              <article className={styles.timelineRow} key={item.year}>
                <span className={styles.timelineYear}>{item.year}</span>
                <div className={styles.timelineRole}>
                  <h3>{item.role}</h3>
                  <span>{item.context}</span>
                </div>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.capabilities} aria-labelledby="capabilities-title">
          <div>
            <p className={styles.sectionLabel}>Capabilities</p>
            <h2 className={styles.experienceTitle} id="capabilities-title">From model to release.</h2>
          </div>
          <ul className={styles.capabilityList}>
            {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>
        </section>

        <section className={styles.closing} aria-labelledby="about-closing-title">
          <div>
            <p className={styles.sectionLabel}>Selected availability</p>
            <h2 id="about-closing-title">Bring me the hard part.</h2>
            <p>I am available for focused product architecture and software delivery partnerships.</p>
          </div>
          <Link className={styles.primaryLink} href="/contact">
            Talk about a system <ArrowRight aria-hidden="true" size={18} weight="bold" />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
