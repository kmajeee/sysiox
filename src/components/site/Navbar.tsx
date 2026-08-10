import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NAV = [
  
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

const MOBILE_NAV = [...NAV, { label: "Contact", href: "#contact" }];

import { Logo } from "./Logo";
import { Btn, StatusDot } from "./Primitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-border bg-background/70 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="container-x grid grid-cols-[auto_1fr_auto] items-center gap-4 py-3.5"
        >
          <a href="#top" className="flex min-w-0 items-center gap-3" data-cursor="Home">
            <Logo size={38} />
            <span className="hidden font-mono text-[0.72rem] tracking-[0.32em] sm:inline">
              SYSIOX
            </span>
          </a>

          <ul className="hidden items-center justify-center gap-8 lg:flex">
            {NAV.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  data-cursor="Go"
                  className="font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-3">
            <StatusDot label="Available for projects" className="hidden xl:inline-flex" />
            <Btn href="#contact" className="hidden px-5 lg:inline-flex">
              Let&apos;s talk
            </Btn>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:border-accent lg:hidden"
            >
              <span className="flex flex-col gap-1.5">
                <span className="block h-px w-5 bg-foreground" />
                <span className="block h-px w-5 bg-foreground" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grain fixed inset-0 z-[60] flex flex-col bg-background lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="container-x flex items-center justify-between py-3.5">
              <Logo size={38} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-border text-lg"
              >
                ✕
              </button>
            </div>

            <div className="container-x flex flex-1 flex-col justify-center gap-2 pb-16">
              {MOBILE_NAV.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-border py-4 text-4xl font-bold tracking-tight uppercase transition-colors hover:text-accent sm:text-5xl"
                >
                  {item.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.5 }}
                className="mt-8"
              >
                <Btn href="#enquiry" full>
                  Let&apos;s build
                </Btn>
                <div className="mt-6">
                  <StatusDot label="Available for projects" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
