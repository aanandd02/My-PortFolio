import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function BootIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return !reduced;
  });

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(() => setVisible(false), 800);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#f8fafc] dark:bg-[#050816] vip-grid-bg cursor-pointer select-none overflow-hidden"
        >
          {/* Ambient radial halo */}
          <div
            className="pointer-events-none absolute w-72 h-72 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(56, 189, 248, 0) 70%)",
            }}
          />

          {/* Dual Nested 3D Rotating Isometric Cubes + Orbital Ring */}
          <div style={{ perspective: 900 }} className="relative mb-7 flex items-center justify-center">
            {/* Outer Orbital Ring */}
            <motion.div
              animate={{ rotateZ: [0, 360], rotateX: [68, 68] }}
              transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
              className="absolute w-32 h-32 rounded-full border border-blue-500/40 dark:border-cyan-400/50 shadow-[0_0_24px_rgba(37,99,235,0.2)] dark:shadow-[0_0_24px_rgba(34,211,238,0.25)]"
            />

            {/* Outer 3D Wireframe Cube */}
            <motion.div
              animate={{ rotateX: [22, 382], rotateY: [0, 360] }}
              transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
              style={{ transformStyle: "preserve-3d" }}
              className="w-16 h-16 relative flex items-center justify-center"
            >
              {[
                "translateZ(32px)",
                "rotateY(180deg) translateZ(32px)",
                "rotateY(90deg) translateZ(32px)",
                "rotateY(-90deg) translateZ(32px)",
                "rotateX(90deg) translateZ(32px)",
                "rotateX(-90deg) translateZ(32px)",
              ].map((t, i) => (
                <div
                  key={i}
                  style={{ transform: t }}
                  className="absolute inset-0 rounded-lg border-2 border-blue-600/75 dark:border-cyan-400/80 bg-blue-500/10 dark:bg-cyan-400/10 shadow-[0_0_18px_rgba(56,189,248,0.25)]"
                />
              ))}

              {/* Inner Glowing Core Emblem */}
              <div
                style={{ transform: "translateZ(0px)" }}
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-display font-extrabold text-xs grid place-items-center shadow-lg"
              >
                AS
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center space-y-1.5 relative z-10"
          >
            <p className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Anand <span className="gradient-text">Shukla</span>
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-blue-600 dark:text-cyan-400 font-semibold">
              Data Engineer • 3D Core Ready
            </p>
          </motion.div>

          {/* 0.8s Laser Progress Bar */}
          <div className="mt-5 w-48 h-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative z-10">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.78, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
