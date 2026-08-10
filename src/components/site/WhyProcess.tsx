import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { processSteps, whyPoints } from "./data";
import { Reveal, SectionHead } from "./Primitives";

export function WhySysiox() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHead eyebrow="Why us" title={<>Why SYSIOX?</>} />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-6">
          {whyPoints.map((p, i) => (
            <div
              key={p.no}
              className={`group bg-background p-6 transition-colors duration-500 hover:bg-surface sm:p-9 ${
                i === 0 ? "md:col-span-4" : i === 1 ? "md:col-span-2" : "md:col-span-2"
              }`}
            >
              <Reveal delay={Math.min(i * 0.05, 0.2)}>
                <p className="font-mono text-[0.65rem] tracking-[0.22em] text-accent">{p.no}</p>
                <h3 className="mt-4 text-xl font-bold tracking-tight uppercase sm:text-2xl">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground sm:text-base">{p.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="section-y border-y border-border">
      <div className="container-x">
        <SectionHead
          eyebrow="Process / 06 steps"
          title={
            <>
              From &ldquo;what if?&rdquo;
              <br />
              to &ldquo;ship it.&rdquo;
            </>
          }
        />

        <div ref={ref} className="relative mt-16">
          <div className="absolute top-0 left-[15px] h-full w-px bg-border lg:top-[15px] lg:left-0 lg:h-px lg:w-full">
            <motion.div
              className="h-full w-full origin-top bg-accent lg:origin-left"
              style={{ scaleY: scale, scaleX: scale }}
            />
          </div>

          <ol className="grid gap-10 lg:grid-cols-6 lg:gap-6">
            {processSteps.map((step, i) => (
              <li key={step.no} className="relative pl-12 lg:pt-12 lg:pl-0">
                <Reveal delay={Math.min(i * 0.06, 0.3)}>
                  <span className="absolute top-1 left-0 grid h-8 w-8 place-items-center rounded-full border border-border bg-background font-mono text-[0.6rem] text-accent lg:top-0 lg:left-0">
                    {step.no}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight uppercase sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
