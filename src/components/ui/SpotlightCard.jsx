import { useRef, useState } from "react";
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
    (isDark ? "rgba(56, 189, 248, 0.14)" : "rgba(37, 99, 235, 0.08)");

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCoords({ x, y, active: true });

    if (enableTilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3.5;
      const rotateY = ((x - centerX) / centerX) * 3.5;
      setTilt({ rotateX, rotateY });
    }
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: enableTilt
          ? `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
          : undefined,
        transition: coords.active
          ? "transform 0.12s ease-out"
          : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group relative rounded-2xl glass-panel glass-panel-hover overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, ${resolvedSpotlight}, transparent 65%)`,
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/35 dark:via-cyan-400/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
