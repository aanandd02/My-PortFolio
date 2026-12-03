import { useEffect, useRef } from "react";
import { useThemeMode } from "@/context/ThemeContext";

export default function AmbientCanvas() {
  const canvasRef = useRef(null);
  const { isDark } = useThemeMode();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isMobileOrTouch =
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion.matches || isMobileOrTouch) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const particleCount = isMobile ? 18 : 34;
    const maxDist = isMobile ? 105 : 140;

    const pointer = { x: -9999, y: -9999 };
    const palette = isDark
      ? ["56, 189, 248", "52, 211, 153", "96, 165, 250"]
      : ["37, 99, 235", "8, 145, 178", "5, 150, 105"];

    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.26,
      vy: (Math.random() - 0.5) * 0.26,
      r: Math.random() * 1.4 + 0.8,
      rgb: palette[i % palette.length],
    }));

    const cols = isMobile ? 14 : 24;
    const rows = isMobile ? 8 : 12;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });

    let time = 0;
    const render = () => {
      time += 0.018;
      ctx.clearRect(0, 0, width, height);

      // 1. 3D Perspective Wave Horizon Mesh
      const fov = 420;
      const horizonY = height * 0.56;
      const points = [];
      const nxMouse = pointer.x > 0 ? (pointer.x / width - 0.5) * 2 : 0;
      const nyMouse = pointer.y > 0 ? (pointer.y / height - 0.5) * 2 : 0;

      for (let r = 0; r < rows; r++) {
        const rowArr = [];
        const z = 140 + r * 68;
        for (let c = 0; c < cols; c++) {
          const xWorld = (c - (cols - 1) / 2) * 115;
          const distMouse = Math.hypot(c / cols - 0.5 - nxMouse * 0.5, r / rows - 0.5 - nyMouse * 0.5);
          const ripple = pointer.x > 0 ? Math.exp(-distMouse * 4.5) * Math.sin(distMouse * 14 - time * 4) * 24 : 0;
          const yWave =
            Math.sin(c * 0.45 + time) * 16 +
            Math.cos(r * 0.55 + time * 0.85) * 14 +
            ripple;
          const yWorld = 185 + yWave;
          const scale = fov / (fov + z);
          const sx = width / 2 + xWorld * scale;
          const sy = horizonY + yWorld * scale;
          rowArr.push({ sx, sy, depth: 1 - r / rows });
        }
        points.push(rowArr);
      }

      ctx.lineWidth = 0.7;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];
          const alpha = p.depth * (isDark ? 0.14 : 0.09);
          ctx.strokeStyle = isDark
            ? `rgba(56, 189, 248, ${alpha})`
            : `rgba(37, 99, 235, ${alpha})`;

          if (c < cols - 1) {
            const right = points[r][c + 1];
            ctx.beginPath();
            ctx.moveTo(p.sx, p.sy);
            ctx.lineTo(right.sx, right.sy);
            ctx.stroke();
          }
          if (r < rows - 1) {
            const next = points[r + 1][c];
            ctx.beginPath();
            ctx.moveTo(p.sx, p.sy);
            ctx.lineTo(next.sx, next.sy);
            ctx.stroke();
          }
        }
      }

      // 2. Floating Tethered Data Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.rgb}, ${isDark ? 0.36 : 0.22})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.1 : 0.07);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isDark
              ? `rgba(56, 189, 248, ${alpha})`
              : `rgba(37, 99, 235, ${alpha})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }

        const pdx = p.x - pointer.x;
        const pdy = p.y - pointer.y;
        const pDist = Math.hypot(pdx, pdy);
        if (pDist < 155) {
          const alpha = (1 - pDist / 155) * (isDark ? 0.18 : 0.12);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = isDark
            ? `rgba(52, 211, 153, ${alpha})`
            : `rgba(5, 150, 105, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hidden md:block fixed inset-0 pointer-events-none z-0 opacity-85"
    />
  );
}
