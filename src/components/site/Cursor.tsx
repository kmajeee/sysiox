import { useEffect, useRef, useState } from "react";

/** Desktop-only custom cursor: a dot that expands with a contextual label. */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;
    setEnabled(true);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(el?.dataset["cursor"] ?? null);
    };

    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:block"
    >
      <div
        className={`grid place-items-center rounded-full border border-accent transition-all duration-300 ${
          label
            ? "h-16 w-16 bg-accent/12 backdrop-blur-[2px]"
            : "h-2.5 w-2.5 bg-accent border-transparent"
        }`}
      >
        {label ? (
          <span className="font-mono text-[0.55rem] tracking-[0.16em] text-accent uppercase">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
