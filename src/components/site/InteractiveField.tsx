import { useEffect, useRef } from "react";

/**
 * Abstract SYSIOX field: layered wireframe geometry, particles and connection
 * lines drawn on a 2D canvas. Reacts subtly to pointer position, degrades to a
 * static frame for reduced motion and lowers density on small screens.
 */
export function InteractiveField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const mid = window.matchMedia("(max-width: 1279px)").matches;
    const count = small ? 34 : mid ? 60 : 96;
    const linkDist = small ? 90 : 130;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const pts = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.35 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
    }));

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    };

    let raf = 0;
    let t = 0;

    const draw = () => {
      t += 0.004;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const px = (pointer.x - 0.5) * 2;
      const py = (pointer.y - 0.5) * 2;

      ctx.clearRect(0, 0, w, h);

      // perspective grid floor
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      const horizon = h * (0.62 + py * 0.03);
      for (let i = 1; i <= 12; i++) {
        const p = i / 12;
        const y = horizon + Math.pow(p, 2.2) * (h - horizon) * 1.15;
        if (y > h) break;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let i = -10; i <= 10; i++) {
        const x = w / 2 + i * (w / 14) - px * 26;
        ctx.beginPath();
        ctx.moveTo(w / 2 - px * 40, horizon);
        ctx.lineTo(x * 1.6 - w * 0.3, h);
        ctx.stroke();
      }

      // wireframe hexagon rings
      const cx = w / 2 - px * 24;
      const cy = h * 0.44 - py * 20;
      for (let r = 0; r < 3; r++) {
        const radius = Math.min(w, h) * (0.16 + r * 0.11);
        const rot = t * (r % 2 === 0 ? 1 : -1) * 0.5;
        ctx.beginPath();
        for (let s = 0; s <= 6; s++) {
          const a = rot + (s / 6) * Math.PI * 2;
          const x = cx + Math.cos(a) * radius;
          const y = cy + Math.sin(a) * radius * 0.42;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = r === 1 ? "rgba(190,255,60,0.30)" : "rgba(255,255,255,0.13)";
        ctx.stroke();
      }

      // particles + connections
      for (const p of pts) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
        }
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1;
        if (p.y > 1) p.y = 0;
      }

      const screen = pts.map((p) => ({
        x: p.x * w + px * 30 * p.z,
        y: p.y * h + py * 24 * p.z,
        z: p.z,
      }));

      ctx.lineWidth = 1;
      for (let i = 0; i < screen.length; i++) {
        for (let j = i + 1; j < screen.length; j++) {
          const dx = screen[i]!.x - screen[j]!.x;
          const dy = screen[i]!.y - screen[j]!.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(255,255,255,${(1 - d / linkDist) * 0.14})`;
            ctx.beginPath();
            ctx.moveTo(screen[i]!.x, screen[i]!.y);
            ctx.lineTo(screen[j]!.x, screen[j]!.y);
            ctx.stroke();
          }
        }
      }

      for (const s of screen) {
        const size = s.z * 1.7;
        ctx.beginPath();
        ctx.arc(s.x, s.y, size, 0, Math.PI * 2);
        ctx.fillStyle = s.z > 0.85 ? "rgba(190,255,60,0.9)" : `rgba(255,255,255,${0.28 * s.z})`;
        ctx.fill();
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resize);
    if (!reduced && window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
