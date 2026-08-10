import { motion, useReducedMotion } from "motion/react";
import { InteractiveField } from "./InteractiveField";
import { Btn, StatusDot } from "./Primitives";

const LINES = ["We build", "what's", "next."];

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28 pb-28 sm:justify-center sm:pb-20"
    >
      <InteractiveField className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_10%,transparent_40%,var(--background)_88%)]" />

      <div className="container-x relative">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div className="min-w-0">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="eyebrow"
            >
              SYSIOX / Digital Technology Studio
            </motion.p>

            <h1 className="display-xl mt-6 uppercase">
              {LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className={`block ${i === 2 ? "text-accent" : ""}`}
                    initial={reduced ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ delay: 0.18 + i * 0.09, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {i === 1 ? "What's" : line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="min-w-0 lg:pb-4"
          >
            <p className="max-w-md text-base text-muted-foreground sm:text-lg">
              <span className="text-foreground">Apps. Web. Systems. Growth.</span> We turn ambitious
              ideas into digital products people actually want to use.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Btn href="#enquiry">Start a project</Btn>
              <Btn href="#services" variant="outline" cursorLabel="Explore">
                Explore our services
              </Btn>
            </div>

            <div className="mt-8">
              <StatusDot label="Currently building the future" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
