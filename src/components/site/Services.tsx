import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "./data";
import { Reveal, SectionHead } from "./Primitives";

export function Services() {
  const [openId, setOpenId] = useState<string | null>(services[0]!.id);

  return (
    <section id="services" className="section-y">
      <div className="container-x">
        <SectionHead
          eyebrow="Services / 06"
          title={<>What we cook.</>}
          sub="Digital products, systems and growth — without the corporate fluff."
        />

        <div className="mt-14 border-t border-border">
          {services.map((s, i) => {
            const open = openId === s.id;
            return (
              <Reveal key={s.id} delay={Math.min(i * 0.04, 0.2)}>
                <article
                  className={`group border-b border-border transition-colors duration-500 ${
                    open ? "bg-surface/40" : "hover:bg-surface/25"
                  }`}
                  data-cursor="Explore"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : s.id)}
                    aria-expanded={open}
                    aria-controls={`svc-${s.id}`}
                    className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-1 py-6 text-left sm:gap-8 sm:px-4 sm:py-8"
                  >
                    <span className="font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground">
                      {s.no}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xl font-bold tracking-tight uppercase sm:text-3xl lg:text-4xl">
                        {s.name}
                      </span>
                      <span className="mt-1 block truncate text-sm text-muted-foreground sm:text-base">
                        {s.headline}
                      </span>
                    </span>
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        open
                          ? "rotate-45 border-accent text-accent"
                          : "border-border text-muted-foreground group-hover:border-accent group-hover:text-accent"
                      }`}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        id={`svc-${s.id}`}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 px-1 pb-8 sm:px-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
                          <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
                            {s.description}
                          </p>
                          <div className="flex flex-col items-start gap-6">
                            <ul className="flex flex-wrap gap-2">
                              {s.tech.map((t) => (
                                <li
                                  key={t}
                                  className="rounded-full border border-border px-3 py-1.5 font-mono text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase"
                                >
                                  {t}
                                </li>
                              ))}
                            </ul>
                            <a
                              href="#enquiry"
                              data-cursor="Click"
                              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[0.7rem] tracking-[0.18em] text-accent uppercase transition-transform hover:translate-x-1"
                            >
                              {s.cta} →
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
