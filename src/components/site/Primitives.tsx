import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px -8% 0px" });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: reduced ? 1 : 0, y: reduced ? 0 : y }}

      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StatusDot({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.22em] text-muted-foreground uppercase",
        className,
      )}
    >
      <span className="relative grid h-1.5 w-1.5 place-items-center">
        <span className="absolute h-1.5 w-1.5 animate-ping rounded-full bg-accent opacity-60" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      {label}
    </span>
  );
}

type BtnProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline";
  className?: string;
  full?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  cursorLabel?: string;
  ariaLabel?: string;
};

export function Btn({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  full,
  type = "button",
  disabled,
  cursorLabel = "Click",
  ariaLabel,
}: BtnProps) {
  const base = cn(
    "group relative inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 font-mono text-[0.7rem] tracking-[0.18em] uppercase transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50",
    full && "w-full",
    variant === "primary" &&
      "bg-accent text-accent-foreground hover:-translate-y-0.5 hover:accent-glow",
    variant === "outline" &&
      "border border-border-strong text-foreground hover:-translate-y-0.5 hover:border-accent hover:text-accent",
    variant === "ghost" && "text-muted-foreground hover:text-foreground",
    className,
  );

  const inner = (
    <>
      <span>{children}</span>
      <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
        <span className="group-hover:hidden">→</span>
        <span className="hidden group-hover:inline">↗</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={base} data-cursor={cursorLabel} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={base}
      data-cursor={cursorLabel}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="display-lg mt-5">{title}</h2>
      </Reveal>
      {sub ? (
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{sub}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
