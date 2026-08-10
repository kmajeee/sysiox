import { Btn, Reveal, SectionHead } from "./Primitives";

export function BigCTA() {
  return (
    <section className="grain relative flex min-h-[85svh] items-center overflow-hidden border-y border-border">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="container-x relative">
        <h2 className="display-xl uppercase">
          <Reveal>
            <span className="block">Stop</span>
          </Reveal>
          <Reveal delay={0.08}>
            <span className="block">Scrolling.</span>
          </Reveal>
          <Reveal delay={0.16}>
            <span className="block text-accent">Start</span>
          </Reveal>
          <Reveal delay={0.24}>
            <span className="block text-accent">Building.</span>
          </Reveal>
        </h2>
        <Reveal delay={0.3}>
          <p className="mt-8 max-w-md text-base text-muted-foreground sm:text-lg">
            Your next big thing probably starts with a message.
          </p>
          <div className="mt-8">
            <Btn href="#enquiry">Let&apos;s build</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const STATS = [
  ["6+", "Core services"],
  ["∞", "Ideas worth building"],
  ["24/7", "Digital mindset"],
  ["100%", "Intentional"],
];

export function About() {
  return (
    <section id="about" className="section-y">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <SectionHead eyebrow="About" title={<>Who is SYSIOX?</>} />
          <div className="space-y-5 lg:pt-24">
            <Reveal>
              <p className="text-base text-muted-foreground sm:text-lg">
                SYSIOX is a technology and digital solutions startup focused on building modern
                digital products, business systems and growth experiences.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-base text-muted-foreground sm:text-lg">
                We work across apps, web, networking, CRM, digital marketing and content to help
                ambitious ideas become real digital products.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([value, label], i) => (
            <div key={label} className="bg-background p-6 sm:p-8">
              <Reveal delay={i * 0.05}>
                <p className="text-4xl font-bold tracking-tight text-accent sm:text-5xl">{value}</p>
                <p className="mt-2 font-mono text-[0.62rem] tracking-[0.2em] text-muted-foreground uppercase">
                  {label}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[0.6rem] tracking-[0.16em] text-muted-foreground/70 uppercase">
          Studio principles — not business performance metrics.
        </p>
      </div>
    </section>
  );
}

const NOPE = [
  "Overcomplicating simple things.",
  "Building technology nobody needs.",
  "Copy-pasting templates.",
  "Making things boring.",
];

const YEP = [
  "Build fast.",
  "Think different.",
  "Design with purpose.",
  "Make technology useful.",
  "Keep evolving.",
];

export function BrandPhilosophy() {
  return (
    <section className="section-y border-y border-border">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <h2 className="display-md uppercase">We don&apos;t believe in:</h2>
          </Reveal>
          <ul className="mt-8 space-y-4">
            {NOPE.map((t, i) => (
              <Reveal key={t} delay={i * 0.06}>
                <li className="flex items-start gap-4 border-b border-border pb-4 text-base text-muted-foreground line-through decoration-destructive/60 sm:text-lg">
                  <span aria-hidden className="text-destructive">
                    ✕
                  </span>
                  <span>{t}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <Reveal>
            <h2 className="display-md uppercase text-accent">We believe in:</h2>
          </Reveal>
          <ul className="mt-8 space-y-4">
            {YEP.map((t, i) => (
              <Reveal key={t} delay={i * 0.06}>
                <li className="flex items-start gap-4 border-b border-border pb-4 text-base sm:text-lg">
                  <span aria-hidden className="text-accent">
                    ✓
                  </span>
                  <span>{t}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
