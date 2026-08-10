import { Logo } from "./Logo";
import { EMAIL } from "./data";

const NAV = [
  ["Home", "#top"],
  ["Services", "#services"],
  
  ["Process", "#process"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const SERVICES = [
  "Apps",
  "Web",
  "Networking",
  "Digital Marketing",
  "CRM & Web Apps",
  "UGC & Content",
];

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden border-t border-border pt-16 pb-10">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center gap-4">
              <Logo size={56} />
              <span className="font-mono text-sm tracking-[0.4em]">SYSIOX</span>
            </div>
            <h2 className="display-lg mt-8 uppercase">
              Build.
              <br />
              Scale.
              <br />
              <span className="text-accent">Go beyond.</span>
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <nav aria-label="Footer">
              <p className="eyebrow">Navigate</p>
              <ul className="mt-4 space-y-2.5">
                {NAV.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm text-muted-foreground transition-colors hover:text-accent"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="eyebrow">Services</p>
              <ul className="mt-4 space-y-2.5">
                {SERVICES.map((s) => (
                  <li key={s} className="text-sm text-muted-foreground">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Contact</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm break-all text-muted-foreground transition-colors hover:text-accent"
                  >
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+916381586863"
                    className="text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    6381586863
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.62rem] tracking-[0.16em] text-muted-foreground uppercase">
            © 2026 SYSIOX. All rights reserved.
          </p>
          <p className="font-mono text-[0.62rem] tracking-[0.16em] text-muted-foreground/70 uppercase">
            Built with caffeine &amp; code.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function MobileFixedCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/75 px-4 py-3 backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <a
        href="#enquiry"
        className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent font-mono text-[0.7rem] tracking-[0.18em] text-accent-foreground uppercase"
      >
        Let&apos;s build →
      </a>
    </div>
  );
}
