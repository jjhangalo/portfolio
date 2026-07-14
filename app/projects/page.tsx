import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { projects } from "@/data/projects";
import styles from "@/app/interior.module.css";

export default function Projects() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <Header />
      <main className={styles.main} id="main-content">
        <section className={styles.routeHero} aria-labelledby="projects-title">
          <div>
            <p className={styles.routeEyebrow}>Selected work / 2026</p>
            <h1 className={`${styles.routeTitle} ${styles.routeTitleWide}`} id="projects-title">
              Systems built for real operations.
            </h1>
          </div>
          <p className={styles.routeLead}>
            Three products at different stages, united by the same goal: turn complex institutional work into clear, dependable software.
          </p>
        </section>

        <div className={styles.projectList}>
          {projects.map((project, index) => (
            <article
              className={styles.projectRow}
              data-system-core-project={index}
              key={project.id}
            >
              <div className={styles.projectCopy}>
                <div className={styles.projectMeta}>
                  <span>{project.index.slice(0, 2)}</span>
                  <span>{project.type}</span>
                </div>
                <h2 className={styles.projectName}>{project.name}</h2>
                <span className={styles.projectStatus}>{project.status}</span>
                <p className={styles.projectDescription}>{project.description}</p>
                <a className={styles.textLink} href={project.url} target="_blank" rel="noreferrer">
                  Visit project <ArrowUpRight aria-hidden="true" size={17} weight="bold" />
                </a>
              </div>

              <a
                aria-label={`Open ${project.name} in a new tab`}
                className={styles.projectMedia}
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  alt={`Spatial visual created for ${project.name}`}
                  fill
                  priority={project.id === "flash"}
                  sizes="(max-width: 940px) 100vw, 65vw"
                  src={project.image}
                />
                <span className={styles.projectMediaAction}>
                  Open live project <ArrowUpRight aria-hidden="true" size={16} weight="bold" />
                </span>
              </a>
            </article>
          ))}
        </div>

        <section className={styles.closing} aria-labelledby="projects-closing-title">
          <div>
            <p className={styles.sectionLabel}>Have an operational challenge?</p>
            <h2 id="projects-closing-title">Let&apos;s give it structure.</h2>
            <p>Share the problem, the people involved, and what is slowing the work down.</p>
          </div>
          <Link className={styles.primaryLink} href="/contact">
            Start a conversation <ArrowRight aria-hidden="true" size={18} weight="bold" />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
