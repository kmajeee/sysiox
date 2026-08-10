import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "./Primitives";
import { storyBeats } from "./data";

export function BrandStatement() {
  const lines = ["Ideas are easy.", "Execution isn't."];
  return (
    <section className="section-y relative">
      <div className="container-x">
        <h2 className="display-lg uppercase">
          {lines.map((line, i) => (
            <Reveal key={line} delay={i * 0.1}>
              <span className={`block ${i === 1 ? "text-accent" : ""}`}>{line}</span>
            </Reveal>
          ))}
        </h2>
        <div className="mt-10 grid gap-8 border-t border-border pt-10 md:grid-cols-2">
          <Reveal delay={0.1}>
            <p className="text-xl font-medium sm:text-2xl">That&apos;s where SYSIOX comes in.</p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="text-base text-muted-foreground sm:text-lg">
              We combine design, engineering and digital strategy to turn raw ideas into products,
              systems and experiences that actually move.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="section-y relative overflow-hidden border-y border-border">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative">
        <div className="flex items-center gap-4">
          <p className="eyebrow">The arc</p>
          <div className="h-px flex-1 bg-border">
            <motion.div className="h-px bg-accent" style={{ width }} />
          </div>
        </div>

        <ol className="mt-14 space-y-6 sm:space-y-8">
          {storyBeats.map((beat, i) => (
            <Reveal key={beat.no} delay={i * 0.05}>
              <li className="group flex items-baseline gap-5 border-b border-border pb-6 sm:gap-10">
                <span className="font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground">
                  {beat.no}
                </span>
                <span className="display-md uppercase transition-colors duration-500 group-hover:text-accent">
                  {beat.text}
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
