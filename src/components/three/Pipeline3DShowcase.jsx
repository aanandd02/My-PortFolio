import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useThemeMode } from "@/context/ThemeContext";

class ShowcaseErrorBoundary extends Component {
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

const NODE_DEFS = [
  { pos: [-3.4, 0.15, 0], darkColor: "#fbbf24", lightColor: "#d97706", shape: "box", label: "S3 Ingest" },
  { pos: [-1.7, -0.32, 0.4], darkColor: "#38bdf8", lightColor: "#2563eb", shape: "octa", label: "SQS Queue" },
  { pos: [0, 0.28, -0.2], darkColor: "#22d3ee", lightColor: "#0891b2", shape: "box", label: "Lambda / FastAPI" },
  { pos: [1.7, -0.25, 0.35], darkColor: "#34d399", lightColor: "#059669", shape: "octa", label: "YugabyteDB" },
  { pos: [3.4, 0.15, 0], darkColor: "#a78bfa", lightColor: "#7c3aed", shape: "box", label: "Qdrant AI" },
];

function PipelineCluster({ isDark }) {
  const packet1Ref = useRef(null);
  const packet2Ref = useRef(null);
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(NODE_DEFS.map((n) => new THREE.Vector3(...n.pos))),
    []
  );
  const curvePoints = useMemo(() => curve.getPoints(80), [curve]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (packet1Ref.current) {
      packet1Ref.current.position.copy(curve.getPointAt((t * 0.22) % 1));
    }
    if (packet2Ref.current) {
      packet2Ref.current.position.copy(curve.getPointAt((t * 0.22 + 0.5) % 1));
    }
  });

  return (
    <group>
      <Line
        points={curvePoints}
        color={isDark ? "#38bdf8" : "#2563eb"}
        lineWidth={2}
        transparent
        opacity={isDark ? 0.65 : 0.55}
      />

      <mesh ref={packet1Ref}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color={isDark ? "#34d399" : "#059669"}
          emissive={isDark ? "#34d399" : "#059669"}
          emissiveIntensity={isDark ? 2 : 0.8}
        />
      </mesh>
      <mesh ref={packet2Ref}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial
          color={isDark ? "#fbbf24" : "#d97706"}
          emissive={isDark ? "#fbbf24" : "#d97706"}
          emissiveIntensity={isDark ? 2 : 0.8}
        />
      </mesh>

      {NODE_DEFS.map((node, idx) => {
        const color = isDark ? node.darkColor : node.lightColor;
        return (
          <Float key={idx} speed={1.7 + idx * 0.15} floatIntensity={0.3} rotationIntensity={0.25}>
            <group position={node.pos}>
              {node.shape === "box" ? (
                <RoundedBox args={[0.72, 0.72, 0.72]} radius={0.12} smoothness={4}>
                  <meshPhysicalMaterial
                    color={isDark ? "#0f172a" : "#e2e8f0"}
                    emissive={color}
                    emissiveIntensity={isDark ? 0.35 : 0.16}
                    roughness={0.2}
                    metalness={0.82}
                    clearcoat={0.8}
                  />
                </RoundedBox>
              ) : (
                <mesh>
                  <octahedronGeometry args={[0.48, 0]} />
                  <meshPhysicalMaterial
                    color={isDark ? "#0f172a" : "#e2e8f0"}
                    emissive={color}
                    emissiveIntensity={isDark ? 0.4 : 0.18}
                    roughness={0.2}
                    metalness={0.82}
                    clearcoat={0.8}
                  />
                </mesh>
              )}

              <mesh rotation={[Math.PI / 2.4, idx * 0.4, 0]}>
                <torusGeometry args={[0.64, 0.015, 12, 48]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={isDark ? 1.1 : 0.35}
                />
              </mesh>
            </group>
          </Float>
        );
      })}

      <Sparkles
        count={45}
        scale={[8.5, 2.4, 3]}
        size={1.6}
        speed={0.3}
        opacity={isDark ? 0.65 : 0.35}
        color={isDark ? "#38bdf8" : "#2563eb"}
      />
    </group>
  );
}

export default function Pipeline3DShowcase() {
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

  if (!canRenderWebGL) return null;

  return (
    <ShowcaseErrorBoundary fallback={null}>
      <div className="relative h-[160px] sm:h-[180px] w-full rounded-2xl overflow-hidden glass-panel mb-6">
        <div className="w-full h-full cursor-grab active:cursor-grabbing">
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.85, 6.8], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <hemisphereLight intensity={isDark ? 0.5 : 0.9} color="#ffffff" groundColor="#1e293b" />
            <directionalLight position={[3, 6, 5]} intensity={2.2} color="#ffffff" />
            <pointLight position={[0, 4, 4]} intensity={1.8} color={isDark ? "#22d3ee" : "#3b82f6"} />
            <pointLight position={[-4, -2, 3]} intensity={1.2} color="#f59e0b" />
            <pointLight position={[4, -2, 3]} intensity={1.2} color="#10b981" />
            <Suspense fallback={null}>
              <PipelineCluster isDark={isDark} />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.06}
                minPolarAngle={Math.PI / 3}
                maxPolarAngle={Math.PI / 1.7}
              />
            </Suspense>
          </Canvas>
        </div>

        {/* Stage Labels HUD */}
        <div className="pointer-events-none absolute top-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-white/85 dark:bg-[#050816]/80 border border-slate-200 dark:border-cyan-400/25 font-mono text-[10px] text-blue-700 dark:text-cyan-200 shadow-sm">
            3D PIPELINE TOPOLOGY • DRAG TO ROTATE
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/85 dark:bg-[#050816]/80 border border-emerald-500/25 font-mono text-[10px] text-emerald-700 dark:text-emerald-300 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            REALTIME DATA FLOW
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-2.5 inset-x-3.5 flex flex-wrap items-center justify-between gap-2">
          {NODE_DEFS.map((n, i) => (
            <span
              key={n.label}
              className="px-2 py-0.5 rounded bg-white/85 dark:bg-[#050816]/80 border border-slate-200 dark:border-slate-800 font-mono text-[10px] text-slate-700 dark:text-slate-300 shadow-sm"
            >
              0{i + 1}. {n.label}
            </span>
          ))}
        </div>
      </div>
    </ShowcaseErrorBoundary>
  );
}
