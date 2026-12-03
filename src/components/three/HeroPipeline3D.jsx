import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  OrbitControls,
  Sparkles,
  Stars,
} from "@react-three/drei";
import * as THREE from "three";
import { useThemeMode } from "@/context/ThemeContext";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function StudioEnvironment({ isDark }) {
  return (
    <Environment resolution={128} frames={1}>
      <Lightformer
        form="ring"
        intensity={isDark ? 3.8 : 4.4}
        color={isDark ? "#38bdf8" : "#ffffff"}
        scale={10}
        position={[0, 5, 5]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 2.8 : 3.6}
        color={isDark ? "#34d399" : "#93c5fd"}
        scale={[10, 4, 1]}
        position={[-6, 2, 4]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 2.6 : 3.4}
        color={isDark ? "#fbbf24" : "#67e8f9"}
        scale={[10, 4, 1]}
        position={[6, -2, 4]}
        target={[0, 0, 0]}
      />
    </Environment>
  );
}

function ScrollCameraRig({ enabled }) {
  const { camera } = useThree();
  const scrollTarget = useRef(0);

  useEffect(() => {
    if (!enabled) return undefined;
    const onScroll = () => {
      const vh = window.innerHeight || 800;
      scrollTarget.current = Math.min(Math.max(window.scrollY / vh, 0), 1.2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);

  useFrame(() => {
    if (!enabled) return;
    const s = scrollTarget.current;
    const targetZ = 5.0 + s * 1.25;
    const targetY = 0.25 + s * 0.45;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06);
  });

  return null;
}

function DataReactorCore({ isDark, isMobile }) {
  const coreRef = useRef(null);
  const glassRef = useRef(null);
  const outerShellRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const clusterRef = useRef(null);
  const [hoveredSat, setHoveredSat] = useState(null);

  const satellites = useMemo(() => {
    const count = isMobile ? 6 : 10;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.02 + (i % 2) * 0.22;
      return {
        pos: [
          Math.cos(angle) * radius,
          Math.sin(angle * 2) * 0.45,
          Math.sin(angle) * radius,
        ],
        color:
          i % 3 === 0
            ? isDark
              ? "#38bdf8"
              : "#2563eb"
            : i % 3 === 1
            ? isDark
              ? "#34d399"
              : "#0d9488"
            : isDark
            ? "#fbbf24"
            : "#f59e0b",
        isCube: i % 2 === 0,
        size: i % 2 === 0 ? 0.115 : 0.095,
      };
    });
  }, [isDark, isMobile]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.32;
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.18;
    }
    if (glassRef.current) {
      glassRef.current.rotation.y -= delta * 0.18;
      glassRef.current.rotation.x += delta * 0.1;
    }
    if (outerShellRef.current) {
      outerShellRef.current.rotation.y -= delta * 0.16;
      outerShellRef.current.rotation.z += delta * 0.08;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.32;
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.38;
      ring2Ref.current.rotation.y += delta * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.24;
      ring3Ref.current.rotation.y -= delta * 0.22;
    }
    if (clusterRef.current) clusterRef.current.rotation.y += delta * 0.28;
  });

  const primaryColor = isDark ? "#38bdf8" : "#2563eb";
  const secondaryColor = isDark ? "#34d399" : "#0d9488";
  const accentColor = isDark ? "#fbbf24" : "#f59e0b";

  return (
    <Float speed={isMobile ? 1.1 : 1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group scale={1.06}>
        {/* Inner Glowing Metallic TorusKnot */}
        <mesh ref={coreRef}>
          <torusKnotGeometry args={[0.56, 0.18, isMobile ? 96 : 160, isMobile ? 18 : 28]} />
          <meshPhysicalMaterial
            color={isDark ? "#0ea5e9" : "#2563eb"}
            emissive={isDark ? "#0284c7" : "#1d4ed8"}
            emissiveIntensity={isDark ? 0.42 : 0.26}
            metalness={0.82}
            roughness={0.12}
            clearcoat={1}
            iridescence={isMobile ? 0 : 0.9}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Refractive 3D Glass Shell (single-pass glass on mobile for smooth 60fps, full transmission on desktop) */}
        <mesh ref={glassRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          {isMobile ? (
            <meshPhysicalMaterial
              color={isDark ? "#7dd3fc" : "#bfdbfe"}
              transparent
              opacity={0.22}
              roughness={0.08}
              metalness={0.15}
              clearcoat={1}
            />
          ) : (
            <MeshTransmissionMaterial
              samples={4}
              resolution={192}
              transmission={0.92}
              thickness={0.42}
              roughness={0.07}
              ior={1.35}
              chromaticAberration={0.05}
              distortion={0.14}
              distortionScale={0.22}
              temporalDistortion={0.1}
              color={isDark ? "#e0f2fe" : "#eff6ff"}
            />
          )}
        </mesh>

        {/* Geodesic Wireframe Lattice */}
        <mesh ref={outerShellRef}>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshStandardMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={isDark ? 0.4 : 0.25}
            wireframe
            transparent
            opacity={isDark ? 0.34 : 0.3}
          />
        </mesh>

        {/* Orbital Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.8, 0.02, 12, isMobile ? 64 : 110]} />
          <meshStandardMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={isDark ? 0.9 : 0.45}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.6, 0]}>
          <torusGeometry args={[1.96, 0.015, 12, isMobile ? 64 : 110]} />
          <meshStandardMaterial
            color={secondaryColor}
            emissive={secondaryColor}
            emissiveIntensity={isDark ? 0.85 : 0.45}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0.4, -0.7, Math.PI / 5]}>
          <torusGeometry args={[1.56, 0.012, 12, isMobile ? 56 : 90]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isDark ? 0.8 : 0.4}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {/* Orbiting Interactive 3D Data Nodes */}
        <group ref={clusterRef}>
          {satellites.map((sat, idx) => {
            const isHovered = hoveredSat === idx;
            return (
              <mesh
                key={idx}
                position={sat.pos}
                rotation={[idx, idx * 0.5, 0]}
                scale={isHovered ? 1.5 : 1}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredSat(idx);
                }}
                onPointerOut={() => setHoveredSat(null)}
              >
                {sat.isCube ? (
                  <boxGeometry args={[sat.size, sat.size, sat.size]} />
                ) : (
                  <octahedronGeometry args={[sat.size, 0]} />
                )}
                <meshPhysicalMaterial
                  color={sat.color}
                  emissive={sat.color}
                  emissiveIntensity={isHovered ? 1.6 : isDark ? 0.75 : 0.35}
                  metalness={0.65}
                  roughness={0.18}
                />
              </mesh>
            );
          })}
        </group>

        <Sparkles
          count={isMobile ? 22 : 55}
          scale={5.0}
          size={isDark ? 2.0 : 1.5}
          speed={0.3}
          opacity={isDark ? 0.65 : 0.4}
          color={primaryColor}
        />
      </group>
    </Float>
  );
}

function FallbackOrb() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div className="w-44 h-44 rounded-full border border-blue-500/30 dark:border-cyan-400/30 bg-gradient-to-br from-blue-500/15 via-emerald-500/10 to-transparent animate-pulse" />
      <div className="absolute w-28 h-28 rounded-full border border-emerald-500/40 animate-spin [animation-duration:16s]" />
    </div>
  );
}

export default function HeroPipeline3D() {
  const { isDark } = useThemeMode();
  const containerRef = useRef(null);
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px), (pointer: coarse)").matches
      : false
  );
  const [inView, setInView] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setCanRenderWebGL(false);
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isMobile) return undefined;
    let timer = 0;
    const onScroll = () => {
      setIsScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIsScrolling(false), 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [isMobile]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!canRenderWebGL) return <FallbackOrb />;

  return (
    <WebGLErrorBoundary fallback={<FallbackOrb />}>
      <div
        ref={containerRef}
        className={`w-full h-full ${
          isMobile ? "pointer-events-none touch-pan-y" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        <Canvas
          frameloop={inView && !(isMobile && isScrolling) ? "always" : "never"}
          dpr={isMobile ? 1 : [1, 1.5]}
          camera={{ position: [0, 0.25, 5.0], fov: 42 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={isDark ? 0.55 : 0.85} />
          <directionalLight position={[4, 6, 5]} intensity={isDark ? 2.3 : 2.9} color="#ffffff" />
          <pointLight position={[5, 4, 4]} intensity={2.0} color={isDark ? "#22d3ee" : "#3b82f6"} />
          <pointLight position={[-5, -4, 3]} intensity={1.6} color={isDark ? "#34d399" : "#10b981"} />

          <Suspense fallback={null}>
            {isMobile ? (
              <hemisphereLight
                args={[isDark ? "#38bdf8" : "#93c5fd", isDark ? "#0f172a" : "#e2e8f0", 1.15]}
              />
            ) : (
              <StudioEnvironment isDark={isDark} />
            )}
            <ScrollCameraRig enabled={!isMobile} />
            {isDark && !isMobile && (
              <Stars radius={28} depth={16} count={240} factor={2.1} saturation={0.3} fade speed={0.5} />
            )}
            <DataReactorCore isDark={isDark} isMobile={isMobile} />
            {!isMobile && (
              <ContactShadows
                frames={1}
                position={[0, -2.0, 0]}
                opacity={isDark ? 0.3 : 0.2}
                scale={8}
                blur={2.2}
                far={4}
                color={isDark ? "#020617" : "#1e3a8a"}
              />
            )}
            {!isMobile && (
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.05}
                autoRotate
                autoRotateSpeed={1.05}
              />
            )}
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
