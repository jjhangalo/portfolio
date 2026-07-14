"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ChatCircle,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
} from "@phosphor-icons/react";
import { useCallback } from "react";
import styles from "@/app/page.module.css";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useSystemCore } from "./SystemCoreLayer";

interface ProjectChapter {
  id: string;
  index: string;
  name: string;
  status: string;
  description: string;
  image: string;
  url: string;
  progress: Array<{ label: string; detail: string }>;
}

const projectChapters: ProjectChapter[] = [
  {
    id: "flash",
    index: "01",
    name: "Flash",
    status: "Active",
    description:
      "A multi-tenant platform for training centers, built to manage courses, teachers, students, enrollments, content, and institutional operations.",
    image: "/images/cinematic-signal/flash-stage.png",
    url: "https://flash.ao",
    progress: [
      { label: "Now", detail: "The operational core is active and supporting real training workflows." },
      { label: "Next", detail: "Current work is centered on reliability, clearer flows, and reporting." },
      { label: "Later", detail: "Roadmap details will be published as the next milestones firm up." },
    ],
  },
  {
    id: "ramos-glamour",
    index: "02",
    name: "Ramos Glamour",
    status: "In Development",
    description:
      "Digital infrastructure for a fashion business, focused on brand presence, campaign readiness, customer communication, and future online operations.",
    image: "/images/cinematic-signal/ramos-stage.png",
    url: "https://ramosglamour.com",
    progress: [
      { label: "Now", detail: "The brand and operating foundations are in active development." },
      { label: "Next", detail: "Current work connects customer touchpoints with campaign workflows." },
      { label: "Later", detail: "Launch milestones will be shared when the release plan is ready." },
    ],
  },
  {
    id: "argon",
    index: "03",
    name: "Argon",
    status: "Paused",
    description:
      "A university-focused academic operations platform designed to structure administrative workflows, academic data, and institutional processes.",
    image: "/images/cinematic-signal/argon-stage.png",
    url: "https://argon.vercel.app",
    progress: [
      { label: "Now", detail: "The concept and core architecture are retained while work is paused." },
      { label: "Next", detail: "Requirements will be reviewed again before development resumes." },
      { label: "Later", detail: "There is no public release date while the project remains paused." },
    ],
  },
];

export default function CinematicPortfolio() {
  const {
    activeProject,
    engaged,
    reducedMotion,
    resetPointer,
    setActiveProject,
    setPointerFromEvent,
    toggleEngaged,
    zoom,
    zoomByWheel,
    zoomIn,
    zoomOut,
  } = useSystemCore();

  const scrollToProject = useCallback(
    (index: number) => {
      const project = projectChapters[index];
      document.getElementById(`project-${project.id}`)?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
      setActiveProject(index);
    },
    [reducedMotion, setActiveProject],
  );

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleEngaged();
    }
    if (event.key === "+" || event.key === "=") zoomIn();
    if (event.key === "-") zoomOut();
  };

  const handleStageWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    zoomByWheel(event.deltaY);
  };

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Bartolomeu Hangalo</p>
            <h1 className={styles.heroTitle} id="hero-title">
              <span>Complex work</span>
              <span>deserves clear</span>
              <span>software.</span>
            </h1>
            <p className={styles.heroRole}>Software engineer building systems for real operations.</p>
            <p className={styles.heroDescription}>
              I design and build operational platforms that help institutions run their work with clarity—from
              training centers to fashion businesses and universities.
            </p>
            <div className={styles.heroActions}>
              <button className={styles.primaryButton} type="button" onClick={() => scrollToProject(0)}>
                See the projects
                <ArrowRight aria-hidden="true" size={20} weight="bold" />
              </button>
              <Link className={styles.secondaryButton} href="/contact">
                Talk about a system
                <ChatCircle aria-hidden="true" size={20} weight="regular" />
              </Link>
            </div>
          </div>

          <div
            aria-label="Interactive three-dimensional System Core: an architectural structure of modular planes, frames, and connectors. Move the pointer for a subtle tilt, click to inspect it, and use the mouse wheel or plus and minus keys to zoom."
            aria-pressed={engaged}
            className={styles.visualStage}
            onClick={toggleEngaged}
            onKeyDown={handleStageKeyDown}
            onPointerLeave={resetPointer}
            onPointerMove={setPointerFromEvent}
            onWheel={handleStageWheel}
            role="button"
            tabIndex={0}
          />

          <div className={styles.zoomControls} aria-label="3D zoom controls">
            <button
              type="button"
              onClick={zoomOut}
              aria-label="Zoom out"
            >
              <MagnifyingGlassMinus aria-hidden="true" size={20} />
            </button>
            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={zoomIn}
              aria-label="Zoom in"
            >
              <MagnifyingGlassPlus aria-hidden="true" size={20} />
            </button>
          </div>

          <button className={styles.scrollCue} type="button" onClick={() => scrollToProject(0)}>
            <span>Explore selected work</span>
            <ArrowDown aria-hidden="true" size={18} />
          </button>
        </section>

        <nav className={styles.projectNavigator} aria-label="Selected projects">
          {projectChapters.map((project, index) => (
            <button
              className={activeProject === index ? styles.projectNavigatorActive : undefined}
              key={project.id}
              onClick={() => scrollToProject(index)}
              type="button"
            >
              <span>{project.index}</span>
              {project.name}
            </button>
          ))}
        </nav>

        <div className={styles.projects} id="projects">
          {projectChapters.map((project, index) => (
            <section
              className={styles.projectSection}
              data-project-index={index}
              id={`project-${project.id}`}
              key={project.id}
            >
              <div className={styles.projectCopy}>
                <span className={styles.projectIndex}>{project.index}</span>
                <h2>{project.name}</h2>
                <p className={styles.projectStatus}>{project.status}</p>
                <p className={styles.projectDescription}>{project.description}</p>
                <a className={styles.projectLink} href={project.url} target="_blank" rel="noreferrer">
                  Visit project
                  <ArrowRight aria-hidden="true" size={18} weight="bold" />
                </a>
              </div>

              <a
                aria-label={`Open ${project.name} in a new tab`}
                className={styles.projectVisual}
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  alt={`Cinematic spatial interpretation of the ${project.name} project`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 900px) 100vw, 62vw"
                  src={project.image}
                />
                <span className={styles.projectVisualAction}>
                  Open {project.name}
                  <ArrowRight aria-hidden="true" size={18} weight="bold" />
                </span>
              </a>

              <ol className={styles.progressRail} aria-label={`${project.name} progress`}>
                {project.progress.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <section className={styles.closing}>
          <p>I build systems that hold real work.</p>
          <h2>Let&apos;s talk about yours.</h2>
          <Link href="/contact">
            Talk about a system
            <ChatCircle aria-hidden="true" size={24} />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
