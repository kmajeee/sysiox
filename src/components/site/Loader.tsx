import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Logo } from "./Logo";

export function Loader() {
  const [done, setDone] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduced ? 200 : 1400);
    return () => clearTimeout(t);
  }, [reduced]);

  if (done) return null;

  return (
    <motion.div
      aria-hidden
      className="grain fixed inset-0 z-[100] grid place-items-center bg-background"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6"
      >
        <Logo size={84} />
        <div className="h-px w-32 overflow-hidden bg-border">
          <motion.div
            className="h-full bg-accent"
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: reduced ? 0.1 : 1.2, ease: "easeInOut" }}
          />
        </div>
        <p className="eyebrow">Initialising</p>
      </motion.div>
    </motion.div>
  );
}
