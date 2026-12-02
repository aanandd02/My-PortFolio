import { useEffect, useState } from "react";
import { useThemeMode } from "@/context/ThemeContext";

export default function CursorGlow() {
  const { isDark } = useThemeMode();
  const [pos, setPos] = useState({ x: -500, y: -500, visible: false });

  useEffect(() => {
    const mediaMobile = window.matchMedia("(max-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaMobile.matches || reducedMotion.matches) return undefined;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, ${
          isDark ? "rgba(56, 189, 248, 0.08)" : "rgba(37, 99, 235, 0.05)"
        }, transparent 70%)`,
      }}
    />
  );
}
