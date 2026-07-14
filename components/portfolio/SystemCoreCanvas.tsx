"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type SystemCoreMode = "home" | "projects" | "about" | "contact";

export interface SystemCoreCanvasProps {
  activeProject: number;
  compact: boolean;
  engaged: boolean;
  mode: SystemCoreMode;
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  scrollProgress: number;
  zoom: number;
}

type MaterialKind = "graphite" | "glass" | "ivory" | "lime" | "copper";
type ModuleKind = "box" | "frame" | "path";

interface CoreModule {
  homePosition: [number, number, number];
  homeRotation: [number, number, number];
  id: string;
  kind: ModuleKind;
  material: MaterialKind;
  size: [number, number, number];
}

interface TransformTarget {
  opacity: number;
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: number;
}

const MODULES: CoreModule[] = [
  { id: "b-spine", kind: "box", material: "graphite", size: [0.34, 5.1, 0.42], homePosition: [-1.68, 0, 0], homeRotation: [0, 0, 0] },
  { id: "b-cap", kind: "box", material: "ivory", size: [2.42, 0.3, 0.82], homePosition: [-0.62, 2.18, 0.05], homeRotation: [0, 0, -0.02] },
  { id: "b-waist", kind: "box", material: "graphite", size: [2.05, 0.28, 0.7], homePosition: [-0.77, 0.18, 0.12], homeRotation: [0, 0, 0.035] },
  { id: "b-base", kind: "box", material: "ivory", size: [2.4, 0.3, 0.76], homePosition: [-0.61, -2.18, -0.02], homeRotation: [0, 0, 0.02] },
  { id: "b-upper-plane", kind: "box", material: "glass", size: [1.5, 1.48, 0.2], homePosition: [-0.5, 1.18, 0.32], homeRotation: [0, -0.08, 0] },
  { id: "b-lower-plane", kind: "box", material: "glass", size: [1.42, 1.52, 0.2], homePosition: [-0.53, -1.08, 0.3], homeRotation: [0, 0.08, 0] },
  { id: "h-left", kind: "box", material: "graphite", size: [0.32, 4.72, 0.4], homePosition: [0.82, 0, -0.08], homeRotation: [0, 0, 0] },
  { id: "h-right", kind: "box", material: "graphite", size: [0.32, 4.72, 0.4], homePosition: [2.42, 0, -0.2], homeRotation: [0, 0, 0] },
  { id: "active-route", kind: "path", material: "lime", size: [1.72, 0.14, 0.16], homePosition: [1.62, 0.03, 0.25], homeRotation: [0, 0, 0] },
  { id: "copper-link", kind: "box", material: "copper", size: [1.62, 0.13, 0.14], homePosition: [1.62, 1.62, 0.02], homeRotation: [0, 0.03, -0.02] },
  { id: "b-frame", kind: "frame", material: "ivory", size: [2.9, 5.56, 0.16], homePosition: [-0.45, 0, -0.34], homeRotation: [0.04, -0.07, 0.015] },
  { id: "h-frame", kind: "frame", material: "copper", size: [2.18, 5.24, 0.14], homePosition: [1.62, 0, -0.48], homeRotation: [-0.03, 0.08, -0.012] },
];

const SCATTER: Array<[number, number, number, number, number, number]> = [
  [-0.62, 0.38, 0.72, 0.08, -0.16, 0.04],
  [0.22, 0.68, -0.42, -0.12, 0.08, -0.08],
  [-0.48, -0.18, 0.68, 0.1, -0.1, 0.12],
  [0.4, -0.58, -0.54, -0.06, 0.14, -0.08],
  [-0.28, 0.44, 0.84, 0.08, 0.12, -0.06],
  [0.46, -0.32, 0.6, -0.08, -0.1, 0.08],
  [-0.18, 0.62, -0.7, 0.1, 0.08, 0.04],
  [0.48, -0.45, 0.52, -0.12, -0.06, -0.05],
  [0.32, 0.28, 0.9, 0.06, 0.12, 0.08],
  [-0.36, 0.54, -0.42, -0.08, 0.08, -0.08],
  [-0.3, -0.4, -0.6, 0.08, -0.12, 0.05],
  [0.42, 0.36, 0.54, -0.06, 0.1, -0.06],
];

const HIDDEN_ON_MOBILE = new Set([4, 5, 9, 11]);

function ModuleMaterial({ kind, opacity }: { kind: MaterialKind; opacity: number }) {
  if (kind === "glass") {
    return (
      <meshPhysicalMaterial color="#181923" metalness={0.08} opacity={opacity * 0.62}
        roughness={0.34} thickness={0.7} transparent transmission={0.22} />
    );
  }
  const material = {
    graphite: { color: "#25252a", metalness: 0.14, roughness: 0.76 },
    ivory: { color: "#e8dfc9", metalness: 0.02, roughness: 0.82 },
    lime: { color: "#c8e315", metalness: 0.04, roughness: 0.58 },
    copper: { color: "#9e633f", metalness: 0.32, roughness: 0.68 },
  }[kind];
  return (
    <meshStandardMaterial color={material.color} emissive={kind === "lime" ? "#526000" : "#000000"}
      emissiveIntensity={kind === "lime" ? 0.32 : 0} metalness={material.metalness}
      opacity={opacity} roughness={material.roughness} transparent={opacity < 1} />
  );
}

function RectangularFrame({ material, opacity, size }: {
  material: MaterialKind; opacity: number; size: [number, number, number];
}) {
  const [width, height, depth] = size;
  const edge = 0.09;
  return (
    <>
      {[[0, height / 2, 0, width, edge, depth], [0, -height / 2, 0, width, edge, depth],
        [-width / 2, 0, 0, edge, height, depth], [width / 2, 0, 0, edge, height, depth]].map((part, index) => (
        <mesh castShadow key={index} position={[part[0], part[1], part[2]]}>
          <boxGeometry args={[part[3], part[4], part[5]]} />
          <ModuleMaterial kind={material} opacity={opacity} />
        </mesh>
      ))}
    </>
  );
}

function ActivePath({ opacity, size }: { opacity: number; size: [number, number, number] }) {
  return (
    <>
      <mesh castShadow position={[-size[0] * 0.22, 0, 0]}>
        <boxGeometry args={[size[0] * 0.56, size[1], size[2]]} />
        <ModuleMaterial kind="lime" opacity={opacity} />
      </mesh>
      <mesh castShadow position={[size[0] * 0.25, size[1] * 2.25, 0]}>
        <boxGeometry args={[size[0] * 0.5, size[1], size[2]]} />
        <ModuleMaterial kind="lime" opacity={opacity} />
      </mesh>
      <mesh castShadow position={[0.02, size[1] * 1.12, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[size[1] * 2.25, size[1], size[2]]} />
        <ModuleMaterial kind="lime" opacity={opacity} />
      </mesh>
    </>
  );
}

function getTarget(module: CoreModule, index: number, mode: SystemCoreMode,
  activeProject: number, compact: boolean): TransformTarget {
  const [x, y, z] = module.homePosition;
  const [rx, ry, rz] = module.homeRotation;
  const mobile = compact && HIDDEN_ON_MOBILE.has(index) ? 0.001 : 1;
  if (mode === "projects") {
    const cluster = index === 8 ? activeProject : index % 3;
    const slot = Math.floor(index / 3);
    const offset: Array<[number, number, number]> = [
      [-0.42, 0.84, 0], [0.38, 0.22, 0.24], [-0.3, -0.48, -0.12], [0.25, -1.02, 0.12],
    ];
    return {
      opacity: cluster === activeProject ? 1 : 0.5,
      position: new THREE.Vector3((compact ? [-1.62, 0, 1.62] : [-2.85, 0, 2.85])[cluster] + offset[slot][0],
        offset[slot][1], offset[slot][2] + (cluster === activeProject ? 0.82 : -0.26)),
      rotation: new THREE.Euler(rx + slot * 0.025, ry + (cluster - 1) * 0.08, rz),
      scale: mobile * (cluster === activeProject ? 0.84 : 0.68),
    };
  }
  if (mode === "about") {
    const direction = new THREE.Vector3(x, y, z || (index % 2 ? 1 : -1)).normalize();
    return {
      opacity: module.material === "lime" ? 0.58 : 0.34,
      position: new THREE.Vector3(x, y, z).addScaledVector(direction, 0.34 + (index % 4) * 0.14),
      rotation: new THREE.Euler(rx + direction.y * 0.035, ry + direction.x * 0.045, rz),
      scale: mobile * 0.9,
    };
  }
  if (mode === "contact") {
    const visible = index === 6 || index === 8 || index === 9 || index === 11;
    const positions: Record<number, [number, number, number]> = {
      6: [0.2, 0, 0], 8: [1.26, 0, 0.18], 9: [2.2, 0, -0.04], 11: [1.15, 0, -0.38],
    };
    return {
      opacity: visible ? (index === 8 ? 1 : 0.68) : 0,
      position: new THREE.Vector3(...(positions[index] ?? [1.1, 0, 0])),
      rotation: new THREE.Euler(0, index === 11 ? 0.12 : 0, index === 11 ? Math.PI / 2 : 0),
      scale: visible ? mobile * (index === 11 ? 0.34 : 0.74) : 0.001,
    };
  }
  return { opacity: 1, position: new THREE.Vector3(x, y, z),
    rotation: new THREE.Euler(rx, ry, rz), scale: mobile };
}

function SystemCore({ activeProject, compact, engaged, mode, pointer,
  reducedMotion, scrollProgress }: Omit<SystemCoreCanvasProps, "zoom">) {
  const rootRef = useRef<THREE.Group>(null);
  const moduleRefs = useRef<Array<THREE.Group | null>>([]);
  const opacityRefs = useRef<number[]>(MODULES.map(() => 1));
  const initialModeRef = useRef(mode);
  const initialReducedMotionRef = useRef(reducedMotion);
  const targets = useMemo(() => MODULES.map((module, index) =>
    getTarget(module, index, mode, activeProject, compact)), [activeProject, compact, mode]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.position.set(compact ? 0 : 2.42, compact ? -1.15 : 0.05, 0);
    root.rotation.set(-0.08, -0.38, -0.045);
    root.scale.setScalar(compact ? 0.67 : 0.92);
    moduleRefs.current.forEach((part, index) => {
      if (!part) return;
      const coreModule = MODULES[index];
      const scatter = initialModeRef.current === "home" && !initialReducedMotionRef.current
        ? SCATTER[index] : [0, 0, 0, 0, 0, 0];
      part.position.set(coreModule.homePosition[0] + scatter[0], coreModule.homePosition[1] + scatter[1],
        coreModule.homePosition[2] + scatter[2]);
      part.rotation.set(coreModule.homeRotation[0] + scatter[3], coreModule.homeRotation[1] + scatter[4],
        coreModule.homeRotation[2] + scatter[5]);
    });
  }, [compact]);

  useFrame((_, delta) => {
    const root = rootRef.current;
    if (!root) return;
    const ease = reducedMotion ? 1 : 1 - Math.exp(-delta * 4.9);
    const rootX = compact
      ? mode === "home" ? 1.32 : mode === "about" ? 1.08 : mode === "contact" ? 0.45 : 0
      : mode === "home" ? 2.42 : mode === "contact" ? 2.7 : 2.38;
    const rootY = compact
      ? -1.18
      : mode === "home" ? 0.05 : mode === "projects" ? 0.72 : mode === "about" ? 0.62 : 0.9;
    const rootScale = compact ? 0.67 : mode === "projects" ? 0.82 : mode === "contact" ? 0.94 : 0.92;
    const pointerStrength = reducedMotion ? 0 : mode === "about" ? 0.035 : 0.075;
    root.position.x = THREE.MathUtils.lerp(root.position.x, rootX, ease);
    root.position.y = THREE.MathUtils.lerp(root.position.y,
      rootY - scrollProgress * (compact ? 0.16 : 0.28), ease);
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, -0.08 + pointer.y * pointerStrength, ease);
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y,
      -0.38 + pointer.x * pointerStrength + scrollProgress * 0.09 + (engaged ? 0.09 : 0), ease);
    root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, -0.045 + (engaged ? -0.018 : 0), ease);
    root.scale.setScalar(THREE.MathUtils.lerp(root.scale.x, rootScale * (engaged ? 1.025 : 1), ease));

    moduleRefs.current.forEach((part, index) => {
      if (!part) return;
      const target = targets[index];
      part.position.lerp(target.position, ease);
      part.rotation.x = THREE.MathUtils.lerp(part.rotation.x, target.rotation.x, ease);
      part.rotation.y = THREE.MathUtils.lerp(part.rotation.y, target.rotation.y, ease);
      part.rotation.z = THREE.MathUtils.lerp(part.rotation.z, target.rotation.z, ease);
      part.scale.setScalar(THREE.MathUtils.lerp(part.scale.x, target.scale, ease));
      opacityRefs.current[index] = THREE.MathUtils.lerp(opacityRefs.current[index], target.opacity, ease);
      part.traverse((child) => {
        if (!(child instanceof THREE.Mesh) || !(child.material instanceof THREE.Material)) return;
        child.material.opacity = opacityRefs.current[index] * (MODULES[index].material === "glass" ? 0.62 : 1);
        child.material.transparent = child.material.opacity < 0.999;
      });
    });
  });

  return (
    <group ref={rootRef}>
      {MODULES.map((module, index) => (
          <group key={module.id} ref={(node) => { moduleRefs.current[index] = node; }}>
            {module.kind === "frame" ? (
              <RectangularFrame material={module.material} opacity={1} size={module.size} />
            ) : module.kind === "path" ? (
              <ActivePath opacity={1} size={module.size} />
            ) : (
              <mesh castShadow receiveShadow>
                <boxGeometry args={module.size} />
                <ModuleMaterial kind={module.material} opacity={1} />
              </mesh>
            )}
          </group>
      ))}
    </group>
  );
}

function CameraRig({ pointer, reducedMotion, zoom }:
  Pick<SystemCoreCanvasProps, "pointer" | "reducedMotion" | "zoom">) {
  useFrame(({ camera }, delta) => {
    const ease = reducedMotion ? 1 : 1 - Math.exp(-delta * 4.6);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, reducedMotion ? 0 : pointer.x * 0.12, ease);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, reducedMotion ? 0 : pointer.y * 0.08, ease);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 13.6 / zoom, ease);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function SystemCoreCanvas(props: SystemCoreCanvasProps) {
  return (
    <Canvas camera={{ far: 100, fov: props.compact ? 42 : 36, near: 0.1, position: [0, 0, 13.6] }}
      dpr={props.compact ? 1 : [1, 1.55]} frameloop={props.reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: !props.compact, powerPreference: "high-performance",
        preserveDrawingBuffer: true }} shadows={!props.compact}>
      <ambientLight color="#7e7883" intensity={0.85} />
      <hemisphereLight color="#f1e8d1" groundColor="#0b0914" intensity={1.55} />
      <directionalLight castShadow={!props.compact} color="#fff0d4" intensity={4.2} position={[-4, 7, 8]} />
      <directionalLight color="#9e633f" intensity={1.5} position={[6, -2, 5]} />
      <pointLight color="#c8e315" intensity={7} position={[2.4, 0.2, 4]} />
      <SystemCore {...props} />
      <CameraRig pointer={props.pointer} reducedMotion={props.reducedMotion} zoom={props.zoom} />
    </Canvas>
  );
}
