"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  createContext,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { SystemCoreMode } from "./SystemCoreCanvas";
import styles from "./system-core-layer.module.css";

const SystemCoreCanvas = dynamic(() => import("./SystemCoreCanvas"), {
  loading: () => <div className={styles.loadingCore} aria-hidden="true" />,
  ssr: false,
});

interface SystemCoreContextValue {
  activeProject: number;
  engaged: boolean;
  reducedMotion: boolean;
  setActiveProject: (index: number) => void;
  setPointerFromEvent: (event: ReactPointerEvent<HTMLElement>) => void;
  resetPointer: () => void;
  toggleEngaged: () => void;
  zoom: number;
  zoomByWheel: (deltaY: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
}

const SystemCoreContext = createContext<SystemCoreContextValue | null>(null);

function routeMode(pathname: string): SystemCoreMode {
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/contact")) return "contact";
  return "home";
}

function supportsStaticFallback() {
  const device = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  return (
    (device.hardwareConcurrency > 0 && device.hardwareConcurrency <= 2) ||
    (typeof device.deviceMemory === "number" && device.deviceMemory <= 2) ||
    device.connection?.saveData === true
  );
}

export function SystemCoreLayer({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const mode = routeMode(pathname);
  const frameRef = useRef<number | null>(null);
  const [activeProject, setActiveProject] = useState(0);
  const [capabilitiesReady, setCapabilitiesReady] = useState(false);
  const [compact, setCompact] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [staticFallback, setStaticFallback] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia("(max-width: 820px)");
    const updateCapabilities = () => {
      setReducedMotion(motionQuery.matches);
      setCompact(compactQuery.matches);
      setStaticFallback(supportsStaticFallback());
      setCapabilitiesReady(true);
    };

    window.requestAnimationFrame(updateCapabilities);
    motionQuery.addEventListener("change", updateCapabilities);
    compactQuery.addEventListener("change", updateCapabilities);
    return () => {
      motionQuery.removeEventListener("change", updateCapabilities);
      compactQuery.removeEventListener("change", updateCapabilities);
    };
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(window.scrollY / scrollable, 1));
      frameRef.current = null;
    };
    const onScroll = () => {
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, [pathname]);

  useEffect(() => {
    if (reducedMotion) return;
    let pointerFrame: number | null = null;
    const onPointerMove = (event: PointerEvent) => {
      if (pointerFrame !== null) return;
      pointerFrame = window.requestAnimationFrame(() => {
        setPointer({
          x: (event.clientX / window.innerWidth) * 2 - 1,
          y: -((event.clientY / window.innerHeight) * 2 - 1),
        });
        pointerFrame = null;
      });
    };
    const onPointerLeave = () => setPointer({ x: 0, y: 0 });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      if (pointerFrame !== null) window.cancelAnimationFrame(pointerFrame);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const selector = mode === "projects" ? "[data-system-core-project]" :
      mode === "home" ? "[data-project-index]" : null;
    if (!selector) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const attribute = mode === "projects" ? "data-system-core-project" : "data-project-index";
      const index = Number(visible.target.getAttribute(attribute));
      if (Number.isInteger(index)) setActiveProject(index);
    }, { rootMargin: "-24% 0px -34% 0px", threshold: [0.2, 0.45, 0.7] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [mode]);

  const setPointerFromEvent = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      y: -(((event.clientY - bounds.top) / bounds.height) * 2 - 1),
    });
  }, []);
  const resetPointer = useCallback(() => setPointer({ x: 0, y: 0 }), []);
  const toggleEngaged = useCallback(() => setEngaged((current) => !current), []);
  const zoomIn = useCallback(() => setZoom((current) => Math.min(1.28, current + 0.08)), []);
  const zoomOut = useCallback(() => setZoom((current) => Math.max(0.82, current - 0.08)), []);
  const zoomByWheel = useCallback((deltaY: number) => {
    setZoom((current) => Math.min(1.28, Math.max(0.82, current - deltaY * 0.0008)));
  }, []);

  const context = useMemo<SystemCoreContextValue>(() => ({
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
  }), [
    activeProject, engaged, reducedMotion, resetPointer, setPointerFromEvent,
    toggleEngaged, zoom, zoomByWheel, zoomIn, zoomOut,
  ]);

  const routeClass = {
    about: styles.canvasAbout,
    contact: styles.canvasContact,
    home: styles.canvasHome,
    projects: styles.canvasProjects,
  }[mode];

  return (
    <SystemCoreContext.Provider value={context}>
      <div className={styles.shell}>
        <div
          aria-hidden="true"
          className={[styles.canvasLayer, routeClass].join(" ")}
          data-system-core-mode={mode}
          data-system-core-render={staticFallback ? "static" : "webgl"}
        >
          {!capabilitiesReady ? (
            <div className={styles.loadingCore} />
          ) : staticFallback ? (
            <Image
              alt=""
              className={styles.staticCore}
              height={compact ? 844 : 1024}
              priority={mode === "home"}
              src={"/images/system-core/system-core-" + mode + (compact ? "-mobile" : "") + ".png"}
              width={compact ? 390 : 1440}
            />
          ) : (
            <SystemCoreCanvas
              activeProject={activeProject}
              compact={compact}
              engaged={engaged}
              mode={mode}
              pointer={pointer}
              reducedMotion={reducedMotion}
              scrollProgress={scrollProgress}
              zoom={zoom}
            />
          )}
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </SystemCoreContext.Provider>
  );
}

export function useSystemCore() {
  const context = useContext(SystemCoreContext);
  if (!context) throw new Error("useSystemCore must be used inside SystemCoreLayer");
  return context;
}
