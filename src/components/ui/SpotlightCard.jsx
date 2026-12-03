import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useThemeMode } from "@/context/ThemeContext";

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor,
  enableTilt = true,
}) {
  const cardRef = useRef(null);
  const { isDark } = useThemeMode();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const resolvedSpotlight =
    spotlightColor ||
    (isDark ? "rgba(56, 189, 248, 0.16)" : "rgba(37, 99, 235, 0.09)");

  const canHover =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const handlePointerMove = (e) => {
    if (!canHover || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCoords({ x, y, active: true });

    if (enableTilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4.2;
      const rotateY = ((x - centerX) / centerX) * 4.2;
      setTilt({ rotateX, rotateY });
    }
  };

  const handlePointerLeave = () => {
    if (!canHover) return;
    setCoords((prev) => ({ ...prev, active: false }));
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={canHover ? handlePointerMove : undefined}
      onPointerLeave={canHover ? handlePointerLeave : undefined}
      whileHover={canHover ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      style={{
        transform:
          canHover && enableTilt
            ? `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
            : undefined,
      }}
      className={`group relative rounded-2xl glass-panel glass-panel-hover overflow-hidden ${className}`}
    >
      {canHover && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, ${resolvedSpotlight}, transparent 65%)`,
          }}
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 dark:via-cyan-400/45 to-transparent opacity-65 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
