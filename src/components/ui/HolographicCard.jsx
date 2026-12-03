import { useRef, useState } from "react";

export default function HolographicCard({
  children,
  className = "",
  variant = "cyan", // cyan | gold
}) {
  const cardRef = useRef(null);
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    px: 50,
    py: 50,
    active: false,
  });

  const canHover =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const onPointerMove = (e) => {
    if (!canHover || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    const rx = ((py - 50) / 50) * -8;
    const ry = ((px - 50) / 50) * 8;
    setState({ rx, ry, px, py, active: true });
  };

  const onPointerLeave = () => {
    if (!canHover) return;
    setState({ rx: 0, ry: 0, px: 50, py: 50, active: false });
  };

  const foilGradient =
    variant === "gold"
      ? `radial-gradient(circle at ${state.px}% ${state.py}%, rgba(251, 191, 36, 0.28), rgba(245, 158, 11, 0.12) 35%, transparent 68%), linear-gradient(${
          115 + (state.px - 50) * 0.6
        }deg, transparent 20%, rgba(251, 191, 36, 0.2) 42%, rgba(56, 189, 248, 0.16) 54%, transparent 78%)`
      : `radial-gradient(circle at ${state.px}% ${state.py}%, rgba(56, 189, 248, 0.24), rgba(52, 211, 153, 0.12) 35%, transparent 68%), linear-gradient(${
          115 + (state.px - 50) * 0.6
        }deg, transparent 20%, rgba(56, 189, 248, 0.2) 42%, rgba(52, 211, 153, 0.18) 54%, rgba(251, 191, 36, 0.12) 64%, transparent 80%)`;

  return (
    <div
      ref={cardRef}
      onPointerMove={canHover ? onPointerMove : undefined}
      onPointerLeave={canHover ? onPointerLeave : undefined}
      style={
        canHover
          ? {
              transform: `perspective(1000px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) scale(${
                state.active ? 1.018 : 1
              })`,
              transformStyle: "preserve-3d",
              transition: state.active
                ? "transform 0.1s ease-out"
                : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
            }
          : undefined
      }
      className={`group relative rounded-2xl glass-panel glass-panel-hover ${className}`}
    >
      {/* Holographic Iridescent Foil Overlay */}
      {canHover && (
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 mix-blend-overlay dark:mix-blend-screen"
          style={{
            opacity: state.active ? 0.9 : 0,
            background: foilGradient,
          }}
        />
      )}

      {/* Specular Edge Highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 dark:via-cyan-300/60 to-transparent" />

      <div style={canHover ? { transformStyle: "preserve-3d" } : undefined} className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}
