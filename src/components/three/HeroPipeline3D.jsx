import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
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
      const radius = 2.02 + (i % 2) * 0.24;
      return {
        pos: [
          Math.cos(angle) * radius,
          Math.sin(angle * 2) * 0.5,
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
              : "#059669"
            : isDark
            ? "#fbbf24"
            : "#d97706",
        isCube: i % 2 === 0,
        size: i % 2 === 0 ? 0.11 : 0.09,
      };
    });
  }, [isDark]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.rotation.x = Math.sin(t * 0.45) * 0.18;
    }
    if (outerShellRef.current) {
      outerShellRef.current.rotation.y -= delta * 0.15;
      outerShellRef.current.rotation.z += delta * 0.08;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.3;
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.36;
      ring2Ref.current.rotation.y += delta * 0.14;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.22;
      ring3Ref.current.rotation.y -= delta * 0.2;
    }
    if (clusterRef.current) clusterRef.current.rotation.y += delta * 0.28;
  });

  const primaryColor = isDark ? "#38bdf8" : "#2563eb";
  const secondaryColor = isDark ? "#34d399" : "#0d9488";
  const accentColor = isDark ? "#fbbf24" : "#d97706";

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
      <group scale={1.02}>
        {/* Studio-lit Metallic Core TorusKnot */}
        <mesh ref={coreRef}>
          <torusKnotGeometry args={[0.64, 0.2, 160, 28]} />
          <meshPhysicalMaterial
            color={isDark ? "#0284c7" : "#1d4ed8"}
            emissive={isDark ? "#0369a1" : "#1e40af"}
            emissiveIntensity={isDark ? 0.24 : 0.12}
            metalness={0.88}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Geodesic Wireframe Lattice */}
        <mesh ref={outerShellRef}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshStandardMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={isDark ? 0.35 : 0.15}
            wireframe
            transparent
            opacity={isDark ? 0.32 : 0.28}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.82, 0.018, 16, 110]} />
          <meshStandardMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={isDark ? 0.9 : 0.35}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.6, 0]}>
          <torusGeometry args={[1.98, 0.014, 16, 110]} />
          <meshStandardMaterial
            color={secondaryColor}
            emissive={secondaryColor}
            emissiveIntensity={isDark ? 0.85 : 0.35}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Orbital Ring 3 */}
        <mesh ref={ring3Ref} rotation={[0.4, -0.7, Math.PI / 5]}>
          <torusGeometry args={[1.56, 0.011, 16, 96]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isDark ? 0.8 : 0.3}
            metalness={0.85}
            roughness={0.2}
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
              <meshStandardMaterial
                color={sat.color}
                emissive={sat.color}
                emissiveIntensity={isDark ? 0.9 : 0.3}
                metalness={0.75}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>

        <Sparkles
          count={70}
          scale={5.2}
          size={isDark ? 2.1 : 1.7}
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
          camera={{ position: [0, 0.3, 5.1], fov: 43 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <hemisphereLight
            intensity={isDark ? 0.55 : 0.9}
            color={isDark ? "#93c5fd" : "#ffffff"}
            groundColor={isDark ? "#0f172a" : "#cbd5e1"}
          />
          <directionalLight
            position={[4, 6, 5]}
            intensity={isDark ? 2.6 : 3.0}
            color="#ffffff"
          />
          <pointLight position={[5, 4, 4]} intensity={2.2} color={isDark ? "#22d3ee" : "#3b82f6"} />
          <pointLight position={[-5, -4, 3]} intensity={1.8} color={isDark ? "#34d399" : "#10b981"} />
          <pointLight position={[0, -5, -4]} intensity={1.2} color="#f59e0b" />

          <Suspense fallback={null}>
            {isDark && (
              <Stars radius={28} depth={16} count={360} factor={2.2} saturation={0.3} fade speed={0.6} />
            )}
            <DataReactorCore isDark={isDark} />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.05}
              autoRotate
              autoRotateSpeed={1.05}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
