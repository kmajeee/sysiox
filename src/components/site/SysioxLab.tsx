import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { labPresets } from "./data";
import { Btn, Reveal, SectionHead } from "./Primitives";

export function SysioxLab() {
  const [active, setActive] = useState(0);
  const preset = labPresets[active]!;

  return (
    <section id="lab" className="section-y relative overflow-hidden border-y border-border">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-x relative">
        <SectionHead
          eyebrow="Sysiox Lab / Simulation"
          title={<>What if we built it?</>}
          sub="A scripted preview of how we'd approach your idea. Pick a prompt — no AI backend, just how we actually think."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="flex flex-col gap-3">
            {labPresets.map((p, i) => (
              <button
                key={p.prompt}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`min-h-[52px] rounded-xl border px-5 py-3.5 text-left text-sm transition-all duration-300 sm:text-base ${
                  active === i
                    ? "border-accent bg-surface text-foreground accent-glow"
                    : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
                }`}
              >
                <span className="font-mono text-[0.62rem] tracking-[0.2em] uppercase opacity-60">
                  0{i + 1}
                </span>
                <span className="mt-1 block">&ldquo;{p.prompt}&rdquo;</span>
              </button>
            ))}
          </div>

          <Reveal>
            <div className="glass rounded-2xl p-5 sm:p-8">
              <div className="flex items-center gap-2 border-b border-border pb-4">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-mono text-[0.62rem] tracking-[0.24em] text-muted-foreground uppercase">
                  sysiox://lab — simulated console
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={preset.prompt}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="pt-6"
                >
                  <p className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                    User
                  </p>
                  <p className="mt-2 text-lg sm:text-xl">&ldquo;{preset.prompt}.&rdquo;</p>

                  <p className="mt-8 font-mono text-[0.65rem] tracking-[0.2em] text-accent uppercase">
                    Sysiox
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    {preset.reply}
                  </p>

                  <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                    {preset.spec.map(([k, v]) => (
                      <div key={k} className="bg-background p-4">
                        <dt className="font-mono text-[0.6rem] tracking-[0.2em] text-muted-foreground uppercase">
                          {k}
                        </dt>
                        <dd className="mt-1.5 text-sm sm:text-base">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8">
                    <Btn href="#enquiry">Talk to Sysiox</Btn>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
