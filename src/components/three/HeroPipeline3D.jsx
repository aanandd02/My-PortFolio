import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  RoundedBox,
  Sparkles,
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
    <Environment resolution={64} frames={1}>
      <Lightformer
        form="ring"
        intensity={isDark ? 2.8 : 3.6}
        color={isDark ? "#38bdf8" : "#ffffff"}
        scale={10}
        position={[0, 5, 5]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 2.2 : 2.8}
        color={isDark ? "#34d399" : "#bfdbfe"}
        scale={[10, 4, 1]}
        position={[-6, 2, 4]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 2.0 : 2.6}
        color={isDark ? "#a78bfa" : "#a5f3fc"}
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
    const targetZ = 5.15 + s * 0.95;
    const targetY = 0.48 + s * 0.32;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06);
  });

  return null;
}

function useMainIdeTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const bg = ctx.createLinearGradient(0, 0, 1280, 680);
    bg.addColorStop(0, "#070f24");
    bg.addColorStop(1, "#0d1b38");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1280, 680);

    // Subtle Grid Lines
    ctx.strokeStyle = "rgba(56, 189, 248, 0.055)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1280; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 680);
      ctx.stroke();
    }
    for (let y = 0; y <= 680; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1280, y);
      ctx.stroke();
    }

    // IDE Header Bar
    ctx.fillStyle = "rgba(11, 20, 42, 0.96)";
    ctx.fillRect(0, 0, 1280, 58);
    ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
    ctx.fillRect(0, 57, 1280, 2);

    [
      { x: 30, c: "#fb7185" },
      { x: 56, c: "#fbbf24" },
      { x: 82, c: "#34d399" },
    ].forEach((d) => {
      ctx.beginPath();
      ctx.arc(d.x, 29, 8, 0, Math.PI * 2);
      ctx.fillStyle = d.c;
      ctx.fill();
    });

    ctx.font = "600 21px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#f1f5f9";
    ctx.fillText("pipeline_orchestrator.py", 118, 36);
    ctx.fillStyle = "#64748b";
    ctx.fillText("dq_checks.sql", 472, 36);

    // Status Chip
    ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
    ctx.fillRect(1038, 13, 214, 32);
    ctx.strokeStyle = "rgba(52, 211, 153, 0.55)";
    ctx.strokeRect(1038, 13, 214, 32);
    ctx.font = "700 16px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#34d399";
    ctx.fillText("STREAM • 99.98% SLA", 1054, 34);

    // Split Divider
    ctx.fillStyle = "rgba(148, 163, 184, 0.16)";
    ctx.fillRect(808, 58, 2, 524);

    // Code Lines (Left)
    const lines = [
      [{ text: "# End-to-End Cloud Data Reconciliation", color: "#64748b" }],
      [
        { text: "class ", color: "#38bdf8" },
        { text: "CloudETLValidator", color: "#22d3ee" },
        { text: ":", color: "#cbd5e1" },
      ],
      [
        { text: "  def ", color: "#38bdf8" },
        { text: "execute", color: "#fbbf24" },
        { text: "(self, lake: S3, db: SQLStore):", color: "#cbd5e1" },
      ],
      [
        { text: "    raw = spark.", color: "#e2e8f0" },
        { text: "read_parquet", color: "#38bdf8" },
        { text: "(lake.uri)", color: "#e2e8f0" },
      ],
      [
        { text: "    clean = ", color: "#e2e8f0" },
        { text: "dedup_validate", color: "#34d399" },
        { text: '(raw, key="tx_id")', color: "#e2e8f0" },
      ],
      [
        { text: "    sql = ", color: "#e2e8f0" },
        { text: '"UPSERT INTO core_tx SELECT * FROM stg"', color: "#34d399" },
      ],
      [
        { text: "    assert ", color: "#38bdf8" },
        { text: "checksum(clean) == db.verify(sql)", color: "#e2e8f0" },
      ],
      [
        { text: "    return ", color: "#38bdf8" },
        { text: '{"status": "SYNCED", "drift": 0}', color: "#fbbf24" },
      ],
    ];

    ctx.font = "500 21px ui-monospace, SFMono-Regular, Menlo, monospace";
    lines.forEach((segs, row) => {
      const y = 114 + row * 52;
      ctx.fillStyle = "#475569";
      ctx.fillText(String(row + 1).padStart(2, "0"), 28, y);
      let x = 76;
      segs.forEach((s) => {
        ctx.fillStyle = s.color;
        ctx.fillText(s.text, x, y);
        x += ctx.measureText(s.text).width;
      });
    });

    // Right Pane: Pipeline Topology DAG
    ctx.font = "700 17px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("PIPELINE TOPOLOGY", 842, 102);

    const stages = [
      { label: "RAW INGEST", sub: "S3 • Kafka • APIs", color: "#38bdf8", y: 132 },
      { label: "SPARK / SQL", sub: "Transform & DQ", color: "#fbbf24", y: 234 },
      { label: "WAREHOUSE", sub: "PG • YugabyteDB", color: "#34d399", y: 336 },
      { label: "AI / VECTOR", sub: "Qdrant • FastAPI", color: "#a78bfa", y: 438 },
    ];

    stages.forEach((st, idx) => {
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.fillRect(842, st.y, 404, 72);
      ctx.strokeStyle = st.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(842, st.y, 404, 72);
      ctx.fillStyle = st.color;
      ctx.fillRect(842, st.y, 8, 72);

      ctx.font = "700 17px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(st.label, 868, st.y + 30);
      ctx.font = "500 14px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(st.sub, 868, st.y + 54);

      if (idx < stages.length - 1) {
        ctx.strokeStyle = "#475569";
        ctx.beginPath();
        ctx.moveTo(1044, st.y + 72);
        ctx.lineTo(1044, st.y + 102);
        ctx.stroke();
      }
    });

    // Terminal Footer
    ctx.fillStyle = "#050b1b";
    ctx.fillRect(0, 582, 1280, 98);
    ctx.fillStyle = "rgba(52, 211, 153, 0.35)";
    ctx.fillRect(0, 582, 1280, 2);

    ctx.font = "700 21px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#34d399";
    ctx.fillText(
      "$ pytest dq_suite.py  ->  [PASS] 1.24M records reconciled • 0 schema mismatches",
      36,
      638
    );

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, []);

  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}

function useTelemetryCardTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const bg = ctx.createLinearGradient(0, 0, 512, 680);
    bg.addColorStop(0, "#081226");
    bg.addColorStop(1, "#0c1b3a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 680);

    ctx.fillStyle = "#0f1e3d";
    ctx.fillRect(0, 0, 512, 58);
    ctx.font = "700 20px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("LIVE METRICS • CLI", 24, 37);

    // Mini Sparkline Chart
    ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
    ctx.strokeRect(24, 84, 464, 150);

    ctx.beginPath();
    const pts = [
      [40, 198],
      [96, 174],
      [152, 186],
      [208, 144],
      [264, 156],
      [320, 120],
      [376, 134],
      [432, 102],
      [472, 110],
    ];
    pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.strokeStyle = "#34d399";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.font = "700 18px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#34d399";
    ctx.fillText("THROUGHPUT • 99.98% OK", 40, 218);

    const logs = [
      { text: "$ git push origin main", color: "#f8fafc" },
      { text: "✓ CI checks passed", color: "#34d399" },
      { text: "$ aws s3 sync ./lake", color: "#f8fafc" },
      { text: "-> 48 parquet parts", color: "#38bdf8" },
      { text: "$ dbt test --select core", color: "#f8fafc" },
      { text: "✓ 24/24 DQ tests OK", color: "#34d399" },
      { text: "$ EXPLAIN ANALYZE", color: "#fbbf24" },
      { text: "Latency p95: 9.1ms", color: "#22d3ee" },
    ];

    ctx.font = "500 20px ui-monospace, SFMono-Regular, Menlo, monospace";
    logs.forEach((l, i) => {
      ctx.fillStyle = l.color;
      ctx.fillText(l.text, 24, 286 + i * 48);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, []);

  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}

function FiberDataArcs({ isDark, isMobile }) {
  const packetsRef = useRef([]);

  const { arcLeft, arcRight, tubeLeft, tubeRight } = useMemo(() => {
    const aL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.58, -0.58, 0.24),
      new THREE.Vector3(-0.92, -0.74, 0.44),
      new THREE.Vector3(-0.22, -0.74, 0.34),
    ]);
    const aR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.22, -0.74, 0.34),
      new THREE.Vector3(0.95, -0.74, 0.42),
      new THREE.Vector3(1.62, -0.58, 0.22),
    ]);
    return {
      arcLeft: aL,
      arcRight: aR,
      tubeLeft: new THREE.TubeGeometry(aL, 26, 0.015, 8, false),
      tubeRight: new THREE.TubeGeometry(aR, 26, 0.015, 8, false),
    };
  }, []);

  useEffect(() => {
    return () => {
      tubeLeft.dispose();
      tubeRight.dispose();
    };
  }, [tubeLeft, tubeRight]);

  const packets = useMemo(
    () => [
      { arc: "left", offset: 0, speed: 0.48, color: "#38bdf8" },
      { arc: "left", offset: 0.5, speed: 0.48, color: "#fbbf24" },
      { arc: "right", offset: 0.18, speed: 0.48, color: "#34d399" },
      { arc: "right", offset: 0.68, speed: 0.48, color: "#38bdf8" },
    ],
    []
  );

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    packets.forEach((p, idx) => {
      const mesh = packetsRef.current[idx];
      if (!mesh) return;
      const u = (elapsed * p.speed + p.offset) % 1;
      const curve = p.arc === "left" ? arcLeft : arcRight;
      mesh.position.copy(curve.getPointAt(u));
    });
  });

  return (
    <group>
      <mesh geometry={tubeLeft}>
        <meshStandardMaterial
          color={isDark ? "#38bdf8" : "#2563eb"}
          emissive={isDark ? "#0284c7" : "#2563eb"}
          emissiveIntensity={0.85}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh geometry={tubeRight}>
        <meshStandardMaterial
          color={isDark ? "#34d399" : "#059669"}
          emissive={isDark ? "#059669" : "#059669"}
          emissiveIntensity={0.85}
          transparent
          opacity={0.75}
        />
      </mesh>
      {packets.slice(0, isMobile ? 2 : 4).map((p, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            packetsRef.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={1.6} />
        </mesh>
      ))}
    </group>
  );
}

function ModernStudioScene({ isDark, isMobile }) {
  const ideTexture = useMainIdeTexture();
  const telemetryTexture = useTelemetryCardTexture();
  const studioRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (studioRef.current) {
      studioRef.current.rotation.y = Math.sin(t * 0.42) * 0.095;
      studioRef.current.rotation.x = Math.cos(t * 0.35) * 0.025;
    }
  });

  // Light mode uses brushed silver-aluminum hardware; Dark mode uses anodized slate-titanium
  const chassisColor = isDark ? "#1e293b" : "#cbd5e1";
  const trimColor = isDark ? "#0f172a" : "#e2e8f0";
  const deckColor = isDark ? "#0b1428" : "#dce5f2";
  const accentBlue = isDark ? "#38bdf8" : "#2563eb";
  const accentGreen = isDark ? "#34d399" : "#059669";

  return (
    <Float speed={isMobile ? 0.9 : 1.2} rotationIntensity={0.04} floatIntensity={0.14}>
      <group ref={studioRef} position={[0, 0.14, 0]} scale={isMobile ? 0.88 : 1.0}>
        {/* Chamfered Floating Glass/Aluminum Studio Desk Stage */}
        <RoundedBox args={[4.45, 0.08, 1.78]} radius={0.035} smoothness={isMobile ? 1 : 3} position={[0, -0.86, 0.28]}>
          <meshPhysicalMaterial
            color={deckColor}
            metalness={isDark ? 0.65 : 0.4}
            roughness={0.22}
            clearcoat={isMobile ? 0 : 1}
            transparent
            opacity={0.94}
          />
        </RoundedBox>
        {/* Front Glowing Desk Rim */}
        <RoundedBox args={[4.2, 0.018, 0.02]} radius={0.008} smoothness={2} position={[0, -0.86, 1.17]}>
          <meshStandardMaterial color={accentBlue} emissive={accentBlue} emissiveIntensity={1.1} />
        </RoundedBox>

        {/* Center Ultrawide Chamfered Aluminum IDE Display */}
        <group position={[0, 0.1, -0.08]}>
          <RoundedBox args={[2.46, 1.36, 0.08]} radius={0.04} smoothness={isMobile ? 1 : 3}>
            <meshPhysicalMaterial
              color={chassisColor}
              metalness={0.82}
              roughness={0.2}
              clearcoat={isMobile ? 0 : 1}
            />
          </RoundedBox>
          {/* Ambient Back-Halo Rim */}
          <RoundedBox args={[2.5, 1.4, 0.03]} radius={0.04} smoothness={2} position={[0, 0, -0.025]}>
            <meshStandardMaterial
              color={accentBlue}
              emissive={accentBlue}
              emissiveIntensity={isDark ? 0.75 : 0.4}
              transparent
              opacity={0.6}
            />
          </RoundedBox>
          {ideTexture && (
            <mesh position={[0, 0, 0.043]}>
              <planeGeometry args={[2.32, 1.24]} />
              <meshBasicMaterial map={ideTexture} />
            </mesh>
          )}
          {/* Tapered Studio Stand Neck */}
          <RoundedBox args={[0.16, 0.34, 0.08]} radius={0.02} smoothness={2} position={[0, -0.78, -0.03]}>
            <meshPhysicalMaterial color={chassisColor} metalness={0.82} roughness={0.22} />
          </RoundedBox>
          <RoundedBox args={[0.85, 0.035, 0.38]} radius={0.015} smoothness={2} position={[0, -0.94, 0.02]}>
            <meshPhysicalMaterial color={trimColor} metalness={0.75} roughness={0.25} />
          </RoundedBox>
        </group>

        {/* Left Wing: Angled Telemetry & CLI Monitor */}
        <group position={[-1.74, -0.02, 0.2]} rotation={[0, 0.36, 0]}>
          <RoundedBox args={[0.92, 1.2, 0.07]} radius={0.035} smoothness={isMobile ? 1 : 3}>
            <meshPhysicalMaterial
              color={chassisColor}
              metalness={0.82}
              roughness={0.2}
              clearcoat={isMobile ? 0 : 1}
            />
          </RoundedBox>
          {telemetryTexture && (
            <mesh position={[0, 0, 0.038]}>
              <planeGeometry args={[0.82, 1.09]} />
              <meshBasicMaterial map={telemetryTexture} />
            </mesh>
          )}
          <RoundedBox args={[0.11, 0.3, 0.07]} radius={0.02} smoothness={2} position={[0, -0.72, -0.02]}>
            <meshPhysicalMaterial color={chassisColor} metalness={0.8} roughness={0.25} />
          </RoundedBox>
        </group>

        {/* Right Wing: Chamfered Cloud Compute & Distributed DB Pod */}
        <group position={[1.74, -0.1, 0.18]} rotation={[0, -0.34, 0]}>
          <RoundedBox args={[0.8, 1.36, 0.56]} radius={0.05} smoothness={isMobile ? 1 : 3}>
            <meshPhysicalMaterial
              color={chassisColor}
              metalness={0.76}
              roughness={0.22}
              clearcoat={isMobile ? 0 : 1}
            />
          </RoundedBox>
          {/* Glass Front Door Inset */}
          <RoundedBox args={[0.68, 1.22, 0.03]} radius={0.03} smoothness={isMobile ? 1 : 2} position={[0, 0, 0.275]}>
            <meshPhysicalMaterial
              color="#0b152a"
              metalness={0.3}
              roughness={0.12}
              transparent
              opacity={0.92}
              clearcoat={isMobile ? 0 : 1}
            />
          </RoundedBox>
          {/* Glowing Server Blade Strips */}
          {[-0.42, -0.21, 0.0, 0.21, 0.42].map((y, idx) => (
            <group key={y} position={[0, y, 0.295]}>
              <RoundedBox args={[0.56, 0.11, 0.015]} radius={0.01} smoothness={2}>
                <meshStandardMaterial color="#16223d" metalness={0.75} roughness={0.3} />
              </RoundedBox>
              <mesh position={[-0.17, 0, 0.012]}>
                <boxGeometry args={[0.14, 0.026, 0.008]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? accentGreen : accentBlue}
                  emissive={idx % 2 === 0 ? accentGreen : accentBlue}
                  emissiveIntensity={1.5}
                />
              </mesh>
              <mesh position={[0.2, 0, 0.012]}>
                <sphereGeometry args={[0.02, 8, 8]} />
                <meshStandardMaterial
                  color={idx === 2 ? "#fbbf24" : "#34d399"}
                  emissive={idx === 2 ? "#fbbf24" : "#34d399"}
                  emissiveIntensity={1.6}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Sleek Mechanical Developer Keyboard + Mouse */}
        <group position={[-0.12, -0.8, 0.68]} rotation={[0.06, 0, 0]}>
          <RoundedBox args={[1.28, 0.045, 0.44]} radius={0.02} smoothness={2}>
            <meshPhysicalMaterial color={chassisColor} metalness={0.78} roughness={0.22} />
          </RoundedBox>
          {[-0.11, -0.02, 0.07].map((z, idx) => (
            <RoundedBox
              key={z}
              args={[1.14, 0.02, 0.06]}
              radius={0.008}
              smoothness={2}
              position={[0, 0.028, z]}
            >
              <meshStandardMaterial
                color={idx === 1 ? accentGreen : accentBlue}
                emissive={idx === 1 ? accentGreen : accentBlue}
                emissiveIntensity={isDark ? 0.9 : 0.6}
              />
            </RoundedBox>
          ))}
          <RoundedBox args={[0.17, 0.045, 0.26]} radius={0.022} smoothness={2} position={[0.85, 0.005, 0.02]}>
            <meshPhysicalMaterial color={chassisColor} metalness={0.75} roughness={0.22} />
          </RoundedBox>
        </group>

        {/* Curved Optical Data Streams */}
        <FiberDataArcs isDark={isDark} isMobile={isMobile} />

        {/* Subtle Desktop Particles */}
        {!isMobile && (
          <Sparkles
            count={18}
            scale={[5.2, 2.2, 2.0]}
            size={1.35}
            speed={0.28}
            opacity={isDark ? 0.55 : 0.3}
            color={accentBlue}
          />
        )}
      </group>
    </Float>
  );
}

function FallbackOrb() {
  return (
    <div className="relative flex items-center justify-center w-full h-full px-4">
      <div className="rounded-xl border border-cyan-400/30 bg-[#081124] px-4 py-3 font-mono text-xs text-cyan-300 shadow-lg">
        ETL Pipeline Studio • Python • SQL • AWS
      </div>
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
          camera={{ position: [0, 0.48, 5.15], fov: 39 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={isDark ? 0.65 : 1.05} />
          <directionalLight position={[4, 7, 5]} intensity={isDark ? 2.0 : 2.3} color="#ffffff" />
          <pointLight position={[5, 4, 4]} intensity={1.7} color={isDark ? "#22d3ee" : "#3b82f6"} />
          <pointLight position={[-5, -3, 3]} intensity={1.4} color={isDark ? "#34d399" : "#10b981"} />

          <Suspense fallback={null}>
            {isMobile ? (
              <hemisphereLight
                args={[isDark ? "#38bdf8" : "#dbeafe", isDark ? "#0f172a" : "#e2e8f0", 1.15]}
              />
            ) : (
              <StudioEnvironment isDark={isDark} />
            )}
            <ScrollCameraRig enabled={!isMobile} />
            <ModernStudioScene isDark={isDark} isMobile={isMobile} />
            {!isMobile && (
              <ContactShadows
                frames={1}
                position={[0, -1.32, 0]}
                opacity={isDark ? 0.32 : 0.18}
                scale={8.5}
                blur={2.1}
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
                minAzimuthAngle={-Math.PI / 5}
                maxAzimuthAngle={Math.PI / 5}
                minPolarAngle={Math.PI / 3.1}
                maxPolarAngle={Math.PI / 1.85}
              />
            )}
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
