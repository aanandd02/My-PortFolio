import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
  Stars,
} from "@react-three/drei";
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
    <Environment resolution={256} frames={1}>
      <Lightformer
        form="ring"
        intensity={isDark ? 3.5 : 4.2}
        color={isDark ? "#38bdf8" : "#ffffff"}
        scale={10}
        position={[0, 5, 5]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 2.8 : 3.5}
        color={isDark ? "#34d399" : "#93c5fd"}
        scale={[10, 4, 1]}
        position={[-6, 2, 4]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 2.4 : 3.2}
        color={isDark ? "#fbbf24" : "#67e8f9"}
        scale={[10, 4, 1]}
        position={[6, -2, 4]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="circle"
        intensity={isDark ? 2.0 : 3.8}
        color="#ffffff"
        scale={8}
        position={[0, -6, 2]}
        target={[0, 0, 0]}
      />
    </Environment>
  );
}

function DataReactorCore({ isDark }) {
  const coreRef = useRef(null);
  const outerShellRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const clusterRef = useRef(null);

  const satellites = useMemo(() => {
    const count = 10;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.98 + (i % 2) * 0.22;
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
        size: i % 2 === 0 ? 0.11 : 0.095,
      };
    });
  }, [isDark]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.16;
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
    if (clusterRef.current) clusterRef.current.rotation.y += delta * 0.3;
  });

  const primaryColor = isDark ? "#38bdf8" : "#2563eb";
  const secondaryColor = isDark ? "#34d399" : "#0d9488";
  const accentColor = isDark ? "#fbbf24" : "#f59e0b";

  return (
    <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.35}>
      <group scale={1.06}>
        {/* Iridescent Studio-Lit Core TorusKnot */}
        <mesh ref={coreRef}>
          <torusKnotGeometry args={[0.64, 0.21, 180, 32]} />
          <meshPhysicalMaterial
            color={isDark ? "#0ea5e9" : "#3b82f6"}
            emissive={isDark ? "#0284c7" : "#2563eb"}
            emissiveIntensity={isDark ? 0.28 : 0.18}
            metalness={0.78}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.85}
            iridescenceIOR={1.35}
            envMapIntensity={isDark ? 1.5 : 1.8}
          />
        </mesh>

        {/* Geodesic Wireframe Lattice */}
        <mesh ref={outerShellRef}>
          <icosahedronGeometry args={[1.36, 1]} />
          <meshStandardMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={isDark ? 0.4 : 0.25}
            wireframe
            transparent
            opacity={isDark ? 0.35 : 0.32}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.78, 0.02, 16, 120]} />
          <meshStandardMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={isDark ? 0.9 : 0.45}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.6, 0]}>
          <torusGeometry args={[1.95, 0.015, 16, 120]} />
          <meshStandardMaterial
            color={secondaryColor}
            emissive={secondaryColor}
            emissiveIntensity={isDark ? 0.85 : 0.45}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {/* Orbital Ring 3 */}
        <mesh ref={ring3Ref} rotation={[0.4, -0.7, Math.PI / 5]}>
          <torusGeometry args={[1.54, 0.012, 16, 96]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isDark ? 0.8 : 0.4}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {/* Orbiting 3D Data Nodes */}
        <group ref={clusterRef}>
          {satellites.map((sat, idx) => (
            <mesh key={idx} position={sat.pos} rotation={[idx, idx * 0.5, 0]}>
              {sat.isCube ? (
                <boxGeometry args={[sat.size, sat.size, sat.size]} />
              ) : (
                <octahedronGeometry args={[sat.size, 0]} />
              )}
              <meshPhysicalMaterial
                color={sat.color}
                emissive={sat.color}
                emissiveIntensity={isDark ? 0.75 : 0.35}
                metalness={0.65}
                roughness={0.18}
                clearcoat={0.9}
              />
            </mesh>
          ))}
        </group>

        <Sparkles
          count={65}
          scale={5.0}
          size={isDark ? 2.1 : 1.6}
          speed={0.35}
          opacity={isDark ? 0.7 : 0.45}
          color={primaryColor}
        />
      </group>
    </Float>
  );
}

function FallbackOrb() {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div className="w-48 h-48 rounded-full border border-blue-500/30 dark:border-cyan-400/30 bg-gradient-to-br from-blue-500/15 via-emerald-500/10 to-transparent animate-pulse" />
      <div className="absolute w-32 h-32 rounded-full border border-emerald-500/40 animate-spin [animation-duration:16s]" />
    </div>
  );
}

export default function HeroPipeline3D() {
  const { isDark } = useThemeMode();
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);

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

  if (!canRenderWebGL) return <FallbackOrb />;

  return (
    <WebGLErrorBoundary fallback={<FallbackOrb />}>
      <div className="w-full h-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.25, 5.0], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={isDark ? 0.35 : 0.65} />
          <directionalLight position={[4, 6, 5]} intensity={isDark ? 2.2 : 2.8} color="#ffffff" />
          <pointLight position={[5, 4, 4]} intensity={2.0} color={isDark ? "#22d3ee" : "#3b82f6"} />
          <pointLight position={[-5, -4, 3]} intensity={1.6} color={isDark ? "#34d399" : "#10b981"} />

          <Suspense fallback={null}>
            <StudioEnvironment isDark={isDark} />
            {isDark && (
              <Stars radius={28} depth={16} count={320} factor={2.1} saturation={0.3} fade speed={0.5} />
            )}
            <DataReactorCore isDark={isDark} />
            <ContactShadows
              position={[0, -2.0, 0]}
              opacity={isDark ? 0.35 : 0.22}
              scale={8}
              blur={2.4}
              far={4}
              color={isDark ? "#020617" : "#1e3a8a"}
            />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.05}
              autoRotate
              autoRotateSpeed={1.15}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
