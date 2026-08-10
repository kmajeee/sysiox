import { useState } from "react";
import { z } from "zod";
import { motion } from "motion/react";
import { supabase } from "@/integrations/supabase/client";
import { contacts, EMAIL } from "./data";
import { Btn, Reveal, SectionHead } from "./Primitives";

const PROJECT_TYPES = [
  "App Development",
  "Web Development",
  "CRM / Web App",
  "Networking",
  "Digital Marketing",
  "UGC / Content",
  "Other",
];

const BUDGETS = ["Let's discuss", "Under ₹50K", "₹50K – ₹1L", "₹1L – ₹3L", "₹3L+"];

const schema = z.object({
  name: z.string().trim().min(2, "Tell us your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{7,15}$/, "Enter a valid phone number"),
  company: z.string().trim().max(120).optional(),
  project_type: z.string().min(1, "Pick a project type"),
  budget: z.string().min(1, "Pick a budget range"),
  timeline: z.string().trim().max(60).optional(),
  description: z
    .string()
    .trim()
    .min(10, "Give us a little more detail")
    .max(3000, "Keep it under 3000 characters"),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const fieldClass =
  "min-h-[48px] w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent";

export function Contact() {
  return (
    <section id="contact" className="section-y">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHead
              eyebrow="Contact"
              title={
                <>
                  Got an idea?
                  <br />
                  <span className="text-accent">Let&apos;s make it real.</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <p className="mt-8 text-lg text-muted-foreground">
                An app? A website? A CRM? A digital strategy? Something completely different?
              </p>
              <p className="mt-3 text-lg">Tell us. We&apos;ll figure out the rest.</p>
              <div className="mt-8">
                <Btn href="#enquiry">Start a project</Btn>
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-6">
            <Reveal>
              <p className="eyebrow">Direct line</p>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {contacts.map((c) => (
                  <li
                    key={c.phone}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4"
                  >
                    <span className="min-w-0 truncate text-sm tracking-wide uppercase sm:text-base">
                      {c.name}
                    </span>
                    <a
                      href={`tel:+91${c.phone}`}
                      className="min-h-[44px] shrink-0 content-center font-mono text-sm text-accent transition-opacity hover:opacity-70"
                    >
                      {c.phone}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-8 inline-block text-xl font-bold break-all transition-colors hover:text-accent sm:text-3xl"
              >
                {EMAIL}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EnquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("enquiries").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company || null,
      project_type: parsed.data.project_type,
      budget: parsed.data.budget,
      timeline: parsed.data.timeline || null,
      description: parsed.data.description,
    });

    if (error) {
      setStatus("error");
      setServerError("Transmission failed. Try again, or email us directly.");
      return;
    }
    setStatus("sent");
  };

  return (
    <section id="enquiry" className="section-y border-t border-border">
      <div className="container-x">
        <SectionHead
          eyebrow="Enquiry / Start here"
          title={<>Less talk. More build.</>}
          sub="Tell us what you're trying to make. We reply like humans."
        />

        <div className="mt-12 max-w-3xl">
          {status === "sent" ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-accent/50 bg-surface p-8 accent-glow sm:p-12"
              role="status"
            >
              <p className="eyebrow text-accent">Status</p>
              <h3 className="display-md mt-4 uppercase">Transmission received.</h3>
              <p className="mt-4 text-muted-foreground">
                Your idea is officially on our radar. We&apos;ll get back to you at the email you
                gave us.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name}>
                <input name="name" className={fieldClass} placeholder="Your name" required />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  name="email"
                  type="email"
                  className={fieldClass}
                  placeholder="you@company.com"
                  required
                />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input
                  name="phone"
                  type="tel"
                  className={fieldClass}
                  placeholder="9876543210"
                  required
                />
              </Field>
              <Field label="Company / Organization" error={errors.company}>
                <input name="company" className={fieldClass} placeholder="Optional" />
              </Field>
              <Field label="Project type" error={errors.project_type}>
                <select name="project_type" className={fieldClass} defaultValue="" required>
                  <option value="" disabled>
                    Select
                  </option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Budget range" error={errors.budget}>
                <select name="budget" className={fieldClass} defaultValue="" required>
                  <option value="" disabled>
                    Select
                  </option>
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Timeline" error={errors.timeline} full>
                <input name="timeline" className={fieldClass} placeholder="e.g. 6–8 weeks" />
              </Field>
              <Field label="Project description" error={errors.description} full>
                <textarea
                  name="description"
                  rows={5}
                  className={`${fieldClass} resize-y`}
                  placeholder="What are you building, and what does success look like?"
                  required
                />
              </Field>

              <div className="sm:col-span-2">
                {serverError ? (
                  <p className="mb-4 text-sm text-destructive" role="alert">
                    {serverError}
                  </p>
                ) : null}
                <Btn type="submit" disabled={status === "sending"} full className="sm:w-auto">
                  {status === "sending" ? "Transmitting" : "Let's build it"}
                </Btn>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
  full,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
  full?: boolean;
}) {
  const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <label htmlFor={id} className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="eyebrow block">{label}</span>
      <span className="mt-2 block">{children}</span>
      {error ? (
        <span className="mt-1.5 block text-xs text-destructive" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
